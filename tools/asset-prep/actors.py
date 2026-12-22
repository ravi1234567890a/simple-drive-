import json,base64,struct,sys
from playwright.sync_api import sync_playwright
Q='/dl2/trebeljahr_quaternius-showcase/public/glb/'
W=dict(walk='Walk',eat='Eating',run='Gallop'); D=lambda n:dict(walk=n+'_Walk',idle=n+'_Idle',run=n+'_Run'); M=dict(walk='Walk',idle='Idle')
P=dict(walk=1,idle=1)
A=[]
for f,n in (('modular_men/Casual','p_casual'),('modular_men/Worker','p_worker'),('modular_men/Adventurer','p_scout'),('modular_men/Spacesuit','p_pilot'),('modular_men/Farmer','p_farmer'),('modular_women/SciFi','p_tech'),('modular_women/Medieval','p_trader'),('modular_women/Casual','p_local'),('modular_women/Punk','p_punk')): A.append(dict(name=n,url=Q+f+'.glb',people=True,clips=P,tris=900))
for f in ('Alpaca','Deer','Stag','Fox','Wolf','Horse_White','Bull','Husky'): A.append(dict(name=f.lower(),url=Q+'animals_pack/'+f+'.glb',clips=W,tris=700))
for f,n in (('Apatosaurus','Apatosaurus'),('Parasaurolophus','Parasaurolophus'),('Triceratops','Triceratops'),('Stegosaurus','Stegosaurus')): A.append(dict(name=f.lower(),url=Q+'dinosaurs_pack/'+f+'.glb',clips=D(n),tris=1100))
for f in ('Mike','Leela'): A.append(dict(name='bot_'+f.lower(),url=Q+'mech_pack/'+f+'.glb',clips=M,tris=1500,errs=[0.03,0.1,0.4]))
A.append(dict(name='drone',url=Q+'cyberpunk_pack/Enemy_Flying.glb',clips=dict(idle='Idle'),tris=700))
A.append(dict(name='crab',url=Q+'cyberpunk_pack/Enemy_2Legs.glb',clips=dict(walk='Walk',idle='Idle'),tris=700))
A.append(dict(name='eagle',url='/dl2/zuujis-cc0_opengameart-quaternius-3d-art/animated-animales-low-poly/Animal Pack Vol.2 by @Quaternius/Animal Pack Vol.2 by @Quaternius/FBX/Eagle.fbx'.replace(' ','%20'),clips=dict(fly='fly'),tris=260))
hdr=[];blob=b''
open('/home/claude/view.html','w').write('<script src="/viewer_actors.js"></script>')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True); pg=b.new_page(); pg.on('pageerror',lambda e:print('ERR',e)); pg.goto('http://localhost:8765/view.html')
    for a in A:
        try: r=pg.evaluate('c=>bake(c)',a)
        except Exception as e: print(a['name'],'FAIL',str(e)[:300]); continue
        pos,col,idx=(base64.b64decode(r.pop(k)) for k in('pos','col','idx')); h={k:r[k] for k in('name','verts','tris','frames','clips','speed','m','len','wid')}
        h['m']=round(h['m'],5); h['off']=len(blob); blob+=pos+col+b'\0'*(-(len(pos)+len(col))%4)+idx+b'\0'*(-len(idx)%4)
        hdr.append(h); print(h['name'],r['before'],'->',h['tris'],'v',h['verts'],'speed',{k:round(v,2) for k,v in h['speed'].items()},'len %.2f'%h['len'],h['clips'])
    b.close()
j=json.dumps(hdr,separators=(',',':')).encode(); j+=b' '*(-(len(j)+4)%4); open('/home/claude/simple-drive-/assets/models/actors.bin','wb').write(struct.pack('<I',len(j))+j+blob); print(len(j)+len(blob))
