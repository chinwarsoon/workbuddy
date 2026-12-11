# Revision 1.0 | 2026-12-11 | Codex | Reopen exports and reconcile browser evidence.
# Revision 1.1 | 2026-12-11 | Codex | Normalize trailing whitespace in displayed package titles.
from collections import Counter
from datetime import datetime
from pathlib import Path
import csv
import hashlib
import json
import re
import struct
import openpyxl

evidence = Path(__file__).resolve().parent
repo = evidence.parents[4]
expected = json.loads((evidence / "workbook-results.json").read_text(encoding="utf-8"))
browser = json.loads((evidence / "browser-results.json").read_text(encoding="utf-8"))
checks = browser["checks"]
downloads = evidence / "downloads"


def iso(text):
    """Convert a displayed date to ISO format."""
    return datetime.strptime(text.replace(" Sept ", " Sep "), "%d %b %Y").date().isoformat()


def summary(actual, reference):
    """Compare ordered rows and identify the first difference."""
    actual = [[row[0].replace("\r\n", "\n").strip(), *row[1:]] for row in actual]
    reference = [[row[0].replace("\r\n", "\n").strip(), *row[1:]] for row in reference]
    first = next((i for i, pair in enumerate(zip(actual, reference), 1) if pair[0] != pair[1]), None)
    return {"actualCount": len(actual), "expectedCount": len(reference), "match": actual == reference,
            "actualAtDifference": actual[first - 1] if first else None,
            "expectedAtDifference": reference[first - 1] if first else None}


result = {"kpiMatch": checks["overview"].get("values") == expected["kpi"]}
if "chart" in checks["schedule"]:
    schedule = checks["schedule"]
    labels = {datetime.strptime(key, "%Y-%m").strftime("%b %Y"): values for key, values in expected["months"].items()}
    monthly = {row[0]: row[1:] for row in schedule["chart"]["monthly"]}
    result["monthly"] = {"match": monthly == labels, "actualMonths": len(monthly), "expectedMonths": len(labels),
                         "actualLast": next(reversed(monthly), None), "expectedLast": next(reversed(labels))}
    line_index = {"Cum. Plan": 0, "Cum. Forecast": 1, "Cum. Actual": 2}
    cumulative = schedule["chart"]["cumulative"]
    differences = [row for row in cumulative if expected["cumulative"][
        datetime.strptime(row[0], "%b %Y").strftime("%Y-%m")][line_index[row[1]]] != row[2]]
    result["cumulative"] = {"observations": len(cumulative), "mismatches": differences,
                            "endTotals": next(reversed(expected["cumulative"].values()))}
    result["lookahead"] = {
        n: summary([[r[0], iso(r[2]), int(r[3])] for r in actual["rows"]], expected["look"][n])
        for n, actual in schedule["look"].items()
    }
if "stages" in checks["overdue"]:
    result["overdue"] = {
        stage: summary([[r[1], iso(r[4]), int(r[6].split()[0])] for r in actual["rows"]], expected["overdue"][stage])
        for stage, actual in checks["overdue"]["stages"].items()
    }

result["csv"] = {}
for file in sorted(downloads.glob("*.csv")):
    raw = file.read_bytes()
    with file.open(encoding="utf-8-sig", newline="") as handle:
        heading, *rows = csv.reader(handle)
    item = {"hasBom": raw.startswith(b"\xef\xbb\xbf"), "heading": heading, "rows": len(rows),
            "first": rows[0] if rows else None, "last": rows[-1] if rows else None}
    result["csv"][file.stem] = item
    if file.stem == "lookExport":
        item["workbook"] = summary([[r[0], r[2], int(r[3])] for r in rows], expected["look"]["3"])
    if file.stem == "ovlExport":
        item["workbook"] = summary([[r[0], r[3], int(r[5])] for r in rows], expected["overdue"]["mr"])
    if file.stem == "vExport":
        v26 = [r[2] for r in rows if r[1] == "V-26"]
        result["validation"] = {"counts": dict(Counter(r[1] for r in rows)), "severity": dict(Counter(r[0] for r in rows)),
                                "v26Matches": set(v26) == set(expected["expectedV26Ids"]),
                                "v08Expected": expected["expectedV08"],
                                "severityByRule": {key: sorted({r[0] for r in rows if r[1] == key}) for key in {r[1] for r in rows}}}
    if file.stem == "benchExport":
        def ends(value):
            """Read numeric endpoints independently of the range separator."""
            return list(map(int, re.findall(r"\d+", value)))
        workbook = openpyxl.load_workbook(next((repo / "PPP").glob("*.xlsx")), data_only=True, read_only=True)
        items = [r for r in list(workbook["Benchmark"].values)[1:] if r[0]]
        result["benchmark"] = {"referenceRows": len(rows), "dayConversionsMatch": all(
            [weeks * 7 for weeks in ends(row[1])] == ends(row[2]) for row in rows),
            "worksheetRows": len(items), "worksheetMatches": len({r[0] for r in rows} & {r[0] for r in items})}
        workbook.close()

result["xlsx"] = {}
for file in sorted(downloads.glob("*.xlsx")):
    workbook = openpyxl.load_workbook(file, data_only=True, read_only=True)
    sheets = {}
    for sheet in workbook:
        rows = list(sheet.values)
        sheets[sheet.title] = {"heading": rows[0] if rows else [], "bodyRows": max(0, len(rows) - 1),
                               "first": rows[1] if len(rows) > 1 else []}
    result["xlsx"][file.stem] = {"sheetCount": len(sheets), "sheets": sheets}
    workbook.close()

result["images"] = {}
for file in sorted(downloads.glob("*.png")):
    raw = file.read_bytes()
    assert raw.startswith(bytes.fromhex("89504e470d0a1a0a")), file
    result["images"][file.name] = list(struct.unpack(">II", raw[16:24]))
result["print"] = {}
for file in sorted(downloads.glob("*.pdf")):
    raw = file.read_bytes()
    assert raw.startswith(b"%PDF-"), file
    result["print"][file.name] = len(re.findall(rb"/Type\s*/Page\b", raw))

pipeline = (repo / "PPP/src/pipeline.mjs").read_text(encoding="utf-8").splitlines()
plan = (repo / "PPP/PPP-Dashboard-Workplan.md").read_text(encoding="utf-8").splitlines()
validation = result.get("validation", {})
rule_trace = {}
for number in range(1, 27):
    code = f"V-{number:02d}"
    row = next(line.split("|")[1:-1] for line in plan if line.startswith(f"| {code} |"))
    source = [i for i, line in enumerate(pipeline, 1) if code in line and ("add(" in line or "code:" in line)]
    rule_trace[code] = {"workplanTrigger": row[4].strip(), "workplanSeverity": row[2].strip(),
                        "workplanMessage": row[5].strip(), "workbookQtoV": expected["rules"].get(code),
                        "pipelineLines": source, "baselineCount": validation.get("counts", {}).get(code, 0),
                        "observedSeverity": validation.get("severityByRule", {}).get(code, [])}
result["ruleTrace"] = rule_trace
result["workingHashes"] = {
    file.name: hashlib.sha256(file.read_bytes()).hexdigest()
    for file in [repo / "PPP/Procurement-Dashboard.html", next((repo / "PPP").glob("*.xlsx"))]
}
(evidence / "reconciliation.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
print(json.dumps({key: val for key, val in result.items() if key in [
    "kpiMatch", "monthly", "cumulative", "lookahead", "overdue", "validation", "benchmark", "print"]}))
