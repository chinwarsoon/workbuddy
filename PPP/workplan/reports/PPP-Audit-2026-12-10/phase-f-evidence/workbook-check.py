# Revision 1.0 | 2026-12-11 | Codex | Independent PPP workbook counts and test fixtures.
# Revision 1.1 | 2026-12-11 | Codex | Preserve workbook ZIP structure for browser fixtures.
from calendar import monthrange
from collections import Counter
from copy import copy
from datetime import date, datetime, timedelta
from itertools import accumulate
from pathlib import Path
import hashlib
import json
import math
import re
from zipfile import ZipFile
import openpyxl
from openpyxl.utils.cell import column_index_from_string
from openpyxl.utils.datetime import to_excel

evidence = Path(__file__).resolve().parent
repo = evidence.parents[4]
source = repo / "PPP/TWRP C3B2 - Procurement Package Plan.xlsx"
workbook = openpyxl.load_workbook(source, data_only=True, read_only=True)
as_of = date(2026, 12, 11)
stages = dict(mr="MR", po="PO", vd="VD Approval", fat="FAT", ros="ROS")


def add_months(day, count):
    """Return the same calendar day in the requested month when it exists."""
    year, month = divmod(day.year * 12 + day.month - 1 + count, 12)
    return date(year, month + 1, min(day.day, monthrange(year, month + 1)[1]))


code = list(workbook["Code"].values)
values = {r[0]: r[1] for r in code[1:] if r[0]}
fields = {
    label: column_index_from_string(value.removeprefix("Column-")) - 1
    for label, value in values.items() if isinstance(value, str) and value.startswith("Column-")
}
rows = [
    {field: row[index] for field, index in fields.items()}
    for row in list(workbook["PPP"].values)[values["Header Row"]:values["List End Row"]]
    if row[fields["Package Title"]]
]


def as_date(value):
    """Return a calendar date from a typed Excel date cell."""
    return value.date() if isinstance(value, datetime) else None


def stage_date(row, stage, kind):
    """Read the contracted plan, forecast or actual date."""
    return as_date(row[f"{stage} {kind} Date"])


def overdue(stage):
    """Return overdue package records from plan dates and missing actual dates."""
    return sorted([
        [r["Package Title"], plan.isoformat(), (as_of - plan).days]
        for r in rows if (plan := stage_date(r, stage, "Plan"))
        and plan < as_of and not stage_date(r, stage, "Actual")
    ], key=lambda r: r[1])


def lookahead(months):
    """Return packages due in the inclusive look-ahead window."""
    last = add_months(as_of, months)
    return sorted([
        [r["Package Title"], plan.isoformat(), (plan - as_of).days]
        for r in rows if (plan := stage_date(r, "PO", "Plan"))
        and as_of <= plan <= last and not stage_date(r, "PO", "Actual")
    ], key=lambda r: r[1])


status = Counter(r["Package Status"] for r in rows if r["Package Status"])
issued = sum(bool(stage_date(r, "PO", "Actual")) for r in rows)
delivered = sum(n for k, n in status.items() if "delivered" in k.lower() or "receive inspection" in k.lower())
lead = sum(isinstance(r["Estimate Lead Time"], (int, float)) for r in rows)
engineers = sum(bool(str(r["Design Engineer"] or "").strip()) for r in rows)
started = status.total() - status["Not Start"]
percent = lambda n, total: f"{math.floor(n * 100 / total + .5)}%"
series = [Counter() for _ in range(3)]
raw_dates = []
for row in rows:
    plan, forecast, actual = (stage_date(row, "PO", k) for k in ("Plan", "Forecast", "Actual"))
    raw_dates.extend(d for d in (plan, forecast, actual) if d)
    for counter, d in zip(series, (plan, forecast or plan, actual)):
        if d:
            counter[d.strftime("%Y-%m")] += 1
start = min(as_date(values["Project Start Date"]), min(raw_dates)).replace(day=1)
end = max(as_date(values["Project Start Date"]).replace(day=1), add_months(max(raw_dates).replace(day=1), 1))
months = []
while start <= end:
    months.append(start.strftime("%Y-%m"))
    start = add_months(start, 1)
