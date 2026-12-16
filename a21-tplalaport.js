/* LaLaport 南港｜台灣人壽 C3 · original 3D exterior study. OSM way 1009409905–8 © OpenStreetMap contributors, ODbL.
   Footprints, not survey, construction or routing data. Architectural articulation inferred from public references. */
(()=>{
'use strict';
const origin=[121.618,25.0593];
const spots={
 overview:['LaLaport 南港｜商場與三座辦公塔樓',origin,150,57,[-1.85,-.93]],
 atrium:['經貿二路｜弧形金屬百葉與玻璃門廳',[121.617281,25.059397],26,21,[-2.68,-.85]],
 towers:['D、E、F 棟｜高樓層連通空橋',[121.61813,25.05886],102,75,[1.99,1.49]],
 roof:['屋頂露臺｜多功能展演廳',[121.617731,25.05946],142,33,[-.86,.51]],
 south:['南側｜展覽館方向二樓銜接',[121.6180207,25.0585038],29,10,[1.57,1.64]],
 east:['東側｜機廠平台方向二樓銜接',[121.618526,25.0596478],27,10,[2.4,-.61]]
};
const color={glass:0x41667a,gl2:0x57869a,sky:0x7199aa,tint:0x3d5e73,shade:0x263e50,band:0x8fa6b1,fin:0xb4c5c9,lip:0xe6ebea,frame:0x334a54,steel:0x61747c,bronze:0x95632e,wood:0x785333,brass:0xd19b50,gold:0xecc170,roof:0x9fa8a6,plant:0x5f805a,grass:0x829662,tree:0x456f59,paving:0xc1bcaf};
const cen=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const b=r[(i+1)%r.length];return a+p[0]*b[1]-b[0]*p[1]},0))*.5;
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const inside=(p,r)=>r.reduce((v,[x,z],i)=>{const [a,b]=r[(i+1)%r.length];return (z>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-z)/(b-z)+x?!v:v},false);
const dist=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t)}));
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('east'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;const pr=p=>api.geoToWorld(...p);
 const root=new Group();root.name='臺北｜南港 LaLaport 與 C3 辦公園區';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const o=document.createElement(t);if(s)o.textContent=s;return o};
 const panel=el('details');panel.id='tplalaport-panel';panel.className='county-audit';panel.append(el('summary','LaLaport 南港｜商場與 C3 塔樓'));
 const sel=el('select');sel.id='tplalaport-place';sel.setAttribute('aria-label','選擇商場、辦公塔樓或空橋口');
 for(const [k,[n]] of Object.entries(spots)){const o=el('option',n);o.value=k;sel.append(o)}
 const ck=el('input');ck.id='tplalaport-show';ck.type='checkbox';ck.checked=true;
 const label=el('label');label.append(ck,document.createTextNode(' 商場外觀與辦公塔樓'));
 const btns=el('div');btns.className='nation-buttons';const jump=el('button','前往選取位置'), photo=el('button','同位置 Google 3D');jump.type=photo.type='button';jump.onclick=()=>focus(sel.value);photo.onclick=()=>document.querySelector('#native-google3d')?.click();btns.append(jump,photo);
 const status=el('small'),refs=el('small');status.id='tplalaport-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');sel.style.cssText='max-width:100%;width:100%;padding:6px';panel.append(sel,label,btns,status,refs);
 document.querySelector('#county-layer-status')?.after(panel);
 let data=null,enabled=true,loading=false,error=false,waiting=0,next=0,rev=0,selected='overview',shown=[];
 const made=new Map(),mats=new Map();
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{
  if(!mats.has(k)){
   const glazing=['glass','gl2','sky','tint'].includes(k),metal=['brass','gold','bronze','fin','lip','steel'].includes(k);
   mats.set(k,new MeshStandardMaterial({color:color[k],side:2,roughness:glazing?.25:metal?.46:.87,metalness:glazing?.16:metal?.18:.015}));
  }return mats.get(k);
 };
 const O=pr(origin);
 const datum=()=>{const d=g(...O);return Number.isFinite(d)?d:null};
 function load(){
  if(data||loading||error)return;loading=true;
  fetch(new URL('./data/tplalaport/campus.json?v=laport1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(x=>{
   for(const f of x.buildings){f.w=f.rings.map(r=>r.map(pr));f.c=pr(f.point);f.a=area(f.w[0]);}
   data=x;
   for(const [n,u] of x.sources){const link=el('a',n);link.href=u;link.rel='noopener noreferrer';link.target='_blank';if(refs.childElementCount)refs.append(' · ');refs.append(link);}
   loading=false;update(true)
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 function focus(k='overview'){
  if(!Object.hasOwn(spots,k))k='overview';
  selected=sel.value=k;enabled=ck.checked=true;error=false;panel.open=true;load();
  const [,[lon,lat],height,targetAbove,approach]=spots[k];
  go({lon,lat,height:height*(innerWidth<600?(k==='overview'?1.64:k==='atrium'?1.42:1.52):1),targetAbove,approach});update(true);return true;
 }
 sel.onchange=()=>focus(sel.value);ck.onchange=()=>{enabled=ck.checked;error=false;update(true)};
 function make(f,b){
  const out={},o=new Group();o.name=f.name;o.userData.lalaportID=f.id;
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
  const at=(u,v)=>[O[0]+u,O[1]-v],TAU=Math.PI*2;
  const rect=(x,y,a,d)=>[at(x,y),at(a,y),at(a,d),at(x,d)];
  const block=(t,u,v,U,V,H,J,r=t)=>shell(t,[rect(u,v,U,V)],b+H,b+J,r);
  const plate=(t,p,h,d,r=t)=>{shell(t,[p],b+h,b+h+d,r);cap(t,[p],b+h)};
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
  const garden=(u,v,w,h,n)=>{
   block('plant',u,v,u+w,v+1.5,h,h+.41,'grass');
   for(let j=0;j<n;j++){
    const x=u+(j+.5)*w/n,H=h+1.6+(j*17%5)*.17;
    block('wood',x-.1,v+.65,x+.1,v+.87,h+.4,H-.2);
    const r=1+(j*47%6)*.087;
    const a=Array.from({length:6},(_,i)=>at(x+Math.cos(i*Math.PI/3)*r,v+.8+Math.sin(i*Math.PI/3)*r*.85));
    shell(j%3?'tree':'plant',[a],b+H-.53,b+H+.49,'grass')
   }
  };
  // Each facade strip follows the mapped edge and projects outward, including chamfers.
  function edge(j){
   const a=R[j],d=R[(j+1)%R.length],L=near(a,d);
   const nx=(d[1]-a[1])/L,nz=(a[0]-d[0])/L,m=lerp(a,d,.5);
   const s=inside([m[0]+nx*.04,m[1]+nz*.04],R)?-1:1;
   const p=(u,k)=>[a[0]+(d[0]-a[0])*u/L+s*nx*k,a[1]+(d[1]-a[1])*u/L+s*nz*k];
   const w=(u,k,y)=>P(p(u,k),b+y);
   const face=(t,l,r,y,Y,k)=>q(t,w(l,k,y),w(r,k,y),w(r,k,Y),w(l,k,Y));
   const fin=(t,l,y,Y,h,d)=>{face(t,l,l+h,y,Y,d);q('steel',w(l,0,y),w(l,d,y),w(l,d,Y),w(l,0,Y))};
   const shelf=(t,y,h,k)=>{face(t,0,L,y,y+h,k);for(const a of [y,y+h])q(t,w(0,0,a),w(0,k,a),w(L,k,a),w(L,0,a))};
   return {p,L,face,fin,shelf};
  }
  if(f.style==='mall'){
   shell('shade',f.w,above(-.52),b+f.h,'roof');
   for(let j=0;j<R.length;j++){
    const {L,p,face,fin,shelf}=edge(j),n=Math.max(1,Math.round(L/3.35)),d=L/n;
    for(let i=0;i<n;i++){
     const a=d*i,z=a+d,shade=(i*3+j*2)%7;
     face(shade>2?'glass':'gl2',a+.09,z-.08,.29,7.58,.07);
     face(shade%3?'gl2':'sky',a+.09,z-.08,8.17,13.51,.07);
     fin(i%3?'fin':'lip',a,.07,13.82,i%3?.11:.27,i%3?.21:.43);
     if(i%3===0)fin('steel',a+.3,14.3,32.62,.24,.25);
     face('steel',a+.1,z-.1,14.1,32.61,.046);
     for(let t=0;t<3;t++){
      const y=14.5+t*6;
      face(shade%4?'glass':'tint',a+.15,z-.17,y+.57,y+4.76,.086);
      if((i+j)%5===0)fin('band',a+.48,y+.55,y+4.83,.27,.24);
     }
    }
    for(const y of [5.8,7.72,13.65,19.8,25.81,31.54,33.09])shelf(y===7.72||y===33.09?'lip':'fin',y,y===13.65?.49:.23,y===7.72?1.12:.52);
    if(j>3&&j<27)for(let h=0;h<4;h++)face('band',0,L,26.56+h*.83,26.76+h*.83,.39);
    if(j===3||j===7||j===15||j===16){
     const len=Math.min(21.2,L-1.2),u=(L-len)/2;
     face('shade',u-.47,u+len+.47,20.39,26.2,.58);
     sign('LaLaport',len,4.95,p(u,.63),p(u+len,.63),b+20.8,'#10579b','#ffffff');
    }
   }
   // Round performance-hall drum. Each brass ribbon has a swept return over a darker louver cavity.
   const circle=(a,r)=>at(-42.5+r*Math.cos(a),11.2+r*Math.sin(a));
   const ring=(r,n=80)=>Array.from({length:n},(_,i)=>circle(TAU*i/n,r));
   const crest=a=>20.9+1.9*Math.sin(2*a+.16)+1.3*Math.cos(3*a-.15);
   const baseR=ring(35.13);
   shell('bronze',[baseR],b+24.45,b+43.7,'paving');
   for(let j=0;j<80;j++){
    const a=TAU*j/80,A=TAU*(j+1)/80;
    const V=(u,r,h)=>P(circle(u,r),b+h);
    const band=(k,r,h,H,l,L)=>q(k,V(a,r,h),V(A,r,H),V(A,r,L),V(a,r,l));
    const turn=(k,r,R,h,H)=>q(k,V(a,r,h),V(A,r,H),V(A,R,H),V(a,R,h));
    const l=crest(a),L=crest(A);
    band('wood',35.58,l,L,43.94,43.94);
    turn('brass',34.87,35.69,l,L);
    for(let i=0;i<27;i++){
     const s=i/27,u=(i+.61)/27,r=35.87+.25*Math.cos(i*.28+a*2);
     const h=l+(43.9-l)*s,H=L+(43.9-L)*s;
     band(i%6===0?'gold':'brass',r,h,H,l+(43.9-l)*u,L+(43.9-L)*u);
    }
    band('gold',36.2,l-.12,L-.12,l+.3,L+.3);
    band('brass',35.93,43.67,43.67,44.48,44.48);
    turn('gold',34.49,35.94,44.48,44.48);
    band('bronze',34.49,43.61,43.61,44.48,44.48);
    if(a>1.95&&a<4.12){
     band(j%6?'tint':'gl2',36.9,8.05,8.05,l-.44,L-.44);
     band('lip',37.22,l-.69,L-.69,l-.14,L-.14);
     turn('steel',35.42,37.22,l-.39,L-.39);
     turn('lip',35.1,38.91,7.63,7.63);
     turn('band',35.14,38.91,7.38,7.38);band('lip',38.91,7.37,7.37,7.64,7.64);
     q('fin',V(a,37,7.87),V(a+.006,37,7.87),V(a+.006,37,l-.54),V(a,37,l-.54));
    }
   }
   sign('LaLaport',22,5.2,at(-80.01,22.2),at(-80.01,.2),b+25.1,'#0d5898','#ffffff');
   sign('MITSUI SHOPPING PARK',21,1.28,at(-80.01,21.7),at(-80.01,.7),b+30.31,'#0d5898','#ffffff');
   // Roof-level concrete ring, recessed glazed light, joint strips, roof planters and screened cores.
   for(const r of [13,22.5,31.5])plate('fin',ring(r),43.71,.14,'roof');
   plate('steel',ring(12.68),43.79,.39,'gl2');
   for(let j=0;j<24;j++){
    const a=TAU*j/24;
    q('fin',P(circle(a,.2),b+44.23),P(circle(a+.018,.2),b+44.23),P(circle(a+.018,12.5),b+44.23),P(circle(a,12.5),b+44.23));
   }
   for(const [x,y,w,l] of [[-42,-54,46,19],[5,-18,14,34],[-31,50,48,11]]){
    block('paving',x-3,y-3,x+w+3,y+l+3,33.19,33.42);
    block('steel',x,y,x+w,y+l,33.42,35.1,'band');
    for(let a=0;a<w-1;a+=2.7)block('fin',x+a,y+.3,x+a+.28,y+l-.3,35.1,35.34);
    garden(x,y-2.6,w,33.43,Math.round(w/4.3));
   }
   // L2 landings aligned to the corresponding surveyed-on-map way endpoints. Links are in the precinct layer.
   for(const j of [9,15,4]){
    const a=R[(j+R.length-1)%R.length],z=R[(j+1)%R.length],u=R[j],s=near(a,z);
    const dx=(z[0]-a[0])/s,dz=(z[1]-a[1])/s;
    const p=(x,y)=>[u[0]+dx*x-dz*y,u[1]+dz*x+dx*y];
    for(const [h,t] of [[7.69,.31],[12.41,.34]])plate('lip',[p(-4,-1.8),p(4,-1.8),p(4,2.23),p(-4,2.23)],h,t,'fin');
    for(const x of [-3.51,3.27])plate('steel',[p(x,.81),p(x+.25,.81),p(x+.25,1.09),p(x,1.09)],8,4.55);
    q('glass',P(p(-3.36,.55),b+8),P(p(3.36,.55),b+8),P(p(3.36,.55),b+12.42),P(p(-3.36,.55),b+12.42));
   }
  }else{
   const top=f.h-4.1,nFloor=f.levels-6,h=(top-33.2)/nFloor;
   shell('shade',f.w,b+33.12,b+top,'band');
   for(let j=0;j<R.length;j++){
    const {L,p,face,fin,shelf}=edge(j);if(L<.58)continue;
    const n=Math.max(1,Math.round(L/2.55)),d=L/n;
    for(let u=0;u<n;u++){
     const l=u*d,r=l+d,wide=(u+j*2)%7===0;
     for(let i=0;i<nFloor;i++){
      const y=33.2+h*i,m=(3*u+5*j+i+Math.floor(i/4)+Math.floor(u/3)*4)%17;
      face(m===0?'tint':m<5?'sky':m<14?'gl2':'glass',l+.04,r-.06,y+.24,y+h-.66,.047);
      if(m%6===0)face('band',l+.1,r-.1,y+h-.64,y+h-.33,.067);
     }
     fin(wide?'lip':'fin',l,33.18,top+.8,wide?.26:.098,wide?.55:.2);
     if(wide)fin('band',l+.41,33.39,top,.11,.36);
    }
    for(let i=0;i<=nFloor;i++){
     const y=33.2+i*h;face('band',0,L,y-.19,y+.1,.097);
     if(i%4===0||i===nFloor)shelf('lip',y-.26,.42,.62);
    }
    shelf('steel',top+.12,1.35,.09);
    shelf('fin',top+1.46,.24,.29);
   }
   const inset=s=>R.map(p=>lerp(c,p,s));
   plate('frame',inset(.8),top,.96,'roof');
   plate('steel',inset(.61),top+.95,2.95,'fin');
   for(const s of [.49,.38,.29])plate('band',inset(s),top+3.92,.16,'steel');
   // D–E upper office connector: distinct from public L2 footbridges.
   if(f.style==='D'){
    const a=at(-1.6,-72.8),z=at(29.65,-36),d=near(a,z),x=(z[0]-a[0])/d,y=(z[1]-a[1])/d;
    const p=(u,v)=>[a[0]+u*x-v*y,a[1]+u*y+v*x];
    const r=[p(0,-3.6),p(d,-3.6),p(d,3.6),p(0,3.6)];
    plate('steel',r,96.63,1.35,'lip');plate('fin',r,102.46,.78,'roof');
    for(const k of [3.44,-3.44]){
     const v=(u,t,h)=>P(p(u,t),b+h);
     q('glass',v(0,k,97.9),v(d,k,97.9),v(d,k,102.52),v(0,k,102.52));
     const t=k*1.026;
     for(let i=0;i<17;i++){
      const u=i*d/17;
      q('lip',v(u,t,97.9),v(u+.19,t,97.9),v(u+.19,t,102.5),v(u,t,102.5));
     }
    }
   }
  }
  for(const [k,xyz] of Object.entries(out)){
   const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(xyz,3));geo.computeVertexNormals();geo.computeBoundingSphere();const obj=new Mesh(geo,mat(k));obj.name=k;o.add(obj);
  }
  return o;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3||row.underground||row.layer<0)return false;
  const r=row.pts,A=area(r),c=cen(r);
  return shown.some(f=>near(c,f.c)<127&&A>f.a*.57&&A<f.a*1.38&&r.filter(p=>inside(p,f.w[0])||dist(p,f.w[0])<2.7).length>=r.length*.84&&f.w[0].filter(p=>inside(p,r)||dist(p,r)<2.7).length>=f.w[0].length*.83);
 }
 function update(force=false){
  const time=performance.now();if(!force&&time<next)return;next=time+270;
  const t=m.controls.target,c=[t.x,t.z],D=m.camera.position.distanceTo(t);
  const wanted=enabled&&state.buildings!==false&&!m.studio?.rail?.isolated&&D<1470&&near(O,c)<730;
  if(wanted&&!data&&!loading&&!error)load();
  const b=datum(),active=!!(wanted&&data&&b!==null);waiting=!!(wanted&&data&&b===null);
  if(active){
   for(const f of data.buildings){
    const prev=made.get(f.id),k=Math.round(b*100);
    if(prev&&k===prev.k)continue;
    if(prev){prev.o.traverse(o=>{o.geometry?.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});prev.o.removeFromParent()}
    const o=make(f,b);root.add(o);made.set(f.id,{o,k});
   }
  }
  if(active!==root.visible){root.visible=active;shown=active?data.buildings:[];rev++}
  const note=selected==='towers'?'D、E 棟間為高層辦公空橋示意，與商場二樓人行空橋不同。':selected==='atrium'?'西側展演廳採弧形金屬百葉、深色玻璃與水平飾帶。':selected==='south'||selected==='east'?'商場二樓銜接處為外觀示意，非即時開放或通行資訊。':'經貿二路｜商場 B1–6F 與 D、E、F 辦公塔樓。';
  const text=error?'商場資料未載入，請重新勾選。':loading?'載入 LaLaport 南港…':active?note+' 輪廓依公開圖資，高度、材料、屋頂與銜接細節為推估。':waiting?'等候地形載入，以免建物浮空。':'前往商場或靠近時載入。';
  if(status.textContent!==text)status.textContent=text;
 }
 return {root,focus,update,maskRow,datum,revision:()=>rev,stats:()=>({selected,active:root.visible,loading,waiting,buildings:data?.buildings.length||0,visibleIDs:shown.map(f=>f.id),datum:datum(),towers:3,officeBridge:1})};
}
globalThis.A21TpLalaport={install};
})();
