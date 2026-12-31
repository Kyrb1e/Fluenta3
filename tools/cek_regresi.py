#!/usr/bin/env python3
"""Tes regresi di browser. Perlu: pip install playwright && playwright install chromium.
Jalankan dari folder aplikasi: python3 tools/cek_regresi.py (keluar 1 bila ada masalah)."""
import pathlib, re, sys
from playwright.sync_api import sync_playwright

URL = (pathlib.Path(__file__).resolve().parent.parent / 'index.html').as_uri()
# Aturan antarmuka: tanpa emoji, segitiga, atau tanda lebih-besar sebagai penanda.
SIMBOL = re.compile('[\u25b2-\u25c5\u2192\u25b6\u203a\u00bb\U0001F300-\U0001FAFF\u2600-\u27bf]')
masalah = []

with sync_playwright() as p:
    g = p.chromium.launch().new_page(viewport={'width': 360, 'height': 740})
    di = ['muat']
    g.on('pageerror', lambda e: masalah.append(f'{di[0]}: {e}'))
    g.on('dialog', lambda d: d.dismiss())
    g.goto(URL)
    g.wait_for_function("document.getElementById('main').textContent!=='Memuat\u2026'")
    views = g.evaluate("Object.keys(V).filter(v=>v!=='pick')")
    for l in ['en', 'de', 'ar']:
        g.evaluate(f"choose('{l}')")
        if g.get_by_text('Lewati').count():
            g.get_by_text('Lewati').click()
        for v in views:
            di[0] = f'{l}/{v}'
            try:
                g.evaluate("v=>{cur=rules()[0];qi=0;go(v)}", v)
                g.wait_for_timeout(60)
                teks = g.inner_text('#main')
                if len(teks.strip()) < 3:
                    masalah.append(f'{di[0]}: halaman kosong')
                if re.search(r'\bundefined\b|\bNaN\b|\[object ', teks):
                    masalah.append(f'{di[0]}: teks rusak (undefined/NaN/object)')
                s = SIMBOL.search(teks)
                if s:
                    masalah.append(f'{di[0]}: simbol terlarang U+{ord(s[0]):04X}')
                lebar = g.evaluate("document.documentElement.scrollWidth-innerWidth")
                if lebar > 1:
                    masalah.append(f'{di[0]}: melebar {lebar}px di layar 360px')
            except Exception as e:
                masalah.append(f'{di[0]}: {str(e).splitlines()[0]}')
    di[0] = 'simpan'
    g.evaluate("choose('en');S.log.push({r:rules()[0][0],ok:true,t:Date.now()});save()")
    n = g.evaluate("S.log.length")
    g.wait_for_timeout(300)
    g.reload()
    g.wait_for_timeout(1500)
    if g.evaluate("S.log.length") != n:
        masalah.append('simpan: data hilang setelah muat ulang')
    print(f'Halaman diperiksa: {len(views)} x 3 bahasa.')

print('\n'.join(masalah) if masalah else 'Regresi: tidak ada masalah.')
sys.exit(1 if masalah else 0)
