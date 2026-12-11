# Revision 1.0 | 2026-12-11 | Codex | Prepare an isolated PPP workbook with over 200 validation issues.
from pathlib import Path
from zipfile import ZipFile
from copy import copy
import re

source = Path("PPP/TWRP C3B2 - Procurement Package Plan.xlsx")
output = Path("PPP/test_output/batch-1/pagination.xlsx")
with ZipFile(source) as workbook:
    sheet = "xl/worksheets/sheet3.xml"
    xml = workbook.read(sheet).decode()
    # Future dates in two Actual fields raise more than 200 data issues.
    def actual(match):
        return f'<c r="{match[1]}" s="34"><v>46400</v></c>'
    xml, replaced = re.subn(r'<c\b[^>]*?\br="((?:T|W)(?:[2-9]|[1-9]\d{1,2}))"[^>]*?(?:/>|>[\s\S]*?</c>)', actual, xml)
    assert replaced > 200, replaced
    with ZipFile(output, "w") as fixture:
        for entry in workbook.infolist():
            fixture.writestr(copy(entry), xml.encode() if entry.filename == sheet else workbook.read(entry))
