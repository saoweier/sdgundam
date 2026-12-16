from pathlib import Path
import json,collections,gzip,hashlib,sys
tmp=Path('test-visual')
root=Path('../OrbitRush-Private/dist')
out=root/'parts'
out.mkdir(exist_ok=True)
t=json.loads((tmp/'full-trace.json').read_text())
a=json.loads((tmp/'mobile-assets.json').read_text())
groups=t.pop('groups')
used=collections.defaultdict(list)
for group,keys in groups.items():
 for name in keys:used[name].append(group)
parts=collections.defaultdict(list)
for name,users in used.items():parts[tuple(sorted(users))].append(name)
buckets=collections.defaultdict(list)
for users,keys in parts.items():
 if len(users)>1 and sum(a[k][1] for k in keys)<17000:
  users=('shared',)
 buckets[users].extend(keys)
files={};urls=[];sizes=[]
for idx,keys in enumerate(buckets.values()):
 data=bytearray()
 for name in keys:
  key,size=a[name];files[name]=[idx,len(data),size]
  data+=(tmp/'mobile'/key).read_bytes()
 url=hashlib.sha256(data).hexdigest()[:18]+'.bin'
 urls.append(url)
 sizes.append(len(data))
 (out/url).write_bytes(data)
deps={group:sorted(set(files[f][0] for f in keys)) for group,keys in groups.items()}
t['fxTable']=[r for r in t['fxTable']if r.get('trace','').endswith(('0044.zfx','0047.zfx','0040.zfx'))or r.get('body','').endswith('1312.mod')]
t.update(files=files,urls=urls,sizes=sizes,deps=deps)
data=json.dumps(t,ensure_ascii=False,separators=(',',':')).encode()
(tmp/'mobile.json').write_bytes(data)
(root/'hangar.bin').write_bytes(gzip.compress(data,6,mtime=0))
base=set(i for group in t['names'][:3]+['map_0005'] for i in deps[group])
print(len(files),len(urls),sum(sizes),len(base),sum(sizes[i] for i in base),len(gzip.compress(data)))
print(t['names'][:4],len(t['names']),len(t['rows']))
print('extras',len([n for n in set(urls) if not (out/n).exists()]))
