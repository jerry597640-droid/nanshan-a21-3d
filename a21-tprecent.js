/* 臺北市近年開幕的公共建築與街廓。© OpenStreetMap contributors. Original native visual model, not a navigation or surveying map. */
(()=>{
'use strict';
const spots={
 capella:['臺北嘉佩樂酒店／凱基金控（飯店 2025 開業）',[121.549839,25.052958],135,'east'],
 glasshouse:['嘉佩樂 The Glasshouse（2025 開業）',[121.5495221,25.0524029],72,'east'],
 xinsheng:['新生特色運動館（2026 完工啟用）',[121.53174101,25.068676],103,'north']
};
const color={stone:0xc4bba7,flat:0x879393,stone2:0xa8a18e,trim:0xb9a991,brick:0x9e665a,medical:0xc6c3ae,medical2:0xa8b2a3,main:0xb5a28b,main2:0xd0c2ae,cement:0x9d9c92,parapet:0xc8c4b6,glass:0x586b68,gl2:0x78908f,dark:0x465657,parking:0x797b76,band:0xb3b3a6,roof:0x7a827c,grass:0x749061,water:0x568176,entry:0x898177,sportCourt:0x8b786e,capella:0x6d8182,glDeep:0x536b70,glPale:0x849fa0,mullion:0xa7b8b4,glassframe:0x596b65,ledge:0xc0c0af,glasshouse:0x728d7e,sport:0xc5beb4,sportWood:0xae8e72,pool:0xb5b8b1,plaza:0x9f9e8d};
const cen=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const b=r[(i+1)%r.length];return a+p[0]*b[1]-b[0]*p[1]},0))*.5;
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const inside=(p,r)=>r.reduce((v,[x,z],i)=>{const [a,b]=r[(i+1)%r.length];return (z>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-z)/(b-z)+x?!v:v},false);
const dist=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t)}));
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.some(z=>z==='east'||z==='north'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;const pr=p=>api.geoToWorld(...p);
 const root=new Group();root.name='臺北新近地標｜嘉佩樂與新生特色運動館';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const o=document.createElement(t);if(s)o.textContent=s;return o};
 const panel=el('details');panel.id='tprecent-panel';panel.className='county-audit';panel.append(el('summary','臺北新近地標 3D｜嘉佩樂・新生運動館'));
 const sel=el('select');sel.id='tprecent-place';sel.setAttribute('aria-label','選擇近期地標');
 for(const [k,[n]] of Object.entries(spots)){const o=el('option',n);o.value=k;sel.append(o)}
 const ck=el('input');ck.id='tprecent-show';ck.type='checkbox';ck.checked=true;
 const label=el('label');label.append(ck,document.createTextNode(' 新近地標 3D 外觀'));
 const btns=el('div');btns.className='nation-buttons';const jump=el('button','前往選取位置'), photo=el('button','同位置 Google 3D');jump.type=photo.type='button';jump.onclick=()=>focus(sel.value);photo.onclick=()=>document.querySelector('#native-google3d')?.click();btns.append(jump,photo);
 const status=el('small'),refs=el('small');status.id='tprecent-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');panel.append(sel,label,btns,status,refs);document.querySelector('#county-layer-status')?.after(panel);
 let data=null,enabled=true,loading=false,error=false,waiting=0,next=0,rev=0,mRev=-1,selected=county.taipeiZones.includes('east')?'capella':'xinsheng',shown=[];sel.value=selected;
 const made=new Map(),mats=new Map(),old=new Map(),seen=new WeakMap();
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:color[k],side:2,roughness:k==='glass'||k==='gl2'?.32:k==='water'?.37:.83,metalness:k==='glass'||k==='gl2'?.12:.02}));return mats.get(k)};
 const points=['capella','xinsheng'].filter(k=>county.taipeiZones.includes(spots[k][3])).map(k=>pr(spots[k][1]));
 function load(){
  if(data||loading||error)return;loading=true;
  fetch(new URL('./data/tprecent/campus.json?v=recent1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(x=>{
   for(const f of [...x.buildings,...x.areas]){f.w=f.rings.map(r=>r.map(pr));f.c=pr(f.point);f.a=area(f.w[0]);}
   data=x;
   for(const [n,u] of x.sources){const link=el('a',n);link.href=u;link.rel='noopener noreferrer';link.target='_blank';if(refs.childElementCount)refs.append(' · ');refs.append(link);}
   loading=false;update(true)
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 function focus(k='capella'){
  if(!spots[k])k='capella';if(!county.taipeiZones.includes(spots[k][3])){const url=new URL(location.href);url.searchParams.set('county','tpe');url.searchParams.set('tprecent',k);url.searchParams.set('tpzone',[...new Set([...county.taipeiZones,spots[k][3]])].join(','));location.assign(url);return false;}selected=sel.value=k;enabled=ck.checked=true;error=false;panel.open=true;load();
  const [,[lon,lat],height]=spots[k];go({lon,lat,height,targetAbove:k==='capella'?26:k==='xinsheng'?5:4,approach:[-.53,.88]});return true
 }
 sel.onchange=()=>focus(sel.value);ck.onchange=()=>{enabled=ck.checked;error=false;update(true)};
 function make(f,b,kind){
  const data={},o=new Group();o.name=f.name;o.userData.recentID=f.id;
  const append=(t,...p)=>{if(p.every(q=>q.every(Number.isFinite)))(data[t]??=[]).push(...p.flat())};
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
  function elevation(w,b,t,lo,lev,garage=false){
   for(let j=0;j<w.length;j++){
    const p=w[j],e=w[(j+1)%w.length],L=near(p,e);if(L<2.8)continue;
    const n=Math.min(30,Math.max(1,Math.round(L/(garage?4.65:3.85)))),off=.032;
    const at=(u,y,k)=>[p[0]+(e[0]-p[0])*u+(e[1]-p[1])*k*off/L,y,p[1]+(e[1]-p[1])*u-(e[0]-p[0])*k*off/L];
    for(let i=0;i<lev;i++){
     const step=(t-lo)/lev,z=lo+i*step;
     for(let x=0;x<n;x++){
      const u=(x+.13)/n,v=(x+.86)/n,y=z+step*(garage?.23:.29),h=z+step*(garage?.84:.76);
      const k=garage?'dark':(x+i+j)%7===0?'gl2':'glass';
      for(const a of [-1,1])q(k,at(u,y,a),at(v,y,a),at(v,h,a),at(u,h,a));
     }
     if(garage||i%4===0)for(const a of [-1,1])q('band',at(0,z+.08,a),at(1,z+.08,a),at(1,z+.225,a),at(0,z+.225,a))
    }
   }
  }
  if(kind==='area'){
   const pts=f.w.flat(),h=above(f.kind==='water'?.036:.053);
   function tri(a,b,c,n){if(!n||Math.max(near(a,b),near(b,c),near(c,a))<12){append(f.kind,P(a,h),P(b,h),P(c,h));return;}
    const ab=lerp(a,b,.5),bc=lerp(b,c,.5),ca=lerp(c,a,.5);
    for(const s of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]])tri(...s,n-1);
   }
   for(const ix of api.triangulate(R,f.w.slice(1)))tri(...ix.map(i=>pts[i]),4);
  } else {
   const top=b+f.h,base=above(-.15), k=f.style,levels=f.levels||Math.round(f.h/(k==='parking'?3.0:3.6)),deck=k==='main'?b+15.5:k==='main2'?b+8.7:b+2.1;
   if(k==='capella'||k==='glasshouse'){
    const capella=k==='capella',z=b+(capella?4.0:2.85),first=capella?z:b+.28;
    shell(capella?'glDeep':'glasshouse',f.w,base,top-.55,'roof');
    const inward=cen(R);wall('ledge',R,top-.62,top);wall('plaza',R,b+.32,b+.72);
    for(let i=0;i<R.length;i++){
     const a=R[i],e=R[(i+1)%R.length],L=near(a,e);if(L<2.8)continue;
     const T=Math.round(L/(capella?2.85:2.35));
     const p=(u,y,inside)=>{const v=lerp(a,e,u),d=near(v,inward)||1;return [v[0]+inside*(v[0]-inward[0])/d,y,v[1]+inside*(v[1]-inward[1])/d]};
     for(let j=0;j<levels;j++){
      const lo=first+(top-.72-first)*j/levels,hi=first+(top-.72-first)*(j+1)/levels;
      q('mullion',p(0,lo,.025),p(1,lo,.025),p(1,lo+.100,.025),p(0,lo+.10,.025));
      for(let k=0;k<T;k++){
       const u=(k+.07)/T,v=(k+.955)/T;
       q((k+j+i)%8===0?'glPale':(k*3+j+i)%13===0?'glassframe':'capella',p(u,lo+.115,.018),p(v,lo+.115,.018),p(v,hi-.14,.018),p(u,hi-.14,.018));
       q('mullion',p(u-.012/T,lo,.045),p(u+.012/T,lo,.045),p(u+.012/T,hi,.045),p(u-.012/T,hi,.045));
      }
     }
     if(capella)q('ledge',p(0,z-.18,.19),p(1,z-.18,.19),p(1,z+.28,.19),p(0,z+.28,.19));
    }
   }else if(k==='sport'){
    const stage=b+4.0,inn=cen(R),upper=[R.map(p=>lerp(inn,p,.94))];
    shell('sport',f.w,base,stage,'ledge');shell('sport',upper,stage,top-.4,'roof');
    elevation(R,b,stage,b+.55,1);
    for(let i=0;i<upper[0].length;i++){
     const a=upper[0][i],z=upper[0][(i+1)%upper[0].length],length=near(a,z),N=Math.ceil(length/.73);
     for(let j=0;j<N;j++){
      const p=lerp(a,z,(j+.1)/N),e=lerp(a,z,(j+.58)/N),t=lerp(p,inn,-.009),d=lerp(e,inn,-.009);
      q(j%9<3?'sportWood':'parapet',P(t,stage+.31),P(d,stage+.31),P(d,top-.73),P(t,top-.73));
     }
    }
    wall('ledge',upper[0],top-.53,top);
   }else{
    shell(k==='parking'?'cement':k,f.w,base,top-.4,'roof');
    elevation(R,b,top-.7,b+.6,Math.max(1,levels),k==='parking');
    wall('parapet',R,top-.56,top);
   }
  }
  for(const [k,xyz] of Object.entries(data)){
   const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(xyz,3));geo.computeVertexNormals();geo.computeBoundingSphere();const obj=new Mesh(geo,mat(k));obj.name=k;o.add(obj);
  }
  return o;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3)return false;
  const r=row.pts,A=area(r),c=cen(r);
  return shown.some(f=>near(c,f.c)<63&&A>f.a*.57&&A<f.a*1.38&&r.filter(p=>inside(p,f.w[0])||dist(p,f.w[0])<2.7).length>=r.length*.84&&f.w[0].filter(p=>inside(p,r)||dist(p,r)<2.7).length>=f.w[0].length*.83);
 }
 function update(force=false){
  const time=performance.now();if(!force&&time<next)return;next=time+470;
  const t=m.controls.target,c=[t.x,t.z],D=m.camera.position.distanceTo(t);
  const wanted=enabled&&state.buildings!==false&&!m.studio?.rail?.isolated&&D<1470&&points.some(p=>near(p,c)<680);
  if(wanted&&!data&&!loading&&!error)load();
  let a=[],any=false;waiting=0;
  if(wanted&&data){
   for(const [kind,rows] of [['building',data.buildings],['area',data.areas]])for(const f of rows){
    if(!county.taipeiZones.includes(f.zone))continue;
    const id=kind+f.id+'/'+f.part,v=made.get(id),h=g(...f.c);
    if(near(f.c,c)>825){if(v)v.o.visible=false;continue;}
    if(!Number.isFinite(h)){if(v)v.o.visible=false;waiting++;continue;}
    const k=Math.round(h*2);
    if(!v||k!==v.k){if(v){v.o.traverse(o=>o.geometry?.dispose());v.o.removeFromParent()}const o=make(f,h,kind);root.add(o);made.set(id,{o,k});}
    const o=made.get(id).o;o.visible=!!o.children.length;any=any||o.visible;if(o.visible&&kind==='building')a.push(f);
   }
  }
  const active=wanted&&any;
  if(active!==root.visible||a.length!==shown.length||a.some((f,i)=>shown[i]!==f)){root.visible=active;shown=a;rev++}
  if(mRev!==rev){for(const [o,{original,replacement}] of old){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}old.clear();mRev=rev}
  if(active){
   const visit=(o,r)=>{if(!o?.visible||!o.geometry||!r?.length||old.has(o)||seen.get(o)===rev)return;seen.set(o,rev);const rows=r.filter(x=>!maskRow(x));if(rows.length===r.length)return;
    const original=o.geometry,replacement=api.buildGeometry(rows,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);if(replacement&&replacement!==original){o.geometry=replacement;old.set(o,{original,replacement})}};
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   if(m.studio?.live?.root.visible)for(const r of m.studio.live.cells.values())visit(r.obj,r.domeSourceRows);
  }
  const text=error?'近期地標暫時無法載入。可重新勾選。':loading?'載入近期地標…':active?'嘉佩樂 2025 開業，位於凱基金控既有大樓；新生特色運動館 2026 完工開放，外輪廓依公開區位近似。外觀與高度非現場測繪，保留既有道路。':waiting?'等候地形載入，以免建物漂浮。':'移近地標或選擇視角才會下載。';
  if(status.textContent!==text)status.textContent=text;
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,active:root.visible,loading,waiting,buildings:data?.buildings.length||0,areas:data?.areas.length||0,publicStops:data?.facilities.length||0,visibleIDs:shown.map(f=>f.id),masked:old.size})};
}
globalThis.A21TpRecent={install};
})();
