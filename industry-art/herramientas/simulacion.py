"""Arma la simulación de negocio y ganancias (xlsx con fórmulas vivas). Uso: simulacion.py <salida.xlsx>
Cambia una celda azul de «Supuestos» y todo se recalcula."""
import sys
from openpyxl import Workbook
from openpyxl.styles import Alignment, Border, Font, PatternFill, Side
from openpyxl.chart import LineChart, Reference
W = Workbook(); TIN, PAP, ENT = '1C1715', 'F4EDDA', '1F4FBF'
F = lambda c: PatternFill('solid', fgColor=c)
lin = Border(bottom=Side(style='thin', color='CFC6B0'))
def hoja(n, anchos):
    h = W.create_sheet(n); h.sheet_view.showGridLines = False
    for i, a in enumerate(anchos): h.column_dimensions['ABCDEFGHIJKLMNOP'[i]].width = a
    return h
def tit(h, t, sub):
    h['A1'] = t; h['A1'].font = Font(size=16, bold=True, color=TIN); h['A2'] = sub; h['A2'].font = Font(italic=True, color='6B5F57'); h.row_dimensions[1].height = 26
def cab(h, r, L):
    for i, x in enumerate(L, 1):
        c = h.cell(r, i, x); c.font = Font(bold=True, color='FFFFFF'); c.fill = F(TIN); c.alignment = Alignment(horizontal='left' if i == 1 else 'center', wrap_text=True, vertical='center')
def fila(h, r, L, fmt=None, neg=False, ent=False):
    for i, x in enumerate(L, 1):
        c = h.cell(r, i, x); c.border = lin; c.alignment = Alignment(wrap_text=True, vertical='center', horizontal='left' if i == 1 or i > 4 and h.title == 'Supuestos' else 'right')
        if fmt and 1 < i < 5 or fmt and h.title != 'Supuestos' and i > 1: c.number_format = fmt
        if neg: c.font = Font(bold=True); c.fill = F(PAP)
        if ent and 1 < i < 5: c.font = Font(color=ENT)
