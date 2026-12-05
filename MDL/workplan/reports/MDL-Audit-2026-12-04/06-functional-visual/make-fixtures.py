import zipfile
from pathlib import Path

src = Path('MDL/TWRP C3B2 - Master Document List.xlsx')
out_dir = Path('MDL/workplan/reports/MDL-Audit-2026-12-04/06-functional-visual')

wrong_title = out_dir / 'variant-wrong-title.xlsx'
with zipfile.ZipFile(src, 'r') as zin, zipfile.ZipFile(wrong_title, 'w', zipfile.ZIP_DEFLATED) as zout:
    changed = []
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename.endswith('.xml'):
            text = data.decode('utf-8', errors='ignore')
            if 'Dashboard Title' in text:
                text = text.replace('Dashboard Title', 'Wrong Title')
                data = text.encode('utf-8')
                changed.append(item.filename)
        zout.writestr(item, data)
    print('wrong-title changed parts: ' + ', '.join(changed))

corrupt = out_dir / 'variant-corrupt.xlsx'
corrupt.write_bytes(b'not an xlsx fixture\n')
print('corrupt fixture bytes: ' + str(corrupt.stat().st_size))
