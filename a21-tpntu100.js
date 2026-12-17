/*臺大百歲紀念館。Current-reference footprints: © OpenStreetMap contributors. Original Three.js concept visualization following NTU public drawings; not surveyed/as-built. */
(()=>{
'use strict';
const LL=(x,y)=>[121.5375+(.798*x-.602*y)/100920,25.013+(.602*x+.798*y)/110780];
const GEO={lon:121.53764396,lat:25.01270062,yaw:42.14053,grade:-.8};
const C=Math.cos(GEO.yaw*Math.PI/180),S=Math.sin(GEO.yaw*Math.PI/180);
const L=(x,y)=>[GEO.lon+(C*x-S*y)/100920,GEO.lat+(S*x+C*y)/110780];
const picks={film:['影片版｜落成全景（設計示意）',L(36,13),82],facade:['影片版｜玻璃帷幕與退台外廊',L(38,11),39],terrace:['影片版｜屋頂綠化與外廊',L(36,13),55],ramp:['影片版｜A 坡道與雙側扶手',L(56,36),34],street:['V5.1｜基隆路紅磚圍牆與行道樹',L(56,-73),52],gate:['V5.1｜人行小門與停車入口',L(34,-69),46],current:['基地現況參考｜公館平面停車場',LL(4,-23),124],proposal:['百歲紀念館 V23／V5.1｜設計外觀（非現況）',L(34,13),130],lawn:['管院大草坪與管理學院',LL(31,41),135],campus:['第二學生活動中心、推廣教育中心',LL(-77,0),162],plaza:['管理學院教研館、雅頌坊',LL(129,-33),147]};
const tone={stone:0xc6bcaa,grey:0xb9b7af,brick:0xb68974,chapel:0xd1b68d,edge:0xd6cfc3,glass:0x486474,glass2:0x557984,glass3:0x54748e,roof:0x898987,parking:0x68696b,scooter:0x74726d,grass:0x64845b,copper:0xc5784c,soffit:0xaf6843,column:0xe9e5d8,rail:0x5e6f64,concept:0xe7954f,site:0xbcb6a5};
// 64px periodic noise authored with Blender mathutils; no photos or survey texture.
const PAVING_TILE='data:image/png;base64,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';
const PAVING_KEYS=new Set(['land_walk','a_paving','land_threshold']);
const rect=(x,y,w,d)=>[[x-w/2,y-d/2],[x+w/2,y-d/2],[x+w/2,y+d/2],[x-w/2,y+d/2]];
const mean=r=>r.reduce((a,p)=>[a[0]+p[0]/r.length,a[1]+p[1]/r.length],[0,0]);
const area=r=>Math.abs(r.reduce((a,p,i)=>{const n=r[(i+1)%r.length];return a+p[0]*n[1]-n[0]*p[1]},0))*.5;
const inside=(p,r)=>r.reduce((v,[a,b],i)=>{const [c,d]=r[(i+1)%r.length];return (b>p[1])!==(d>p[1])&&p[0]<(c-a)*(p[1]-b)/(d-b)+a?!v:v},false);
const dist=(p,r)=>Math.min(...r.map((a,i)=>{const b=r[(i+1)%r.length],x=b[0]-a[0],z=b[1]-a[1],v=Math.max(0,Math.min(1,((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z||1)));return Math.hypot(p[0]-a[0]-x*v,p[1]-a[1]-z*v)}));
function install(api,{go,grade,state}){
 const county=globalThis.A21CountyLayers;
 if(!county?.ids.includes('tpe')||!county.taipeiZones.includes('west'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,TextureLoader}=api;
 const renderRefined=new URLSearchParams(location.search).get('ntureal')!=='0';
 let pavingTexture=null;
 const releasePaving=()=>{pavingTexture?.dispose();pavingTexture=null};
 function finishExterior(material,key,geom){
  if(!renderRefined)return;
  if(key==='q_glazing'){
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',[
     // Deliberately a bounded sky-tone estimate; not a real on-site / surrounding reflection.
     'vec3 ntuView = normalize(vViewPosition);',
     'vec3 ntuRefl = reflect(-ntuView, normal);',
     'float ntuElev = dot(ntuRefl, viewMatrix[1].xyz);',
     'float ntuGrazing = pow(1.0 - clamp(abs(dot(normal, ntuView)), 0.0, 1.0), 3.0);',
     'float ntuLit = smoothstep(0.018, 0.135, dot(outgoingLight, vec3(0.2126,0.7152,0.0722)));',
     'vec3 ntuSky = mix(vec3(0.14,0.20,0.24), vec3(0.34,0.49,0.59), smoothstep(-0.25,0.75,ntuElev));',
     'outgoingLight = mix(outgoingLight, ntuSky, ntuLit * (0.035 + 0.20 * ntuGrazing));',
     '#include <opaque_fragment>'
    ].join('\n'));
   };
   material.customProgramCacheKey=()=> 'ntu-oblique-sky-1';
  }else if(PAVING_KEYS.has(key)&&TextureLoader){
   if(!pavingTexture){
    pavingTexture=new TextureLoader().load(PAVING_TILE);
    pavingTexture.wrapS=pavingTexture.wrapT=1000; // Three.js RepeatWrapping
   }
   const pos=geom.getAttribute('position');
   const uv=new Float32Array(pos.count*2);
   for(let i=0;i<pos.count;i++){uv[i*2]=pos.getX(i)/1.6;uv[i*2+1]=pos.getZ(i)/1.6}
   geom.setAttribute('uv',new Float32BufferAttribute(uv,2));
   material.roughnessMap=pavingTexture;
   material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <roughnessmap_fragment>','float roughnessFactor = roughness;')
     .replace('#include <normal_fragment_maps>', [
      '#include <normal_fragment_maps>',
      'float ntuNear = (1.0 - smoothstep(36.0, 83.0, length(vViewPosition))) * smoothstep(0.8,0.98,abs(dot(normal, viewMatrix[1].xyz)));',
      'float ntuGrain = texture2D(roughnessMap, vRoughnessMapUv).g - 0.83;',
      'roughnessFactor *= 1.0 + ntuGrain * ntuNear * 0.5;',
      'diffuseColor.rgb *= 1.0 + ntuGrain * ntuNear * 0.55;'
     ].join('\n'));
   };
   material.customProgramCacheKey=()=> 'ntu-horizontal-paving-1';
  }
 }
 const root=new Group();root.name='臺大公館校總區｜百歲紀念館';root.visible=false;m.scene.add(root);
 let layer=null,layerState='idle',generation=0,data=null,built=null,selected='current',visibleMode='current',loading=false,error=false,enabled=true,waiting=false,next=0,revision=0,rec=[],maskRev=-1;
 const maskOld=new Map(),seen=new WeakMap(),mats=new Map();
 const A=(x,y)=>api.geoToWorld(...LL(x,y)), project=r=>r.map(p=>api.geoToWorld(...p));
 const g=(x,z)=>{const a=grade(x,z);return a?.key&&!String(a.key).endsWith(':flat')&&Number.isFinite(a.y)?a.y:NaN};
 const mat=k=>{if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:tone[k],side:2,metalness:k.startsWith('glass')?.17:.02,roughness:k.startsWith('glass')?.26:.83}));return mats.get(k)};
 const el=(tag,t)=>{const e=document.createElement(tag);if(t)e.textContent=t;return e};
 const panel=el('details');panel.id='tpntu100-panel';panel.className='county-audit';panel.append(el('summary','公館臺大｜百歲紀念館與周邊 3D'));
 const choose=el('select');choose.id='tpntu100-place';choose.setAttribute('aria-label','臺大百歲紀念館視角');
 for(const [k,[name]] of Object.entries(picks)){const opt=el('option',name);opt.value=k;choose.append(opt)}
 const toggle=el('input');toggle.id='tpntu100-show';toggle.type='checkbox';toggle.checked=true;
 const label=el('label');label.append(toggle,document.createTextNode(' 臺大周邊 3D'));
 const actions=el('div');actions.className='nation-buttons';
 const bn=el('button','前往選取位置');bn.type='button';bn.onclick=()=>focus(choose.value);
 const compare=el('button','同位置 Google 3D');compare.type='button';compare.onclick=()=>document.getElementById('native-google3d')?.click();actions.append(bn,compare);
 const status=el('small');status.id='tpntu100-status';status.setAttribute('role','status');status.style.display='block';
 const highToggle=el('input');highToggle.id='tpntu100-film-detail';highToggle.type='checkbox';highToggle.checked=true;
 const highLabel=el('label');highLabel.append(highToggle,document.createTextNode(' 近看載入影片外觀細節'));
 const refs=el('small');refs.style.display='block';panel.append(choose,label,highLabel,actions,status,refs);document.querySelector('#county-layer-status')?.after(panel);
 function load(){
  if(data||loading||error)return;
  loading=true;
  fetch(new URL('./data/tpntu100/campus.json?v=ntu100v1',location.href)).then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(d=>{
   for(const k of ['areas','futureAreas','buildings'])for(const f of d[k])f.w=f.rings.map(project);
   d.site=project(d.site);data=d;
   for(const [name,url] of d.sources){if(refs.childElementCount)refs.append(' · ');const ref=el('a',name);ref.href=url;ref.target='_blank';ref.rel='noopener noreferrer';refs.append(ref)}
   loading=false;update(true);
  }).catch(()=>{loading=false;error=true;update(true)})
 }
 const exterior=new Group();exterior.name='PLAMO V23 / V5.1｜臺大百歲紀念館外部場景';root.add(exterior);
 const filmDetail=new Group();filmDetail.name='PLAMO V23｜影片外觀細節';root.add(filmDetail);
 const designModes=new Set(['proposal','film','facade','terrace','ramp']);
 let filmState='idle',filmLayer=null,filmToken=0,filmKey='',detailWanted=false;
 function clearFilm(){
  filmToken++;filmLayer=null;filmState='idle';filmKey='';
  for(const o of [...filmDetail.children]){o.geometry?.dispose();o.material?.dispose();o.removeFromParent()}
 }
 function loadFilm(){
  if(filmState!=='idle')return;
  filmState='loading';const token=++filmToken;
  (async()=>{
    const r=await fetch(new URL('./data/tpntu100/film-detail.json?v=ntuv23film1',location.href));if(!r.ok)throw Error(r.status);
    const j=await r.json();
    if(j.version!=='ntu-v23-film-exterior1'||j.origin?.[0]!==GEO.lon||j.origin?.[1]!==GEO.lat||j.yaw!==GEO.yaw||j.grade!==GEO.grade||!(j.scale>0))throw Error('影片外觀資料版本不符');
    const bytes=Uint8Array.from(atob(j.gzip),s=>s.charCodeAt(0));
    const body=await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    if(filmToken!==token)return;
    filmLayer={parts:j.parts,body,scale:j.scale};filmState='ready';update(true);
  })().catch(()=>{if(filmToken===token){filmState='error';update(true)}});
 }
 highToggle.onchange=()=>{if(filmState==='error')filmState='idle';update(true);};
 function clearExterior(){
   generation++;layer=null;layerState='idle';
   releasePaving();
   for(const o of [...exterior.children]){o.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});o.removeFromParent()}
 }
 let extKey='';
 function loadExterior(){
  if(layerState!=='idle')return;
  layerState='loading';const token=++generation;
  (async()=>{
    const r=await fetch(new URL('./data/tpntu100/exterior-v51.json?v=ntuv51ext1',location.href));
    if(!r.ok)throw Error(r.status);
    const j=await r.json();
    if(j.version!=='ntu-v51-exterior1'||j.origin[0]!==GEO.lon||j.origin[1]!==GEO.lat||j.yaw!==GEO.yaw||j.grade!==GEO.grade)throw Error('外觀資料版本不符');
    const byte=Uint8Array.from(atob(j.gzip),s=>s.charCodeAt(0));
    const body=await new Response(new Blob([byte]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
    if(generation!==token)return;
    layer={parts:j.parts,body,scale:j.scale};layerState='ready';extKey='';update(true);
  })().catch(()=>{if(generation===token){layerState='error';update(true)}});
 }
 function showExterior(mode,base,target=exterior,pack=layer){
  for(const o of [...target.children]){o.traverse(m=>{m.geometry?.dispose();m.material?.dispose()});o.removeFromParent()}
  if(target===exterior&&mode!=='proposal')releasePaving();
  if(!pack||!Number.isFinite(base))return;
  const b=api.geoToWorld(...L(0,0)),E=api.geoToWorld(...L(1,0)),N=api.geoToWorld(...L(0,1));
  target.position.set(b[0],base-GEO.grade,b[1]);
  for(const [kind,key,c,off,n,len] of pack.parts){
   if(kind==='proposal'&&mode!=='proposal')continue;
   const src=new Int16Array(pack.body,off,n*3),idx=new Uint16Array(pack.body,off+6*n,len*3);
   const out=new Float32Array(src.length);
   for(let i=0;i<src.length;i+=3){const x=src[i]*pack.scale,y=src[i+1]*pack.scale;
    out[i]=(E[0]-b[0])*x+(N[0]-b[0])*y;out[i+1]=src[i+2]*pack.scale;out[i+2]=(E[1]-b[1])*x+(N[1]-b[1])*y}
   const geom=new BufferGeometry();geom.setAttribute('position',new Float32BufferAttribute(out,3));geom.setIndex(Array.from(idx));geom.computeVertexNormals();geom.computeBoundingSphere();
   const glass=key.includes('glass')||key.includes('glazing');
   const color=key.startsWith('terrace-band')?0xcfbd9e:key==='q_cladding'?0xdcd4c4:key==='q_glazing'?0x4d717d:(c[0]<<16)|(c[1]<<8)|c[2];
   const material=new MeshStandardMaterial({color,emissive:color,emissiveIntensity:.045,flatShading:true,side:2,roughness:glass?.36:.78,metalness:glass?.05:.02});
   finishExterior(material,key,geom);
   const mesh=new Mesh(geom,material);mesh.name=key;target.add(mesh);
  }
 }
 function focus(k='current'){if(!Object.hasOwn(picks,k))k='current';selected=choose.value=k;visibleMode=designModes.has(k)?'proposal':'current';panel.open=true;enabled=toggle.checked=true;error=false;if(layerState==='error')layerState='idle';if(filmState==='error')filmState='idle';load();
  const [,[lon,lat],height]=picks[k];
  const views={film:[9,[.49,1.08]],facade:[9,[.33,1.33]],terrace:[15,[.20,.43]],ramp:[2,[.63,-.95]],proposal:[11,[.55,.90]],street:[2.3,[1.07,.90]],gate:[2.3,[.06,1.20]]};
  const [targetAbove,approach]=views[k]||[3,[.55,.90]];
  go({lon,lat,height:height*(innerWidth<600?(k==='film'?1.73:k==='terrace'?1.52:1.26):1),targetAbove,approach});update(true);return true;
 }
 choose.onchange=()=>focus(choose.value);toggle.onchange=()=>{enabled=toggle.checked;error=false;update(true)};
 function build(){
  const groups=new Map();let batch;
  function part(n){batch={};groups.set(n,batch)}
  const P=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
  const tri=(t,a,b,c)=>{if([a,b,c].every(r=>r.every(Number.isFinite)))(batch[t]??=[]).push(...a,...b,...c)};
  const quad=(t,a,b,c,d)=>{tri(t,a,b,c);tri(t,a,c,d)};
  function cap(t,rs,y){const f=rs.flat();for(const ix of api.triangulate(rs[0],rs.slice(1)))tri(t,...ix.map(i=>P(f[i],y)))}
  function wall(t,r,b,h){r.forEach((p,i)=>{const q=r[(i+1)%r.length];quad(t,P(p,b),P(q,b),P(q,h),P(p,h))})}
  function shell(t,rs,b,h,top=t){for(const r of rs)wall(t,r,b,h);cap(top,rs,h)}
  const world=r=>r.map(v=>A(...v));
  const box=(mat,x,y,w,d,b,h,roof=mat)=>shell(mat,[world(rect(x,y,w,d))],b,h,roof);
  const smoothGround=(x,z)=>{const y=g(x,z);return Number.isFinite(y)?y:g(...A(8,-24));};
  const above=(n)=>(x,z)=>smoothGround(x,z)+n;
  function facade(w,levels,lo,hi,base){
   for(let j=0;j<w.length;j++){const a=w[j],b=w[(j+1)%w.length],dx=b[0]-a[0],dz=b[1]-a[1],len=Math.hypot(dx,dz);if(len<4)continue;
    const n=Math.min(28,Math.max(1,Math.round(len/3.15))), off=.032;
    const pp=(u,y)=>[a[0]+dx*u-dz*off/len,y,a[1]+dz*u+dx*off/len];
    const pr=(u,y)=>[a[0]+dx*u+dz*off/len,y,a[1]+dz*u-dx*off/len];
    for(let f=0;f<levels;f++){
     const z=lo+(hi-lo)*f/levels, d=(hi-lo)/levels;
     for(let q=0;q<n;q++){
      const u=(q+.14)/n,v=(q+.86)/n,w0=z+d*.32,w1=z+d*.83;
      for(const f of [pp,pr])quad((q+j)%4===0?'glass2':'glass',f(u,w0),f(v,w0),f(v,w1),f(u,w1))
     }
     if(base!=='chapel')for(const f of [pp,pr])quad('edge',f(.02,z+.10),f(.98,z+.10),f(.98,z+.26),f(.02,z+.26))
    }
   }
  }
  const proposal=visibleMode==='proposal';
  for(const f of proposal?(layerState==='ready'?data.futureAreas.filter(f=>f.name!=='臺大公館平面停車場'):data.futureAreas):data.areas){part(f.name);cap(f.kind,f.w,above(f.kind==='grass'?.025:.045))}
  for(const f of data.buildings){
   const b=smoothGround(...mean(f.w[0])),h=b+f.h;
   part(f.name);shell(f.style,f.w,above(-.15),h,'roof');
   facade(f.w[0],Number(f.levels)||Math.max(1,Math.round(f.h/3.6)),b+.3,h-.72,f.style);
   wall('edge',f.w[0],h-.45,h+.14);
  }
  part('百歲紀念館設計基地｜近似圖框');
  const border=data.site;
  for(let i=0;i<border.length;i++){const p=border[i],q=border[(i+1)%border.length],dx=q[0]-p[0],dy=q[1]-p[1],len=Math.hypot(dx,dy),n=Math.max(1,Math.ceil(len/2.7)),sx=dx/len*.68,sy=dy/len*.68,ox=-dy/len*.43,oy=dx/len*.43;
   for(let j=0;j<n;j++){const x=p[0]+dx*(j+.5)/n,z=p[1]+dy*(j+.5)/n;cap('concept',[[[x-sx-ox,z-sy-oy],[x+sx-ox,z+sy-oy],[x+sx+ox,z+sy+oy],[x-sx+ox,z-sy+oy]]],above(.10))}
  }
  if(proposal&&layerState!=='ready'){
   part('百歲紀念館｜5 層設計提案（未作現況呈現）');
   cap('site',[border],above(.05));
   const b=smoothGround(...A(14,-24))+.26;
   const levels=[
    {z:0,h:4.3,deck:[5,-22,72,22.4],gl:[22,-25,40,17.2],open:true},
    {z:4.3,h:4.1,deck:[7,-22,70,23.4],gl:[16,-23,51,18.8],open:false},
    {z:8.4,h:4.1,deck:[8,-19.8,67,25.2],gl:[19,-23,48,17.8],open:false},
    {z:12.5,h:4.1,deck:[14,-17.6,59,26.2],gl:[24,-22,39,18.2],open:true},
    {z:16.6,h:4.0,deck:[21,-18.3,45,23.7],gl:[23,-20,37,17],open:false}
   ];
   const bars=(r,y,solid)=>{
    for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),nx=-dy/l*.04,ny=dx/l*.04;
     if(solid)shell('rail',[[[p[0]-nx,p[1]-ny],[p[0]+nx,p[1]+ny],[q[0]+nx,q[1]+ny],[q[0]-nx,q[1]-ny]]],y+.92,y+1.02);
     for(let j=0,n=Math.ceil(l/(solid?2.2:1.8));j<n;j++){const t=(j+.5)/n,x=p[0]+dx*t,z=p[1]+dy*t,a=.048,c=[[x-a,z-a],[x+a,z-a],[x+a,z+a],[x-a,z+a]];wall(solid?'rail':'column',c,y+.05,y+1.02)}
    }
   };
   const beam=(t,p,q,z0,z1,width)=>{const a=A(...p),d=A(...q),dx=d[0]-a[0],dy=d[1]-a[1],l=Math.hypot(dx,dy),ox=-dy/l*width*.5,oy=dx/l*width*.5; const r=[[a[0]-ox,a[1]-oy],[d[0]-ox,d[1]-oy],[d[0]+ox,d[1]+oy],[a[0]+ox,a[1]+oy]];const y=p=>z0+(z1-z0)*((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(l*l);wall(t,r,(x,z)=>y([x,z])-.34,(x,z)=>y([x,z]));cap(t,[r],(x,z)=>y([x,z]))};
   for(const f of levels){
    const [x,y,w,d]=f.deck,[gx,gy,gw,gd]=f.gl,Y=b+f.z;
    box('copper',x,y,w,d,Y-.42,Y+.20,'soffit');
    const gr=world(rect(gx,gy,gw,gd));shell(f.open?'glass2':'glass3',[gr],Y+.2,Y+f.h-.45,'column');
    for(let i=0;i<gr.length;i++){
     const p=gr[i],q=gr[(i+1)%gr.length],nb=Math.ceil(Math.hypot(q[0]-p[0],q[1]-p[1])/1.45);
     for(let j=0;j<nb;j++){const u=j/nb,X=p[0]+(q[0]-p[0])*u,Z=p[1]+(q[1]-p[1])*u,a=.06;
      wall('column',[[X-a,Z-a],[X+a,Z-a],[X+a,Z+a],[X-a,Z+a]],Y+.19,Y+f.h-.45);
     }
    }
    bars(world(rect(x,y,w-.65,d-.65)),Y+.18,true);
    for(let j=0;j<8;j++){
     const xx=x-w*.44+j*w*.126;
     if(xx<gx-gw/2-1||xx>gx+gw/2+1||f.open)box('column',xx,y+d*.43,.42,.43,Y+.2,Y+f.h-.36);
    }
    if(f.z<16)for(let j=0;j<3;j++)box('grass',x-w*.34+j*3.0,y+d*.31,2.35,1.42,Y+.20,Y+.57);
   }
   box('copper',21,-18.3,46,24.4,b+20.1,b+20.67,'roof');
   bars(world(rect(21,-18.3,44,23)),b+20.6,true);
   for(const [y,x0,x1,z0,z1] of [[-9.75,-27,-10,.2,4.5],[-7.8,-18,-3,4.5,8.6],[-7.1,-5,10,8.6,12.7]]){
    beam('copper',[x0,y],[x1,y],b+z0,b+z1,2.7);
    for(let j=0,n=25;j<n;j++){const s=(j+.5)/n;box('soffit',x0+(x1-x0)*s,y,Math.abs(x1-x0)/n+.025,2.65,b+z0+(z1-z0)*s-.21,b+z0+(z1-z0)*s+.02)}
   }
  }
  const out=new Group();
  for(const [n,materials] of groups){
   const zone=new Group();zone.name=n;out.add(zone);
   for(const [k,p] of Object.entries(materials)){if(!p.length)continue;const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.computeVertexNormals();geo.computeBoundingSphere();const o=new Mesh(geo,mat(k));o.name=k;zone.add(o)}
  }return out;
 }
 function maskRow(row){
  if(!root.visible||!row?.pts||row.pts.length<3)return false;
  const r=row.pts,a=area(r),c=mean(r);
  return rec.some(({r:p,a:v,c:d})=>Math.hypot(c[0]-d[0],c[1]-d[1])<15&&a>v*.64&&a<v*1.32&&r.filter(x=>inside(x,p)||dist(x,p)<2.1).length>=r.length*.84&&p.filter(x=>inside(x,r)||dist(x,r)<2.1).length>=p.length*.85);
 }
 function update(force=false){
  const time=performance.now();if(!force&&time<next)return;next=time+470;
  const t=m.controls.target,c=A(7,-20);
  const wanted=enabled&&state.buildings!==false&&m.camera.position.distanceTo(t)<1000&&Math.hypot(c[0]-t.x,c[1]-t.z)<440;
  if(wanted&&!loading&&!data&&!error)load();
  waiting=false;
  if(wanted)loadExterior();else if(layerState!=='idle'){clearExterior();extKey='';}
  const distance=m.camera.position.distanceTo(t);
  detailWanted=wanted&&visibleMode==='proposal'&&highToggle.checked&&distance<(filmLayer?290:240);
  if(detailWanted)loadFilm();else if(filmState!=='idle')clearFilm();
  if(wanted&&data){
   const heights=[A(7,-20),...data.areas.map(f=>mean(f.w[0])),...data.buildings.map(f=>mean(f.w[0]))].map(p=>g(...p));
   waiting=!heights.every(Number.isFinite);
   const base=g(...api.geoToWorld(GEO.lon,GEO.lat));
   const key=visibleMode+':'+layerState+':'+heights.map(y=>Math.round(y*2)).join('/');
   const newExt=visibleMode+'/'+(Number.isFinite(base)?Math.round(base*10):'wait');
   if(layerState==='ready'&&newExt!==extKey&&Number.isFinite(base)){showExterior(visibleMode,base);extKey=newExt;}
   exterior.visible=layerState==='ready'&&Number.isFinite(base);
   const fk=String(Math.round(base*10));
   if(detailWanted&&filmLayer&&exterior.visible&&fk!==filmKey){showExterior('proposal',base,filmDetail,filmLayer);filmKey=fk;}
   filmDetail.visible=detailWanted&&!!filmLayer&&!!filmDetail.children.length&&exterior.visible;
   if(!waiting&&key!==built?.key){
    if(built){built.obj.traverse(o=>o.geometry?.dispose());built.obj.removeFromParent()}
    const obj=build();root.add(obj);built={key,obj};revision++;
    rec=data.buildings.map(f=>({r:f.w[0],a:area(f.w[0]),c:mean(f.w[0])}));
   }
  }
  const show=wanted&&!!built&&!waiting;
  if(show!==root.visible){root.visible=show;revision++}
  if(maskRev!==revision){for(const [o,{original,replacement}] of maskOld){if(o.geometry===replacement)o.geometry=original;replacement.dispose()}maskOld.clear();maskRev=revision}
  if(show){
   const visit=(o,rows)=>{if(!o?.visible||!o.geometry||!rows?.length||maskOld.has(o)||seen.get(o)===revision)return;
    seen.set(o,revision);const keep=rows.filter(r=>!maskRow(r));if(keep.length===rows.length)return;
    const original=o.geometry,replacement=api.buildGeometry(keep,(x,z)=>g(x,z)||m.region?.ground(x,z)||0);
    if(replacement&&replacement!==original){o.geometry=replacement;maskOld.set(o,{original,replacement})}
   };
   for(const o of m.region?.urban?.children||[])if(o.parent.visible)visit(o,o.userData?.survey?.rows);
   for(const r of m.district?.rows||[])if(m.district?.root.visible&&m.district?.blocks?.visible)visit(r.buildings,r.domeSourceRows||r.buildingRows);
   const live=m.studio?.live;if(live?.root.visible)for(const r of live.cells?.values?.()||[])visit(r.obj,r.domeSourceRows);
  }
  const txt=error?'臺大圖資無法載入，可重新勾選。':loading?'載入臺大公館校區…':waiting?'等待實際地形，避免模型漂浮。':show?(visibleMode==='proposal'?(layerState==='ready'?'V23 地上設計外觀與 V5.1 臨街場景；非完工現況、非工程放樣。':'顯示既有簡化提案；V5.1 細節尚未就緒。'):(layerState==='ready'?'V5.1 臨街設施示意；提案需另選設計外觀，未當成現況。':'現況參考依公開圖資；提案未當成現況。')):'移近公館或選擇視角才載入臺大圖資。';
  const filmTxt=visibleMode!=='proposal'||!show?'':filmDetail.visible?' 影片版：帷幕框、退台外廊、A 坡道、手扶欄杆與園景。':detailWanted&&filmState==='loading'?' 正在載入影片外觀。':filmState==='error'?' 影片細節尚未載入，保留外觀底模。':' 近看可載入影片細節。';
  if(status.textContent!==txt+filmTxt)status.textContent=txt+filmTxt;
 }
 update(true);
 return {root,focus,update,maskRow,revision:()=>revision,stats:()=>({selected,mode:visibleMode,active:root.visible,loading,waiting,buildings:data?.buildings.length||0,areas:data?.areas.length||0,sections:built?.obj.children.length||0,masked:maskOld.size,exterior:layerState,exteriorParts:exterior.children.length,film:filmState,filmParts:filmDetail.children.length,filmVisible:filmDetail.visible})};
}
globalThis.A21TpNtu100={install};
})();