W.remove(W.active)
s = hoja('Supuestos', [46, 14, 14, 14, 78]); tit(s, 'Supuestos', 'Las celdas azules se pueden cambiar. «Propio» = estimación mía, sin fuente pública: es lo primero que hay que reemplazar con datos reales.')
P = '0.0#%'; N = '#,##0'; D = '"$"#,##0.00'
SUP = [
 ('MÓVIL · versión Normal (gratis)',),
 ('inst', 'Instalaciones en 12 meses (Android + iPhone)', 1000, 30000, 150000, N, 'Propio. Sin pauta, un juego nuevo suele quedarse en el primer escenario.'),
 ('niv', 'Niveles que sube un jugador promedio', 2, 5, 8, '0.0', 'Propio. Hay un anuncio por nivel, máximo 100 por jugador. La mayoría se va el primer día.'),
 ('fill', 'Anuncios que sí se llenan', .75, .85, .92, P, 'Propio.'),
 ('ecpm', 'Pago por mil anuncios de pantalla completa', 1.5, 3, 5, D, 'Android en Brasil: $2.15 (Statista, mar 2024). EE. UU.: cerca de $14 (Appodeal vía Adapty, fin de 2024). La mezcla depende del país.'),
 ('ctodo', 'Compran el juego completo', .002, .006, .012, P, 'Referencia: 1.5–3 % paga algo en juegos solo con compras (Game Growth Advisor, 2026). Aquí se usa menos por ser estudio pequeño.'),
 ('cpack', 'Compran una temporada o piezas sueltas', .004, .008, .015, P, 'Propio.'),
 ('gpack', 'Gasto promedio de quien compra piezas', 1.2, 1.6, 2.2, D, 'Propio. Las temporadas cuestan $0.99 y las piezas menos.'),
 ('cdon', 'Hacen un aporte voluntario', .0003, .0007, .0015, P, 'Propio.'),
 ('gdon', 'Aporte promedio', 2.5, 3, 4, D, 'Propio. Opciones en el juego: $1, $3, $5 y $10.'),
 ('ptodo', 'Precio del juego completo', 4.99, 4.99, 4.99, D, 'Decisión del autor (28-dic-2026).'),
 ('loc', 'Precio efectivo tras precios por país', .75, .75, .8, P, 'Propio.'),
 ('iva', 'Impuesto al consumo incluido en el precio', .12, .12, .12, P, 'Propio. En muchos países el IVA va dentro del precio.'),
 ('com', 'Comisión de Google y Apple', .15, .15, .15, P, 'Google: 10 % + 5 % de cobro en EE. UU., EEE y Reino Unido desde jun 2026; 15 % en el resto. Apple: 15 % con Small Business Program (hay que inscribirse).'),
 ('COMPUTADOR · versión de Pago',),
 ('steam', 'Copias en Steam en 12 meses', 40, 800, 5000, N, 'Propio. A $5, lo que decide es cuánta gente la guardó en su lista antes del lanzamiento.'),
 ('otras', 'Copias en las demás tiendas (Epic, GOG, Microsoft)', 4, 80, 600, N, 'Propio.'),
 ('ppc', 'Precio', 4.99, 4.99, 4.99, D, 'Decisión del autor (28-dic-2026).'),
 ('pef', 'Precio efectivo tras rebajas y precios por país', .72, .72, .75, P, 'Propio.'),
 ('ivap', 'Impuesto incluido', .10, .10, .10, P, 'Propio.'),
 ('ref', 'Reembolsos', .10, .10, .08, P, 'Mediana de 9.5 % en Steam (GameDiscoverCo).'),
 ('cst', 'Comisión de Steam', .30, .30, .30, P, 'Steamworks.'),
 ('cot', 'Comisión promedio de las demás', .12, .12, .12, P, 'Epic: 0 % en el primer millón por juego y año. Microsoft y Amazon varían: confirmar al firmar.'),
 ('usa', 'Parte de las ventas de Steam en EE. UU.', .30, .30, .30, P, 'Propio.'),
 ('ret', 'Retención de EE. UU. sobre esa parte', .30, .30, .30, P, 'Tarifa general de Steamworks sin tratado. Entiendo que Colombia no tiene tratado con EE. UU.: confirmar con contador.'),
 ('pdlc', 'Precio del DLC «Moda & Tech»', 1.99, 1.99, 1.99, D, 'Propuesta. En móvil y web llega gratis como actualización.'),
 ('adlc', 'Dueños del juego que compran el DLC', .03, .07, .14, P, 'Lo común es un dígito bajo; 7 % en Project Highrise: Las Vegas; 14 % de mediana en juegos de más de $1 M (howtomarketagame.com, 2026).'),
 ('WEB',),
 ('web', 'Visitas a la página en 12 meses', 1000, 20000, 120000, N, 'Propio.'),
 ('cweb', 'Visitas que donan', .0005, .001, .002, P, 'Propio.'),
 ('gweb', 'Donación promedio, ya sin comisión', 3, 4, 5, D, 'Propio.'),
 ('COSTOS DEL PRIMER AÑO',),
 ('ggoo', 'Cuenta de Google Play (una sola vez)', 25, 25, 25, D, 'Google.'),
 ('gapp', 'Cuenta de Apple (cada año)', 99, 99, 99, D, 'Apple.'),
 ('gste', 'Steam Direct (una vez; se recupera al vender $1,000)', 100, 100, 100, D, 'Steamworks.'),
 ('gepi', 'Epic (una vez por juego)', 100, 100, 100, D, 'Confirmar al publicar.'),
 ('gmic', 'Microsoft Store', 0, 0, 0, D, 'Registro gratis para personas y empresas (Windows Developer Blog, 2025 y 2026).'),
 ('gdom', 'Dominio y alojamiento', 15, 15, 40, D, 'Propio.'),
 ('gmar', 'Registro de marca en Colombia', 0, 300, 300, D, 'Aproximado. Confirmar la tarifa vigente de la SIC.'),
 ('gpub', 'Difusión, traducción revisada y pauta', 0, 400, 3000, D, 'Propio.'),
 ('trm', 'Pesos colombianos por dólar', 3480, 3480, 3480, N, 'Aproximada, fin de diciembre de 2026. Poner la TRM del día.'),
]
cab(s, 4, ['Supuesto', 'Pesimista', 'Base', 'Optimista', 'De dónde sale']); R = {}; r = 5
for x in SUP:
    if len(x) == 1:
        c = s.cell(r, 1, x[0]); c.font = Font(bold=True, color=TIN)
        for i in range(1, 6): s.cell(r, i).fill = F(PAP)
    else: R[x[0]] = r; fila(s, r, [x[1], *x[2:5], x[6]], x[5], ent=True)
    r += 1
