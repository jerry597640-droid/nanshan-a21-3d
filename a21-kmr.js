/* A21 native Kaohsiung urban rail viewer.
 * Official source geometries are alignments, not design vertical profiles.
 * Direct dimensions and type references in the UI. Other sizes, visuals and movement are schematics.
 */
(()=>{
'use strict';
const COLORS={R:0xdb454d,O:0xef942f,C:0x139c80,T:0x259350,H:0xf07b2f};
const LABELS={R:'捷運紅線',O:'捷運橘線',C:'環狀輕軌',T:'台中捷運綠線',H:'台灣高鐵'};
const stock={
 hsr:{label:'台灣高鐵 700T（12 車）',lengths:[27,25,25,25,25,25,25,25,25,25,25,27],width:3.38,height:3.65,trs:2,doors:2},
 tcm:{label:'台中捷運綠線 2 節電聯車',lengths:[22.17,22.17],width:2.98,height:3.78,trs:2,doors:5},
 metro:{label:'高雄捷運 3 節電聯車',lengths:[21.945,21.56,21.945],width:3.15,height:3.75,trs:2,doors:4},
 caf:{label:'CAF Urbos 3（5 車段）',lengths:[7.50,5.62,7.92,5.62,7.50],width:2.65,height:3.60,trs:3,doors:4},
 citadis:{label:'Alstom Citadis 305（5 車段）',lengths:[7.26,5.56,7.80,5.56,7.26],width:2.65,height:3.75,trs:3,doors:4}
};
const KNOWN={R3:'u',R4:'u',R4A:'u',R5:'u',R6:'u',R7:'u',R8:'u',R9:'u',R10:'u',R11:'u',R12:'u',R13:'u',R14:'u',R15:'u',R16:'u',R17:'e',R18:'e',R19:'e',R20:'e',R21:'e',R22:'e',R22A:'e',R23:'e',R24:'g',RK1:'e',OT1:'g'};
const DETAIL={R9:'中央公園代表性出入口',R10:'美麗島玻璃出入口／地下穿堂與月台示意',O5:'美麗島橘線側式月台／地下穿堂與玻璃出入口',O13:'大東站側疊式月台剖面示意',R24:'地面島式月台、樓上穿堂與空橋示意',RK1:'高架站體與橋墩示意',C12:'港區側式月台、雨棚、票機與斜坡',C14:'哈瑪星拱形通透雨棚、月台與斜坡'};
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const lerp=(a,b,t)=>a+(b-a)*t;
const dxy=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const rise=t=>t==='e'?8.4:t==='u'?-12:0;
function install(api,{go,grade,system='kaohsiung'}){
 const tc=system==='taichung',hs=system==='hsr', keys=tc?['T']:hs?['H']:['R','O','C'];
 const S=tc?globalThis.A21TCMData:hs?{H:globalThis.A21HsrData}:globalThis.A21KMRData, F=(tc?globalThis.A21TCMFacilities:hs?globalThis.A21HsrFacilities:globalThis.A21KMRFacilities)||{};
 if(!S||!keys.every(k=>S[k]))return null;
 const {manager:m,BufferGeometry,Float32BufferAttribute,Mesh,Group,MeshStandardMaterial,Vector3}=api;
 const root=new Group(),stationRoot=new Group(),trackRoot=new Group(),trainRoot=new Group(),cutRoot=new Group();
 root.name=tc?'台中捷運綠線 3D':hs?'台灣高鐵 700T 及全線站體 3D':'高雄捷運與環狀輕軌 3D';stationRoot.name='實際站點的分級站體';trackRoot.name='有高程分級的近區軌道';trainRoot.name='依公開線形播放的示範列車';cutRoot.name='抬高剖視：非實際地面';
 root.add(stationRoot,trackRoot,trainRoot,cutRoot);m.scene.add(root);root.visible=false;
 const mats=new Map();
 const mat=(c)=>{const k=String(c);if(!mats.has(k))mats.set(k,new MeshStandardMaterial({color:c,side:2,roughness:.76,metalness:c===0xb6ccd1?.36:.08}));return mats.get(k)};
 const glass=0x427683,dark=0x26333c,steel=0xa7b6bd,cab=0x1b303b,white=0xe9eeea,black=0x263337,railColor=0x566069,paving=0xb6b5ad,wood=0x9e8067,yellow=0xeabf54;
 function builder(root){
  const buf=new Map();
  const b=(c)=>{if(!buf.has(c))buf.set(c,{p:[],i:[]});return buf.get(c)};
  function face(c,a,b1,c1,d){const o=b(c),i=o.p.length/3;o.p.push(...a,...b1,...c1,...d);o.i.push(i,i+2,i+1,i,i+3,i+2)}
  function loft(c,rows,cap=false){
   for(let i=1;i<rows.length;i++)for(let j=0;j<rows[i].length;j++){
    const k=(j+1)%rows[i].length;face(c,rows[i-1][j],rows[i-1][k],rows[i][k],rows[i][j])
   }
   if(cap)for(const r of [rows[0],rows.at(-1)])for(let j=1;j<r.length-1;j++)face(c,r[0],r[j],r[j+1],r[0]);
  }
  function box(c,x,y,z,l,h,w){
   const a=x-l*.5,b=x+l*.5,k=y-h*.5,t=y+h*.5,d=z-w*.5,e=z+w*.5;
   loft(c,[[[a,k,d],[a,t,d],[a,t,e],[a,k,e]],[[b,k,d],[b,t,d],[b,t,e],[b,k,e]]],true)
  }
  function wedge(c,x,y,z,l,h,w,sign=1){
   const a=x-l*.5,b=x+l*.5,d=z-w*.5,e=z+w*.5;
   const yl=sign===1?y:y+h,yr=sign===1?y+h:y;
   loft(c,[[[a,y-.06,d],[a,yl,d],[a,yl,e],[a,y-.06,e]],[[b,y-.06,d],[b,yr,d],[b,yr,e],[b,y-.06,e]]],true)
  }
  function finish(){
   for(const [c,{p,i}] of buf){
    if(!i.length)continue;
    const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(i);g.computeVertexNormals();g.computeBoundingSphere();
    const o=new Mesh(g,mat(c));o.receiveShadow=true;root.add(o)
   }
   return root
  }
  return {face,box,wedge,loft,finish}
 }
 const paths=Object.fromEntries(keys.map(k=>[k,[]])), stations=Object.fromEntries(keys.map(k=>[k,[]])),byId=new Map();
 function path(coords){
  const a=coords.map(p=>api.geoToWorld(...p)).filter(v=>v.every(Number.isFinite)),p=[],s=[];
  for(const v of a){const l=p.length;if(l&&dxy(p[l-1],v)<.11)continue;s.push(l?s[l-1]+dxy(p[l-1],v):0);p.push(v)}
  return {p,s,length:s.at(-1)||0,anchors:[]}
 }
 function projected(p,x,z){
  let best={d:Infinity,s:0,index:0};
  for(let i=1;i<p.p.length;i++){
   const [a,b]=p.p[i-1],[c,d]=p.p[i],dx=c-a,dz=d-b,den=dx*dx+dz*dz;if(!den)continue;
   const t=clamp(((x-a)*dx+(z-b)*dz)/den),dist=Math.hypot(x-a-t*dx,z-b-t*dz);
   if(dist<best.d)best={d:dist,s:lerp(p.s[i-1],p.s[i],t),index:i}
  }
  return best
 }
 function sample(p,dist){
  let lo=1,hi=p.s.length-1;dist=clamp(dist,0,p.length);
  while(lo<hi){const k=(lo+hi)>>>1;if(p.s[k]<dist)lo=k+1;else hi=k}
  const a=p.p[lo-1],b=p.p[lo],l=p.s[lo]-p.s[lo-1],f=l?(dist-p.s[lo-1])/l:0;
  return {x:lerp(a[0],b[0],f),z:lerp(a[1],b[1],f),dx:l?(b[0]-a[0])/l:1,dz:l?(b[1]-a[1])/l:0}
 }
 function trackLevel(p,s){
  if(p.line==='H'&&p.runs?.length){
   const r=p.runs.find(([a,b])=>a<=s&&s<b)||p.runs.at(-1);
   return r?rise(r[2]):null;
  }
  const rr=p.anchors, first=rr[0],last=rr.at(-1);
  if(!first)return null;
  if(s<=first.s)return p.line==='C'?0:(first.s-s)<180?rise(first.type):null;
  if(s>=last.s)return p.line==='C'?0:(s-last.s)<180?rise(last.type):null;
  for(let i=1;i<rr.length;i++){
   if(rr[i].s<s)continue;
   const a=rr[i-1],b=rr[i];if(a.type==='?'||b.type==='?')return null;
   if(a.type===b.type)return rise(a.type);
   const t=(s-a.s)/(b.s-a.s);
   // Transition location is illustrative. Keep subway-to-air ramps out of surface view.
   if(a.type==='u'||b.type==='u'){
     if(t<.17)return rise(a.type);
     if(t>.83)return rise(b.type);
     return null;
   }
   return lerp(rise(a.type),rise(b.type),clamp((t-.25)/.50))
  }
  return null
 }
 for(const k of keys){
  paths[k]=(S[k].paths||[]).map(path).filter(p=>p.length>10);
  for(const p of paths[k])p.line=k;
  if(hs&&paths[k][0]&&Array.isArray(S[k].runs)){const p=paths[k][0];p.runs=S[k].runs.map(([a,b,t])=>[p.s[Math.min(a,p.s.length-1)],p.s[Math.min(b,p.s.length-1)],t]).filter(r=>r[1]>r[0]);}
  for(const row of S[k].stations||[]){
   const [id,name,lon,lat,typ,pair,codes]=row, [x,z]=api.geoToWorld(lon,lat);
   const near=paths[k].map(p=>({...projected(p,x,z),p})).sort((a,b)=>a.d-b.d)[0];
   const type=k==='H'?(typ||'g'):k==='T'?(typ==='g'?'g':'e'):k==='C'?(id==='C11'?'e':'g'):(typ&&typ!=='?'?typ:KNOWN[id]|| (k==='O'?'u':'?'));
   const st={id,name,lon,lat,k,type,pair,codes,x,z,near};
   if(near?.d<225){
    near.p.anchors.push({s:near.s,type});
    const t=sample(near.p,near.s);st.yaw=Math.atan2(-t.dz,t.dx)
   }
   stations[k].push(st);byId.set(id,st)
  }
  for(const p of paths[k])p.anchors.sort((a,b)=>a.s-b.s)
 }
 function surface(x,z){
  const g=grade(x,z);
  return g&&Number.isFinite(g.y)&&!g.key?.endsWith(':flat')?g.y:undefined
 }
 function makeSign(o,x,y,z,c){
  o.box(steel,x,y-.6,z,.11,2.05,.11);o.box(c,x,y+.25,z,1.12,.57,.14);o.box(white,x,y+.25,z+.077,.77,.085,.015)
 }
 function spine(g,pts,color,width=.08){
  const o=builder(g), rows=pts.map(([x,y,z,dx,dz])=>[[x+dz*width,y,z-dx*width],[x-dz*width,y,z+dx*width]]);
  for(let i=1;i<rows.length;i++){o.face(color,rows[i-1][0],rows[i-1][1],rows[i][1],rows[i][0]);}
  o.finish()
 }
 function stationGeom(st,section=false,pairSide=0,measured=null,portalOnly=false){
  const kind=st.k, t=st.type, c=COLORS[kind],g=new Group(),b=builder(g);
  const deck=section?0:rise(t);
  const compact=kind==='C',tcm=kind==='T',hsr=kind==='H',sides=hsr?!section:tcm?!(F.island||[]).includes(st.id):['R17','R18','R20','RK1','O5','O13'].includes(st.id);
   const tcShell=tcm?F.shells?.[st.id]?.[0]?.[8]:null;
  if(t==='u'&&!section&&hsr){
    // Existing shared station; show only a modest portal marker, never a replacement volume.
    makeSign(b,0,2.6,6,COLORS.H);b.box(glass,0,2.95,6,5.4,.25,3.1);b.box(steel,-2.32,1.49,6,.16,2.98,.16);b.box(steel,2.32,1.49,6,.16,2.98,.16);
  }else if(t==='u'&&!section){
   // Surface entrance design; no station hall or subway tracks exposed on street.
   const fancy=st.id==='R10'||st.id==='O5', central=st.id==='R9';
   const opts=fancy&&!portalOnly?[[-24,-13],[-24,13],[24,-13],[24,13]]:[[0,0]];
   for(const [xp,zp] of opts){
    const w=fancy?4.9:central?6.1:4.1,L=fancy?8.2:central?12:6.3;
    b.box(paving,xp,.13,zp,L,.26,w);
    if(fancy) {
     const rows=[];
     for(let j=0;j<=12;j++){
      const x=xp-L/2+L*j/12,h=2.75+1.4*Math.sin(Math.PI*j/12);
      rows.push([[x,.28,zp-w/2],[x,h*.64,zp-w*.39],[x,h,zp],[x,h*.64,zp+w*.39],[x,.28,zp+w/2]]);
     }
     for(let j=1;j<rows.length;j++)for(let n=0;n<4;n++){const a=rows[j-1],d=rows[j];b.face(glass,a[n],a[n+1],d[n+1],d[n]);}
     for(let j=0;j<rows.length;j+=3){const a=rows[j],p=[a[0][0]+.07,...a[0].slice(1)];for(let i=0;i<a.length-1;i++)b.face(steel,a[i],a[i+1],[a[i+1][0]+.07,...a[i+1].slice(1)],[a[i][0]+.07,...a[i].slice(1)]);}
    }else{
     b.box(glass,xp-.2,2.55,zp,L,central?.50:.22,w);
     for(const a of [-1,1])for(const z of [-1,1])b.box(steel,xp+a*(L*.42),1.28,zp+z*w*.43,.11,2.55,.11);
     if(central)b.box(0x707b53,xp+1,2.65,zp+.22,L*.7,.21,w*.65)
    }
    for(let i=0;i<10;i++)b.box(dark,xp-2+i*.33,-i*.12+.1,zp,.31,.13,w*.61);
    makeSign(b,xp+L*.52,1.95,zp+w*.48,c);
    if(st.portal?.lift){b.box(glass,xp+L*.56,1.33,zp-w*.44,1.36,2.66,1.38);b.box(steel,xp+L*.56,2.71,zp-w*.44,1.52,.10,1.52)}
    if(st.portal?.escalator){for(const x of [-1,1])b.box(steel,xp+x*.89,.26,zp-w*.16,2.88,.11,.08);}

   }
  }else{
   const h=deck+(compact?.35:.94),width=measured?Math.min(measured[3],10):compact?3.55:hsr?7.1:5.1,l=measured?Math.min(measured[2],200):compact?49:hsr?(section?356:402):tcm?77:(st.id==='R24'?200:82);
   const lateral=compact&&!measured&&st.pair?.length!==2&&!['C22','C23'].includes(st.id)?4.75*(pairSide?-1:1):0;
   b.box(compact?0x969e9c:0x657784,0,deck-.15,lateral,l+.6,.29,compact?width+.5:13);
   const pads=sides?(hsr?[[-8.1,5.8],[8.1,5.8]]:tcm?[[-6.15,3.4],[6.15,3.4]]:[[-6.73,3.1],[6.73,3.1]]):[[lateral,width]];
   const hsrPlatforms=hsr?F.platforms?.[st.id]||[]:[];
   if(hsrPlatforms.length&&api.triangulate){
    const yaw=st.yaw??0,co=Math.cos(yaw),si=Math.sin(yaw);
    for(const pl of hsrPlatforms){
     const R=pl.ring?.map(ll=>{const [X,Z]=api.geoToWorld(...ll),x=X-st.x,z=Z-st.z;return [x*co-z*si,x*si+z*co]});
     if(!R||R.length<3)continue;
     // Only the published mixed-depth platform arrangement gets a lower display
     // deck. All depths in the raised cutaway remain schematic.
     const y=h-(section&&st.id==='1010'&&pl.level==='B3'?4.1:0);
     const v=R.map(([x,z])=>[x,y,z]);
     for(const [a,e,c] of api.triangulate(R))b.face(paving,v[a],v[e],v[c],v[a]);
     for(let i=0;i<v.length;i++){const a=v[i],c=v[(i+1)%v.length];b.face(0xa6a8a7,a,c,[c[0],y-.36,c[2]],[a[0],y-.36,a[2]]);}
    }
   }
   for(const [z,w] of hsrPlatforms.length?[]:pads){
    b.box(paving,0,h-.18,z,l,.36,w);
    if(sides)b.box(yellow,0,h+.022,z-Math.sign(z)*w*.46,l-.8,.045,.2);
    else if(!compact){for(const k of [-1,1])b.box(yellow,0,h+.022,z+k*w*.48,l-.8,.045,.2);}
    else b.box(yellow,0,h+.019,z-w*.46,l-1,.036,.16);
    for(const side of [-1,1])b.wedge(paving,side*(l*.5+2.0),deck,z,4.0,h-deck,w,-side);
   }
   if(sides&&st.id==='O13'&&section){
    b.box(0x53637b,0,-3.95,0,88,.28,17);
    b.box(paving,0,-3.67,6.73,l,.35,3.1);
    for(const z of [3.46,4.9])b.box(railColor,0,-3.75,z,85,.11,.12)
   }
   const canopy=compact?(st.id==='C14'?21:15):hsr?(section?145:236):tcm?62:st.id==='R24'?64:44,top=h+(compact?2.86:3.18);
   for(let x=-canopy/2+1;x<canopy/2;x+=compact?4.2:6.7)for(const zz of [-1,1])b.box(steel,x,(h+top)*.5,lateral+zz*width*.38,.14,top-h,.16);
   if(st.id==='C14'){
    const q=[];
    for(let i=0;i<=10;i++){const x=-canopy/2+canopy*i/10;q.push([[-0+x,top-.36,lateral-width*.61],[x,top+.48,lateral-width*.27],[x,top+.72,lateral],[x,top+.48,lateral+width*.27],[x,top-.36,lateral+width*.61]])}
    for(let j=1;j<q.length;j++)for(let i=0;i<4;i++)b.face(glass,q[j-1][i],q[j-1][i+1],q[j][i+1],q[j][i])
   }else if(hsr){
    const r=F.fullShells?.[st.id]||F.shells?.[st.id];
    if(r?.length&&!section&&api.triangulate){
     const C=Math.cos(st.yaw??0),S=Math.sin(st.yaw??0);
     for(const q of r){
      const ring=q.rings?.[0]?.map(ll=>{const [x,z]=api.geoToWorld(...ll),a=x-st.x,b=z-st.z;return [a*C-b*S,a*S+b*C]});
      if(!ring||ring.length<3)continue;
      const tri=api.triangulate(ring),roof=top+2.55;
      const vv=ring.map(([x,z])=>[x,roof,z]),low=ring.map(([x,z])=>[x,top-1.8,z]);
      for(const [i,j,k] of tri)b.face(0xcad5d2,vv[i],vv[j],vv[k],vv[i]);
      for(let i=0;i<ring.length;i++){const j=(i+1)%ring.length;b.face(glass,vv[i],vv[j],low[j],low[i]);}
     }
    }else if(!section){
     const w=17.4,a=-99,z=113;
     const prof=(x)=>[[x,top-.5,-w],[x,top+3.8,-w*.55],[x,top+5.2,0],[x,top+3.8,w*.55],[x,top-.5,w]];
     const A=prof(a),B=prof(z);for(let j=1;j<A.length;j++)b.face(0xcdd7d5,A[j-1],A[j],B[j],B[j-1]);
     b.box(glass,7,top-1,0,46,3.4,23);
    }
    if(!section){
     for(const v of [-1,1]){
      const z=v*15.2;
      b.box(0xbac3bf,5,deck+2.2,z,59,.62,5.4);
      for(let i=-3;i<=3;i++)b.box(steel,i*9,(deck+2)*.5,z,.72,deck+2,.8);
     }
    }
   }else if(tcm){
    // A long curved roof volume and transparent side screens mark the local station type.
    for(const [z,w] of pads){
     const W=w*.55+.65,n=64, skin=st.id==='110'?0x98aeb3:0xbfcac7, rows=[];
     for(let i=0;i<=n;i++){
      const x=-canopy/2+canopy*i/n,h0=top+.48*Math.sin(i/n*Math.PI);
      rows.push([[x,h0-.29,z-W],[x,h0+.46,z-W*.62],[x,h0+.69,z],[x,h0+.46,z+W*.62],[x,h0-.29,z+W]]);
     }
     if(!tcShell)for(let i=1;i<rows.length;i++)for(let j=0;j<4;j++)b.face(skin,rows[i-1][j],rows[i-1][j+1],rows[i][j+1],rows[i][j]);
     for(const zz of [-1,1]){
      b.box(glass,0,h+1.08,z+zz*w*.48,canopy*.91,1.2,.075);
      b.box(0x398961,0,h+.48,z+zz*w*.51,canopy*.95,.16,.067);
     }
     b.box(0x536f75,2,h+1.04,z,canopy*.79,2.05,.10);
     for(let j=-3;j<=3;j++)b.box(glass,j*canopy/9,h+1.07,z+.065,4.3,1.90,.06);
    }
    if(tcShell?.length>=3&&api.triangulate){
     const angle=st.yaw??0,C=Math.cos(angle),S=Math.sin(angle);
     const body=tcShell.map(ll=>{const [x,z]=api.geoToWorld(...ll),a=x-st.x,d=z-st.z;return [a*C-d*S,a*S+d*C]});
     const edge=top+.73, rim=body.map(([x,z])=>[x,edge,z]);
     for(const [a,c,d] of api.triangulate(body))b.face(st.id==='110'?0xaebcbd:0xc5cecd,rim[a],rim[c],rim[d],rim[a]);
     for(let i=0;i<rim.length;i++){const a=rim[i],d=rim[(i+1)%rim.length],u=[a[0],a[1]-.48,a[2]],v=[d[0],d[1]-.48,d[2]];b.face(0x697f82,a,d,v,u);}
    }
   }else b.box(section?0x7d9bab:white,0,top,lateral,canopy,.19,width+.68);
   for(const x of [-5,3]){
    b.box(wood,x,h+.5,lateral+.7,2.1,.12,.49);
    for(const y of [-.72,.72])b.box(steel,x+y,h+.28,lateral+.7,.09,.42,.09)
   }
   b.box(steel,7,h+.61,lateral+.94,.56,1.22,.42);b.box(dark,7,h+1.01,lateral+1.16,.43,.32,.024);
   makeSign(b,10,h+2.10,lateral+.86,c);
   if(t==='e'&&!section){
    for(let x=-30;x<=30;x+=20)b.box(0x888e8e,x,deck*.5,0,1.65,deck,2.0);
    if(hsr){for(let x=-180;x<=180;x+=24)b.box(0x969e9e,x,deck*.5,0,1.7,deck,2.4);}
    else if(tcm){
     b.box(0x9eaeb0,0,deck-1.03,0,l*.75,.49,14.4);
     b.box(glass,6,deck-2.2,0,24,2.04,12.6);
     const z=st.id==='110'?11.8:9.8;
     b.box(glass,11,deck-1.5,z,5.4,2.5,4.1);
     b.box(0x8b9ea2,11,deck-2.9,z*.63,4.7,.33,z);
     // Service elevator envelopes are generic; a sourced separate entrance may be rendered below.
     b.box(glass,14,deck*.55,z,2.15,deck+1,2.22);
     for(let j=0;j<24;j++)b.box(0xb9c2bd,7+j*.29,.13+j*deck/27,z+1.2,.27,.145,1.57);
    }else if(!compact)b.box(glass,3,deck+2.5,0,32,2.5,10);
    for(const z of compact?[1]:[-1,1])b.box(steel,13,deck*.5,z*(compact?5:7),4.4,deck+1.1,3.4)
   }
   if(tcm&&['103A','119'].includes(st.id)){
    const long=st.id==='119'?65:52;
    b.box(0x64828a,7,4.7,0,long,.35,13.1);
    b.box(glass,7,5.6,0,long,2.0,11.9);b.box(0xc5d0cd,7,6.7,0,long+1,.28,13);
    if(st.id==='119'){
     for(const z of [-1,1]){b.box(glass,21,5.15,z*11.6,5.2,2.05,13.2);b.box(white,21,6.24,z*11.6,5.4,.22,13.6)}
    }else for(const z of [-1,1])b.box(glass,-6,3.55,z*8.4,3.4,1.9,6.1);
   }
   if(st.id==='R24'){
    b.box(glass,5,5.2,0,41,2.5,12.7);
    b.box(0xb7c0bf,5,4.0,0,20,.55,25);
    for(const z of [-1,1])b.box(steel,13,2.3,z*12,4.6,4.8,2.8)
   }
   if(section){
    // Expose reference floor/background cutaway beside the train, not buried scene geometry.
    b.box(0x465970,-1,-.65,0,hsr?370:96,.49,18.2);
    for(const z of [-4.8975,-3.4625,3.4625,4.8975])b.box(railColor,-.5,.045,z,hsr?365:94,.09,.12);
    b.box(0x213348,-1,-.06,-9.2,hsr?358:96,4.5,.43);
    b.box(0x334b62,-1,6.05,-3.8,64,.3,8);
    for(let i=0;i<22;i++)b.box(0x96a6b2,21+i*.34,1+i*.22,-3.8,.33,.21,2.1);
    b.box(glass,29,3.15,-1.7,3.0,6.3,3.0);
    if(st.id==='R10'||st.id==='O5'){
     const rings=[];
     for(let i=0;i<=32;i++){
      const a=i/32*2*Math.PI,p=[Math.cos(a)*15,7.27,-2.5+Math.sin(a)*15*.46];
      rings.push([p,[p[0]*.97,7.06,-2.5+(p[2]+2.5)*.97],[p[0]*.78,6.93,-2.5+(p[2]+2.5)*.78]])
     }
     for(let i=1;i<rings.length;i++)for(let z=0;z<2;z++){const tint=[0xb57655,0x4f819b,0x8a739b,0xd6a44f][Math.floor((i-1)/8)];b.face(tint,rings[i-1][z],rings[i-1][z+1],rings[i][z+1],rings[i][z]);}
    }
   }
  }
  b.finish();return g
 }
 function makeStock(id,color){
  const g=new Group(),mod=stock[id],tcm=id==='tcm',hsr=id==='hsr',mrt=id==='metro'||tcm||hsr,stripe=hsr?0xf07825:tcm?0x2f8d5b:mrt?0x18376a:0x78ad78;
  const units=[],length=mod.lengths.reduce((a,b)=>a+b),h=mod.height,w=mod.width;
  let front=length*.5;
  for(const [i,L] of mod.lengths.entries()){
   const car=new Group(),b=builder(car),lead=i===0,tail=i===mod.lengths.length-1;
   const wl=w*.5,cap=hsr?5.7:1.15,end=L*.5-.12;
   const s=(x,y0,y1,z)=>[[x,y0,-z*.83],[x,y0+.18,-z],[x,y1-.4,-z],[x,y1,-z*.67],[x,y1,z*.67],[x,y1-.4,z],[x,y0+.18,z],[x,y0,z*.83]];
   const outer=[
     s(-end,.63,tail?h-(tcm?.61:.39):h,tail?wl*.84:wl),s(-end+(tail?(tcm?1.62:cap):.22),.62,h,wl),
     s(end-(lead?(tcm?1.62:cap):.22),.62,h,wl),s(end,.63,lead?h-(tcm?.61:.39):h,lead?wl*.84:wl)
   ];
   if(hsr&&(lead||tail)){
    const sign=lead?1:-1,main=(u,f)=>{
     const x=sign*(end-u);
     return s(x,.64,h*(.58+.42*f),wl*(.20+.80*f));
    };
    const nose=[main(0,0),main(1.25,.30),main(3.2,.73),main(5.55,1)];
    const rows=lead?[s(-end,.64,h,wl),...nose.reverse()]:[...nose,s(end,.64,h,wl)];
    b.loft(white,rows,true);
    for(const z of [-1,1]){
     b.face(stripe,[sign*(end-6.2),.98,z*wl],[sign*(end-3.65),1.04,z*wl*.83],[sign*(end-1.05),1.11,z*wl*.42],[sign*(end-6.2),1.36,z*wl]);
    }
   }else b.loft(white,outer,true);
   const doors=hsr&&i===5?1:mrt?mod.doors:([1,3].includes(i)?1:([0,4].includes(i)?1:0));
   for(const side of [-1,1]){
    b.box(stripe,hsr?(lead?-2.8:tail?2.8:0):0,1.17,side*(wl+.012),L-(hsr&&(lead||tail)?5.7:lead||tail?.93:.26),hsr?.29:.21,.02);
    if(tcm){
     b.box(0xecd256,0,1.35,side*(wl+.028),L-2.1,.055,.018);
     b.box(0x29353e,0,2.43,side*(wl+.014),L-2.8,.88,.017);
     b.box(stripe,0,3.27,side*(wl+.014),L-2.55,.125,.02);
    }
    for(let j=0;j<Math.max(1,Math.floor((L-1.5)/1.75));j++){
     const count=Math.max(1,Math.floor((L-1.5)/1.75)),x=-L*.5+1.16+(j+.5)*(L-2.32)/count;
     if(hsr&&(lead&&x>end-5.75||tail&&x<-end+5.75))continue;
     b.box(cab,x,2.21,side*(wl+.021),Math.min(1.36,(L-2.32)/count*.79),.68,.025);
    }
    for(let j=0;j<doors;j++){
     const x=hsr?(doors===1?-end+2.6:lead?(-end+2.45+j*L*.54):tail?(-L*.18+j*L*.55):(-end+2.45+j*(L-4.9))):doors===1?(i===0?-.5:i===4?.5:0):-L*.5+2.36+j*(L-4.72)/(doors-1);
     b.box(0xc4d0d2,x,1.72,side*(wl+.033),tcm?1.50:mrt?1.31:1.22,tcm?1.875:2.08,.043);
     for(const q of [-1,1])b.box(cab,x+q*.29,2.11,side*(wl+.060),.46,.72,.018);
     b.box(0x697d84,x,1.60,side*(wl+.06),.025,1.82,.012)
    }
   }
   if(hsr&&(lead||tail)){
    const d=(lead?1:-1);b.face(cab,[d*(end-2.65),h*.78,-w*.19],[d*(end-2.65),h*.78,w*.19],[d*(end-4.1),h*.96,w*.29],[d*(end-4.1),h*.96,-w*.29]);
    for(const q of [-1,1])b.box(d===1?0xefeff2:0xd14542,d*(end-1.32),1.58,q*w*.21,.13,.165,.18);
   }
   for(const sign of [lead?1:0,tail?-1:0])if(sign&&!hsr){
    const x=sign*(end+.012);
    b.box(cab,x,2.38,0,.033,.92,w*.73);
    b.box(stripe,x,1.56,0,.037,.22,w*.85);
    b.box(color,x,1.86,0,.036,.115,.76);
    for(const z of [-1,1])b.box(sign===1?0xe9f7fd:0xc83b43,x,1.02,z*wl*.59,.048,.185,.25)
   }
   if(mrt||i%2===0){for(const x of mrt?[-L*.33,L*.33]:[0]){
    b.box(black,x,.29,0,1.13,.48,w*.74);
    for(const z of [-1,1])b.box(0x18242b,x,.28,z*w*.35,.65,.53,.16);
   }}
   if(hsr&&(i===3||i===8)){
    b.box(0x73818a,0,h+.08,0,3.9,.18,2.1);
    const arm=0x67777c;
    b.face(arm,[-.9,h+.22,-.04],[-.9,h+.33,.04],[.02,h+1.02,.05],[.02,h+.91,-.03]);
    b.face(arm,[.02,h+.94,-.04],[.02,h+1.035,.04],[.91,h+1.66,.05],[.91,h+1.55,-.03]);
    b.box(arm,.91,h+1.62,0,.32,.09,1.36);
   }
   if(tcm){
    b.box(0x333e43,0,h-.059,0,L-2.7,.13,w*.57);
    for(const s of [-1,1])b.box(steel,s*L*.215,h+.13,0,2.56,.26,w*.49);
    for(const x of [-L*.33,L*.33])b.box(dark,x,.11,w*.48,.38,.19,.35);
   }else if(i%2===0)b.box(steel,-L*.12,h+.085,0,Math.min(3.35,L*.48),.17,w*.48);
   if(!mrt&&i===2)b.box(dark,0,h+.13,0,.81,.26,.7);
   if(!lead)b.box(dark,-end,.2+h*.49,0,.48,h*.57,w*.72);
   if(!tail)b.box(dark,end,.2+h*.49,0,.48,h*.57,w*.72);
   b.finish();g.add(car);units.push({car,offset:front-L/2,L});front-=L
  }
  g.name=mod.label;g.userData={stock:id,units,length};return g
 }
 const trainModels={};
 function ensureTrain(k,id){
  if(trainModels[k]?.userData.stock===id)return trainModels[k];
  if(trainModels[k]){
    const p=trainModels[k];trainRoot.remove(p);p.traverse(a=>a.geometry?.dispose());
  }
  const train=makeStock(id,COLORS[k]);train.userData.line=k;trainModels[k]=train;trainRoot.add(train);return train
 }
 const $=id=>document.getElementById((hs?'hsr-':tc?'tcm-':'khm-')+id),pick=$('place'),status=$('status'),brief=$('brief');
 let selected=byId.get(hs?'1040':tc?'110':'C12')||stations[keys[0]][0],line=keys.at(-1),stockID='citadis',enabled=false,showStations=true,showTrains=true,showTrack=true,section=false,playing=true;
 let sectionBuilt=null,scene=0,updated=0,tag='',was='',viewActive=false,elapsed=0,lastTime=0;
 const liveGroups=new Map(),madeTrack=new Map();
 function repaint(){
  for(const [id,v] of Object.entries({on:enabled,stations:showStations,trains:showTrains,tracks:showTrack,section,play:playing}))$(id)?.setAttribute('aria-pressed',String(v));
  if($('quick')?.hidden!==!viewActive&&$('quick'))$('quick').hidden=!viewActive;
  if($('play'))$('play').textContent=playing?'暫停':'播放';
  if($('qp'))$('qp').textContent=playing?'暫停':'播放';
  if($('section'))$('section').disabled=selected?.type!=='u';
  if($('qs'))$('qs').disabled=selected?.type!=='u';
  if($('stock'))$('stock').disabled=line!=='C';
  if($('qname')&&selected)$('qname').textContent=selected.id+' '+selected.name.replace(/站$/,'');
 }
 function show(text,summary=''){
  if(text!==was&&status){status.textContent=text;was=text}
  if(brief&&brief.textContent!==summary)brief.textContent=summary;
 }
 function choose(st,move=true){
  if(!st)return;
  if(selected!==st){section=false;elapsed=0;}
  selected=st;line=st.k;enabled=true;updated=0;
  if(pick)pick.value=st.id;
  if(move){
   const u=st.near?sample(st.near.p,st.near.s):null;
   const approach=(tc||hs)&&u?[-u.dx*.24+u.dz*.09,-u.dz*.24-u.dx*.09]:st.k==='C'?[.68,.75]:[.75,.82];
   const height=hs?320:tc?(st.id==='110'?275:190):st.k==='C'?72:156;
   go({lon:st.lon,lat:st.lat,height,approach});
  }
  repaint()
 }
 function sectionMode(){
  if(selected?.type!=='u')return;
  section=!section;elapsed=0;updated=0;
  if(section)go({lon:selected.lon,lat:selected.lat,height:hs?244:72,approach:hs?[.28,.39]:[.6,.68]});
  repaint()
 }
 function buildSelect(){
  if(!pick)return;
  for(const k of keys){
   const group=document.createElement('optgroup');group.label=LABELS[k];
   for(const s of stations[k]){const item=document.createElement('option');item.value=s.id;item.textContent=s.id+' '+s.name;group.append(item)}
   pick.append(group)
  }
  if(selected)pick.value=selected.id;
  pick.onchange=()=>choose(byId.get(pick.value));
 }
 buildSelect();
 if($('on'))$('on').onclick=()=>{enabled=!enabled;if(enabled)choose(selected);else repaint()};
 if($('stations'))$('stations').onclick=()=>{showStations=!showStations;repaint()};
 if($('trains'))$('trains').onclick=()=>{showTrains=!showTrains;repaint()};
 if($('tracks'))$('tracks').onclick=()=>{showTrack=!showTrack;repaint()};
 const play=()=>{playing=!playing;repaint()};
 if($('play'))$('play').onclick=play;if($('qp'))$('qp').onclick=play;
 if($('section'))$('section').onclick=sectionMode;if($('qs'))$('qs').onclick=sectionMode;
 if($('stock'))$('stock').onchange=()=>{stockID=$('stock').value;elapsed=0};
 const trainView=()=>{
   if(!selected?.near)return;
   enabled=true;showStations=false;showTrains=true;showTrack=true;elapsed=0;
   const t=sample(selected.near.p,selected.near.s);
   go({lon:selected.lon,lat:selected.lat,height:selected.id==='110'?244:142,approach:[-t.dx*.31+t.dz*.12,-t.dz*.31-t.dx*.12]});
   repaint();
 };
 if($('follow'))$('follow').onclick=trainView;if($('qfollow'))$('qfollow').onclick=trainView;
 if($('qmenu'))$('qmenu').onclick=()=>{document.getElementById('native-national-panel').open=true;$('panel').open=true};
 function focus(id,cut){
  if(!byId.has(id))id=hs?'1040':tc?'110':'C12';
  choose(byId.get(id));if(cut&&selected.type==='u'&&!section)sectionMode();
  if(tc&&cut)trainView();
 }
 function free(g){g.traverse(o=>o.geometry?.dispose());g.removeFromParent()}
 function installStation(s,ll,i=0,measured=null,portalOnly=false,portal=null){
  const [x,z]=api.geoToWorld(...ll),g=tc&&portalOnly?makeTCExit(s,portal):stationGeom(portal?{...s,portal}:s,false,i,measured,portalOnly);
  g.position.set(x,0,z);g.rotation.y=measured?(measured[4]-90)*Math.PI/-180:(s.yaw??0);
  g.name=s.id+' '+s.name+(portalOnly?' 出入口':i?'（另一行向）':'');g.userData={st:s,base:[x,z]};
  stationRoot.add(g);return g
 }
 function makeTCExit(s,portal){
  const g=new Group(),b=builder(g),c=COLORS.T;
  b.box(paving,0,.12,0,5.0,.24,3.5);b.box(glass,0,2.48,0,5.0,.22,3.5);
  for(const i of [-1,1])for(const q of [-1,1])b.box(steel,i*2.17,1.23,q*1.52,.14,2.46,.15);
  for(let j=0;j<8;j++)b.box(0xa4b7b5,-1+j*.28,.15+j*.11,0,.28,.12,1.7);
  if(portal?.lift){b.box(glass,.5,1.67,-2.26,1.65,3.35,1.65);b.box(steel,.5,3.44,-2.26,1.77,.19,1.77)}
  if(portal?.escalator)for(const z of [-.82,.83])b.box(steel,.52,.69,1.1+z*.26,2.8,.08,.10);
  makeSign(b,-2.3,1.93,1.57,c);b.finish();return g
 }
 function makeStation(s){
  const exits=F.exits?.[s.codes=== 'R10/O5'?'O5,R10':s.id]||F.exits?.[s.id];
  const existing=F.platforms?.[s.id]||[], origin=[s.lon,s.lat];
  if(tc){const g=[installStation(s,origin)];for(const [i,[num,x,z,lift,escalator]] of (exits||[]).entries()){const e=installStation(s,[x,z],i,null,true,{lift,escalator});e.userData.exit=num;g.push(e)}return g;}
  if(s.type==='u'&&exits?.length)return exits.map(([num,x,z,lift,escalator],i)=>{const g=installStation(s,[x,z],i,null,true,{lift,escalator});g.userData.exit=num;g.userData.lift=!!lift;g.userData.escalator=!!escalator;return g});
  if(existing.length&&s.k==='C')return existing.map((q,i)=>installStation(s,q.slice(0,2),i,q));
  if(s.id==='R24'&&existing[0])return [installStation(s,existing[0].slice(0,2),0,existing[0])];
  const l=s.pair?.length===2?s.pair:s.k==='C'&&!['C22','C23'].includes(s.id)?[origin,origin]:[origin];
  return l.map((ll,i)=>installStation(s,ll,i));
 }
 function updateStations(focus,now){
  for(const s of stations[line]){
   const range=Math.hypot(s.x-focus.x,s.z-focus.z);
   if(range<1200&&!liveGroups.has(s.id)&&(!s.codes||s.id===selected.id||s.type!=='u'||line==='R'||line==='O')){
    liveGroups.set(s.id,makeStation(s))
   }
  }
  for(const [id,groups] of liveGroups){
   const s=groups[0].userData.st,d=Math.hypot(s.x-focus.x,s.z-focus.z);
   if(d>3000){groups.forEach(free);liveGroups.delete(id);continue;}
   for(const g of groups){
    const [x,z]=g.userData.base,h=surface(x,z);
    if(h!==undefined)g.position.y=h;
    g.visible=Number.isFinite(h)&&s.k===line&&d<1350&&!(section&&selected?.id===id);
   }
  }
 }
 function railPatch(p,center){
  const g=new Group(),p1=[],p2=[],p3=[],p4=[],b=builder(g),pairs=line==='T'?[p1,p2,p3,p4,[],[]]:[p1,p2,p3,p4];let s0=Math.max(0,center-890),s1=Math.min(p.length,center+890);
  const clear=()=>{for(const [i,x] of pairs.entries()){if(x.length>1)spine(g,x,i>=4?0xb39b76:railColor,i>=4?.093:.071);x.length=0}};
  for(let s=s0,i=0;s<=s1+1;s+=7,i++){
   const r=sample(p,s),{x,z,dx,dz}=r,l=trackLevel(p,s),y=surface(x,z);
   if(l==null||l<-.1||y==null){clear();continue;}
   const k=COLORS[line];if(i%9===0&&l>3)b.box(0x9b9f9d,x,y+l*.5,z,.95,l,1.4);
   const across=line==='C'?[-2.25,-.82,.82,2.25]:line==='T'?[-4.8975,-3.4625,3.4625,4.8975,-5.12,5.12]:[-4.8975,-3.4625,3.4625,4.8975];
   across.forEach((w,q)=>pairs[q].push([x-dz*w,y+l+(q>=4?.26:.10),z+dx*w,dx,dz]));
   if(i%3===0)b.box(k,x,y+l+.04,z,.45,.025,1.2);
   if(line==='T'&&i%2===0){ // guarded third-rail schematic; no roof pantograph
    const side=5.13;const third=[-side,side];
    for(const w of third)b.box(0x8c8583,x-dz*w,y+l+.26,z+dx*w,.36,.18,.36);
   }
  }clear();
  return b.finish()
 }
 function buildCut(s,h){
  if(sectionBuilt)free(sectionBuilt);
  const g=stationGeom(s,true);
  g.name='地下站剖面示意｜抬高展示';g.rotation.y=s.yaw??0;g.position.set(s.x,h+7,s.z);
  cutRoot.add(g);sectionBuilt=g
 }
 function placeTrain(g,p,loc,dir,selected,sectionY){
  for(const {car,offset,L} of g.userData.units){
   const d=loc+dir*offset,len=p.length;
   const key=line==='C'?((d%len)+len)%len:clamp(d,0,len);
   const r=sample(p,key),a=sample(p,clamp(key-Math.max(1,L*.36),0,len)),b=sample(p,clamp(key+Math.max(1,L*.36),0,len));
   const aLen=Math.hypot(b.x-a.x,b.z-a.z)||1,rx=(b.x-a.x)/aLen,rz=(b.z-a.z)/aLen;
   const l=trackLevel(p,key),side=line==='C'?1.50:4.18;
   const x=r.x-rz*side*dir,z=r.z+rx*side*dir,h=hs?surface(r.x,r.z):surface(x,z);
   car.visible=(sectionY!=null&&Math.abs(key-selected.near.s)<=(hs?178:65))||(l!=null&&l>=0&&Number.isFinite(h)&&sectionY==null);
   if(car.visible){
    car.position.set(x,sectionY??(h+l+.07),z);
    car.rotation.y=Math.atan2(-rz*dir,rx*dir)
   }
  }
 }
 function update(now=performance.now()){
  const p=m.controls.target,cam=m.camera.position.distanceTo(p),r=selected&&Math.hypot(p.x-selected.x,p.z-selected.z);
  const active=enabled&&r<12500&&cam<3800&&!m.studio?.rail?.isolated;
  const prev=viewActive;viewActive=!!active&&r<1800&&cam<1200;if(prev!==viewActive)repaint();
  root.visible=!!active;if(!active){lastTime=now;return;}
  stationRoot.visible=showStations;trackRoot.visible=showTrack&&!section;trainRoot.visible=showTrains;cutRoot.visible=section;
  const n=selected.near, h=surface(selected.x,selected.z);
  const dt=clamp(now-lastTime,0,110);lastTime=now;if(playing)elapsed+=dt;
  if(now>updated){
   updated=now+680;updateStations(p,now);
   const epoch=m.nationalTerrain?.stats?.().surfaceRevision??0;
   const key=selected.id+':'+epoch+':'+showTrack;
   if(tag!==key){tag=key;for(const g of trackRoot.children.slice())free(g);if(showTrack&&n)trackRoot.add(railPatch(n.p,n.s));}
   const key2=selected.id+':'+Math.round((h??0)*10);
   if(section&&h!=null&&key2!==scene){scene=key2;buildCut(selected,h);}
   else if(!section&&sectionBuilt){free(sectionBuilt);sectionBuilt=null;scene=0;}
  }
  for(const [k,o] of Object.entries(trainModels))if(k!==line)o.visible=false;
  const stockName=line==='H'?'hsr':line==='T'?'tcm':line==='C'?stockID:'metro';
  const classLabel=selected.type==='u'?'地下':selected.type==='e'?'高架':selected.type==='g'?'地面':'高程待核';
  let stage=selected.type==='u'&&!section?'地下列車不出現在地面；可開啟地下剖面':'等候貼地高程';
  if(n&&showTrains&&h!=null&&n.d<225){
   const train=ensureTrain(line,stockName);train.visible=true;
   const model=stock[stockName],p0=n.p;
   const offset=model.lengths.reduce((a,b)=>a+b)/2+1.2, low=offset+2,high=Math.max(low,p0.length-offset-2);
   const terminal=line!=='C'?(n.s<low+12?-1:n.s>high-12?1:0):0;
   let pivot=line==='C'?n.s:clamp(n.s,low,high);
   const A=hs?(section?62:233):section?42:155,B=hs?(section?63:284):section?45:185;
   const period=29500,tt=elapsed%period;
   let dir=terminal||1,delta=0;
   if(tt<11400){const u=clamp(tt/11400);delta=-A*(1-u)**1.6;stage='進站示範'}
   else if(tt<16600){stage=terminal?'端點停站示範':'停站示範'}
   else{const u=clamp((tt-16600)/(period-16600));delta=B*u**1.55;if(terminal)dir=-terminal;stage=terminal?'折返離站示範':'離站示範'}
   const where=line==='C'?(pivot+delta*dir+p0.length)%p0.length:clamp(pivot+delta*dir,low,high);
   placeTrain(train,p0,where,dir,selected,section?h+7.055:null);
   if(selected.type==='u'&&!section)stage='地下車廂不出現在地面；可開地下剖面';
  }else if(trainModels[line])trainModels[line].visible=false;
  const stExits=F.exits?.[selected.codes==='R10/O5'?'O5,R10':selected.id];
  let sub=section?'地下剖面抬高展示，非實際地面高度':((tc||hs)?F.details?.[selected.id]:DETAIL[selected.id])||'以公開站點建立標準化站體，非逐站竣工模型';
  if(stExits?.length&&!section)sub+='｜'+stExits.length+' 個'+(tc?'有公開點位的街面出口':'有座標的出口；電梯與電扶梯依官網圖示作示意');
  const fl=tc?F.levels?.[selected.id]:null;
  if(fl)sub+='｜官方樓層：月台 '+fl[0]+'F'+(fl[1]?'／穿堂 '+fl[1]+'F':'')+(fl[2]?'／穿越層 '+fl[2]+'F':'');
  if(tc&&F.counts?.[selected.id])sub+='｜官網列 '+F.counts[selected.id]+' 個出入口或轉乘通道';
  if((tc||hs)&&$('ref')){
    const u=F.refs?.[selected.id];
    if(u&&$('ref').href!==u)$('ref').href=u;
    $('ref').hidden=!u;
  }
  show(selected.id+' '+selected.name+'｜'+classLabel+'｜'+stage+'｜'+stock[stockName].label,sub);
 }
 repaint();
 function replacementCodes(){
  if((!tc&&!hs)||!root.visible)return [];
  return [...liveGroups].filter(([id,a])=>a[0]?.visible&&F.shells?.[id]).map(a=>a[0]).sort();
 }
 return {root,paths,stations,byId,replacementCodes,stationRoot,trainRoot,trackRoot,cutRoot,focus,update,stock,inspect:()=>({enabled,section,line,station:selected?.id,playing,showStations,showTrains,showTrack,visible:root.visible})}
}
function maskBuilding(row,worldToGeo,activeId){
 const rows=globalThis.A21KMRFacilities?.replaced;if(!rows?.length)return false;
 // Filter a unique wrong underground shell permanently, other footprints only when actively replaced.
 if(!activeId&&!(row.pts?.length===45&&row.area>30000&&row.area<35000))return false;
 const [x,z]=worldToGeo(row.x,row.z);
 if(x<120.273||x>120.3033||z<22.617||z>22.634)return false;
 return rows.some(([id,lon,lat,n,h,bad])=>(bad||id.split(',').includes(activeId))&&
   row.pts?.length===n&&Math.abs((row.rawHeight??0)-h)<.1&&
   Math.hypot((x-lon)*103000,(z-lat)*111000)<2.8&&(!bad||row.area>30000&&row.area<35000));
}
function maskTC(row,worldToGeo,keys){
 const audited=globalThis.A21TCMFacilities?.shells;if(!audited||!keys?.length)return false;
 const [x,z]=worldToGeo(row.x,row.z);if(x<120.61||x>120.72||z<24.10||z>24.198)return false;
 return keys.some(id=>audited[id]?.some(([a,b,area,n,w,l,h,min])=>Math.hypot((a-x)*101500,(b-z)*110775)<2.3&&
  Math.abs(row.area-area)<(area*.014+2)&&row.pts?.length===n&&Math.abs((row.rawHeight??0)-h)<.21&&Math.abs((row.baseH??0)-min)<.21));
}
function maskHSR(row,worldToGeo,keys){
 const H=globalThis.A21HsrFacilities,d=H?.shells;if(!d||!keys?.length)return false;
 const [x,z]=worldToGeo(row.x,row.z);
 return keys.some(key=>[...(d[key]||[]),...(H.seams?.[key]||[])].some(t=>Math.hypot((t.owner[0]-x)*101500,(t.owner[1]-z)*110775)<1.2&&row.pts?.length===t.n&&Math.abs(row.area-t.area)<.6&&
  Math.abs(row.rawHeight-t.rawHeight)<.1&&!(row.baseH>0)));
}
globalThis.A21KMR={install,stock,maskBuilding,maskTC,maskHSR};
})();
