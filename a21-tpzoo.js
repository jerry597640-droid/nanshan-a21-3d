/* 臺北市立動物園外觀 3D / © OpenStreetMap contributors; official source linked below. Not survey, never inferred transit alignment. */
(()=>{
'use strict';
const spots={
 gate:['大門、入口廣場與教育中心',[121.581675,24.998555],156],
 panda:['大貓熊館、無尾熊館與列車總站',[121.58299,24.99765],160],
 pangolin:['穿山甲館、雨林區與水生植物園',[121.58319,24.99599],160],
 reptile:['兩棲爬蟲動物館與鳥園車站',[121.58966,24.99464],155],
 penguin:['企鵝館與溫帶動物區',[121.59086,24.99308],136],
 south:['動物園南站｜保留原貓纜及站體',[121.5872859,24.989979],148]
};
const color={paving:0xb4a897,entry:0xb8a471,grass:0x658159,water:0x548079,earth:0x777262,stone:0xc9baa7,white:0xd5d1c5,detail:0x918776,glass:0x4f6973,glass2:0x7d9697,copper:0xa27354,steel:0xa4b1ae,dark:0x495b56,canopy:0x638084,roof:0x637171,olive:0x647a56,panel:0xb9c0b3,gold:0xe8b77a,reptile:0xa4b3b7,leaf:0x759080,shade:0x857e6e};
const ctr=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const q=r[(i+1)%r.length];return a+p[0]*q[1]-q[0]*p[1]},0))*.5;
const inside=(p,r)=>r.reduce((v,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return (b>p[1])!==(d>p[1])&&p[0]<(c-a)*(p[1]-b)/(d-b)+a?!v:v},false);
const edge=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1],s=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*s,p[1]-a[1]-z*s)}));
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]), lerp=(a,b,s)=>[a[0]+(b[0]-a[0])*s,a[1]+(b[1]-a[1])*s];
const squares=(x,z,h)=>[[x-h,z-h],[x+h,z-h],[x+h,z+h],[x-h,z+h]];
const findAxis=(r,c)=>{
 const xs=r.map(v=>[v[0]-c[0],v[1]-c[1]]),xx=xs.reduce((s,p)=>s+p[0]*p[0],0),zz=xs.reduce((s,p)=>s+p[1]*p[1],0),xz=xs.reduce((s,p)=>s+p[0]*p[1],0),th=.5*Math.atan2(2*xz,xx-zz);
 const u=(x,z)=>(x-c[0])*Math.cos(th)+(z-c[1])*Math.sin(th);
 const v=(x,z)=>(z-c[1])*Math.cos(th)-(x-c[0])*Math.sin(th);
 return {u,v,span:Math.max(...r.map(p=>Math.abs(u(...p)))),short:Math.max(...r.map(p=>Math.abs(v(...p))))};
};
const OSMOwned=new Set([438299221,438299222,877544176,877544177,202941527]);
function install(api,{go,grade,state,nccu}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('east'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api,pr=p=>api.geoToWorld(...p);
 const root=new Group();root.name='臺北市立動物園｜園區外觀與設施';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const l=document.createElement(t);if(s)l.textContent=s;return l};
 const panel=el('details');panel.id='tpzoo-panel';panel.className='county-audit';panel.append(el('summary','文山木柵｜臺北市立動物園 3D'));
 const select=el('select');select.id='tpzoo-place';select.setAttribute('aria-label','動物園視角');
 for(const [k,[label]] of Object.entries(spots)){const op=el('option',label);op.value=k;select.append(op)}
 const ck=el('input');ck.id='tpzoo-show';ck.type='checkbox';ck.checked=true;const label=el('label');label.append(ck,document.createTextNode(' 動物園精細外觀與廣場'));
 const actions=el('div');actions.className='nation-buttons';const nav=el('button','前往選取位置'), google=el('button','同位置 Google 3D');nav.type=google.type='button';nav.onclick=()=>focus(select.value);google.onclick=()=>document.querySelector('#native-google3d')?.click();actions.append(nav,google);
 const status=el('small'),refs=el('small');status.id='tpzoo-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');
 panel.append(select,label,actions,status,refs);document.querySelector('#county-layer-status')?.after(panel);
 let data=null,loading=false,error=false,enabled=true,waiting=0,rev=0,maskRev=-1,next=0,selected='gate',shown=[];
 const overlap=new Map(),seen=new WeakMap(),materials=new Map(),made=new Map();
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{if(!materials.has(k))materials.set(k,new MeshStandardMaterial({color:color[k],side:2,metalness:['steel','reptile','panel'].includes(k)?.24:.02,roughness:k.startsWith('glass')?.30:k==='water'?.41:.83}));return materials.get(k)};
 const focusPoints=Object.values(spots).map(s=>pr(s[1]));
 function load(){
  if(data||loading||error)return;
  loading=true;
  fetch(new URL('./data/tpzoo/campus.json?v=zoo1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
   for(const f of [...d.buildings,...d.areas]){f.w=f.rings.map(r=>r.map(pr));f.c=pr(f.center);f.a=area(f.w[0]);f.group=f.rings[0].reduce((best,p)=>Math.min(best,near(pr(p),f.c)),1e6)}
   for(const f of d.facilities)f.c=pr(f.point);data=d;loading=false;
   for(const [name,url] of d.sources){if(refs.childElementCount)refs.append(' · ');const a=el('a',name);a.href=url;a.target='_blank';a.rel='noopener noreferrer';refs.append(a)}
   update(true);
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 function focus(k='gate'){
  if(!spots[k])k='gate';selected=select.value=k;enabled=ck.checked=true;panel.open=true;error=false;load();
  const [,[lon,lat],height]=spots[k];
  go({lon,lat,height,targetAbove:k==='pangolin'?10:k==='south'?4:6,approach:k==='gate'?[-.55,-.88]:k==='pangolin'?[-.65,-.7]:[.33,.9]});
  update(true);return true;
 }
 select.onchange=()=>focus(select.value);ck.onchange=()=>{enabled=ck.checked;error=false;update(true)};
 function make(f,base,kind){
  const batch={},scope=new Group();scope.name=f.name;scope.userData.zooID=f.id;scope.userData.zooStyle=f.style||f.kind;
  const tri=(t,a,b,c)=>{if([a,b,c].every(p=>p.every(Number.isFinite)))(batch[t]??=[]).push(...a,...b,...c)};
  const quad=(t,a,b,c,d)=>{tri(t,a,b,c);tri(t,a,c,d)};
  const P=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
  const grd=(x,z)=>{const y=g(x,z);return Number.isFinite(y)?y:base};
  const above=n=>(x,z)=>grd(x,z)+n;
  function cap(t,rs,y){
   const pts=rs.flat();
   for(const ids of api.triangulate(rs[0],rs.slice(1)))tri(t,...ids.map(i=>P(pts[i],y)));
  }
  function wall(t,r,b,h){r.forEach((p,i)=>{const q=r[(i+1)%r.length];quad(t,P(p,b),P(q,b),P(q,h),P(p,h))})}
  function shell(t,rs,b,h,show=t){for(const r of rs)wall(t,r,b,h);cap(show,rs,h)}
  function box(t,x,z,s,b,h){shell(t,[squares(x,z,s)],b,h)}
  const R=f.w?.[0],b0=base-.3;
  if(kind==='area'){
   // Subdivide broad polygons so hillside surfaces track sampled terrain, rather than bridging across it.
   const pts=f.w.flat(), fn=above(f.kind==='water'?.04:.055);
   const face=(a,b,c,iter)=>{
    if(!iter||Math.max(near(a,b),near(b,c),near(c,a))<10){tri(f.kind,P(a,fn),P(b,fn),P(c,fn));return;}
    const ab=lerp(a,b,.5),bc=lerp(b,c,.5),ca=lerp(c,a,.5);
    for(const [x,y,z] of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]])face(x,y,z,iter-1)
   };
   for(const [a,b,c] of api.triangulate(f.w[0],f.w.slice(1)))face(pts[a],pts[b],pts[c],4)
  } else if(kind==='building'){
   const style=f.style,c=f.c,axis=findAxis(R,c),h=f.h;
   const plinth=above(-.14);
   const rock=(x,z)=>Math.max(base-.2,grd(x,z)-.14);
   const zenith=base+h;
   if(style==='canopy'||style==='gate'){
    const top=(x,z)=>zenith-Math.min(1,Math.abs(axis.v(x,z))/Math.max(2,axis.short))*(style==='gate'?.38:.75);
    const lo=(x,z)=>top(x,z)-.35;
    wall('steel',R,lo,top);cap(style==='gate'?'olive':'canopy',f.w,top);cap('shade',f.w,lo);
    // Columns near perimeter endpoints keep the recorded covered footway open.
    for(let i=0;i<R.length;i++){
     const a=R[i],b=R[(i+1)%R.length],k=Math.floor(near(a,b)/5.8);if(!k)continue;
     for(let j=0;j<k;j++){const p=lerp(lerp(a,b,(j+.62)/k),c,.10);if(inside(p,R))box('stone',...p,.16,plinth,lo(...p))}
    }
   } else if(style==='pangolin'){
    // Publicly documented 24m, broad overlapping shingle ribs and tapering back end.
    const lo=base+3.1;
    shell('earth',f.w,plinth,lo,'dark');
    const out=R.map((p,i)=>[p,R[(i+1)%R.length]]).flatMap(([a,b])=>Array.from({length:Math.max(1,Math.ceil(near(a,b)/5))},(_,i)=>lerp(a,b,i/Math.max(1,Math.ceil(near(a,b)/5)))));
    const sections=[];
    for(let j=0;j<=12;j++){
     const k=j/12, sh=Math.cos(k*Math.PI*.495);
     sections.push(out.map(p=>{const t=lerp(c,p,sh),u=axis.u(...p)/Math.max(1,axis.span),y=lo+(h-3.1)*Math.sin(k*Math.PI*.5)*(1-(1-k)*Math.max(0,u)*.24);return P(t,y)}));
    }
    for(let j=1;j<sections.length;j++){const a=sections[j-1],b=sections[j];
     for(let i=0;i<out.length;i++){const n=(i+1)%out.length;quad(['leaf','steel','panel','shade'][(Math.floor(i/2)+j+(i%7===2?1:0))%4],a[i],a[n],b[n],b[i]);
      if(i%3===0){const l=lerp([b[i][0],b[i][2]],[b[n][0],b[n][2]],.08);quad('dark',[b[i][0],b[i][1]+.05,b[i][2]],[l[0],b[i][1]+.11,l[1]],[a[i][0]+(a[n][0]-a[i][0])*.08,a[i][1]+.12,a[i][2]+(a[n][2]-a[i][2])*.08],[a[i][0],a[i][1]+.05,a[i][2]])}
     }
    }
    cap('steel',[sections.at(-1).map(p=>[p[0],p[2]])],base+h)
   } else {
    const isReptile=style==='reptile', isPanda=style==='panda',isEd=style==='education';
    const wallTone=isPanda?'stone':isReptile?'white':isEd?'stone':style==='koala'?'copper':style==='penguin'?'white':'stone';
    const top=(x,z)=>isReptile?zenith-2.4+2.25*Math.sin(axis.u(x,z)/Math.max(2,axis.span)*Math.PI*1.65)-.45*Math.abs(axis.v(x,z)/Math.max(2,axis.short)):isPanda?zenith-1.35+.9*(1-Math.abs(axis.v(x,z)/Math.max(1,axis.short))):zenith-.6;
    wall('earth',R,plinth,(x,z)=>grd(x,z)+.48);
    for(const r of f.w)wall(wallTone,r,rock,top);
    const roofT=isReptile?'reptile':isEd?'roof':style==='koala'?'olive':style==='penguin'?'steel':isPanda?'shade':'roof';
    if(isReptile){
     const pts=f.w.flat();
     const draw=(a,b,c,j)=>{
      if(!j||Math.max(near(a,b),near(b,c),near(c,a))<9){const u=(axis.u(...a)+axis.u(...b)+axis.u(...c))/3;tri((Math.floor(u/4)&1)?'reptile':'steel',P(a,top),P(b,top),P(c,top));return;}
      const ab=lerp(a,b,.5),bc=lerp(b,c,.5),ca=lerp(c,a,.5);for(const r of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]])draw(...r,j-1);
     };for(const ins of api.triangulate(f.w[0],f.w.slice(1)))draw(...ins.map(i=>pts[i]),4);
    } else cap(roofT,f.w,top);
    const levels=isEd||isPanda?3:style==='penguin'?2:1;
    for(let i=0;i<R.length;i++){
     const a=R[i],q=R[(i+1)%R.length],span=near(a,q),cols=Math.floor(span/(isReptile?4.5:3.15));if(!cols)continue;
     const pp=(j,y,side)=>{const p=lerp(a,q,j);return [p[0]+side*.035*(q[1]-a[1])/span,y,p[1]-side*.035*(q[0]-a[0])/span]};
     for(let j=0;j<cols;j++)for(let l=0;l<levels;l++){
      const u=(j+.14)/cols,v=(j+.83)/cols,p=lerp(a,q,(u+v)*.5),grade0=grd(...p),h0=Math.max(1.6,(top(...p)-grade0-.45)/levels),y=grade0+.62+l*h0,hi=Math.min(top(...p)-.34,y+h0*.58);if(hi-y<.35)continue;
      for(const side of [-1,1])quad((i+j+l)%5===0?'glass2':'glass',pp(u,y,side),pp(v,y,side),pp(v,hi,side),pp(u,hi,side))
     }
    }
   }
  } else {
   const t=f.kind==='transport'?'canopy':f.kind==='food'?'gold':'olive', [x,z]=f.c;
   box('dark',x,z,.24,base-.1,base+1.45);box(t,x,z,.30,base+1.05,base+1.92);
  }
  for(const [k,p] of Object.entries(batch)){if(!p.length)continue;const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.computeVertexNormals();b.computeBoundingSphere();const mesh=new Mesh(b,mat(k));mesh.name=k;scope.add(mesh)}
  return scope;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3)return false;
  const r=row.pts,a=area(r),c=ctr(r);
  return shown.some(f=>near(c,f.c)<24&&a>f.a*.53&&a<f.a*1.45&&r.filter(p=>inside(p,f.w[0])||edge(p,f.w[0])<1.9).length>=r.length*.83&&f.w[0].filter(p=>inside(p,r)||edge(p,r)<1.9).length>=f.w[0].length*.85);
 }
 function update(force=false){
  const time=performance.now();if(!force&&time<next)return;next=time+445;
  const t=m.controls.target, target=[t.x,t.z],dist=m.camera.position.distanceTo(t),wanted=enabled&&state.buildings!==false&&!m.studio?.rail?.isolated&&dist<1230&&focusPoints.some(p=>near(p,target)<580);
  if(wanted&&!loading&&!data&&!error)load();
  let local=[],flag=false;waiting=0;
  if(wanted&&data){
   for(const [typ,rows] of [['building',data.buildings],['area',data.areas],['facility',data.facilities]]){
    for(const f of rows){
     const key=typ+f.id, d=near(f.c,target),r=made.get(key);
     if(d>770){if(r)r.obj.visible=false;continue;}
     const y=g(...f.c);if(!Number.isFinite(y)){if(r)r.obj.visible=false;waiting++;continue}
     const c=(r?.key||'')===String(Math.round(y*3));
     if(!c){
      if(r){r.obj.traverse(o=>o.geometry?.dispose());r.obj.removeFromParent()}
      const obj=make(f,y,typ);root.add(obj);made.set(key,{obj,key:String(Math.round(y*3))});
     }
     const o=made.get(key).obj;o.visible=!!o.children.length;flag=flag||o.visible;if(o.visible&&typ==='building')local.push(f)
    }
   }
  }
  const act=wanted&&flag;const same=shown.length===local.length&&shown.every((o,i)=>o===local[i]);
  if(act!==root.visible||!same){shown=local;root.visible=act;rev++;}
  if(maskRev!==rev){for(const [o,{original,replacement}] of overlap){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}overlap.clear();maskRev=rev}
  if(root.visible&&!(nccu?.root.visible&&nccu?.root.children[0]?.visible)){
   const visit=(o,rows)=>{
    if(!o?.visible||!o.geometry||!rows?.length||overlap.has(o)||seen.get(o)===rev)return;
    seen.set(o,rev);const keep=rows.filter(r=>!maskRow(r));if(keep.length===rows.length)return;
    const original=o.geometry,replacement=api.buildGeometry(keep,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);
    if(replacement&&replacement!==original){o.geometry=replacement;overlap.set(o,{original,replacement})}
   };
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   const live=m.studio?.live;if(live?.root.visible)for(const r of live.cells?.values?.()||[])visit(r.obj,r.domeSourceRows);
  }
  const text=error?'動物園圖資暫時無法載入，請重新勾選。':loading?'載入動物園圖資…':act?'模型為公開外觀近似；保留既有捷運、道路、停車與貓空纜車。不代表館內配置或即時營運。':waiting?'等待園區地形資料。':'移近園區或選擇視角才載入精細外觀。';
  if(status.textContent!==text)status.textContent=text;
 }
 const omitId=id=>root.visible&&shown.some(f=>OSMOwned.has(f.id)&&id==='osm-'+f.id);
 return {root,focus,update,maskRow,omitId,replaceVenue:()=>root.visible&&shown.some(f=>f.id===877544176),revision:()=>rev,stats:()=>({selected,active:root.visible,loading,waiting,visibleBuildings:shown.map(f=>f.id),masked:overlap.size,buildings:data?.buildings.length||0,areas:data?.areas.length||0,facilities:data?.facilities.length||0})};
}
globalThis.A21TpZoo={install};
})();
