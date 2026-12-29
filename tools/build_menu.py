#!/usr/bin/env python3
"""Régénère le menu (en-tête) et les colonnes du pied de page de toutes les pages
à partir de tools/menu.json. Ne touche à rien d'autre dans les pages.

Essai (n'écrit rien) :  python tools/build_menu.py
Appliquer :             python tools/build_menu.py --write
Autre dossier :         python tools/build_menu.py --write chemin/du/site
"""
import json, os, re, sys

args = [a for a in sys.argv[1:] if not a.startswith('--')]
WRITE = '--write' in sys.argv
ROOT = os.path.abspath(args[0] if args else '.')
HERE = os.path.dirname(os.path.abspath(__file__))
CFG = json.load(open(os.path.join(HERE, 'menu.json'), encoding='utf-8'))
SKIP = {'assets', 'tools', 'node_modules', '_site'}
HEAD = re.compile(r'<header class="site-header">.*?</header>', re.S)
FOOT = re.compile(r'<div class="wrap foot-grid">.*?(?=<div class="wrap foot-end">)', re.S)


def pages():
    for dp, dn, fn in os.walk(ROOT):
        dn[:] = [d for d in dn if d not in SKIP and not d.startswith('.')]
        for f in sorted(fn):
            if f.endswith('.html'):
                yield os.path.join(dp, f)


def blocks(path):
    rel = os.path.relpath(os.path.dirname(path), ROOT).replace(os.sep, '/')
    parts = [] if rel == '.' else rel.split('/')
    lang = 'fr' if parts[:1] == ['fr'] else 'en'
    inner = parts[1:] if lang == 'fr' else parts
    up, L = '../' * len(parts), '../' * len(inner)
    here = '/'.join(inner) + ('/' if inner else '')
    c = CFG[lang]
    nav = f'<li><a class="top-link" href="{L or "./"}">{c["home"]}</a></li>'
    foot = ''
    # La rubrique active est celle dont le chemin correspondant est le plus précis.
    found = [(len(m), n) for n, it in enumerate(c['items']) for m in [it['path']] + it.get('match', []) if here.startswith(m)]
    current = max(found)[1] if found else None
    for i, it in enumerate(c['items']):
        act = ' active' if i == current else ''
        if not it['children']:
            cls = ' class="active"' if act else ''
            nav += f'<li{cls}><a class="top-link" href="{L}{it["path"]}">{it["label"]}</a></li>'
            continue
        kids = ''.join(f'<li><a href="{L}{k["path"]}">{k["label"]}</a></li>' for k in it['children'])
        nav += (f'<li class="has-sub{act}"><a class="top-link" href="{L}{it["path"]}">{it["label"]}</a>'
                f'<button type="button" class="sub-toggle" aria-expanded="false" aria-controls="sub{i}" '
                f'aria-label="{c["sub_label"]}{it["label"]}"></button><ul class="sub" id="sub{i}">{kids}</ul></li>')
        foot += f'<div><h2><a href="{L}{it["path"]}">{it["label"]}</a></h2><ul>{kids}</ul></div>'
    nav += f'<li><a class="top-link" href="{L}{c["contact"]["path"]}">{c["contact"]["label"]}</a></li>'

    def counterpart(target):
        if target == lang:
            return ('fr/' if lang == 'fr' else '') + here
        other = ('fr/' if target == 'fr' else '') + here
        ok = os.path.exists(os.path.join(ROOT, other, os.path.basename(path)))
        return other + (os.path.basename(path) if ok and os.path.basename(path) != 'index.html' else '') if ok else ('fr/' if target == 'fr' else 'learning/#toolkit' if here.startswith('learning/toolbox/') else '')
    h = lambda p: (up + p) or './'
    cur = lambda t: ' aria-current="true"' if t == lang else ''
    header = (f'<header class="site-header">\n<div class="bar">\n<a class="brand" href="{L or "./"}">Dr. F. N. MBODJI</a>\n'
              f'<button type="button" class="menu" aria-expanded="false" aria-controls="nav">Menu</button>\n'
              f'<nav id="nav" aria-label="{c["nav_label"]}"><ul class="main-menu">{nav}</ul></nav>\n'
              f'<div class="lang" role="group" aria-label="{c["lang_label"]}">'
              f'<a data-lang href="{h(counterpart("fr"))}" lang="fr" hreflang="fr" aria-label="FR – Français"{cur("fr")}>FR</a>'
              f'<a data-lang href="{h(counterpart("en"))}" lang="en" hreflang="en" aria-label="EN – English"{cur("en")}>EN</a></div>\n'
              f'</div>\n</header>')
    return header, f'<div class="wrap foot-grid">{foot}</div>\n'


changed, skipped = [], []
for p in pages():
    text = open(p, encoding='utf-8').read()
    if not HEAD.search(text) or not FOOT.search(text):
        skipped.append(os.path.relpath(p, ROOT)); continue
    header, grid = blocks(p)
    new = FOOT.sub(lambda m: grid, HEAD.sub(lambda m: header, text, 1), 1)
    if new != text:
        changed.append(os.path.relpath(p, ROOT))
        if WRITE:
            open(p, 'w', encoding='utf-8').write(new)
print(('MODIFIÉES' if WRITE else 'À MODIFIER (essai, rien n’est écrit)') + f' : {len(changed)}')
for c in changed: print('  ', c)
if skipped:
    print(f'IGNORÉES (pas d’en-tête ou de pied de page standard) : {len(skipped)}')
    for s in skipped: print('  ', s)