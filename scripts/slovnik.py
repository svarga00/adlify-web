"""Zloží slovník src/i18n/<jazyk>.json z dávok 'index|preklad' (jednotky podľa src/i18n/sk-units.json).
Jednotky bez prekladu v dávke, ktoré sú v zozname 'rovnake', ostávajú rovnaké ako v slovenčine.
Použitie: python3 scripts/slovnik.py cs /tmp/tr/cs0.txt [ďalšie dávky…]"""
import json, sys, re, os
lang = sys.argv[1]; u = json.load(open('src/i18n/sk-units.json'))
p = f'src/i18n/{lang}.json'; d = json.load(open(p)) if os.path.exists(p) else {}
bad = 0
for f in sys.argv[2:]:
    lines = [l for l in open(f, encoding='utf8').read().split('\n') if l.strip()]
    idx = [int(l.split('|', 1)[0]) for l in lines]; lo, hi = min(idx), max(idx)
    got = {}
    for l in lines:
        i, t = l.split('|', 1); i = int(i); got[i] = t
        tags = lambda s: sorted(re.findall(r'</?[a-z][^>]*>|\{\{s\d+\}\}', s))
        strip = lambda xs: [re.sub(r'placeholder="[^"]*"', '', x) for x in xs]
        if strip(tags(u[i])) != strip(tags(t)): bad += 1; print('ZNAČKY NESEDIA', i, u[i][:60], '=>', t[:60])
    for i in range(lo, hi + 1): d[u[i]] = got.get(i, u[i])
if len(sys.argv) > 7:  # všetkých šesť dávok: zvyšné jednotky ostávajú ako v slovenčine
    for x in u: d.setdefault(x, x)
json.dump(d, open(p, 'w'), ensure_ascii=False, indent=0)
print(lang, 'jednotiek v slovníku', len(d), 'z', len(u), 'chýb značiek', bad)
