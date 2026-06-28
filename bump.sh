#!/bin/bash
# bump.sh — incrementa la versione della cache del service worker.
# Uso: ./bump.sh   (eseguilo in questa cartella prima di caricare su GitHub Pages
#                   quando vuoi forzare l'aggiornamento immediato per tutti.)
cd "$(dirname "$0")"
python3 - << 'PY'
import re, pathlib
sw = pathlib.Path('sw.js')
t = sw.read_text()
m = re.search(r'oservice-impaginatore-v(\d+)', t)
if not m:
    print('Errore: versione non trovata in sw.js'); raise SystemExit(1)
n = int(m.group(1)) + 1
sw.write_text(re.sub(r'oservice-impaginatore-v\d+', f'oservice-impaginatore-v{n}', t))
print(f'OK: service worker portato a v{n}. Ora carica i file su GitHub Pages.')
PY
