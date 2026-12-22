import base64,io,json,os,sys,numpy as np,cv2
from PIL import Image
from playwright.sync_api import sync_playwright
N='/dl2/zuujis-cc0_polyhaven-models-nature'
# key: (pack, model, [children] or None=whole, views, px height)
L={'fir_a':('-2','fir_tree_01',[0],3,1024),'fir_b':('-2','fir_tree_01',[1],3,1024),
'firsap_a':('','fir_sapling_medium',[0],3,640),'firsap_b':('','fir_sapling_medium',[1],3,512),
'island_a':('-2','island_tree_01',None,3,900),'island_b':('-2','island_tree_02',None,3,720),
'jacaranda':('-3','jacaranda_tree',None,3,900),'treesmall':('-5','tree_small_02',None,3,900),
'quiver_a':('-5','quiver_tree_01',None,3,900),'quiver_b':('-5','quiver_tree_02',None,3,800),
'searsia_a':('-5','searsia_burchellii',[0],2,360),'searsia_b':('-5','searsia_burchellii',[2],2,360),
'lucida':('-5','searsia_lucida',[-1],2,400),'rooibos':('-5','wild_rooibos_bush',[-1],2,300),
'fern_a':('','fern_02',[0],2,256),'fern_b':('','fern_02',[1],2,256),
'shrub_a':('-5','shrub_03',[0],2,256),'shrub_b':('-5','shrub_03',[2],2,256),
'grass_a':('-2','grass_medium_01',[2],2,192),'grass_b':('-2','grass_medium_01',[7],2,192),
'dryg_a':('-2','grass_medium_02',[0],2,192),'dryg_b':('-2','grass_medium_02',[2],2,192),
'flower':('-2','flower_gazania',[1],2,192),'succulent':('','cheiridopsis_succulent',[0],2,192),'branch':('','dry_branches_medium_01',[0],2,256)}
only=sys.argv[1:] ; out='/home/claude/bake/veg'; os.makedirs(out,exist_ok=True)
with sync_playwright() as p:
    for k,(pk,m,ch,v,H) in L.items():
        if only and k not in only: continue
        if not only and os.path.exists(f'{out}/{k}.json'): continue
        b=p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--js-flags=--max-old-space-size=8000'])
        try:
            pg=b.new_page();pg.set_default_timeout(240000);pg.goto('http://localhost:8765/bake/veg.html')
            names=pg.evaluate("u=>loadG(u)",f'{N}{pk}/{m}/1k/{m}_1k.gltf')
            i=0 if ch is None else ch[0]%len(names); ims=[]
            S=2 if H<=1024 else 1
            for a in range(v):
                q=pg.evaluate("([i,a,H,w])=>shot(i,a,H,w)",[i,a*np.pi/v,H*S,ch is None])
                im=np.array(Image.open(io.BytesIO(base64.b64decode(q['png'].split(',')[1]))).convert('RGBA')).astype(np.float32)
                al=im[...,3:]/255; pm=np.dstack([im[...,:3]*al,al]); w=max(8,round(im.shape[1]/S)); pm=cv2.resize(pm,(w,H),interpolation=cv2.INTER_AREA)
                ims.append((pm,q['w'],q['h']))
            W=max(x[0].shape[1] for x in ims)
            cells=[]
            for pm,w,h in ims:
                pm=cv2.resize(pm,(W,H),interpolation=cv2.INTER_LINEAR); a=pm[...,3:]; rgb=pm[...,:3]/np.maximum(a,1e-3)
                # spread leaf colour into transparent pixels so edges don't go dark
                acc=pm.copy(); lay=pm.copy(); 
                for s in (3,9,31,101):
                    bl=cv2.GaussianBlur(pm,(s,s),0); t=1-np.clip(acc[...,3:]*20,0,1); acc=acc+bl*t
                rgb=np.where(a>0.05,rgb,acc[...,:3]/np.maximum(acc[...,3:],1e-4))
                cells.append(np.dstack([np.clip(rgb,0,255),np.clip(a*1.35,0,1)*255]))
            at=np.hstack(cells).astype(np.uint8); Image.fromarray(at,'RGBA').save(f'{out}/{k}.webp',quality=84,alpha_quality=85,method=5,exact=True)
            json.dump({'v':v,'w':[round(x[1],3) for x in ims],'h':round(ims[0][2],3)},open(f'{out}/{k}.json','w')); print(k,names[:3],at.shape,os.path.getsize(f'{out}/{k}.webp')//1024,'KB',ims[0][1:],flush=True)
        except Exception as e: print('FAIL',k,str(e)[:200],flush=True)
        b.close()
