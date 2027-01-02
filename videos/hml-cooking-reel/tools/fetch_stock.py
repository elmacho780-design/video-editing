#!/usr/bin/env python3
"""Download the twelve stock clips listed in edit/clips.json into stock/ (kept out of git: the licences allow using the
clips in our videos, not passing the raw files on). Then cut the 48 board stills from them (in + 0.6, 1.6, 2.6, 3.5 s).
Run from the project folder: python3 tools/fetch_stock.py"""
import json, os, subprocess, urllib.request

os.makedirs('stock/stills', exist_ok=True)
for c in json.load(open('edit/clips.json')):
    f = os.path.join('stock', c['file'])
    if not os.path.exists(f):
        print('get', c['get'])
        urllib.request.urlretrieve(c['get'], f)
    for dt in (0.6, 1.6, 2.6, 3.5):
        o = f"stock/stills/{c['k']:02d}_{dt}.jpg"
        if not os.path.exists(o):
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(c['in'] + dt), '-i', f, '-frames:v', '1',
                            '-vf', 'scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720', '-q:v', '2', o], check=True)
print('ok')
