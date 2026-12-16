/* A21 國立故宮博物院北院｜open footprints © OSM contributors; architectural forms interpreted from official NPM publications. No photo/texture extraction. */
(()=>{
'use strict';
const basis=[121.548690,25.101945],cs=.905,sn=.425,sx=100875,sy=110775;
const LL=(u,v)=>[basis[0]+(u*cs-v*sn)/sx,basis[1]+(u*sn+v*cs)/sy];
const choices={
 main:['故宮正館｜五座屋頂樓閣',LL(0,15),210],
 plaza:['中軸步道與階梯',LL(0,-115),152],
 gate:['天下為公牌樓',LL(-.36,-158.75),110],
 garden:['至善園｜池、榭、松風閣',[121.5498368,25.10162],155],
 wing:['研究大樓與第二展覽區',[121.54839,25.10052],176],
 park:['原住民文化主題公園',[121.5508415,25.1019757],196]
};
const mean=r=>r.reduce(([x,z],a)=>[x+a[0]/r.length,z+a[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,[x,z],i)=>{const b=r[(i+1)%r.length];return a+x*b[1]-b[0]*z},0))/2;
const inside=(p,r)=>r.reduce((v,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return (b>p[1])!==(d>p[1])&&p[0]<(c-a)*(p[1]-b)/(d-b)+a?!v:v},false);
const distance=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1],v=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*v,p[1]-a[1]-z*v)}));
const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
const ring=(x,z,wx,wz,n=12)=>Array.from({length:n},(_,j)=>[x+wx*Math.cos(j/n*2*Math.PI),z+wz*Math.sin(j/n*2*Math.PI)]);
const tone={green:0x308478,greenB:0x246b5e,teal:0x487e70,gold:0xc99b4b,beam:0x88432c,wood:0x793a2a,verm:0xa95541,ivory:0xe4d8bb,stone:0xc3bdab,post:0xdad8cc,edge:0xe9e3d3,band:0x9d9986,glass:0x4f5b5b,blue:0x4e645c,flat:0xb0aa97,asphalt:0x65696a,pond:0x3c796b,reed:0x647649,dark:0x394a46,path:0xa29783};
function install(api,{go,grade,state,venues}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('north'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
 const root=new Group();root.name='台北故宮北院｜公開外觀模型';root.visible=false;m.scene.add(root);
 let D=null,projected=null,built=null,waiting=false,loading=false,error=false,revision=0,next=0,enabled=true,selected='main';
 let records=[],segments=[],revMasked=-1;const seen=new WeakMap(),old=new Map(),mats=new Map();
 const src=new URL('./data/tpnpalace/campus.json?v=palace1',new URL('a21-tpnpalace.js',location.href)).href;
 const A=(u,v)=>api.geoToWorld(...LL(u,v));
 const g=(x,z)=>{const h=grade(x,z);return h?.key&&!String(h.key).endsWith(':flat')&&Number.isFinite(h.y)?h.y:NaN};
 const at=(x,z)=>g(...A(x,z));
 const mtl=k=>{if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:tone[k],side:2,roughness:k==='pond'?.34:.83,metalness:k==='pond'?.08:.02}));return mats.get(k)};
 function choose(el,txt){const o=document.createElement(el);if(txt)o.textContent=txt;return o}
 const panel=choose('details');panel.id='tpnpalace-panel';panel.className='county-audit';panel.append(choose('summary','士林外雙溪｜故宮北院與周邊 3D'));
 const sel=choose('select');sel.id='tpnpalace-place';sel.setAttribute('aria-label','故宮院區定位');
 for(const [id,[label]] of Object.entries(choices)){const o=choose('option',label);o.value=id;sel.append(o)}
 const toggle=choose('input');toggle.type='checkbox';toggle.checked=true;toggle.id='tpnpalace-show';
 const label=choose('label');label.append(toggle,document.createTextNode(' 故宮原創 3D 外觀'));
 const buttons=choose('div');buttons.className='nation-buttons';
 const focusButton=choose('button','前往選取位置');focusButton.type='button';focusButton.onclick=()=>focus(sel.value);
 const google=choose('button','同位置 Google 3D');google.type='button';google.onclick=()=>document.getElementById('native-google3d')?.click();
 buttons.append(focusButton,google);
 const info=choose('small','移近故宮或選擇視角才下載圖資。');info.id='tpnpalace-status';info.style.display='block';info.setAttribute('role','status');
 const sources=choose('small');sources.style.display='block';panel.append(sel,label,buttons,info,sources);document.getElementById('county-layer-status')?.after(panel);
 function load(){
  if(D||loading||error)return;
  loading=true;info.textContent='載入故宮圖資…';
  fetch(src,{cache:'default'}).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(a=>{
   D=a;projected=Object.fromEntries(['buildings','areas'].map(key=>[key,a[key].map(f=>({...f,w:f.rings.map(r=>r.map(p=>api.geoToWorld(...p)))}))]));
   for(const [label,href] of a.sources){const s=choose('a',label);s.href=href;s.target='_blank';s.rel='noopener noreferrer';if(sources.childElementCount)sources.append(' · ');sources.append(s)}
   loading=false;update(true)
  }).catch(()=>{loading=false;error=true;info.textContent='故宮圖資暫無法載入。可重新勾選再試。'})
 }
 function focus(k='main'){
  if(!choices[k])k='main';
  selected=sel.value=k;panel.open=true;enabled=toggle.checked=true;error=false;load();
  const [label,[lon,lat],height]=choices[k];go({lon,lat,height,targetAbove:k==='main'?12:2,approach:[.42,.9]});return true
 }
 sel.onchange=()=>focus(sel.value);
 toggle.onchange=()=>{enabled=toggle.checked;error=false;update(true)};
 function build(){
  const groups=new Map();
  let scope;
  const tri=(k,a,b,c)=>{if([a,b,c].every(v=>v.every(Number.isFinite)))(scope[k]??=[]).push(...a,...b,...c)};
  const q=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
  const part=name=>{scope={};groups.set(name,scope)};
  const P=(a,y)=>[a[0],y,a[1]];
  const cap=(k,rs,y)=>{
   const pts=rs.flat();
   for(const ids of api.triangulate(rs[0],rs.slice(1)))tri(k,...ids.map(i=>P(pts[i],typeof y==='function'?y(...pts[i]):y)));
  };
  const wall=(k,r,b,t,upper=r)=>{r.forEach((p,i)=>{const j=(i+1)%r.length;
   q(k,P(p,typeof b==='function'?b(...p):b),P(r[j],typeof b==='function'?b(...r[j]):b),P(upper[j],t),P(upper[i],t))
  })};
  const block=(k,r,b,t,top=k)=>{wall(k,r,b,t);cap(top,[r],t)};
  const lc=(k,r,b,t,top=k)=>block(k,r.map(p=>A(...p)),b,t,top);
  const bx=(k,x,z,w,d,b,t)=>lc(k,rect(x,z,w,d),b,t);
  // Curved four-faced Chinese roof. Sections taper to a gold rectangular blind-top rim;
  // translucent photos aren't used, and tile lines are geometry on material batches.
  function roof(x,z,w,d,b,h,{topW=.67,topD=.21,lantern=false,material='green',n=22}={}){
   const f=(u,s,j)=>{
    const y=b+h*s**1.27,ww=w*.5*(1+(topW-1)*s),dd=d*.5*(1+(topD-1)*s);
    const L=u*2-1,tip=.44*h*Math.pow(Math.abs(L),7)*(1-s)*(1-s);
    return [[x+L*ww,z-dd,y+tip],[x+ww,z+L*dd,y+tip],[x-L*ww,z+dd,y+tip],[x-ww,z-L*dd,y+tip]][j]
   };
   const v=(u,s,j)=>{const [X,Z,H]=f(u,s,j);return P(A(X,Z),H)};
   for(let side=0;side<4;side++){
    const rows=n;
    for(let i=0;i<rows;i++)for(let p=0;p<5;p++){
     const a=i/rows,c=(i+1)/rows,l=p/5,u=(p+1)/5;
     q(material,v(a,l,side),v(c,l,side),v(c,u,side),v(a,u,side));
     if(p===0){
      const low=t=>{const j=v(t,0,side);return [j[0],j[1]-.16,j[2]]};
      q('gold',v(a,0,side),v(c,0,side),low(c),low(a))
     }
     if(i%2===0&&n>=16){
      const k=Math.min(c,a+.23/rows);
      const lift=p=>[p[0],p[1]+.035,p[2]];
      q('greenB',lift(v(a,l,side)),lift(v(k,l,side)),lift(v(k,u,side)),lift(v(a,u,side)));
     }
    }
   }
   const R=rect(x,z,w*topW,d*topD).map(p=>A(...p));
   cap('greenB',[R],b+h);
   for(const s of [-1,1]){
    bx('gold',x,z+s*d*topD*.5,w*topW+.65,.21,b+h-.01,b+h+.23);
    bx('gold',x+s*w*topW*.5,z,.24,d*topD+.12,b+h-.01,b+h+.23)
   }
   if(lantern)for(const s of [-1,1])bx('gold',x+s*w*topW*.5,z,.36,.34,b+h+.17,b+h+.73);
  }
  function columns(x,z,w,d,y,h,n=6){
   for(let i=0;i<n;i++){const x1=x+(i/(n-1)-.5)*w;for(const s of [-1,1]){
    bx('wood',x1,z+s*d*.5,.37,.39,y,y+h);
    bx('band',x1,z+s*d*.5,.66,.7,y,y+.26);
    bx('verm',x1,z+s*d*.5,.77,1,y+h-.43,y+h-.24)
   }}
  }
  function parapet(x,z,w,d,y){
   for(const zz of [z-d*.5,z+d*.5]){
    bx('post',x,zz,w,.24,y+.08,y+.26);bx('edge',x,zz,w,.25,y+.89,y+1.06);
    const n=Math.max(2,Math.ceil(w/1.7));for(let j=0;j<=n;j++)bx('edge',x-w*.5+j*w/n,zz,.23,.28,y,y+1.19)
   }
  }
  const main=projected.buildings.find(b=>b.kind==='main'),mainY=at(0,-7)+.9;
  part('正館｜主體、四層與五座樓閣');
  const mr=main.w[0];wall('stone',mr,(x,z)=>Math.min(g(x,z)-.15,mainY-.4),mainY+.65);wall('ivory',mr,mainY+.65,mainY+12.8);cap('flat',main.w,mainY+12.8);
  for(const h of [1.05,4.6,8.7,12.58])wall('edge',mr,mainY+h,mainY+h+.24);
  // Multi-bay frontage and white stone framing on the forward (southern) wall of the OSM outline.
  for(let k=-11;k<=11;k++){const x=k*4.1;if(Math.abs(k)>=2){
   bx('stone',x,-.21,.61,.51,mainY+1.0,mainY+12.5);
   for(const h of [1.48,5.35,9.3]){
    bx('beam',x+2,-.28,2.66,.22,mainY+h,mainY+h+2.5);
    bx('glass',x+2,-.43,1.95,.19,mainY+h+.31,mainY+h+2.21);
    bx('band',x+2,-.57,.09,.08,mainY+h+.21,mainY+h+2.32)
   }
  }}
  for(let j=-1;j<=1;j++){
   const X=j*5.6,Z=-.53,wh=j?2.08:2.4,Y=mainY+.68;
   bx('edge',X,Z,2*wh+.79,.35,Y,Y+5.48);
   const V=(x,y)=>P(A(x,Z-.26),y);
   q('dark',V(X-wh,Y),V(X+wh,Y),V(X+wh,Y+2.82),V(X-wh,Y+2.82));
   for(let k=0;k<20;k++){const a=k/20*Math.PI,c=(k+1)/20*Math.PI;
    tri('dark',V(X,Y+2.82),V(X+wh*Math.cos(a),Y+2.82+wh*Math.sin(a)),V(X+wh*Math.cos(c),Y+2.82+wh*Math.sin(c)));
   }
  }
  bx('blue',0,-.61,13.5,.22,mainY+9.3,mainY+11.23);
  bx('gold',0,-.72,14,.32,mainY+9.28,mainY+9.43);bx('gold',0,-.72,14,.32,mainY+11.22,mainY+11.38);
  bx('ivory',0,23,37,29,mainY+12.8,mainY+19.3);columns(0,23,36,24,mainY+13.07,5.96,9);
  roof(0,23,44,35,mainY+19.2,4.8,{topW:.64,topD:.27,lantern:true,n:38});
  bx('verm',0,23,25,14,mainY+23.95,mainY+26.4);
  roof(0,23,33,24,mainY+26.35,3.95,{topW:.68,topD:.23,lantern:true,n:30});
  for(const s of [-1,1]){
   // Four corner roof structures, left/right pairs. Source covers building footprint;
   // ornamental grouping/proportions are illustrative rather than measured.
   for(const z of [5.2,34]){
    const x=s*(z<10?53.7:52.5),ww=z<10?15.8:21,dd=z<10?21:16;
    bx('ivory',x,z,ww*.83,dd*.71,mainY+12.8,mainY+(z<10?17.82:18.82));
    columns(x,z,ww*.73,dd*.65,mainY+13.1,z<10?4.5:5.37,4);
    roof(x,z,ww,dd,mainY+(z<10?17.82:18.82),z<10?3.45:3.63,{topW:.57,topD:.20,lantern:true,n:21})
   }
  }
  for(const b of projected.buildings.filter(x=>x.kind!=='main')){
   const r=b.w[0],center=mean(r),y=g(...center);
   const high=b.height;
   part(b.name);
   if(b.kind==='pavilion'){
    // Footprint oriented along its longest supplied edge; octagonal Lan Pavilion stays octagonal.
    const e=r.map((p,i)=>[p,r[(i+1)%r.length]]).sort(([a,b],[c,d])=>Math.hypot(a[0]-b[0],a[1]-b[1])-Math.hypot(c[0]-d[0],c[1]-d[1])).at(-1);
    const xx=e[1][0]-e[0][0],zz=e[1][1]-e[0][1],l=Math.hypot(xx,zz),U=[xx/l,zz/l],V=[-zz/l,xx/l];
    const R=r.map(a=>[U[0]*(a[0]-center[0])+U[1]*(a[1]-center[1]),V[0]*(a[0]-center[0])+V[1]*(a[1]-center[1])]);
    const map=(x,z)=>[center[0]+x*U[0]+z*V[0],center[1]+x*U[1]+z*V[1]];
    const top=r.map((_,i)=>map(R[i][0]*.53,R[i][1]*.58));
    if(b.id!==262378403)cap('stone',[r],y+.14); // the western water pavilion remains open underneath
    r.forEach((p,i)=>{const j=(i+1)%r.length,c=[center[0]+.79*(p[0]-center[0]),center[1]+.79*(p[1]-center[1])];
     block('wood',rect(c[0],c[1],.28,.28),y-.2,y+high*.65);q('teal',P(p,y+high*.65),P(r[j],y+high*.65),P(top[j],y+high),P(top[i],y+high));
     q('gold',P(p,y+high*.625),P(r[j],y+high*.625),P(r[j],y+high*.66),P(p,y+high*.66));
    });cap('teal',[top],y+high)
   }else{
    const top=y+high;block(b.kind==='restaurant'?'band':'ivory',r,(x,z)=>Math.min(g(x,z)-.17,y-.31),top,'flat');
    for(let j=1;j<b.levels;j++)wall('edge',r,y+j*high/b.levels,y+j*high/b.levels+.22);
    for(let j=0;j<r.length;j++){const p=r[j],u=r[(j+1)%r.length],l=Math.hypot(p[0]-u[0],p[1]-u[1]);if(l<5)continue;
     const N=Math.min(16,Math.max(2,Math.round(l/4.3))),edge=(f,h)=>P([p[0]+(u[0]-p[0])*f,p[1]+(u[1]-p[1])*f],y+h);
     const out=v=>[v[0]+.23*(v[0]-center[0])/Math.max(1,Math.hypot(v[0]-center[0],v[2]-center[1])),v[1],v[2]+.23*(v[2]-center[1])/Math.max(1,Math.hypot(v[0]-center[0],v[2]-center[1]))];
     for(let floor=0;floor<b.levels;floor++)for(let k=0;k<N;k++){const a=(k+.17)/N,z=(k+.82)/N,Y=(floor+.37)*high/b.levels,H=Y+high/b.levels*.40;q(b.kind==='restaurant'?'blue':'glass',out(edge(a,Y)),out(edge(z,Y)),out(edge(z,H)),out(edge(a,H)))}
    }
   }
  }
  part('中軸華表大道｜階梯、石地坪與欄杆');
  function localSurface(x0,x1,z0,z1,k){
   const nu=Math.ceil((x1-x0)/4),nv=Math.ceil((z1-z0)/3);
   for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){
    const a=x0+(x1-x0)*i/nu,b=x0+(x1-x0)*(i+1)/nu,c=z0+(z1-z0)*j/nv,d=z0+(z1-z0)*(j+1)/nv;
    const F=(x,z)=>P(A(x,z),at(x,z)+.10);
    q(k,F(a,c),F(b,c),F(b,d),F(a,d))
   }
  }
  function stairs(z0,z1,W){
   const N=Math.ceil((z1-z0)/.5),dz=(z1-z0)/N;
   for(let j=0;j<N;j++){
    const a=z0+j*dz,b=a+dz;
    const h=at(0,a+dz*.6)+.16,ph=at(0,a-dz*.4)+.16;
    const left=.5*W;
    const F=(X,Z,Y)=>P(A(X,Z),Y);
    const adjust=(X,Z)=>at(X,Z)-at(0,Z);
    q(j%4?'stone':'edge',F(-left,a,h+adjust(-left,a)),F(left,a,h+adjust(left,a)),F(left,b,h+adjust(left,b)),F(-left,b,h+adjust(-left,b)));
    q('band',F(-left,a,h+adjust(-left,a)),F(left,a,h+adjust(left,a)),F(left,a,ph+adjust(left,a)),F(-left,a,ph+adjust(-left,a)));
   }
  }
  localSurface(-25,25,-41,-9,'stone');localSurface(-13,13,-131,-64,'path');localSurface(-10,10,-177,-143,'path');
  stairs(-196,-178,10.1);stairs(-141,-135.7,15.6);stairs(-63,-55.7,18.4);stairs(-47,-41,24);
  for(const sign of [-1,1]){
   for(const [lo,hi,x] of [[-192,-144,7.2],[-136,-62,16.4],[-55,-11,25.3]]){
    for(let z=lo;z<hi;z+=2.75){const y=at(x*sign,z),v=at(x*sign,z+2.74),a=x*sign;bx('edge',a,z,.29,.31,y,y+1.06);
     q('post',P(A(a-.14,z),y+.87),P(A(a-.14,z+2.74),v+.87),P(A(a-.14,z+2.74),v+1.05),P(A(a-.14,z),y+1.05))
    }
   }
  }
  part('天下為公牌樓｜六柱五間五樓與華表');
  // OSM way 607087716 maps the 24.06 m plan width; official NPM source gives six pillars and five roof bays.
  const GZ=-158.75,GX=-.36,K=.636,Gate=at(GX,GZ),X=x=>GX+K*x;
  for(const [j,c] of [-18.5,-11.8,-4.6,4.6,11.8,18.5].entries()){
   const x=X(c),y=at(x,GZ);
   bx('stone',x,GZ,1.54,1.46,y-.28,y+.42);bx('post',x,GZ,.72,.75,y+.42,Gate+(j===2||j===3?9.61:7.94));
   bx('edge',x,GZ,.98,1.04,Gate+(j===2||j===3?9.52:7.86),Gate+(j===2||j===3?9.99:8.31))
  }
  for(let j=0;j<5;j++){
   const x=X([-15.15,-8.2,0,8.2,15.15][j]),w=K*[7.4,8.05,10.0,8.05,7.4][j],h=[4.78,5.88,7.09,5.88,4.78][j]+Gate;
   bx('post',x,GZ,w-.32,1.07,h-.32,h+.80);bx('beam',x,GZ,w-.28,1.41,h+.61,h+.95);
   roof(x,GZ,w,3.08,h+.9,1.52,{topW:.63,lantern:true,n:15});
  }
  bx('blue',GX,GZ-.65,3.87,.18,Gate+7.18,Gate+7.67);
  for(const x of [-9.9,9.9]){
   const z=GZ+10.3,y=at(x,z);bx('stone',x,z,1.60,1.55,y-.15,y+.40);
   const r=ring(x,z,.38,.38,10).map(v=>A(...v));block('post',r,y+.38,y+5.93);bx('edge',x,z,1.65,.34,y+5.32,y+5.55);block('edge',ring(x,z,.54,.54,10).map(v=>A(...v)),y+5.90,y+6.16)
  }
  for(const a of projected.areas.filter(f=>f.kind!=='park')){
   // Mark only mapped water and parking footprints. They are terrain-coupled, not real-time parking information.
   part(a.name+'｜'+a.id);
   cap(a.kind==='water'?'pond':'asphalt',a.w,(x,z)=>g(x,z)+(a.kind==='water'?.069:.047))
  }
  const result=new Group();for(const [name,batch] of groups){
   const zone=new Group();zone.name=name;result.add(zone);
   for(const [k,p] of Object.entries(batch)){
    if(!p.length)continue;
    const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.computeVertexNormals();b.computeBoundingSphere();
    const o=new Mesh(b,mtl(k));o.name=k;zone.add(o)
   }
  }return {root:result};
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3)return false;
  const r=row.pts,A=area(r),c=mean(r);
  return records.some(({r:P,a,c:q})=>Math.hypot(c[0]-q[0],c[1]-q[1])<19&&A>a*.61&&A<a*1.35&&r.filter(x=>inside(x,P)||distance(x,P)<1.75).length>=r.length*.84&&P.filter(x=>inside(x,r)||distance(x,r)<1.75).length>=P.length*.83);
 }
 function clear(){
  if(!built)return;built.root.traverse(v=>v.geometry?.dispose());built.root.removeFromParent();built=null;records=[];revision++;
 }
 function update(force=false){
  const time=performance.now();if(!force&&time<next)return;next=time+475;
  const t=m.controls.target,R=m.camera.position.distanceTo(t),p=A(0,-115);
  const visible=enabled&&state.buildings!==false&&R<1650&&Math.hypot(t.x-p[0],t.z-p[1])<720;
  if(visible&&!D&&!loading&&!error)load();
  waiting=false;
  if(visible&&D){
   const probes=[A(0,-8),A(-.36,-158.75),...projected.buildings.map(f=>mean(f.w[0])),...projected.areas.map(f=>mean(f.w[0]))];
   const heights=probes.map(p=>g(...p));waiting=!heights.every(Number.isFinite);
   const key=waiting?'':heights.map(v=>Math.round(v*3)).join(':');
   if(!waiting&&(!built||built.key!==key)){
    clear();built={...build(),key};root.add(built.root);
    records=projected.buildings.map(b=>({r:b.w[0],c:mean(b.w[0]),a:area(b.w[0])}));revision++;
   }
  }
  const show=visible&&!!built&&!waiting;if(show!==root.visible){root.visible=show;revision++}
  if(revMasked!==revision){for(const [o,{original,replacement}] of old){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}old.clear();revMasked=revision}
  if(root.visible){
   const visit=(o,rows)=>{
    if(!o?.visible||!o.geometry||!rows?.length||old.has(o)||seen.get(o)===revision)return;
    seen.set(o,revision);const keep=rows.filter(r=>!maskRow(r));if(keep.length===rows.length)return;
    const original=o.geometry,replacement=api.buildGeometry(keep,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);
    if(!replacement||replacement===original)return;o.geometry=replacement;old.set(o,{original,replacement})
   };
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   const live=m.studio?.live;if(live?.root.visible)for(const r of live.cells?.values?.()||[])visit(r.obj,r.domeSourceRows)
  }
  const text=error?'故宮圖資暫無法載入。可重新勾選再試。':waiting?'等待地形資料，避免模型漂浮。':loading?'載入故宮圖資…':show?'正館、周邊館舍與園區設施已載入。外觀、階梯與未標註尺寸為示意；原道路保留。':'移近故宮或選擇視角才下載圖資。';
  if(info.textContent!==text)info.textContent=text
 }
 return {root,focus,update,maskRow,revision:()=>revision,stats:()=>({selected,loading,waiting,active:root.visible,buildings:records.length,areas:D?.areas?.length||0,sections:built?.root.children.length||0,masked:old.size})}
}
globalThis.A21TpnPalace={install};
})();
