"""Revision 1.0 | 2026-12-12 | Codex | Generate a synthetic PPP performance register."""
from argparse import ArgumentParser
from datetime import date, timedelta
from io import BytesIO
from pathlib import Path
from xml.sax.saxutils import quoteattr
from zipfile import ZipFile
from xml.etree import ElementTree

from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter


def style_register(sheet):
    """Set the header style, column widths, frozen panes and filter range."""
    sheet.freeze_panes = "F2"
    sheet.auto_filter.ref = sheet.dimensions
    sheet.row_dimensions[1].height = 42
    widths = {1: 8, 2: 27, 3: 42, 4: 18, 5: 30, 8: 37, 9: 28, 12: 43}
    for cell in sheet[1]:
        cell.fill = PatternFill("solid", fgColor="17365D")
        cell.font = Font(color="FFFFFF", bold=True)
        cell.alignment = Alignment(vertical="center", wrap_text=True)
        sheet.column_dimensions[get_column_letter(cell.column)].width = widths.get(cell.column, 17)


def save_for_ppp(workbook, target):
    """Write XLSX with the relationship attribute order supported by the PPP reader."""
    buffer = BytesIO()
    workbook.save(buffer)
    with ZipFile(buffer) as source, ZipFile(target, "w") as result:
        for entry in source.infolist():
            data = source.read(entry)
            if entry.filename == "xl/_rels/workbook.xml.rels":
                root = ElementTree.fromstring(data)
                namespace = "http://schemas.openxmlformats.org/package/2006/relationships"
                rows = "".join(
                    "<Relationship Id=" + quoteattr(item.attrib["Id"])
                    + " Target=" + quoteattr(item.attrib["Target"])
                    + " Type=" + quoteattr(item.attrib["Type"]) + "/>"
                    for item in root
                )
                data = ('<Relationships xmlns="' + namespace + '">' + rows + '</Relationships>').encode()
            result.writestr(entry, data)


def generate(template, target, count):
    """Generate contract-compatible synthetic rows using a fixed reporting date."""
    with_template = load_workbook(template, read_only=True, data_only=True)
    codes = list(with_template["Code"].values)
    header = next(with_template["PPP"].values)
    with_template.close()

    report_date = date(2026, 12, 12)
    replacements = {
        "Project Title": "Mock EPC Procurement Performance Register",
        "Project Code": "MOCK-PPP-PERF",
        "Client": "Synthetic Client",
        "Consultant": "Synthetic Consultant",
        "Project Start Date": date(2026, 1, 1),
        "List End Row": count + 1,
    }
    workbook = Workbook()
    workbook.properties.title = "Mock PPP Register for T6.10"
    workbook.properties.creator = "Codex"
    workbook.properties.version = "1.0"
    workbook.properties.description = "2026-12-12 | Synthetic procurement packages for performance testing."
    code_sheet = workbook.active
    code_sheet.title = "Code"
    for row in codes:
        values = list(row)
        if values[0] in replacements:
            values[1] = replacements[values[0]]
        code_sheet.append(values)

    categories = [row[14] for row in codes[1:] if row[14]][:8]
    disciplines = [row[5] for row in codes[1:] if row[5]][:8]
    criticalities = [row[8] for row in codes[1:] if row[8]]
    statuses = {row[10]: row[11] for row in codes[1:] if row[10] and row[11]}
    stage_statuses = ["NS", "MR", "PO", "FAB", "FAT", "RI"]
    register = workbook.create_sheet("PPP")
    register.append(header)
    for number in range(1, count + 1):
        category = categories[(number - 1) % len(categories)]
        discipline = disciplines[(number * 7 + number // 11) % len(disciplines)]
        po_plan = report_date + timedelta(days=(number * 37) % 451 - 260)
        dates = [po_plan + timedelta(days=offset) for offset in (-35, 0, 26, 90, 124)]
        forecasts = [plan + timedelta(days=(number % 13) - 3) for plan in dates] if number % 3 else [None] * 5
        last_actual = (number // 3) % 6
        actuals = [plan + timedelta(days=number % 9) if stage < last_actual and plan + timedelta(days=number % 9) <= report_date else None
                   for stage, plan in enumerate(dates)]
        issued = actuals[1] is not None
        po_number = f"MOCK-PO-{number:05d}" if issued and number % 2 else None
        record = [
            number, discipline, f"Mock {category} {number:05d}", f"MOCK-MR-{number:05d}", category,
            f"Area {number % 20 + 1:02d}", f"MOCK-EQ-{number:05d}",
            "Synthetic data for performance testing", criticalities[number % len(criticalities)],
            number % 32 + 1, 35 + (number * 13) % 410,
            statuses[stage_statuses[sum(day is not None for day in actuals)]],
            po_number, f"Mock Vendor {number % 67 + 1:02d}", f"Mock Engineer {number % 29 + 1:02d}",
            f"Mock Buyer {number % 13 + 1:02d}", f"Mock Project Engineer {number % 17 + 1:02d}",
        ]
        record.extend(value for stage in zip(dates, forecasts, actuals) for value in stage)
        register.append(record)
    workbook.active = 1
    style_register(register)
    save_for_ppp(workbook, target)


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("template", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--rows", type=int, default=2000)
    args = parser.parse_args()
    if not 1 <= args.rows <= 1_048_575:
        parser.error("--rows must fit between 1 and 1,048,575")
    generate(args.template, args.output, args.rows)