s.freeze_panes = 'B5'
q = lambda k, c: f'Supuestos!{c}${R[k]}'
m = hoja('Cálculo', [52, 16, 16, 16]); tit(m, 'Cálculo de los primeros 12 meses', 'En dólares. Todo sale de Supuestos.')
cab(m, 4, ['', 'Pesimista', 'Base', 'Optimista']); M = {}; r = 5
def calc(k, n, f, fmt=D, neg=False):
    global r
    M[k] = r; fila(m, r, [n] + ['=' + f(c) for c in 'BCD'], fmt, neg); r += 1
def sec(t):
    global r
    c = m.cell(r, 1, t); c.font = Font(bold=True)
    for i in range(1, 5): m.cell(r, i).fill = F(PAP)
    r += 1
z = lambda k, c: f'{c}{M[k]}'
sec('MÓVIL')
calc('ver', 'Anuncios vistos', lambda c: f"{q('inst',c)}*{q('niv',c)}*{q('fill',c)}", N)
calc('ads', 'Ingreso por anuncios', lambda c: f"{z('ver',c)}*{q('ecpm',c)}/1000")
calc('nt', 'Jugadores que compran el juego completo', lambda c: f"{q('inst',c)}*{q('ctodo',c)}", N)
calc('vt', 'Neto por el juego completo', lambda c: f"{z('nt',c)}*{q('ptodo',c)}*{q('loc',c)}*(1-{q('iva',c)})*(1-{q('com',c)})")
calc('vp', 'Neto por temporadas y piezas', lambda c: f"{q('inst',c)}*{q('cpack',c)}*{q('gpack',c)}*{q('loc',c)}*(1-{q('iva',c)})*(1-{q('com',c)})")
calc('vd', 'Neto por aportes dentro del juego', lambda c: f"{q('inst',c)}*{q('cdon',c)}*{q('gdon',c)}*(1-{q('iva',c)})*(1-{q('com',c)})")
calc('mov', 'Total móvil', lambda c: f"{z('ads',c)}+{z('vt',c)}+{z('vp',c)}+{z('vd',c)}", D, True)
calc('arpu', 'Neto por instalación', lambda c: f"{z('mov',c)}/{q('inst',c)}", '"$"0.000')
sec('COMPUTADOR Y WEB')
calc('uni', 'Neto por copia en Steam', lambda c: f"{q('ppc',c)}*{q('pef',c)}*(1-{q('ivap',c)})*(1-{q('ref',c)})*(1-{q('cst',c)})*(1-{q('usa',c)}*{q('ret',c)})")
calc('ste', 'Steam', lambda c: f"{q('steam',c)}*{z('uni',c)}")
calc('otr', 'Otras tiendas', lambda c: f"{q('otras',c)}*{q('ppc',c)}*{q('pef',c)}*(1-{q('ivap',c)})*(1-{q('ref',c)})*(1-{q('cot',c)})")
calc('dl', 'DLC «Moda & Tech»', lambda c: f"({q('steam',c)}*{z('uni',c)}+{z('otr',c)})/{q('ppc',c)}*{q('pdlc',c)}*{q('adlc',c)}")
calc('dw', 'Donaciones en la página', lambda c: f"{q('web',c)}*{q('cweb',c)}*{q('gweb',c)}")
calc('pc', 'Total computador y web', lambda c: f"{z('ste',c)}+{z('otr',c)}+{z('dl',c)}+{z('dw',c)}", D, True)
sec('RESULTADO')
calc('ing', 'Ingreso neto de tiendas', lambda c: f"{z('mov',c)}+{z('pc',c)}", D, True)
calc('cos', 'Costos del primer año', lambda c: f"SUM(Supuestos!{c}{R['ggoo']}:{c}{R['gpub']})")
calc('gan', 'Ganancia antes de impuestos en Colombia', lambda c: f"{z('ing',c)}-{z('cos',c)}", D, True)
calc('cop', 'En pesos colombianos', lambda c: f"{z('gan',c)}*{q('trm',c)}", N)
calc('eq', 'Instalaciones para cubrir los costos solo con el móvil', lambda c: f"{z('cos',c)}/{z('arpu',c)}", N)
calc('eqs', 'Copias de Steam para recuperar los $100', lambda c: f"{q('gste',c)}/{z('uni',c)}", N)
m.freeze_panes = 'B5'
t = hoja('Mes a mes', [10, 14, 14, 14, 14, 14, 14, 14]); tit(t, 'Mes a mes', 'Reparto propio: fuerte al lanzar, caída y dos repuntes por actualización. Los costos se pagan en el mes 1.')
cab(t, 4, ['Mes', 'Curva', 'Ingreso pesimista', 'Ingreso base', 'Ingreso optimista', 'Acumulado pesimista', 'Acumulado base', 'Acumulado optimista'])
for i, x in enumerate([.20, .12, .08, .06, .10, .07, .05, .05, .09, .06, .05, .07]):
    r0 = 5 + i; fila(t, r0, [i + 1, x] + [f"=$B{r0}*'Cálculo'!{c}${M['ing']}" for c in 'BCD'] + [(f"={a}{r0}-'Cálculo'!{c}${M['cos']}" if i == 0 else f"={b}{r0-1}+{a}{r0}") for a, b, c in zip('CDE', 'FGH', 'BCD')], D)
    t.cell(r0, 2).number_format = '0%'; t.cell(r0, 2).font = Font(color=ENT)
