"""把標題字型縮成只有用到的字。用法：python3 scripts/font.py 字型.ttf
標題或課名改了字，就要重跑一次。需要 fonttools 和 brotli。"""
import re, subprocess, sys, pathlib
site = pathlib.Path(__file__).parent.parent / 'site'
js, html = (site/'lessons.js').read_text(), (site/'index.html').read_text()
t = ''.join(re.findall(r"title: '([^']*)'", js)) + js.split('window.PARTS = [')[1].split('];')[0]
t += ''.join(re.findall(r'<h1[^>]*>(.*?)</h1>|class="big">(.*?)<', html) and [a+b for a, b in re.findall(r'<h1[^>]*>(.*?)</h1>|class="big">(.*?)<', html)]) + 'Vibe coding 新手課'
chars = ''.join(sorted(set(t) | set(map(chr, range(32, 127)))))
subprocess.run([sys.executable, '-m', 'fontTools.subset', sys.argv[1], '--text=' + chars, '--flavor=woff2', '--layout-features=*', '--output-file=' + str(site/'fonts/sign.woff2')], check=True)
print(len(chars), '字')
