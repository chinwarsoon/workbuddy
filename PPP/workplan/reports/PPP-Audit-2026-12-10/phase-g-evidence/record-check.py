# Revision 1.0 | 2026-12-11 | Codex | Inventory PPP and reconcile audit records.
from collections import Counter, defaultdict
from datetime import datetime
from pathlib import Path
import hashlib
import json
import re
import subprocess

out = Path(__file__).resolve().parent
repo = out.parents[4]
project = repo / "PPP"
start = datetime.now().astimezone().isoformat(timespec="seconds")


def git(*args):
    """Return Git path or reference search results."""
    proc = subprocess.run(["git", *args], cwd=repo, capture_output=True)
    if proc.returncode > 1:
        raise RuntimeError(proc.stderr.decode(errors="replace"))
    return proc.stdout.decode("utf-8")


def read(path):
    """Read a UTF-8 record, accepting a byte order mark."""
    return path.read_text(encoding="utf-8-sig")


tracked = set(git("ls-files", "-z", "--", "PPP").split("\0"))
ignored = set(git("ls-files", "--ignored", "--exclude-standard", "--others", "-z", "--", "PPP").split("\0"))
inventory = []
duplicates = defaultdict(list)
for file in sorted(project.rglob("*")):
    if not file.is_file() or out in file.parents:
        continue
    name = file.relative_to(repo).as_posix()
    state = "tracked" if name in tracked else "ignored" if name in ignored else "untracked"
    entry = {"path": name if not name.startswith("PPP/.workbuddy/") else "PPP/.workbuddy/(local file)",
             "bytes": file.stat().st_size, "git": state}
    if not name.startswith("PPP/.workbuddy/"):
        entry["sha256"] = hashlib.sha256(file.read_bytes()).hexdigest()
        duplicates[entry["sha256"]].append(name)
    inventory.append(entry)

targets = {
    "developerWorkplan": r"PPP-Dashboard-Workplan\.md",
    "html": r"Procurement-Dashboard\.html",
    "workbook": r"TWRP C3B2 - Procurement Package Plan\.xlsx",
    "source": r"PPP/src/|src/(xlsx-reader|pipeline|render)\.mjs",
    "buildAndAssets": r"PPP/build\.mjs|asset/logo\.jpg|embed_logo\.cjs|PPP/config/ui_help\.json",
    "retiredNote": r"codecheck\.md",
    "legacyArchive": r"PPP/arch/|PPP_Dashboard\.html|Procurement-Dashboard-workplan\.md|test_parser\.js|parse_excel\.py",
    "backup": r"\.backup/|20261201-155603|pre-header-fix\.bak|pre-markup-removal\.bak",
    "archiveSnapshots": r"PPP-Dashboard-Workplan_v1\.48|welcome-markup-css_pre-I103",
    "audit": r"PPP/test_output/phase-b|PPP-Audit-2026-12-10|PPP-Project-Audit-Workplan\.md",
}
references = {name: git("grep", "-ilE", pattern, "--", ".", ":(exclude)*.xlsx",
                        ":(exclude)PPP/.backup/**", ":(exclude)**/package-lock.json").splitlines()
              for name, pattern in targets.items()}

statuses = ["OPEN", "IN_PROGRESS", "DEFERRED", "DEFERRED_STUDY", "DEFERRED_REVIEW",
            "WONT_IMPLEMENT", "OPEN_PARTIAL", "APPROVED", "RESOLVED", "ALIGNED"]
issue_text = read(project / "log/issue_log.md")
status_pattern = r"\|\s*\x60(" + "|".join(statuses) + r")\x60\s*\|"
current, legacy = [], []
for line_number, line in enumerate(issue_text.splitlines(), 1):
    issue = re.match(r"^\|\s*(?:\*\*)?(I-\d+)(?:\*\*)?\s*\|", line)
    if not issue:
        continue
    status = re.search(status_pattern, line)
    row = {"id": issue[1], "line": line_number}
    if status:
        row.update(status=status[1], pipes=len(re.findall(r"(?<!\\)\|", line)),
                   updates=re.findall(r"\bU\d{3}\b", line), tests=re.findall(r"\bTL\d{3}\b", line))
        current.append(row)
    else:
        legacy.append(row)

counts = Counter(row["status"] for row in current)
ids = Counter(row["id"] for row in current + legacy)
numbers = {int(issue.split("-")[1]) for issue in ids}
logs = {prefix: re.findall(r"^\|\s*(" + prefix + r"\d+)\s*\|", read(project / "log" / file), re.M)
        for file, prefix in [("update_log.md", "U"), ("test_log.md", "TL")]}
audit_records = sorted(out.parent.glob("*.md")) + [project / "workplan/PPP-Project-Audit-Workplan.md"]
missing_links = {}
for path in audit_records:
    misses = [link for link in re.findall(r"\[[^\]\n]+\]\((<[^>]+>|[^)\n]+)\)", read(path))
              if not link.startswith(("#", "http")) and not (path.parent / link.strip("<>").split("#")[0]).exists()]
    if misses:
        missing_links[path.relative_to(repo).as_posix()] = misses

knowledge = json.loads(read(project / "knowledge.json"))
result = {
    "start": start, "finish": datetime.now().astimezone().isoformat(timespec="seconds"),
    "standardFolders": {name: (project / name).is_dir() for name in
                        ["archive", "config", "data", "output", "test", "ui", "engine", "log", "docs", "workplan"]},
    "topLevel": sorted(p.name for p in project.iterdir()), "inventory": inventory,
    "duplicateContent": [paths for paths in duplicates.values() if len(paths) > 1],
    "incomingTrackedReferences": references, "missingAuditLinkTargets": missing_links,
    "statusTotals": {key: counts[key] for key in statuses}, "canonicalCount": len(current), "legacyCount": len(legacy),
    "duplicateIssueIDs": {key: n for key, n in ids.items() if n > 1},
    "absentNumericIssueIDs": [i for i in range(min(numbers), max(numbers) + 1) if i not in numbers],
    "canonicalRowsWithOtherThanTenPipes": [r for r in current if r["pipes"] != 10],
    "closedRowsWithoutUpdateID": [r["id"] for r in current if r["status"] in ("RESOLVED", "ALIGNED") and not r["updates"]],
    "closedRowsWithoutTestID": [r["id"] for r in current if r["status"] in ("RESOLVED", "ALIGNED") and not r["tests"]],
    "unknownUpdateReferences": [(r["id"], v) for r in current for v in r["updates"] if v not in logs["U"]],
    "unknownTestReferences": [(r["id"], v) for r in current for v in r["tests"] if v not in logs["TL"]],
    "duplicateLogIDs": {key: [i for i, n in Counter(values).items() if n > 1] for key, values in logs.items()},
    "knowledge": {"instanceVersion": knowledge["version"], "projectVersion": knowledge["project_metadata"]["version"],
                  "fileRevision": knowledge["revision_history"][0]["version"],
                  "knownIssuesContainsI156": any("I-156" in str(row) for row in knowledge["known_issues"])},
}
(out / "inventory-and-records.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")
print(json.dumps({k: v for k, v in result.items() if k not in ("inventory", "incomingTrackedReferences", "duplicateContent")}))
