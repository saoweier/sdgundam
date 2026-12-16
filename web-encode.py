from pathlib import Path
import io,struct,mmap,zlib,json,os,hashlib,sys,multiprocessing as mp,collections,time
os.environ['OPENBLAS_NUM_THREADS']='1'
import numpy as np, soundfile as sf
from PIL import Image
folder=Path('test-visual')
cache=folder/'mobile'
cache.mkdir(exist_ok=True)
def init():
 global entries,src
 entries=json.loads((folder/'full-index.json').read_text())
 with open('D:/CEM/GPackData.zpk','rb') as stream:src=mmap.mmap(stream.fileno(),0,access=mmap.ACCESS_READ)
def read(k):
 block,n=entries[k]; raw=bytearray()
 while len(raw)<n:
  i=block*520
  raw+=src[i+8:i+520]
  block=struct.unpack_from('<I',src,i)[0]
 raw=raw[:n]
 if raw[:8]==b'ZOAGZIP1': return bytearray(zlib.decompress(raw[12:],31))
 return raw
def tex(b):
 try:
  im=Image.open(io.BytesIO(b))
  if im.width*im.height>16000000:return b
  im=im.convert('RGBA')
  im.thumbnail((512,512),Image.Resampling.LANCZOS)
  out=io.BytesIO()
  im.save(out,'WEBP',quality=86,method=3)
  if len(out.getvalue())<len(b):return out.getvalue()
 except Exception:pass
 return b
def wav(b):
 if b[:4]!=b'RIFF':return b
 try:
  a,r=sf.read(io.BytesIO(b),dtype='float32')
  if a.ndim==2:a=a.mean(axis=1)
  o=io.BytesIO();sf.write(o,a,r,format='MP3',compression_level=.68)
  if len(o.getvalue())<len(b):return o.getvalue()
 except Exception:pass
 return b
def ani(b):
 if b[4]!=3:return b
 n=struct.unpack_from('<I',b,9)[0]
 pos=13+256*n
 for j in range(n):
  a,r,s=struct.unpack_from('<III',b,pos+168)
  b[pos:pos+168]=bytes(168)
  pos+=180
  for size,width,mult in ((a,4,128),(r,5,8192),(s,4,4096)):
   if size>1:
    d=np.frombuffer(b,dtype='<f4',count=width*size,offset=pos).reshape(size,width)[:,1:]
    d[:]=np.rint(d*mult)/mult
   pos+=size*width*4
 if pos!=len(b):raise ValueError('clip')
 return b
def model(b):
 mat,n,extra=struct.unpack_from('<III',b,9)
 p=25+256*(n+extra)+580*mat
 for j in range(n):
  mode=struct.unpack_from('<H',b,p)[0]
  p+=274
  if mode in (3,5):continue
  nv,nf,ng,_=struct.unpack_from('<IIII',b,p)
  p+=16
  if mode==257:p+=nv*24+nf*6;continue
  if mode!=513:raise ValueError('part')
  v=np.frombuffer(b,dtype='<f4',count=nv*8,offset=p).reshape(nv,8)
  q=np.array([128,128,128,512,512,512,4096,4096],dtype='float32')
  v[:]=np.rint(v*q)/q
  p+=nv*32+nf*6+ng*12
 return b
def convert(key):
 name=hashlib.sha1(key.encode()).hexdigest()[:16]
 file=cache/name
 if not file.exists():
  b=read(key)
  try:
   fn={'mod':model,'txr':tex,'ani':ani,'zsd':wav}.get(key.split('.')[-1])
   if fn:b=fn(b)
  except Exception as e:
   b=read(key)
   print('using original for',key,str(e)[:32],flush=True)
  file.write_bytes(zlib.compress(b,6,wbits=31))
 return key,name,file.stat().st_size
if __name__=='__main__':
 data=json.loads((folder/'full-trace.json').read_text())
 keys=list(dict.fromkeys(k for g in data['groups'].values() for k in g))
 n=len(keys)
 print(n,len(data['rows']),len(data['names']),len(data['groups']),flush=True)
 assert len(data['names'])==473
 assert all(k.split('.')[-1] in ['trn','ani','mod','txr','zsd','zfx'] for k in keys)
 results={};stats=collections.Counter()
 with mp.Pool(10,initializer=init) as pool:
  for k,name,size in pool.imap_unordered(convert,keys,chunksize=16):
   results[k]=[name,size]
   stats[k.split('.')[-1]]+=size
   if len(results)%3000==0:print(len(results),sum(stats.values())//1000000,flush=True)
 (folder/'mobile-assets.json').write_text(json.dumps(results))
 print(stats,sum(stats.values()),flush=True)

