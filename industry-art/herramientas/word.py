"""Pasa un documento .md a Word con tablas legibles. Uso: word.py <entrada.md> <salida.docx> (necesita pandoc y python-docx)"""
import subprocess, sys
from docx import Document
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
subprocess.run(['pandoc', sys.argv[1], '-o', sys.argv[2]], check=True)
d = Document(sys.argv[2])
for s in d.sections: s.left_margin = s.right_margin = Cm(2); s.top_margin = s.bottom_margin = Cm(1.8); s.page_width, s.page_height = Cm(21.59), Cm(27.94)
for st in d.styles:
    if st.type == 1 and st.name.startswith(('Heading', 'Title')): st.font.color.rgb = RGBColor(0x1c, 0x17, 0x15); st.font.name = 'Georgia'
def el(n, **k):
    e = OxmlElement('w:' + n)
    for a, v in k.items(): e.set(qn('w:' + a), v)
    return e
for t in d.tables:
    b = el('tblBorders')
    for k in ('top', 'bottom', 'insideH'): b.append(el(k, val='single', sz='6', color='B9AE95'))
    t._tbl.tblPr.append(b)
    for j, r in enumerate(t.rows):
        r._tr.get_or_add_trPr().append(el('cantSplit'))
        for c in r.cells:
            if j == 0: c._tc.get_or_add_tcPr().append(el('shd', val='clear', fill='F4EDDA'))
            for q in c.paragraphs:
                q.paragraph_format.space_after = q.paragraph_format.space_before = Pt(2)
                for x in q.runs: x.font.size = Pt(9); x.font.bold = True if j == 0 else x.font.bold
d.save(sys.argv[2])
