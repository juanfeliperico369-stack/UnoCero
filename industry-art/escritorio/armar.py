"""Uso: armar.py <carpeta con los zip de Electron> <index.html> <icono 512 png> <carpeta de salida> [edición]
Arma Windows, Linux y Mac sin instalar nada: abre el zip oficial de Electron, pone el juego adentro y vuelve a cerrar."""
import glob, json, os, re, shutil, stat, sys, zipfile
AQ = os.path.dirname(os.path.abspath(__file__))
zips, html, ico, sal = sys.argv[1:5]
ed = sys.argv[5] if len(sys.argv) > 5 else ''
V = '4.1.0'
os.makedirs(sal, exist_ok=True)
APP = {'package.json': json.dumps({'name': 'industry-art' + ('-completo' if ed else ''), 'productName': 'Industry Art', 'version': V, 'main': 'main.js', 'dlc': bool(ed), 'author': 'Industry Art'}).encode(),
       'main.js': open(os.path.join(AQ, 'main.js'), 'rb').read(), 'preload.js': open(os.path.join(AQ, 'preload.js'), 'rb').read(), 'index.html': open(html, 'rb').read(), 'icono.png': open(ico, 'rb').read()}
# Idiomas del navegador interno que hacen falta; los demás solo pesan
LOC = re.compile(r'locales/(es|es-419|en-US|fr|pt-BR|de|it|ru|zh-CN|ja|ko|tr)\.pak$')
for z in sorted(glob.glob(os.path.join(zips, 'electron-v*.zip'))):
    pl = re.search(r'(win32|linux|darwin)-(x64|arm64)', z)
    if not pl: continue
    so, arq = pl.groups()
    nom = {'win32': 'Windows', 'linux': 'Linux', 'darwin': 'Mac'}[so] + ('-AppleSilicon' if so == 'darwin' and arq == 'arm64' else '-Intel' if so == 'darwin' else '')
    raiz = 'Industry Art/'
    f = os.path.join(sal, f'IndustryArt-{V}{"-Completo" if ed else ""}-{nom}.zip')
    with zipfile.ZipFile(z) as a, zipfile.ZipFile(f, 'w', zipfile.ZIP_DEFLATED, compresslevel=9) as b:
        def mete(n, d, modo):
            i = zipfile.ZipInfo(raiz + n, (2026, 12, 25, 0, 0, 0))
            i.create_system, i.external_attr, i.compress_type = 3, modo << 16, zipfile.ZIP_DEFLATED
            b.writestr(i, d)
        for i in a.infolist():
            n, modo = i.filename, i.external_attr >> 16
            if i.is_dir() or 'default_app.asar' in n: continue
            if '/locales/' in '/' + n and so != 'darwin' and not LOC.search(n): continue
            d = a.read(i)
            if so == 'win32' and n == 'electron.exe': n = 'Industry Art.exe'
            elif so == 'linux' and n == 'electron': n = 'industry-art'
            elif so == 'darwin': n = n.replace('Electron.app/', 'Industry Art.app/', 1)
            mete(n, d, modo or (stat.S_IFREG | 0o644))
        res = 'Industry Art.app/Contents/Resources/app/' if so == 'darwin' else 'resources/app/'
        for n, d in APP.items(): mete(res + n, d, stat.S_IFREG | 0o644)
        mete('LEEME.txt', open(os.path.join(AQ, 'LEEME.txt'), 'rb').read(), stat.S_IFREG | 0o644)
    print(f, os.path.getsize(f) // 2**20, 'MB')
# El DLC «Moda y aparatos» para la edición Completa: en Steam y Epic es un contenido aparte que se instala en la misma carpeta
if ed:
    f = os.path.join(sal, f'IndustryArt-{V}-DLC-Moda-y-aparatos.zip')
    with zipfile.ZipFile(f, 'w', zipfile.ZIP_DEFLATED) as b:
        b.writestr('dlc/moda-tech.json', json.dumps({'id': 'moda-tech', 'v': 1, 'nombre': 'Industry Art: Moda & Tech'}, ensure_ascii=False))
        b.writestr('LEEME-DLC.txt', 'Windows y Linux: descomprime aqui, en la carpeta "Industry Art" (queda "Industry Art/dlc").\nMac: copia la carpeta "dlc" en ~/Library/Application Support/Industry Art/\n\nWindows and Linux: unzip into the "Industry Art" folder (you get "Industry Art/dlc").\nMac: copy the "dlc" folder to ~/Library/Application Support/Industry Art/\n')
    print(f)
