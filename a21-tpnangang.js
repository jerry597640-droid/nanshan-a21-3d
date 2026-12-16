/* 南港車站／CITYLINK／轉乘廣場。© OpenStreetMap contributors. Original native visual model, not a navigation or surveying map. */
(()=>{
'use strict';
const spots={
 overview:['南港車站・CITYLINK 全景',[121.60576568,25.05265064],243,44,[-.45,1.32]],
 towers:['共構雙塔｜辦公與旅館',[121.60656094,25.05280588],152,72,[.71,1.42]],
 station:['南側入口｜忠孝東路七段',[121.606864,25.052496],50,7,[.46,1.55]],
 north:['北側入口｜南興公園與市民大道',[121.6070709,25.05344706],53,7,[-.5,-1.35]],
 west:['西側入口｜跨 325 巷連接段',[121.60535743,25.0525759],51,10,[.18,1.47]],
 citylink:['CITYLINK｜C 棟與影城',[121.60497274,25.05258746],104,28,[-.53,1.19]],
 parking:['P 棟｜C、P 棟連通橋',[121.60414247,25.05250911],92,17,[-.43,-1.2]],
 bus:['原南港轉運站西站｜梯田式裙樓',[121.60611301,25.0523122],58,10,[.33,1.29]],
 mrt:['捷運 BL22｜地面出口 1、2',[121.60715967,25.05194856],137,5,[.16,.63]],
 link1:['1A｜站內連通口・西側方向示意',[121.60654076,25.05223421],67,4,[.23,.94]],
 link2:['2A｜站內連通口・東側方向示意',[121.607572,25.05241819],67,4,[.23,.94]]
};
const color={blue:0x17568a,clay:0x9b573d,terra:0xb56d4c,sand:0xd9bd9f,tree:0x547451,glass:0x436373,gl2:0x668897,sky:0x7898a9,tint:0x436979,shade:0x2c4454,band:0x96aab0,fin:0xadb8b8,lip:0xced3ce,frame:0x3c515b,ring:0x56646a,inner:0xa48a64,warm:0xe2be7e,roof:0x859398,white:0xece9db,plant:0x6a8557,grass:0x7c9264,paving:0xb0aa98,entry:0xbbb6a8,wood:0x966f50};
const cen=r=>r.reduce((s,p)=>[s[0]+p[0]/r.length,s[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const b=r[(i+1)%r.length];return a+p[0]*b[1]-b[0]*p[1]},0))*.5;
const near=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
const inside=(p,r)=>r.reduce((v,[x,z],i)=>{const [a,b]=r[(i+1)%r.length];return (z>p[1])!==(b>p[1])&&p[0]<(a-x)*(p[1]-z)/(b-z)+x?!v:v},false);
const dist=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],u=b[0]-a[0],v=b[1]-a[1],t=Math.max(0,Math.min(1,((p[0]-a[0])*u+(p[1]-a[1])*v)/(u*u+v*v||1)));return Math.hypot(p[0]-a[0]-u*t,p[1]-a[1]-v*t)}));
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('east'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;const pr=p=>api.geoToWorld(...p);
 const root=new Group();root.name='臺北｜南港車站綜合大樓與轉乘';root.visible=false;m.scene.add(root);
 const el=(t,s)=>{const o=document.createElement(t);if(s)o.textContent=s;return o};
 const panel=el('details');panel.id='tpnangang-panel';panel.className='county-audit';panel.append(el('summary','南港車站｜CITYLINK 與捷運 BL22'));
 const sel=el('select');sel.id='tpnangang-place';sel.setAttribute('aria-label','選擇車站或出口');
 for(const [k,[n]] of Object.entries(spots)){const o=el('option',n);o.value=k;sel.append(o)}
 const labels=el('input');labels.type='checkbox';labels.id='tpnangang-markers';labels.checked=true;
 const lab=el('label');lab.append(labels,document.createTextNode(' 出口標示'));
 const ck=el('input');ck.id='tpnangang-show';ck.type='checkbox';ck.checked=true;
 const label=el('label');label.append(ck,document.createTextNode(' 站體、商場與出口'));
 const btns=el('div');btns.className='nation-buttons';const jump=el('button','前往選取位置'), photo=el('button','同位置 Google 3D');jump.type=photo.type='button';jump.onclick=()=>focus(sel.value);photo.onclick=()=>document.querySelector('#native-google3d')?.click();btns.append(jump,photo);
 const status=el('small'),refs=el('small');status.id='tpnangang-status';status.style.display=refs.style.display='block';status.setAttribute('role','status');sel.style.cssText='max-width:100%;width:100%;padding:6px';panel.append(sel,label,lab,btns,status,refs);
 document.querySelector('#county-layer-status')?.after(panel);
 let data=null,enabled=true,loading=false,error=false,waiting=0,next=0,rev=0,mRev=-1,selected='overview',shown=[];
 const made=new Map(),mats=new Map(),old=new Map(),seen=new WeakMap();
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:color[k],side:2,roughness:k==='glass'||k==='gl2'?.32:k==='water'?.37:.83,metalness:k==='glass'||k==='gl2'?.12:.02}));return mats.get(k)};
 const points=['overview','mrt','parking'].map(k=>pr(spots[k][1]));
 function load(){
  if(data||loading||error)return;loading=true;
  fetch(new URL('./data/tpnangang/campus.json?v=ngrail2',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(x=>{
   for(const f of [...x.buildings,...x.areas]){f.w=f.rings.map(r=>r.map(pr));f.c=pr(f.point);f.a=area(f.w[0]);}
   data=x;
   for(const item of x.exits){spots[item.id]=[item.name,item.point,21,2.8,item.id==='exit1'?[-1.05,-.77]:[-.34,-1.3]];const o=el('option',item.name);o.value=item.id;sel.append(o)}
   if(x.exits.some(e=>e.id===pending)){focus(pending);pending='';}
   for(const item of [...x.exits,...x.facilities]){
    const btn=el('button',item.text);btn.type='button';btn.title=item.name;btn.setAttribute('aria-label',item.name);
    btn.style.cssText='pointer-events:auto;position:absolute;transform:translate(-50%,-100%);border-radius:6px;border:1px solid #e7f4ef;box-shadow:0 1px 6px #12243255;color:white;font:700 12px system-ui;padding:4px 6px;background:'+(item.lift!=null?'#154f83':'#203b52');btn.hidden=true;
    btn.onclick=()=>{if(Object.hasOwn(spots,item.id))focus(item.id);else go({lon:item.point[0],lat:item.point[1],height:48,targetAbove:3,approach:[.04,.77]})};
    layer.append(btn);pins.push({btn,item,pt:pr(item.point)})
   }
   for(const [n,u] of x.sources){const link=el('a',n);link.href=u;link.rel='noopener noreferrer';link.target='_blank';if(refs.childElementCount)refs.append(' · ');refs.append(link);}
   loading=false;update(true)
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 const layer=el('div');layer.id='tpnangang-marks';layer.hidden=true;layer.style.cssText='position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:7';document.body.append(layer);
 let pending='',clock=0;const pins=[];
 function marks(force){
  const D=m.camera.position.distanceTo(m.controls.target),on=root.visible&&labels.checked&&D<332;
  if(layer.hidden===on)layer.hidden=!on;if(!on||(!force&&performance.now()<clock))return;clock=performance.now()+60;
  const occ=[];const rect=m.renderer?.domElement?.getBoundingClientRect?.()||{left:0,top:0,width:innerWidth,height:innerHeight};
  const menu=document.getElementById('native-national-panel');if(menu?.open){const q=menu.getBoundingClientRect();occ.push([q.left,q.top,q.right,q.bottom])}
  for(const {btn,item,pt} of pins.slice().sort((a,b)=>Number(b.item.id===selected)-Number(a.item.id===selected))){
   const h=g(...pt);if(!Number.isFinite(h)){btn.hidden=true;continue}
   const p=new api.Vector3(pt[0],h+(item.lift!=null?5:4),pt[1]).project(m.camera),x=(1+p.x)*rect.width/2+rect.left,y=(1-p.y)*rect.height/2+rect.top;
   const ok=p.z>=-1&&p.z<=1&&x>42&&x<innerWidth-42&&y>57&&y<innerHeight-40&&!occ.some(([l,t,r,b])=>x+40>l&&x-40<r&&y+2>t&&y-30<b);
   btn.hidden=!ok;if(ok){occ.push([x-40,y-30,x+40,y+2]);btn.style.left=x+'px';btn.style.top=y+'px'}
  }
 }
 labels.onchange=()=>marks(true);
 function focus(k='overview'){
  if(!Object.hasOwn(spots,k)){if(/^exit[12]$/.test(k))pending=k;k='overview'}
  selected=sel.value=k;enabled=ck.checked=true;error=false;panel.open=true;load();
  const [,[lon,lat],height,targetAbove,approach]=spots[k];go({lon,lat,height:height*(innerWidth<600?(k==='overview'?1.93:k==='mrt'?1.87:k==='towers'?1.69:1.41):1),targetAbove,approach});update(true);return true
 }
 sel.onchange=()=>focus(sel.value);ck.onchange=()=>{enabled=ck.checked;error=false;update(true)};
 function make(f,b,kind){
  const out={},o=new Group();o.name=f.name;o.userData.nangangID=f.id;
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
  // Grid aligned with the station, +u approximately east, +v approximately north.
  const O=pr([121.606,25.053]),cos=.984807753,sin=.173648178;
  const at=(u,v)=>[O[0]+u*cos-v*sin,O[1]-u*sin-v*cos];
  const rect=(x,y,a,d)=>[at(x,y),at(a,y),at(a,d),at(x,d)];
  const block=(t,u,v,U,V,H,J,r=t)=>shell(t,[rect(u,v,U,V)],b+H,b+J,r);
  const plate=(t,p,h,d,r=t)=>{shell(t,[p],b+h,b+h+d,r);cap(t,[p],b+h)};
  const tx=(s,u,v,w,y,h,C,D)=>sign(s,w,h,at(u,v),at(u+w,v),b+y,C,D);
  const piece=k=>f.pieces[k].map(r=>r.map(pr));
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
   const wide=style==='mall',steps=wide?4.5:3.4;
   for(let j=0;j<r.length;j++){
    const a=r[j],z=r[(j+1)%r.length],L=near(a,z);if(L<.25)continue;
    const nx=(z[1]-a[1])/L,nz=(a[0]-z[0])/L,mid=lerp(a,z,.5),side=inside([mid[0]+nx*.05,mid[1]+nz*.05],r)?-1:1;
    const pt=(u,k,y)=>[a[0]+(z[0]-a[0])*u+nx*k*side,y,a[1]+(z[1]-a[1])*u+nz*k*side],N=Math.max(1,Math.round(L/steps));
    const face=(t,u,v,l,h,off)=>q(t,pt(u,off,l),pt(v,off,l),pt(v,off,h),pt(u,off,h));
    for(let l=0;l<n;l++){
     const y=lo+(hi-lo)*l/n,Y=lo+(hi-lo)*(l+1)/n;
     for(let i=0;i<N;i++){
      const k=(i*7+l*3+j*11+(i>>2))%13;
      face(wide?(k<3?'inner':'shade'):style==='hotel'?(k%7===0?'glass':'tint'):(k%9===0?'sky':'gl2'),(i+.029)/N,(i+.971)/N,y+.15,Y-(wide?.73:.55),.048)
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
  function tower(u,v,U,V,hotel){
   const mid=(u+U)*.5;
   const oct=(x,y,a,d,t)=>[at(x+t,y),at(a-t,y),at(a,y+t),at(a,d-t),at(a-t,d),at(x+t,d),at(x,d-t),at(x,y+t)];
   const r=oct(u,v,U,V,1.95);
   shell('frame',[r],b+29,b+132.3,'roof');
   glass(r,b+29.4,b+132.3,24,hotel?'hotel':'office');
   for(const z of [v-.36,V+.05]){
    for(let i=0;i<11;i++){
     const x=u+3+(U-u-6)*i/10;
     block(i%5?'fin':'lip',x-.13,z,x+.13,z+.34,31,132.9)
    }
    for(const [l,t] of [[30,.72],[50,.32],[80,.32],[101,.32],[128,.21],[132.2,1.08]])
     block('fin',u+1.95,z,U-1.95,z+.37,l,l+t);
    const x=hotel?u+3:U-20;
    block('shade',x,z-.05,x+17,z+.46,30.1,133);
    for(let j=1;j<8;j++)block('band',x+j*2-.08,z-.11,x+j*2+.08,z+.53,30.6,133)
   }
   for(const x of [u-.36,U+.05]){
    block('lip',x,v+2,x+.32,v+2.47,30.4,136.5);block('lip',x,V-2.5,x+.32,V-1.98,30.4,136.5);
    for(let z=v+6;z<V-3;z+=4.5)block('fin',x,z-.16,x+.28,z+.11,30.7,132.7)
   }
   shell('shade',[oct(u+3,v+4,U-3,V-4,2)],b+132.25,b+135.4,'roof');
   block('frame',mid-16,v+8,mid+16,V-7,135.2,138.3,'band');
   for(let i=0;i<8;i++)block('roof',mid-14+i*3.8,v+9,mid-13.1+i*3.8,V-8,138.3,138.5);
   for(const z of [v+.5,V-1.4]){
    block('lip',u+1,z,U-1,z+.43,136.15,136.61);
    for(let i=0;i<=10;i++){
     const x=u+1+(U-u-2)*i/10;
     block('fin',x-.16,z,x+.16,z+.36,132.3,136.27)
    }
   }
   garden(mid-12,v+1.2,24,132.3,7);
   if(hotel)tx('COURTYARD',U-24,v-.6,20,125.7,3.2,'#345163','#e9eacf');
   else tx('CITYLINK',u+5,v-.6,21,125.7,3.7,'#294453','#f8f7e3');
  }
  function passage(a,d,H,w){
   const L=near(a,d),nx=(d[1]-a[1])/L,nz=(a[0]-d[0])/L;
   const p=(x,z)=>[a[0]+x*(d[0]-a[0])/L+nx*z,a[1]+x*(d[1]-a[1])/L+nz*z];
   const r=[p(0,-w),p(L,-w),p(L,w),p(0,w)];
   plate('frame',r,H,.57,'paving');plate('lip',r,H+4,.27,'roof');
   for(const side of [-w,w]){
    for(let i=0;i<=10;i++){
     const x=(L-.2)*i/10;
     q('fin',P(p(x,side),b+H+.2),P(p(x+.2,side),b+H+.2),P(p(x+.2,side),b+H+4),P(p(x,side),b+H+4))
    }
    q('glass',P(p(0,side),b+H+.56),P(p(L,side),b+H+.56),P(p(L,side),b+H+1.83),P(p(0,side),b+H+1.83))
   }
  }
  const base=above(-.32),k=f.style;
  if(kind==='area'){
   const pts=f.w.flat(),h=above(f.kind==='plant'?.18:.075);
   function tri(a,b,c,n){if(!n||Math.max(near(a,b),near(b,c),near(c,a))<11){append(f.kind,P(a,h),P(b,h),P(c,h));return;}
    const ab=lerp(a,b,.5),bc=lerp(b,c,.5),ca=lerp(c,a,.5);
    for(const s of [[a,ab,ca],[ab,b,bc],[bc,c,ca],[ab,bc,ca]])tri(...s,n-1);
   }
   for(const ix of api.triangulate(R,f.w.slice(1)))tri(...ix.map(i=>pts[i]),4);
   if(f.kind==='plant')wall('lip',R,above(-.04),above(.19));
  }else if(k==='hub'){
   // Continuous lower concourse with a clear-through public arcade on the south side.
   for(const side of ['west','east']){
    const r=piece(side);
    shell('clay',r,base,b+29,'roof');glass(r[0],b+.15,b+15.8,3,'mall');
    for(const l of [16,20,24,28])wall('sand',r[0],b+l,b+l+.33);
    const x=side==='west'?-48:65,X=side==='west'?34:154;
    for(let i=x;i<X-1;i+=3.2)block('terra',i,-55.54,i+.54,-54.95,16,28.7);
    for(let j=0;j<3;j++){
     const y=17.4+j*4.1;
     for(const z of [side==='west'?-55.73:-55.58,side==='west'?-5.18:-7.41])block('shade',x,z,X,z+.26,y,y+.88)
    }
   }
   plate('frame',rect(35.4,-54.9,64,-21.45),6.4,9.55,'roof');
   glass(rect(35.4,-54.9,64,-21.45),b+7,b+15.7,2,'mall');
   tx('CITYLINK',39,-55.46,21,11.3,3.9,'#93492e');
   for(const y of [14.8,17.4,28.7])block('lip',63.8,-55.73,155,-55.3,y,y+.34);
   garden(-45,-55.2,73,29,15);garden(68,-54.3,78,29,15);
   tower(-42,-47.8,28,-11.5,true);tower(72,-49,146,-12.3,false);
   // Six stepped parking terraces above transfer lanes, without road-level walls.
   for(let i=0;i<6;i++){
    const y=6.5+i*3.74,z=-88.3+i*3.65;
    plate('clay',rect(-50,z,35.6,-56.8),y,3.69,'paving');
    block('shade',-49.6,z-.14,35.1,z+.18,y+.5,y+2.28);
    for(let j=0;j<22;j++)block('terra',-49.5+j*3.9,z-.33,-49+j*3.9,z+.29,y+.38,y+2.62);
    block('sand',-50,z-.42,35.5,z+.26,y+2.77,y+3.12);
    garden(-48,z+.23,81,y+3.69,12)
   }
   for(const x of [-47,-32,-22,-12,-2,8,18,27])shell('fin',[rect(x,-64,x+.66,-63.2)],base,b+6.67);
   tx('原 南 港 轉 運 站  西 站',-23,-89,32,7.16,2.71,'#274758');
   // The north station volume is a two-storey pavilion and an elevated connector.
   // Civic Boulevard stays open, including the two directions of traffic.
   const N=piece('north')[0];
   plate('frame',N,6.78,6.65,'roof');glass(N,b+7.17,b+12.99,1,'office');
   for(const [x,X] of [[68,106],[125,162]]){
    const p=rect(x,21,X,29.3);
    shell('frame',[p],base,b+6.9,'glass');glass(p,b+.3,b+6.62,1,'mall');
    for(let i=x+2;i<X;i+=7)shell('lip',[rect(i,40,i+.68,40.68)],base,b+6.8)
   }
   plate('shade',rect(99.55,-8.5,134.57,21),6.9,5.85,'roof');
   glass(rect(99.55,-8.5,134.57,21),b+7.38,b+12.5,1,'office');
   for(let i=100;i<=134;i+=2.9)block('fin',i,-8,i+.3,19.7,12.77,13.09);
   sign('南 港 車 站',29,4.4,at(130,45.2),at(101,45.2),b+7.95,'#314c5b');
   sign('NANGANG STATION',21,1.42,at(126,45.19),at(105,45.19),b+6.5);
   for(const x of [74,81,88,95,130,137,144,151])block('lip',x,22,x+.3,42,13.44,13.72);
   // Eastern office facade and the main entrance along Zhongxiao East Road.
   tx('南 港 車 站',88,-56.06,25.4,10.75,4.1,'#334d5c');
   tx('NANGANG STATION',90,-56.08,21.45,9.19,1.54,'#334d5c');
   plate('lip',rect(82,-59,116,-54.5),6.03,.37,'roof');
   for(const x of [84.4,90.4,96.4,102.4,108.4,114.4])block('glass',x,-55.8,x+5.3,-55.1,.14,5.82)
  }else if(k==='cinema'){
   // The C wing narrows to a glazed span above Lane 325. Both lanes remain open.
   const r=piece('c');shell('clay',r,base,b+69.5,'roof');
   glass(r[0],b+.28,b+17,3,'mall');glass(r[0],b+20.5,b+50,6,'hotel');
   for(const y of [17.8,19.3,50.3,54.3,58.3,62.3,66.3,69.4])wall('sand',r[0],b+y,b+y+.34);
   for(let i=0;i<13;i++)block('terra',-147+4*i,-51.35,-146.38+4*i,-49,51.4,69.21);
   block('ring',-141,-41,-106,-19.9,69.4,71.76,'fin');
   tx('CITYLINK',-139,-51.81,32,55.42,5.57,'#803b2c');
   const span=[R[8],R[9],R[10],R[11],R[12],R[13],R[14],R[15]];
   plate('frame',span,6.67,10.12,'roof');glass(span,b+7.1,b+16.6,2,'office');
   tx('CITYLINK',-85,-48.24,25,9.75,3.72,'#93492e');
   const [a,e]=data.bridge.path.map(pr);passage(a,e,7.12,1.68)
  }else if(k==='garage'){
   shell('ring',f.w,base,b+42.35,'roof');glass(R,b+.1,b+15.9,4,'mall');
   for(let i=0;i<8;i++){
    const y=16+i*3.3;wall('band',R,b+y,b+y+1.52);
    wall('fin',R,b+y+1.8,b+y+2.03)
   }
   wall('lip',R,b+42.35,b+43);block('fin',-229,-38,-212,-20,42.3,44.7,'band');
   tx('P',-226,-56.97,8,24,8.25,'#215984')
  }else if(k==='awning'){
   shell('lip',f.w,b+8.3,b+9.2,'roof');cap('band',f.w,b+8.3);
   for(const ring of f.w)wall('sand',ring,b+8.2,b+8.39);
   for(const x of [37.5,63.2])for(const z of [-86,-59])
    shell('fin',[rect(x-.38,z-.38,x+.38,z+.38)],base,b+8.46)
  }else if(k==='gate1'||k==='gate2'){
   const is1=k==='gate1',h=f.h;
   // Roof perimeter follows mapped shelter, not the station below.
   plate('frame',R,h-.61,.58,'sky');
   const bounds=is1?[32.48,-140,50,-132.55]:[151.19,-155.34,160.5,-141.64];
   const [u,v,U,V]=bounds;
   const x=is1?u+4:u+.2,z=is1?V-.28:V-3;
   shell('shade',[rect(x,v+.18,U,z)],base,b+.66,'glass');
   for(const a of [u+.38,U-.23])for(const d of [v+.29,V-.43])
    shell('lip',[rect(a-.158,d-.15,a+.15,d+.15)],base,b+h-.51);
   for(const a of (is1?[v+.14,V-.19]:[u+.2,U-.2])){
    const rail=is1?rect(u+.3,a,U-.3,a+.137):rect(a,v+.4,a+.137,V-.3);
    shell('glass',[rail],base,b+1.37,'lip');
    for(let j=0;j<6;j++){
     const d=j/5,L=is1?u+.4+(U-u-.78)*d:v+.41+(V-v-.8)*d;
     const t=is1?rect(L,a-.1,L+.13,a+.17):rect(a-.1,L,a+.16,L+.12);
     shell('fin',[t],base,b+h-.54)
    }
   }
   for(const p of [R])wall('blue',p,b+h-.57,b+h-.35);
   if(is1){
    sign('BL22   南港站   1',7.5,1.4,at(31.55,-132.8),at(31.55,-140.3),b+2.96,'#0f487c');
    sign('南港站  1',8,1.2,at(47,-131.28),at(39,-131.28),b+3.22,'#0f487c')
   }else{
    sign('BL22   南港站   2',9,1.57,at(161.38,-136.86),at(152.38,-136.86),b+3.08,'#0f487c');
    const t=pr(f.lift),p=[[-1.52,-1.5],[1.52,-1.5],[1.52,1.5],[-1.52,1.5]].map(([a,d])=>[t[0]+a,t[1]+d]);
    shell('glass',[p],base,b+3.75,'fin');glass(p,b+.13,b+3.45,1,'office');
    wall('blue',p,b+3.42,b+3.75)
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
  return shown.some(f=>near(c,f.c)<127&&A>f.a*.57&&A<f.a*1.38&&r.filter(p=>inside(p,f.w[0])||dist(p,f.w[0])<2.7).length>=r.length*.84&&f.w[0].filter(p=>inside(p,r)||dist(p,r)<2.7).length>=f.w[0].length*.83);
 }
 function update(force=false){
  marks(force);const time=performance.now();if(!force&&time<next)return;next=time+300;
  const t=m.controls.target,c=[t.x,t.z],D=m.camera.position.distanceTo(t);
  const wanted=enabled&&state.buildings!==false&&!m.studio?.rail?.isolated&&D<1470&&points.some(p=>near(p,c)<680);
  if(wanted&&!data&&!loading&&!error)load();
  let a=[],any=false;waiting=0;
  if(wanted&&data){
   const h0=g(...pr(spots.towers[1]));
   for(const [kind,rows] of [['building',data.buildings],['area',data.areas]])for(const f of rows){
    const id=kind+f.id+'/'+f.part,v=made.get(id),h=kind==='building'&&!f.style.startsWith('gate')?h0:g(...f.c);
    if(near(f.c,c)>825){if(v)v.o.visible=false;continue;}
    if(!Number.isFinite(h)){if(v)v.o.visible=false;waiting++;continue;}
    const k=Math.round(h*10);
    if(!v||k!==v.k){if(v){v.o.traverse(o=>{o.geometry?.dispose();if(o.material?.map){o.material.map.dispose();o.material.dispose()}});v.o.removeFromParent()}const o=make(f,h,kind);root.add(o);made.set(id,{o,k});}
    const o=made.get(id).o;o.visible=!!o.children.length;any=any||o.visible;if(o.visible&&kind==='building')a.push(f);
   }
  }
  const active=wanted&&any;
  if(active!==root.visible||a.length!==shown.length||a.some((f,i)=>shown[i]!==f)){root.visible=active;shown=a;rev++}
  const sharedRevision=rev;
  if(mRev!==sharedRevision){for(const [o,{original,replacement}] of old){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}old.clear();mRev=sharedRevision}
  if(active){
   const visit=(o,r)=>{if(!o?.visible||!o.geometry||!r?.length||old.has(o)||seen.get(o)===sharedRevision)return;seen.set(o,sharedRevision);if(!r.some(maskRow))return;const rows=r.filter(x=>!maskRow(x));
    const original=o.geometry,replacement=api.buildGeometry(rows,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);if(replacement&&replacement!==original){o.geometry=replacement;old.set(o,{original,replacement})}};
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   if(m.studio?.live?.root.visible)for(const r of m.studio.live.cells.values())visit(r.obj,r.domeSourceRows);
  }
  const note=selected==='bus'?'原西站保留為外觀參照；國道客運已移至南港轉運站東站。':selected==='link1'||selected==='link2'?'BL22 的 '+(selected==='link1'?'1A':'2A')+' 為地下站內連通口，僅定位方向，不另畫地面出口。詳見北捷站圖。':selected.startsWith('exit')||selected==='mrt'?'BL22 地面出口 1、2 位於忠孝東路七段南側，2 號出口旁有電梯。依 OSM 出口輪廓繪製，非導航。':'CITYLINK A、B、C 棟與 P 棟。辦公、旅館共構雙塔各 30 層；立面、出入口位置及高度為視覺示意。';
  marks(true);const text=error?'無法載入南港車站，請重新勾選。':loading?'載入南港車站…':active?note:waiting?'等候地形載入，以免建物漂浮。':'選擇視角或靠近南港車站時載入。';
  if(status.textContent!==text)status.textContent=text;
 }
 return {root,focus,update,maskRow,revision:()=>rev,stats:()=>({selected,active:root.visible,loading,waiting,buildings:data?.buildings.length||0,areas:data?.areas.length||0,publicStops:data?.facilities.length||0,exits:data?.exits.length||0,internalLinks:2,towers:2,bridge:data?.bridge.id,visibleIDs:shown.map(f=>f.id),masked:old.size})};
}
globalThis.A21TpNangang={install};
})();
