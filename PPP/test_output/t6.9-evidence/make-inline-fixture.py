"""Revision 1.0 | 2026-12-12 | Codex | Create the T6.9 inline-text workbook fixture."""
from pathlib import Path
from zipfile import ZipFile
import re
import sys

source = Path(sys.argv[1])
target = Path(__file__).with_name("inline-text.xlsx")
with ZipFile(source) as original, ZipFile(target, "w") as copy:
    for entry in original.infolist():
        data = original.read(entry)
        if entry.filename == "xl/worksheets/sheet3.xml":
            data, count = re.subn(
                rb'<c r="C2"[^>]*>.*?</c>',
                b'<c r="C2" t="inlineStr"><is><t>Supply &amp; installation &lt;Phase 2&gt;</t></is></c>',
                data,
                count=1,
            )
            assert count == 1
        copy.writestr(entry, data)
