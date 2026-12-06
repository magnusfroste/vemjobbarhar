#!/usr/bin/env python3
"""Genererar röstfilerna för Hela ordet.
Plockar ut exakt de 50 repliker som appen säger ur public/data.js (via node),
låter Shipholms rösttjänst (omni) läsa in dem och skriver:
  public/ljud/h01.mp3 … h50.mp3, public/ljud/lines.js, public/ljud/ATTRIBUTION.txt
Kör: python3 tools_genljud.py
"""
import json, os, re, subprocess, sys, urllib.request

ENV = {}
for line in open('/opt/data/.env'):
    m = re.match(r'^([A-Z0-9_]+)=(.*)$', line.strip())
    if m:
        ENV[m.group(1)] = m.group(2).strip().strip('"').strip("'")
TOK = ENV['MCP_SHIPHOLM_API_KEY']
URL = 'https://api.shipholm.com/mcp'
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, 'public')


def rpc(payload, sid=None):
    h = {'Content-Type': 'application/json', 'Accept': 'application/json, text/event-stream',
         'Authorization': 'Bearer ' + TOK}
    if sid:
        h['Mcp-Session-Id'] = sid
    req = urllib.request.Request(URL, data=json.dumps(payload).encode(), headers=h, method='POST')
    with urllib.request.urlopen(req, timeout=180) as r:
        body = r.read().decode()
        return r.headers.get('Mcp-Session-Id'), body


# --- replikerna ur data.js, i samma ordning som appen talar ---
out = subprocess.run(['node', '-e', '''
const fs = require("fs");
const vm = require("vm");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync("public/data.js", "utf8"), sandbox);
const D = sandbox.window.VJH;
const talade = [];
D.nivaer.forEach(n => talade.push(n.tala));
D.rundor.forEach(r => talade.push(r.talaFraga, r.rattText, r.hint));
talade.push(D.FEL1, D.SLUT);
console.log(JSON.stringify(talade));
'''], cwd=HERE, capture_output=True, text=True, check=True)
texts = json.loads(out.stdout.strip().splitlines()[-1])
assert len(texts) == 50, 'förväntade 50 repliker, fick %d' % len(texts)
texts = list(dict.fromkeys(texts))  # identiska meningar delar en fil
print('repliker ur data.js:', len(texts))

sid, body = rpc({"jsonrpc": "2.0", "id": 1, "method": "initialize",
                 "params": {"protocolVersion": "2024-11-05", "capabilities": {},
                            "clientInfo": {"name": "hermes", "version": "1"}}})
print('session', bool(sid))
rpc({"jsonrpc": "2.0", "method": "notifications/initialized"}, sid)

lines = [{"id": "h%02d" % (i + 1), "text": t} for i, t in enumerate(texts)]
sid2, body = rpc({"jsonrpc": "2.0", "id": 2, "method": "tools/call",
                  "params": {"name": "speak", "arguments": {"lines": lines, "voice": "omni", "speed": 0.95}}}, sid)
data = None
for chunk in body.splitlines():
    if chunk.startswith('data:'):
        chunk = chunk[5:].strip()
    if not chunk:
        continue
    try:
        j = json.loads(chunk)
    except Exception:
        continue
    if 'result' in j:
        data = j['result']
if data is None:
    print(body[:2000]); sys.exit(1)
payload = None
for c in data.get('content', []):
    if c.get('type') == 'text':
        try:
            payload = json.loads(c['text'])
        except Exception:
            print(c['text'][:1500])
if payload is None:
    print(json.dumps(data)[:2000]); sys.exit(1)

out2 = payload.get('files') or payload.get('lines') or payload
print('keys', list(payload)[:8], 'n', len(out2) if isinstance(out2, list) else out2)
os.makedirs(os.path.join(PUB, 'ljud'), exist_ok=True)
mapping = {}
for item in out2:
    lid, url = item['id'], item['url']
    dest = os.path.join(PUB, 'ljud', '%s.mp3' % lid)
    urllib.request.urlretrieve(url, dest)
    mapping[texts[int(lid[1:]) - 1]] = lid
    print(lid, os.path.getsize(dest))
json.dump(mapping, open('/tmp/vemjobbarhar_map.json', 'w'), ensure_ascii=False)

with open(os.path.join(PUB, 'ljud', 'lines.js'), 'w', encoding='utf-8') as f:
    f.write('window.__ROST = ' + json.dumps(mapping, ensure_ascii=False, sort_keys=False) + ';\n')
ATT = open(os.path.join(PUB, 'ljud', 'ATTRIBUTION.txt'), encoding='utf-8').read()
with open(os.path.join(PUB, 'ljud', 'ATTRIBUTION.txt'), 'w', encoding='utf-8') as f:
    f.write(ATT)
print('mp3:', len(mapping))