fila(t, 17, ['Total', '=SUM(B5:B16)'] + [f'=SUM({c}5:{c}16)' for c in 'CDE'] + ['=F16', '=G16', '=H16'], D, True); t['B17'].number_format = '0%'
g = LineChart(); g.title = 'Ganancia acumulada (USD)'; g.height, g.width = 9, 22; g.add_data(Reference(t, min_col=6, max_col=8, min_row=4, max_row=16), titles_from_data=True); g.set_categories(Reference(t, min_col=1, min_row=5, max_row=16)); g.x_axis.delete = g.y_axis.delete = False
for a, c in zip(g.series, ['B3261E', '1C1715', '2F7D4F']): a.graphicalProperties.line.solidFill = c; a.smooth = False
t.add_chart(g, 'A19')
v = hoja('Qué mueve la aguja', [58, 18, 18]); tit(v, 'Qué mueve la aguja', 'Escenario base: cuánto cambia el ingreso anual si se duplica una sola cosa.')
cab(v, 4, ['Si se duplica…', 'Ingreso extra al año', 'Aumento'])
I = f"'Cálculo'!C{M['ing']}"
for i, (n, f) in enumerate([('Las instalaciones móviles', f"='Cálculo'!C{M['mov']}"), ('Los niveles que sube cada jugador (retención)', f"='Cálculo'!C{M['ads']}"), ('El pago por mil anuncios (mejores países)', f"='Cálculo'!C{M['ads']}"), ('Los que compran el juego completo', f"='Cálculo'!C{M['vt']}"), ('Los que compran temporadas o piezas', f"='Cálculo'!C{M['vp']}"), ('Las copias de Steam', f"='Cálculo'!C{M['ste']}"), ('Los que compran el DLC', f"='Cálculo'!C{M['dl']}"), ('Las donaciones de la página', f"='Cálculo'!C{M['dw']}")]):
    fila(v, 5 + i, [n, f, f'=B{5+i}/{I}'], D); v.cell(5 + i, 3).number_format = P
W.move_sheet('Cálculo', -1); W.move_sheet('Supuestos', 1); W.active = 0
for h in W: h.page_setup.orientation = 'landscape'; h.page_setup.fitToWidth = 1; h.page_setup.fitToHeight = 0; h.sheet_properties.pageSetUpPr.fitToPage = True
W.save(sys.argv[1])