monthly = [[counter[m] for m in months] for counter in series]
rule_rows = {r[16]: list(r[17:22]) for r in code[1:] if re.fullmatch(r"V-\d{2}", str(r[16]))}
v08 = sum(
    bool(a and b and a > b)
    for r in rows
    for a, b in zip(
        [stage_date(r, s, "Plan") for s in list(stages.values())[:-1]],
        [stage_date(r, s, "Plan") for s in list(stages.values())[1:]],
    )
)
v26 = [r["Package No."] for r in rows if stage_date(r, "PO", "Actual") and not r["PO Number"]]
result = {
    "asOf": as_of.isoformat(),
    "workbookSha256": hashlib.sha256(source.read_bytes()).hexdigest(),
    "codeRowRange": [values["Header Row"], values["List End Row"]],
    "counts": {"packages": len(rows), "started": started, "withStatus": status.total(), "issued": issued,
               "delivered": delivered, "lead": lead, "engineers": engineers},
    "kpi": [str(len(rows)), percent(started, status.total()), str(issued), percent(delivered, len(rows)),
            f"{lead}/{len(rows)}", f"{engineers}/{len(rows)}"],
    "status": dict(status),
    "categoryCounts": dict(Counter(str(r["Item Category"]) for r in rows)),
    "sample": {key: rows[0][key] for key in ("Package Title", "Package No.", "Discipline")},
    "months": dict(zip(months, zip(*monthly))),
    "cumulative": dict(zip(months, zip(*[list(accumulate(s)) for s in monthly]))),
    "look": {n: lookahead(n) for n in [1, 2, 3, 4, 6]},
    "overdue": {key: overdue(label) for key, label in stages.items()},
    "rules": rule_rows,
    "expectedV08": v08,
    "expectedV26Ids": v26,
    "benchmarkWorkbookRows": workbook["Benchmark"].max_row - 1,
}
(evidence / "workbook-results.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
workbook.close()

def replace_cell(xml, address, markup):
    """Replace one cell while preserving the surrounding Excel XML."""
    rule = rf'<c\b[^>]*?\br="{address}"[^>]*?(?:/>|>[\s\S]*?</c>)'
    updated, count = re.subn(rule, lambda _: markup, xml)
    assert count == 1, address
    return updated


with ZipFile(source) as original:
    book_xml = original.read("xl/workbook.xml").decode()
    sheet_xml = original.read("xl/worksheets/sheet3.xml").decode()
    without_code, count = re.subn(r'<sheet\b[^>]*\bname="Code"[^>]*/>', "", book_xml)
    assert count == 1
    without_titles = re.sub(r'<c\b[^>]*?\br="C(?:[2-9]|[1-9]\d+)"[^>]*?(?:/>|>[\s\S]*?</c>)', "", sheet_xml)
    end = add_months(as_of, 3)
    boundary = sheet_xml
    for row, value in enumerate([as_of - timedelta(days=1), as_of, end, end + timedelta(days=1)], 2):
        serial = int(to_excel(value))
        boundary = replace_cell(boundary, f"U{row}", f'<c r="U{row}" s="34"><v>{serial}</v></c>')
        boundary = replace_cell(boundary, f"W{row}", f'<c r="W{row}" s="20"/>')
    boundary = replace_cell(boundary, "V2", '<c r="V2" s="20" t="e"><f>NA()</f><v>#N/A</v></c>')
    for variant, member, xml in [
        ("missing-code", "xl/workbook.xml", without_code),
        ("empty-packages", "xl/worksheets/sheet3.xml", without_titles),
        ("date-boundaries", "xl/worksheets/sheet3.xml", boundary),
    ]:
        with ZipFile(evidence / f"{variant}.xlsx", "w") as fixture:
            for entry in original.infolist():
                fixture.writestr(copy(entry), xml.encode() if entry.filename == member else original.read(entry))
print(json.dumps({k: result[k] for k in ("asOf", "kpi", "expectedV08", "benchmarkWorkbookRows")}))
