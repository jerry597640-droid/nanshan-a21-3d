/* 復興路 × 德安路: 15 separately inspectable above-ground massings. Original A21 renderer. */
(()=>{
 const D=globalThis.A21FuxingData;if(!D)return;
 let installed=false;
 const palettes={
  star:[0x928e88,0xb3b2af,0x282d32,0x475363,0xd2d1cc,0x71777b,0x70716f,0x815039,0x575955],
  dream:[0x91949a,0xb2b5bb,0x22262e,0x445366,0xd4d7dc,0x71767f,0x6a6e75,0x79553c,0x555b61]
 };
 // Exterior tones are independent visual interpretations, not measured paint codes.
 const sources={
 'star':'https://master.klcg.gov.tw/bupic/IDCheck?canflag=1&id=26822817266127872747&index_key=10710005000',
 'dream':'https://master.klcg.gov.tw/bupic/IDCheck?canflag=1&id=26802815266227812748&index_key=10710005100'
 };
 const labels={star:'新橫濱星野區',dream:'新橫濱2 夢悅城'};
 const letters={d1:'D',d2:'E',d3:'C',d4:'F',d5:'B',d6:'G',d7:'A'};
 const districtSet=new Set(D.towers.map(t=>t.id));
 function maskLive(v,x,y){
  return installed&&x===13731&&y===7008&&D.live.some(([X,Z,a,h])=>Math.abs(X-v.x)<1&&Math.abs(Z-v.z)<1&&Math.abs(a-v.area)<8&&Math.abs(h-v.h)<.02)
 }
 function make(api,materials,datum){
  const group=new api.Group();group.name=datum.id;const parts=materials.map(()=>[]);
  const face=(m,a,b,c,d)=>parts[m].push(...a,...b,...c,...a,...c,...d);
  const cap=(plan,y,m)=>{
   for(let a=0;a<plan.tri.length;a+=6){
    const [x,z,X,Z,i,j]=plan.tri.slice(a,a+6);parts[m].push(x,y,z,X,y,Z,i,y,j)
   }
  };
  function edges(plan,visit){
   const r=plan.ring;
   for(let i=0;i<r.length-1;i++){
    const [x,z]=r[i],[X,Z]=r[i+1],d=Math.hypot(X-x,Z-z);
    if(d<.015)continue;
    const a=(X-x)/d,b=(Z-z)/d, P=(u,y,n=0)=>[x+a*u+b*n,y,z+b*u-a*n];
    visit(P,d,i,[b,-a])
   }
  }
  function strip(P,m,l,r,b,t,o=0){face(m,P(l,b,o),P(r,b,o),P(r,t,o),P(l,t,o))}
  function solid(P,m,l,r,b,t,a,z){
   strip(P,m,l,r,b,t,z);
   face(m,P(l,t,a),P(r,t,a),P(r,t,z),P(l,t,z));
   face(m,P(l,b,z),P(l,b,a),P(l,t,a),P(l,t,z));
   face(m,P(r,b,a),P(r,b,z),P(r,t,z),P(r,t,a));
   face(m,P(l,b,z),P(r,b,z),P(r,b,a),P(l,b,a))
  }
  const pad=datum.group==='dream'?7.5:6.35,lo=-.38;
  if(!datum.levels){
   cap(datum.plan,pad,6);
   const [ox,oz]=datum.origin,grade=group.userData.grade=[];
   edges(datum.plan,(P,d,i,normal)=>{
    strip(P,8,0,d,lo,1.2,0);strip(P,0,0,d,1.2,pad,0);
    if(d<3)return;
    solid(P,4,0,d,pad-.50,pad-.20,0,.32);
    const shops=normal[0]>.24||normal[1]<-.28, n=Math.max(1,Math.round(d/4.7)),step=d/n;
    for(let j=0;j<n;j++){
     const x=j*step,x2=x+step;
     solid(P,4,x+.12,x+.48,.12,pad-.44,0,.40);
     strip(P,2,x+.44,x2-.12,.66,pad-1.13,.047);
     if(shops){
      strip(P,3,x+.57,x2-.22,.79,3.75,.15);
      strip(P,4,x+step*.50,x+step*.50+.073,.79,3.75,.19);
      if(i%2===0&&j%2===1)solid(P,7,x+.68,x2-.33,4.20,4.68,.018,.31);
     }else strip(P,3,x+.51,x2-.28,2.85,pad-1.58,.11);
    }
   });
   const p=new api.BufferGeometry(), skirt=new api.Mesh(p,materials[8]);skirt.visible=false;skirt.receiveShadow=true;group.add(skirt);
   group.userData.skirt=skirt;
  }else{
   const roof=datum.height-2.80, steps=datum.levels-2,H=(roof-pad)/steps;
   cap(datum.plan,roof,6);
   edges(datum.plan,(P,d,i,normal)=>{
    strip(P,1,0,d,pad,roof,0);
    if(d<2.1)return;
    const step=d/Math.max(1,Math.round(d/3.1)),n=Math.round(d/step);
    const bal=(Math.abs(normal[1])>.57&&i%2===0)||(i%5===1&&d>=7);
    for(let f=0;f<steps;f++){
     const a=pad+f*H, t=a+H,lower=a+.37;
     if(bal&&n>=2){
      const l=.19,r=d-.19;
      strip(P,2,l,r,lower,t-.35,.045);
      solid(P,4,l,r,a+.07,a+.36,.01,1.10);
      for(let j=0;j<n;j++){
       const x=j*step;
       strip(P,3,x+.21,x+step-.19,lower+.22,t-.48,.11);
       strip(P,2,x+.15,x+.244,lower+.28,t-.47,.16);
       strip(P,2,x+.21,x+step-.20,a+.49,a+1.25,1.096);
       solid(P,5,x+.21,x+step-.20,a+1.25,a+1.31,1.08,1.13);
      }
     }else for(let j=0;j<n;j++){
      const x=j*step;
      strip(P,2,x+.44,x+step-.33,lower,t-.34,.06);
      strip(P,3,x+.55,x+step-.37,lower+.14,t-.63,.10);
      strip(P,2,x+step*.53,x+step*.53+.065,lower+.14,t-.63,.14);
     }
    }
    if(!bal||n>=3)for(let j=0;j<=n;j++){
     const x=Math.max(.02,Math.min(d-.41,j*step-.18));solid(P,4,x,x+.40,pad,datum.height-.44,.005,bal?.48:.42);
    }
    solid(P,4,0,d,datum.height-.62,datum.height,0,.48);
    if(i%2===0)solid(P,5,0,d,roof,roof+.34,0,.17)
   });
   if(datum.roof){
    const y=roof+1.66;
    cap(datum.roof,y,6);edges(datum.roof,(P,d)=>strip(P,0,0,d,roof,y));
   }
  }
  for(const [i,a] of parts.entries())if(a.length){
   if(a.some(x=>!Number.isFinite(x))||a.length%9)throw Error('Invalid Fuxing surface '+datum.id);
   const g=new api.BufferGeometry();g.setAttribute('position',new api.Float32BufferAttribute(a,3));g.computeVertexNormals();g.computeBoundingSphere();
   const m=new api.Mesh(g,materials[i]);m.name='detail-'+i;m.receiveShadow=true;group.add(m)
  }
  return group
 }
 function install(api,{go,grade}){
  const m=api.manager,$=i=>document.getElementById('fx-'+i),panel=$('panel');
  if(!panel)return null;
  const root=new api.Group();root.name='復興路 × 德安路｜新橫濱';root.visible=false;
  const groupBy={},bySite=new Map(),byTower=new Map(),outline=new api.Group();root.add(outline);
  const mats=Object.fromEntries(Object.entries(palettes).map(([k,v])=>[k,v.map((color,i)=>new api.MeshStandardMaterial({color,side:2,roughness:i===3?.60:.90}))]));
  try{
   for(const s of D.sites){
    const g=make(api,mats[s.group]||mats.star,s);g.position.set(s.origin[0],0,s.origin[1]);g.visible=false;root.add(g);bySite.set(s.id,g)
   }
   for(const t of D.towers){
    const g=make(api,mats[t.group]||mats.star,t);bySite.get(t.site).add(g);byTower.set(t.id,g)
   }
  }catch(e){console.warn('Fuxing detailed models not installed',e);return null}
  for(const key of Object.keys(labels)){
   const g=document.createElement('optgroup');g.label=labels[key];$('choose').append(g);
   for(const t of D.towers.filter(x=>x.group===key))g.append(new Option((t.group==='dream'?(letters[t.id]+' 棟（對位）'):'圖台 '+t.id.toUpperCase())+' · '+t.levels+' 層級',t.id))
  }
  m.scene.add(root);installed=true;
  const [cx,cz]=api.geoToWorld(...D.cross), title=$('status');let sel='all',last=0;outline.visible=false;
  const ground=(x,z)=>grade(x,z)?.y;
  function drawOutlines(k){
   for(const o of [...outline.children]){o.removeFromParent();o.geometry.dispose();o.material.dispose()}
   const t=D.towers.find(t=>t.id===k),filtered=t?D.sites.filter(s=>s.id===t.site):D.sites.filter(s=>!Object.hasOwn(labels,k)||s.group===k);
   for(const s of filtered){
    const [x,z]=s.origin,a=new api.BufferGeometry();
    const p=s.plan.ring.flatMap(([u,v])=>[u+x,(ground(u+x,v+z)??0)+.34,v+z]);
    a.setAttribute('position',new api.Float32BufferAttribute(p,3));
    const l=new api.Line(a,new api.LineBasicMaterial({color:0x60f4cf,fog:false,depthTest:false,depthWrite:false,transparent:true,opacity:.88}));
    l.renderOrder=185;outline.add(l)
   }
  }
  function show(k){
   sel=k;$('choose').value=k;panel.open=true;document.getElementById('native-national-panel').open=true;
   requestAnimationFrame(()=>panel.scrollIntoView({block:'nearest'}));
   const t=D.towers.find(t=>t.id===k);
   title.textContent=t?labels[t.group]+'｜'+(t.group==='dream'?letters[t.id]+' 棟（圖面對位）':'圖台 '+t.id.toUpperCase())+'｜'+t.levels+' 層級，展示高度約 '+t.height+' m。':
   (k==='star'?'星野區 8 棟：4 個公開合併輪廓依空照分成 8 個塔體。':k==='dream'?'夢悅城 7 棟：5 個較低塔體、路口 2 個高塔。':'德安路口兩側：星野區 8 棟、夢悅城 7 棟。可逐棟定位。');
   const link=$('outline-source');if(t){link.hidden=false;link.href='https://www.openstreetmap.org/way/'+t.site}else link.hidden=true;
   drawOutlines(sel);
  }
  function focus(k='all'){
   if(k==='street'){show('all');const eye=api.geoToWorld(121.72644,25.148934),aim=api.geoToWorld(121.72502,25.14848);
    go({lon:D.cross[0],lat:D.cross[1],height:165});
    // Keep the low angle above the very same visible ground used by the model.
    const base=ground(...eye)??ground(cx,cz)??0, look=ground(...aim)??base;
    m.cameraRig.flyTo(new api.Vector3(eye[0],base+6.2,eye[1]),new api.Vector3(aim[0],Math.max(base+13,look+21),aim[1]),1.55);
    return true
   }
   if(k!=='all'&&!Object.hasOwn(labels,k)&&!districtSet.has(k))k='all';
   show(k);
   const t=D.towers.find(t=>t.id===k);
   if(t)go({lon:t.ll[0],lat:t.ll[1],height:t.height*1.75,approach:[.86,-.54]});
   else{
    const ll=k==='star'?[121.72513,25.14780]:k==='dream'?[121.72505,25.14930]:[121.7251,25.14855];
    go({lon:ll[0],lat:ll[1],height:k==='all'?430:250,approach:[.85,-.52]})
   }
   return true
  }
  $('choose').onchange=()=>focus($('choose').value);
  $('street').onclick=()=>focus('street');
  $('look').onclick=()=>focus('all');
  $('outline').onclick=()=>{outline.visible=!outline.visible;$('outline').setAttribute('aria-pressed',String(outline.visible));if(outline.visible)drawOutlines(sel)};
  let needOut=false;
  function update(){
   const now=performance.now();if(now<last)return;last=now+250;
   const p=m.controls.target;root.visible=Math.hypot(p.x-cx,p.z-cz)<12000&&m.camera.position.distanceTo(p)<18500&&!m.studio?.rail?.isolated&&m.region.urban.visible&&m.district.blocks.visible;
   if(!root.visible)return;
   let changed=false;
   for(const s of D.sites){
    const [ox,oz]=s.origin,g=bySite.get(s.id),y=ground(ox,oz);
    if(!Number.isFinite(y)){g.visible=false;continue}
    g.visible=true;if(g.userData.base===y)continue;
    changed=true;g.position.y=y;g.userData.base=y;
    const fr=s.plan.ring,pts=[];
    for(let i=0;i<fr.length-1;i++){
     const [x,z]=fr[i],[X,Z]=fr[i+1],d=Math.hypot(X-x,Z-z),n=Math.max(1,Math.ceil(d/2.5));
     for(let j=0;j<n;j++){
      const a=j/n,b=(j+1)/n,A=x+(X-x)*a,C=z+(Z-z)*a,B=x+(X-x)*b,E=z+(Z-z)*b;
      const u=ground(ox+A,oz+C),v=ground(ox+B,oz+E);if(!Number.isFinite(u)||!Number.isFinite(v))continue;
      const aY=Math.min(-.38,u-y-.24),bY=Math.min(-.38,v-y-.24);if(aY>=-.38&&bY>=-.38)continue;
      pts.push(A,aY,C,B,bY,E,B,-.35,E,A,aY,C,B,-.35,E,A,-.35,C)
     }
    }
    const mesh=g.userData.skirt;mesh.visible=Boolean(pts.length);
    if(pts.length){
     const a=new api.BufferGeometry();a.setAttribute('position',new api.Float32BufferAttribute(pts,3));a.computeVertexNormals();a.computeBoundingSphere();
     mesh.geometry.dispose();mesh.geometry=a
    }
   }
   if(changed&&outline.visible)drawOutlines(sel)
  }
  return {focus,update,root,bySite,byTower,outline}
 }
 globalThis.A21Fuxing={install,maskLive};
})();
