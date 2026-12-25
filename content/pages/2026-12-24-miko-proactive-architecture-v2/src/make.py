import sys, re, pathlib
B = pathlib.Path('/tmp/bunny/build')
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
html = src.read_text()
css = (B/'base.css').read_text() + (B/'svg.css').read_text()
html = html.replace('/*CSS*/', css)
def sub(m):
    return (B/'svg'/(m.group(1)+'.svg')).read_text()
html = re.sub(r'\{\{svg:([\w-]+)\}\}', sub, html)
missing = re.findall(r'\{\{[^}]+\}\}', html)
assert not missing, missing
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(html)
print(out, len(html))
