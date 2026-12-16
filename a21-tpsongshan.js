/* 松山車站／CITYLINK／轉乘廣場。© OpenStreetMap contributors. Original native visual model, not a navigation or surveying map. */
(()=>{
'use strict';
const spots={
 overview:['松山車站全景',[121.57915,25.049386],193,20,[-.86,1.09]],
 entry:['圓形門廳・松山車站',[121.578324,25.049219],32,10,[-1.70,.71]],
 bridge:['中坡北路・二樓連通天橋',[121.580048,25.049219],42,10,[-.06,1.62]],
 bus:['松山轉運站・CITYLINK 貳號店',[121.57848,25.04974],74,5,[-.53,-.82]],
 mrt:['捷運松山站 G19・八德路',[121.57763,25.050067],137,4,[.1,.57]],
};
const color={glass:0x436373,gl2:0x668897,sky:0x7898a9,tint:0x436979,shade:0x2c4454,band:0x96aab0,fin:0xadb8b8,lip:0xced3ce,frame:0x3c515b,ring:0x56646a,inner:0xa48a64,warm:0xe2be7e,roof:0x859398,white:0xece9db,plant:0x6a8557,grass:0x7c9264,paving:0xb0aa98,entry:0xbbb6a8,wood:0x966f50};
const cen=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const b=r[(i+1)%r.length];return a+p[0]*b[1]-b[0]*p[1]},0))*.5;
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const inside=(p,r)=>r.reduce((v,[x,z],i)=>{const [a,b]=r[(i+1)%r.length];return (z>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-z)/(b-z)+x?!v:v},false);
const dist=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t)}));
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('east'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;const pr=p=>api.geoToWorld(...p);
 const root=new Group();root.name='臺北｜松山車站綜合大樓與轉乘';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const o=document.createElement(t);if(s)o.textContent=s;return o};
 const panel=el('details');panel.id='tpsongshan-panel';panel.className='county-audit';panel.append(el('summary','松山車站｜臺鐵、捷運 G19 與轉乘'));
 const sel=el('select');sel.id='tpsongshan-place';sel.setAttribute('aria-label','選擇車站或出口');
 for(const [k,[n]] of Object.entries(spots)){const o=el('option',n);o.value=k;sel.append(o)}
 const labels=el('input');labels.type='checkbox';labels.id='tpsongshan-markers';labels.checked=true;
 const lab=el('label');lab.append(labels,document.createTextNode(' 轉乘定位'));
 const ck=el('input');ck.id='tpsongshan-show';ck.type='checkbox';ck.checked=true;
 const label=el('label');label.append(ck,document.createTextNode(' 站體、天橋與廣場'));
 const btns=el('div');btns.className='nation-buttons';const jump=el('button','前往選取位置'), photo=el('button','同位置 Google 3D');jump.type=photo.type='button';jump.onclick=()=>focus(sel.value);photo.onclick=()=>document.querySelector('#native-google3d')?.click();btns.append(jump,photo);
 const status=el('small'),refs=el('small');status.id='tpsongshan-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');sel.style.cssText='max-width:100%;width:100%;padding:6px';panel.append(sel,label,lab,btns,status,refs);
 if(globalThis.A21SsNorth){const links=el('div');links.className='nation-buttons';for(const [k,v] of Object.entries({temple:'慈祐宮',raohe:'饒河街',rainbow:'彩虹橋'})){const t=el('button',v);t.type='button';t.onclick=()=>globalThis.a21Nation?.ssnorth?.focus(k);links.append(t)}panel.append(links)}
 document.querySelector('#county-layer-status')?.after(panel);
 let data=null,enabled=true,loading=false,error=false,waiting=0,next=0,rev=0,mRev=-1,selected='overview',shown=[];
 const made=new Map(),mats=new Map(),old=new Map(),seen=new WeakMap();
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:color[k],side:2,roughness:k==='glass'||k==='gl2'?.32:k==='water'?.37:.83,metalness:k==='glass'||k==='gl2'?.12:.02}));return mats.get(k)};
 const points=['overview','mrt'].map(k=>pr(spots[k][1]));
 function load(){
  if(data||loading||error)return;loading=true;
  fetch(new URL('./data/tpsongshan/campus.json?v=ssrail1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(x=>{
   for(const f of [...x.buildings,...x.areas]){f.w=f.rings.map(r=>r.map(pr));f.c=pr(f.point);f.a=area(f.w[0]);}
   data=x;
   for(const item of x.exits){spots[item.id]=[item.name,item.point,47,3,[.05,.75]];const o=el('option',item.name);o.value=item.id;sel.append(o)}
   if(x.exits.some(e=>e.id===pending)){focus(pending);pending='';}
   for(const item of [...x.exits,...x.facilities]){
    const btn=el('button',item.text);btn.type='button';btn.title=item.name;btn.setAttribute('aria-label',item.name);
    btn.style.cssText='pointer-events:auto;position:absolute;transform:translate(-50%,-100%);border-radius:6px;border:1px solid #e7f4ef;box-shadow:0 1px 6px #12243255;color:white;font:700 12px system-ui;padding:4px 6px;background:'+(item.lift!=null?'#006650':'#203b52');btn.hidden=true;
    btn.onclick=()=>{if(item.lift!=null)focus(item.id);else go({lon:item.point[0],lat:item.point[1],height:48,targetAbove:3,approach:[.04,.77]})};
    layer.append(btn);pins.push({btn,item,pt:pr(item.point)})
   }
   for(const [n,u] of x.sources){const link=el('a',n);link.href=u;link.rel='noopener noreferrer';link.target='_blank';if(refs.childElementCount)refs.append(' · ');refs.append(link);}
   loading=false;update(true)
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 const layer=el('div');layer.id='tpsongshan-marks';layer.hidden=true;layer.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:7';document.body.append(layer);
 let pending='',clock=0;const pins=[];
 function marks(force){
  const D=m.camera.position.distanceTo(m.controls.target),on=root.visible&&labels.checked&&D<332;
  if(layer.hidden===on)layer.hidden=!on;if(!on||(!force&&performance.now()<clock))return;clock=performance.now()+60;
  const occ=[];const rect=m.renderer?.domElement?.getBoundingClientRect?.()||{left:0,top:0,width:innerWidth,height:innerHeight};
  const menu=document.getElementById('native-national-panel');if(menu?.open){const q=menu.getBoundingClientRect();occ.push([q.left,q.top,q.right,q.bottom])}
  for(const {btn,item,pt} of pins.slice().sort((a,b)=>Number(b.item.id===selected)-Number(a.item.id===selected))){
   const h=g(...pt);if(!Number.isFinite(h)){btn.hidden=true;continue}
   const p=new api.Vector3(pt[0],h+3,pt[1]).project(m.camera),x=(1+p.x)*rect.width/2+rect.left,y=(1-p.y)*rect.height/2+rect.top;
   const ok=p.z>=-1&&p.z<=1&&x>42&&x<innerWidth-42&&y>57&&y<innerHeight-40&&!occ.some(([l,t,r,b])=>x+40>l&&x-40<r&&y+2>t&&y-30<b);
   btn.hidden=!ok;if(ok){occ.push([x-40,y-30,x+40,y+2]);btn.style.left=x+'px';btn.style.top=y+'px'}
  }
 }
 labels.onchange=()=>marks(true);
 function focus(k='overview'){
  if(!Object.hasOwn(spots,k)){if(/^exit[1-5]$/.test(k))pending=k;k='overview'}
  selected=sel.value=k;enabled=ck.checked=true;error=false;panel.open=true;load();
  const [,[lon,lat],height,targetAbove,approach]=spots[k];go({lon,lat,height:height*(innerWidth<600?(k==='overview'?1.64:k==='mrt'?1.58:1.17):1),targetAbove,approach});return true
 }
 sel.onchange=()=>focus(sel.value);ck.onchange=()=>{enabled=ck.checked;error=false;update(true)};
 function make(f,b,kind){
  const bridge=data.bridge;const out={},o=new Group();o.name=f.name;o.userData.songshanID=f.id;
  const append=(t,...p)=>{if(p.every(q=>q.every(Number.isFinite)))(out[t]??=[]).push(...p.flat())};
  const q=(t,a,b,c,d)=>{append(t,a,b,c);append(t,a,c,d)};
  const P=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
  const gp=(x,z)=>{const h=g(x,z);return Number.isFinite(h)?h:b;};
  const above=v=>(x,z)=>gp(x,z)+v;
  function cap(t,r,y){
   const pts=r.flat();
   for(const ix of api.triangulate(r[0],r.slice(1)))append(t,...ix.map(i=>P(pts[i],y)))
  }
  function wall(t,r,b,y){r.forEach((p,i)=>{const z=r[(i+1)%r.length];q(t,P(p,b),P(z,b),P(z,y),P(p,y))})}
  const shell=(t,r,b,y,roof=t)=>{for(const l of r)wall(t,l,b,y);cap(roof,r,y)};
  const R=f.w[0],c=f.c;
  const O=pr([121.578,25.049]),at=(x,y)=>[O[0]+x,O[1]-y],rect=(x,y,a,d)=>[at(x,y),at(a,y),at(a,d),at(x,d)];
  function sign(text,L,H,p,u,v,background='#263c47',foreground='#faf6e0'){
   if(!api.CanvasTexture)return;
   const c=document.createElement('canvas');c.width=512;c.height=Math.round(512*H/L);
   const ctx=c.getContext('2d');if(!ctx)return;
   ctx.fillStyle=background;ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=foreground;
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='800 '+Math.round(c.height*.75)+'px "Noto Sans TC","Microsoft JhengHei",sans-serif';
   ctx.fillText(text,256,c.height*.54,483);
   const tx=new api.CanvasTexture(c);tx.colorSpace=api.SRGBColorSpace||'srgb';
   const geo=new BufferGeometry(),pts=[P(p,v),P(u,v),P(u,v+H),P(p,v+H)];
   geo.setAttribute('position',new Float32BufferAttribute([0,1,2,0,2,3].flatMap(i=>pts[i]),3));
   geo.setAttribute('uv',new Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1],2));geo.computeVertexNormals();geo.computeBoundingSphere();
   const name=new Mesh(geo,new api.MeshBasicMaterial({map:tx,side:2,toneMapped:false}));name.name=text;o.add(name)
  }
  function glass(r,lo,hi,n,style){
   const wide=style==='mall',steps=wide?3.6:2.9;
   for(let j=0;j<r.length;j++){
    const a=r[j],z=r[(j+1)%r.length],L=near(a,z);if(L<.25)continue;
    const nx=(z[1]-a[1])/L,nz=(a[0]-z[0])/L,mid=lerp(a,z,.5),side=inside([mid[0]+nx*.05,mid[1]+nz*.05],r)?-1:1;
    const pt=(u,k,y)=>[a[0]+(z[0]-a[0])*u+nx*k*side,y,a[1]+(z[1]-a[1])*u+nz*k*side],N=Math.max(1,Math.round(L/steps));
    const face=(t,u,v,l,h,off)=>q(t,pt(u,off,l),pt(v,off,l),pt(v,off,h),pt(u,off,h));
    for(let l=0;l<n;l++){
     const y=lo+(hi-lo)*l/n,Y=lo+(hi-lo)*(l+1)/n;
     for(let i=0;i<N;i++){
      const k=(i*7+l*3+j*11+(i>>2))%13;
      face(wide?(k<3?'inner':'shade'):k<2?'sky':k<6?'gl2':style==='hotel'&&l>n-6?'shade':'tint',(i+.029)/N,(i+.971)/N,y+.15,Y-(wide?.73:.55),.048)
     }
     face(wide?'ring':'band',0,1,Y-.23,Y,.095);
     if(wide)face('warm',0,1,Y-.5,Y-.425,.13)
    }
    for(let i=0;i<N;i++){
     const h=wide?.19:.093;face(i%4===0?'lip':'fin',i/N,(i+h)/N,lo,hi,.128);
     if(i%4===0)q('fin',pt(i/N,.1,lo),pt(i/N,.34,lo),pt(i/N,.34,hi),pt(i/N,.1,hi))
    }
   }
  }
  function link(){
   const [a,e]=bridge.path.map(pr),L=near(a,e),n=[(e[1]-a[1])/L,(a[0]-e[0])/L];
   const p=(u,d,h)=>[a[0]+(e[0]-a[0])*u+n[0]*d,b+h,a[1]+(e[1]-a[1])*u+n[1]*d];
   const floor=6.5,w=bridge.width/2,T=36,wire=u=>10.73+3.65*(2*u-1)**2;
   q('wood',p(0,-w,floor),p(1,-w,floor),p(1,w,floor),p(0,w,floor));
   q('ring',p(0,-w,floor-.49),p(1,-w,floor-.49),p(1,w,floor-.49),p(0,w,floor-.49));
   for(const s of [-1,1]){
    const x=s*w;
    for(const [mat,lo,hi] of [['frame',6.01,6.5],['sky',6.5,7.65],['lip',7.65,7.75],['ring',10.1,10.35]])q(mat,p(0,x,lo),p(1,x,lo),p(1,x,hi),p(0,x,hi));
    for(let j=0;j<T;j++){
     const u=j/T,v=(j+1)/T;
     q('lip',p(u,x,wire(u)),p(v,x,wire(v)),p(v,x,wire(v)+.18),p(u,x,wire(u)+.18));
     q('fin',p(u,x+.035*s,6.43),p(u+.0022,x+.035*s,6.43),p(u+.0022,x+.035*s,wire(u)+.11),p(u,x+.035*s,wire(u)+.11));
     q(j%4===0?'lip':'gl2',p(u,x,10.28),p(v,x,10.28),p(v,0,10.47),p(u,0,10.47))
    }
   }
  }
  if(kind==='area'){
   const pts=f.w.flat(),h=above(f.kind==='plant'?.18:.07);
   function tri(a,b,c,n){if(!n||Math.max(near(a,b),near(b,c),near(c,a))<14){append(f.kind,P(a,h),P(b,h),P(c,h));return;}
    const ab=lerp(a,b,.5),bc=lerp(b,c,.5),ca=lerp(c,a,.5);
    for(const s of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]])tri(...s,n-1);
   }
   for(const ix of api.triangulate(R,f.w.slice(1)))tri(...ix.map(i=>pts[i]),4);
   if(f.kind==='plant')wall('lip',R,above(-.04),above(.19));
  }else{
   const top=b+f.h,base=above(-.24),k=f.style;
   if(k==='main'){
    const pod=[...R.slice(8,18),at(46,30),at(47,20)],d=b+16.25;
    shell('frame',[pod],base,d,'roof');glass(pod,b,d,3,'mall');
    const A=[at(60,4),at(166,4),at(170,8),at(170,40),at(166,43),at(60,43),at(57.5,40),at(57.5,8)];
    shell('frame',[A],d,top-1.2,'roof');glass(A,d,top-1.2,14,'office');wall('band',A,top-1.2,top);
    for(const z of [7.5,26])shell('ring',[rect(84,z,141,z+11)],top-1.2,top+1.3,'band');
    sign('CITYLINK',19,3.2,at(64,3.57),at(83,3.57),top-4.6);
    sign('CITYLINK',19,3.2,at(57,33),at(57,14),top-4.6);
    const C=at(33.68,24.02),pt=(t,r)=>[C[0]-r*Math.cos(t),C[1]+r*Math.sin(t)],T=64;
    const circle=r=>Array.from({length:T},(_,i)=>pt(2*Math.PI*i/T,r));
    const a=circle(17.15);
    wall('ring',a,b+16.2,b+17.15);wall('frame',a,b+4.1,b+4.57);cap('paving',[a],above(.105));
    for(let i=0;i<T;i++){
     const t=i*Math.PI*2/T,u=(i+1)*Math.PI*2/T;
     const arc=(k,r,h,t0,t1)=>q(k,P(pt(t,r),b+t0),P(pt(u,r),b+t0),P(pt(u,h),b+t1),P(pt(t,h),b+t1));
     for(let j=0;j<4;j++){const h=4.6+j*2.92;
      arc((i+j*3)%9<2?'gl2':'glass',17.12,17.12,h,h+2.83);arc('frame',17.14,17.14,h+2.82,h+2.95)
     }
     if(i%4===0){
      q('ring',P(pt(t,17.18),base),P(pt(t+.019,17.18),base),P(pt(t+.019,17.18),b+16.9),P(pt(t,17.18),b+16.9));
      q('ring',P(pt(t,17.19),base),P(pt(t,16.81),base),P(pt(t,16.81),b+16.9),P(pt(t,17.19),b+16.9))
     }else q('band',P(pt(t,17.16),b+4.5),P(pt(t+.006,17.16),b+4.5),P(pt(t+.006,17.16),b+16.32),P(pt(t,17.16),b+16.32));
     arc('inner',12.5,12.5,.08,4.55);arc('warm',12.53,12.53,3.96,4.38);
     arc('wood',17.2,12.3,4.55,4.55);
     const curve=r=>17.1+2.58*(1-(r/17.15)**2);
     for(let j=0;j<5;j++){
      const r=17.15-j*3.36,v=r-3.36;
      arc(i%8===0?'lip':'white',r,v,curve(r),curve(v));
      if(i%4===0)q('band',P(pt(t,r),b+curve(r)+.045),P(pt(t+.016,r),b+curve(r)+.045),P(pt(t+.016,v),b+curve(v)+.045),P(pt(t,v),b+curve(v)+.045));
     }
     arc('warm',17.18,17.18,16.41,16.53)
    }
    cap('lip',[circle(.45)],b+19.68);
    sign('松 山 車 站',15.6,3.15,at(16.08,31.8),at(16.08,16.2),b+9.19);
    sign('SONGSHAN  STATION',13,1.08,at(16.08,30.5),at(16.08,17.5),b+8.13);
    link()
   }else if(k==='hotel'){
    shell('frame',f.w,base,top-1.1,'roof');
    glass(R,b,b+11.55,2,'mall');glass(R,b+11.55,top-1.1,19,'hotel');wall('fin',R,top-1.1,top);
    for(const [v,L] of [[15,7],[26,8]])shell('ring',[rect(258,v,297,v+L)],top-1.05,top+1.6,'band');
    sign('amba',11,3.25,at(284,4.72),at(295,4.72),top-5.7,'#263843','#f1dfce')
   }else{
    shell('frame',f.w,base,top-.3,'roof');glass(R,b,top-.3,2,'mall');wall('fin',R,top-.3,top);
    sign('CITYLINK',14,2,at(76,61.5),at(90,61.5),top-2.8)
   }
  }
  for(const [k,xyz] of Object.entries(out)){
   const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(xyz,3));geo.computeVertexNormals();geo.computeBoundingSphere();const obj=new Mesh(geo,mat(k));obj.name=k;o.add(obj);
  }
  return o;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3||row.underground||row.layer<0||row.baseH>0)return false;
  const r=row.pts,A=area(r),c=cen(r);
  return shown.some(f=>near(c,f.c)<63&&A>f.a*.57&&A<f.a*1.38&&r.filter(p=>inside(p,f.w[0])||dist(p,f.w[0])<2.7).length>=r.length*.84&&f.w[0].filter(p=>inside(p,r)||dist(p,r)<2.7).length>=f.w[0].length*.83);
 }
 function update(force=false){
  marks(force);const time=performance.now();if(!force&&time<next)return;next=time+300;
  const t=m.controls.target,c=[t.x,t.z],D=m.camera.position.distanceTo(t);
  const wanted=enabled&&state.buildings!==false&&!m.studio?.rail?.isolated&&D<1470&&points.some(p=>near(p,c)<680);
  if(wanted&&!data&&!loading&&!error)load();
  let a=[],any=false;waiting=0;
  if(wanted&&data){
   const joint=data.bridge.path.map(pr).map(p=>g(...p));const h0=joint.every(Number.isFinite)?Math.max(...joint):NaN;
   for(const [kind,rows] of [['building',data.buildings],['area',data.areas]])for(const f of rows){
    const id=kind+f.id+'/'+f.part,v=made.get(id),h=kind==='building'&&f.style!=='annex'?h0:g(...f.c);
    if(near(f.c,c)>825){if(v)v.o.visible=false;continue;}
    if(!Number.isFinite(h)){if(v)v.o.visible=false;waiting++;continue;}
    const k=Math.round(h*10);
    if(!v||k!==v.k){if(v){v.o.traverse(o=>{o.geometry?.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});v.o.removeFromParent()}const o=make(f,h,kind);root.add(o);made.set(id,{o,k});}
    const o=made.get(id).o;o.visible=!!o.children.length;any=any||o.visible;if(o.visible&&kind==='building')a.push(f);
   }
  }
  const active=wanted&&any;
  if(active!==root.visible||a.length!==shown.length||a.some((f,i)=>shown[i]!==f)){root.visible=active;shown=a;rev++}
  const nearbyModule=globalThis.a21Nation?.ssnorth, sharedRevision=rev+'/'+(nearbyModule?.revision()||0);
  if(mRev!==sharedRevision){for(const [o,{original,replacement}] of old){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}old.clear();mRev=sharedRevision}
  if(active){
   const visit=(o,r)=>{if(!o?.visible||!o.geometry||!r?.length||old.has(o)||seen.get(o)===sharedRevision)return;seen.set(o,sharedRevision);if(!r.some(maskRow))return;const rows=r.filter(x=>!maskRow(x)&&!nearbyModule?.maskRow?.(x));
    const original=o.geometry,replacement=api.buildGeometry(rows,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);if(replacement&&replacement!==original){o.geometry=replacement;old.set(o,{original,replacement})}};
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   if(m.studio?.live?.root.visible)for(const r of m.studio.live.cells.values())visit(r.obj,r.domeSourceRows);
  }
  marks(true);const text=error?'無法載入松山車站，請重新勾選。':loading?'載入松山車站…':active?'A 棟 17 層・B 棟 21 層。空橋依公開軸線；上層退縮、白膜、廣場及標高為示意。G19 與臺鐵地下相通，出入口為定位點，非導航。':waiting?'等候地形載入，以免建物漂浮。':'選擇視角或靠近松山車站時載入。';
  if(status.textContent!==text)status.textContent=text;
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,active:root.visible,loading,waiting,buildings:data?.buildings.length||0,areas:data?.areas.length||0,publicStops:data?.facilities.length||0,exits:data?.exits.length||0,bridge:data?.bridge.id,visibleIDs:shown.map(f=>f.id),masked:old.size})};
}
globalThis.A21TpSongshan={install};
})();
