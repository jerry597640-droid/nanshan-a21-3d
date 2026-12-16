/* Shilin campus, visible exteriors only. © OpenStreetMap contributors (ODbL):
   w330258918, w1561067287 and w1561067286. No lot or adjacent structure is extruded.
   Appearance estimated from the hospital's exterior film, not survey or as-built drawings. */
(()=>{
 'use strict';
 const data={"base":[121.52,25.096],"blocks":[{"key":"main","name":"火獅大樓","id":330258918,"h":40.6,"ring":[[121.5196616,25.0964708],[121.5196692,25.0963804],[121.5197052,25.0963829],[121.5197244,25.0961529],[121.5199449,25.096168],[121.5199475,25.0961372],[121.5200323,25.096143],[121.5200348,25.0961128],[121.5201453,25.0961204],[121.5201428,25.0961506],[121.5201375,25.0962143],[121.5205023,25.0962366],[121.5204968,25.0963092],[121.5205923,25.0963157],[121.5206247,25.096318],[121.5206164,25.0964183],[121.5205839,25.096416],[121.5205788,25.0964773],[121.5205627,25.09667],[121.5203496,25.0966554],[121.5202636,25.0966495],[121.5202603,25.0966881],[121.5201472,25.0966803],[121.5201504,25.0966418],[121.5196862,25.09661],[121.5196976,25.0964733]]},{"key":"new","name":"桂蘭大樓","id":1561067287,"h":51.8,"ring":[[121.5194759,25.095832],[121.5194996,25.0955185],[121.5202195,25.0955633],[121.5201957,25.0958767]]},{"key":"friend","name":"友誼大樓","id":1561067286,"h":37.75,"ring":[[121.5203634,25.0959139],[121.5203842,25.0956876],[121.5208635,25.0957236],[121.5208428,25.09595]]}],"lines":[{"id":558654316,"points":[[121.5193405,25.0954952],[121.5193568,25.095551],[121.5193635,25.0956202],[121.5193447,25.0957101],[121.5193622,25.095817],[121.5193662,25.0958971],[121.5193694,25.0959426]]},{"id":827108910,"points":[[121.5210629,25.0961311],[121.521172,25.0961687],[121.5212908,25.0962096]]},{"id":827108911,"points":[[121.5211138,25.0959708],[121.5212376,25.0960134],[121.5213418,25.0960493]]}],"stops":[{"id":3109562212,"kind":"bus_stop","ll":[121.5212861,25.0955544]},{"id":3109562213,"kind":"bus_stop","ll":[121.5214899,25.0955739]},{"id":11453087696,"kind":"bicycle_rental","ll":[121.51931,25.09677]}],"park":{"id":168955498,"trees":[[121.5185591,25.0968224],[121.5187681,25.0973444],[121.5190504,25.096966],[121.5189455,25.0971798],[121.5183493,25.09725],[121.5186316,25.0968717],[121.5188406,25.0973936],[121.5190181,25.0972291],[121.5182128,25.0967773],[121.5187042,25.0969209],[121.5187767,25.0969702],[121.5181804,25.0970404],[121.5188492,25.0970194],[121.518253,25.0970896],[121.5187443,25.0972332],[121.5181481,25.0973034],[121.5188169,25.0972825],[121.5182206,25.0973527],[121.518503,25.0969743],[121.5189943,25.0971179],[121.5188894,25.0973317],[121.5185755,25.0970236],[121.5190669,25.0971672],[121.5184706,25.0972374]]}};
 const links=[
 ['院方｜兩棟名稱','https://www.skh.org.tw/skh/e118258516.html'],
 ['桂蘭大樓落成','https://www.president.gov.tw/NEWS/40436'],
 ['院方｜火獅與桂蘭 B1 連通','https://www.skh.org.tw/skh_resource/leap_do/gallery/C100/1672299679184/%E6%96%B0%E5%85%89%E9%86%AB%E9%99%A230%E9%80%B1%E5%B9%B4%E5%8F%B2-20221117_%E5%AE%8C%E6%95%B4%E7%89%88.pdf#page=83'],
 ['院方｜連通道就醫公告','https://www.skh.org.tw/skh/newsDetail.html?newsId=1670'],
 ['入口及院區公開影像','https://www.cna.com.tw/news/ahel/202610180069.aspx'],
 ['院方外觀影像','https://www.youtube.com/watch?v=ARXNG0xZ1Hg'],
 ['桂蘭樓規模','https://www.futsu.com.tw/futsu_index.html'],
 ['友誼大樓','https://www.skh.org.tw/skh/dd0a09d515.html'],
 ['友誼樓規模','https://www.fengyu.com.tw/project-detail/74'],
 ['© OpenStreetMap／ODbL','https://www.openstreetmap.org/copyright']
 ];
 const shots={
  overview:['院區全景',12,-8,104,20,1.48,.54,'文昌路側望向院區。北側是火獅大樓，南側是桂蘭大樓與友誼大樓。'],
  bridge:['玻璃跨接量體',14.7,-.7,21.5,8.4,1.42,.26,'依現場外觀重建跨接玻璃量體：銀灰豎框、銀灰底裙、深色肋條底板及棕磚方柱。依院方空拍對齊文昌路側與桂蘭東端；跨度、標高與背面仍為估模。'],
  streeteye:['街面仰視',14.7,-2.4,22,8.1,1.35,.62,'從院前街面仰看玻璃立面、銀灰底裙與橋底分格；仍可拖曳旋轉。各尺寸與標高非實測。'],
  soffit:['雨遮底面',20.6,-14.5,22,3.9,1.15,.68,'從街面查看圓弧雨遮的板底接縫、嵌燈與白柱，並保留正門直線雨遮。'],
  canopy:['院前雨遮',25.2,-15.8,22,4.7,.65,1.21,'同一視角對照兩組雨遮：西側銀灰弧形白柱雨遮，以及火獅入口的長直雨遮與兩組三角吊架。板底分格與尺寸均屬目視近似。'],
  main:['火獅大樓',18,-39,55,16,1.63,1.48,'原醫療大樓：暖棕色外牆、淺色腰帶與退縮露台。'],
  new:['桂蘭大樓',-15,28,61,24,-1.63,-1.27,'第二醫療大樓，2026 年 10 月 18 日落成啟用。依地上 12 層規模、院方影像與公開外框呈現。'],
  friend:['友誼大樓',61,21,34,15,1.99,-.77,'文昌路 89 號。九層量體、深色窗帶、垂直遮陽與屋面綠化為外觀示意。'],
  street:['文昌路口',38,-1,32,13,3.68,-.17,'院前車道、文昌路兩處行穿線及新光醫院站位；保留原路網。'],
  park:['美崙公園側',-69,-65,80,5,-.95,.89,'沿美崙街看向公園與公共自行車站。公園只補鄰院側植栽，樹位與尺寸示意。']
 };
 const C=Math.cos(.074),S=Math.sin(.074),dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t),centroid=r=>r.reduce(([a,b],[x,z])=>[a+x/r.length,b+z/r.length],[0,0]);
 const area=r=>r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1]},0)*.5;
 const rect=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 const loop=(r,f)=>r.forEach((p,i)=>f(p,r[(i+1)%r.length],i));
 const circle=(p,r,n=8)=>Array.from({length:n},(_,i)=>[p[0]+r*Math.cos(2*Math.PI*i/n),p[1]+r*Math.sin(2*Math.PI*i/n)]);
 const sample=r=>r.flatMap((p,i)=>{const q=r[(i+1)%r.length],n=Math.ceil(dist(p,q)/5);return Array.from({length:n},(_,j)=>mix(p,q,j/n))});
 const palette={terracotta:0xc18f77,warm:0xbe9a83,shadow:0x886f63,glaze:0x476473,blue:0x79949d,slate:0x425157,ink:0x283944,ivory:0xf2e1c9,limestone:0xd7c3ab,roof:0xc4b7a1,brass:0xb28d57,metal:0x848783,stone:0xaba89b,leaf:0x6c9553,verdant:0x54805a,lawn:0x89a661,wood:0x665a43,paint:0xe4dfcb,teal:0x13767b,ochre:0xe4ac38,linkGlass:0x485559,linkPale:0x627074,linkWarm:0x59605e,linkSilver:0xabb4ba,linkWhite:0xe2e0d8,linkRib:0x333c42,linkGrout:0x886b56,linkBrick:0xb08366,soffit:0xb9bab3,soffitDark:0x535655,panelLine:0x343939,lightRing:0x8c8e88,lightLens:0xd9d4be};
 function install(api,{go,grade,state}){
  if(!globalThis.A21CountyLayers?.taipeiZones.includes('north'))return null;
  const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute}=api;
  const [X,Z]=api.geoToWorld(...data.base),world=([x,z])=>[X+C*x+S*z,Z+C*z-S*x];
  const local=([x,z])=>[C*(x-X)-S*(z-Z),S*(x-X)+C*(z-Z)],coord=p=>local(api.geoToWorld(...p));
  const g=p=>{const o=grade(...world(p));return Number.isFinite(o?.y)&&!o.key.endsWith(':flat')?o.y:NaN};
  const root=new Group();root.name='士林｜新光醫院・建築外觀與街角';root.visible=false;
  root.position.set(X,0,Z);root.rotation.y=.074;m.scene.add(root);
  const blocks=data.blocks.map(b=>{const ring=b.ring.map(coord);return {...b,ring,center:centroid(ring),area:Math.abs(area(ring)),probes:sample(ring)}});
  const lines=data.lines.map(l=>({...l,points:l.points.map(coord)})),stops=data.stops.map(a=>({...a,p:coord(a.ll)})),trees=data.park.trees.map(coord);
  const materials=new Map();
  function mat(k){
   if(!materials.has(k))materials.set(k,new MeshStandardMaterial({color:palette[k],roughness:k.startsWith('link')&&['linkGlass','linkPale','linkWarm'].includes(k)?.23:['glaze','blue','ink'].includes(k)?.36:k==='linkSilver'?.4:.84,metalness:['metal','brass','linkSilver'].includes(k)?.42:.08,side:2}));
   return materials.get(k)
  }
  function maker(key,name){
   const batches=new Map(),group=new Group();group.name=name;group.userData.skh=key;
   const tri=(k,...p)=>{if(!batches.has(k))batches.set(k,[]);batches.get(k).push(...p[0],...p[1],...p[2])};
   const quad=(k,a,b,c,d)=>{tri(k,a,b,c);tri(k,a,c,d)};
   const v=(p,y)=>[p[0],typeof y==='function'?y(p):y,p[1]];
   const cap=(k,r,y)=>{for(const ix of api.triangulate(r))tri(k,...ix.map(i=>v(r[i],y)))};
   const wrap=(k,r,lo,hi)=>loop(r,(a,b)=>quad(k,v(a,lo),v(b,lo),v(b,hi),v(a,hi)));
   const block=(k,r,lo,hi,roof=k)=>{wrap(k,r,lo,hi);cap(roof,r,hi)};
   const box=(k,x,z,w,d,lo,hi,t=k)=>block(k,rect(x,z,w,d),lo,hi,t);
   const tree=(p,h,r,base,l='leaf')=>{
    block('wood',circle(p,r*.093,6),base-.24,base+h-.25);
    const ring=circle(p,r,7),top=circle(p,r*.58,7);
    loop(ring,(a,b,i)=>{tri(l,v(p,base+h-r*.96),v(a,base+h),v(b,base+h));quad(l,v(a,base+h),v(b,base+h),v(top[(i+1)%7],base+h+r*.81),v(top[i],base+h+r*.81));tri(l,v(top[i],base+h+r*.81),v(top[(i+1)%7],base+h+r*.81),v(p,base+h+r*1.05))})
   };
   const bar=(k,a,b,w)=>{
    const x=new api.Vector3(...a),y=new api.Vector3(...b),dir=y.clone().sub(x).normalize();
    const u=dir.clone().cross(Math.abs(dir.y)>.92?new api.Vector3(1,0,0):new api.Vector3(0,1,0)).normalize().multiplyScalar(w*.5);
    const q=dir.clone().cross(u).normalize().multiplyScalar(w*.5);
    const corners=p=>[[1,1],[-1,1],[-1,-1],[1,-1]].map(([s,t])=>p.clone().addScaledVector(u,s).addScaledVector(q,t).toArray());
    const l=corners(x),r=corners(y);
    for(let i=0;i<4;i++)quad(k,l[i],l[(i+1)%4],r[(i+1)%4],r[i]);
    quad(k,...l);quad(k,...r)
   };
   const done=()=>{for(const [k,a] of batches){
    if(!a.every(Number.isFinite)||!Object.hasOwn(palette,k))throw Error('SKH exterior: invalid '+k);
    const geom=new BufferGeometry();geom.setAttribute('position',new Float32BufferAttribute(a,3));geom.computeVertexNormals();geom.computeBoundingSphere();
    const o=new Mesh(geom,mat(k));o.name=name+'｜'+k;o.receiveShadow=true;group.add(o)
   }return group};
   return {v,wrap,quad,cap,block,box,tree,bar,done}
  }
  function makeBuilding(b,base){
   const {key,name,ring,h}=b,{v,wrap,quad,cap,block,box,tree,done}=maker(key,name);
   // All local facade heights are relative to a common visual datum above a sampled plinth.
   const face=(r,fn)=>{
    const sign=Math.sign(area(r));
    loop(r,(a,c,i)=>{
     const L=dist(a,c);if(L<.1)return;
     const dx=(c[0]-a[0])/L,dz=(c[1]-a[1])/L;
     const uv=(s,d)=>[a[0]+dx*s+sign*dz*d,a[1]+dz*s-sign*dx*d];
     const panel=(k,x0,x1,y0,y1,d)=>quad(k,v(uv(x0,d),y0),v(uv(x1,d),y0),v(uv(x1,d),y1),v(uv(x0,d),y1));
     const fin=(k,x,w,y0,y1,d)=>block(k,[uv(x-w/2,-.04),uv(x+w/2,-.04),uv(x+w/2,d),uv(x-w/2,d)],y0,y1);
     fn(panel,fin,L,i,dx,dz)
    })
   };
   const fen=(r,lo,hi,n,pitch,style)=>face(r,(p,f,L,i,dx,dz)=>{
    const h1=(hi-lo)/n,m=Math.max(1,Math.round(L/pitch)),w=L/m;
    for(let j=0;j<n;j++){
     const y=lo+j*h1;
     p(style==='old'?'ivory':'limestone',0,L,y+.24,y+.40,.046);
     if(L<2.2)continue;
     if(style==='new'&&Math.abs(dz)>.90){
      p('shadow',L*.195,L*.8,y+.44,y+h1-.23,.052);
      p('slate',L*.22,L*.78,y+.9,y+h1-.43,.072);
      f('warm',L*.5,L*.615,y+.3,y+h1*.48,.69);
      p('limestone',L*.20,L*.80,y+h1*.48-.18,y+h1*.48,.72);continue
     }
     for(let k=0;k<m;k++){
      const a=k*w,w1=style==='old'?.105:.16,l=a+w1*w,r=a+w*(1-w1),top=y+.82*h1,sill=y+(style==='old'?.31:.29)*h1;
      p('shadow',l-.08,r+.08,sill-.09,top+.12,.066);
      p((k+j*3)%7===0?'blue':style==='old'?'glaze':'slate',l,r,sill,top,.098);
      p('ivory',l-.07,r+.07,sill-.1,sill+.05,.165);
      p('metal',l,r,top-.43,top-.36,.124);
      p('limestone',a+w*.5-.047,a+w*.5+.047,sill,top,.151);
     }
    }
    if(style==='new'&&Math.abs(dx)>.9)for(let j=1;j<m;j++)f('limestone',j*w,.23,lo,hi,.26)
   });
   const lower=(r,hi,kind)=>{block(kind,r,p=>Math.min(-.3,g(p)-base-.68),hi,'roof')};
   if(key==='main'){
    lower(ring,10.6,'terracotta');fen(ring,0,9.5,2,4.9,'old');
    // The street facade steps back from the lower terrace; upper wing stays inside the OSM footprint.
    const tower=[[-26.26,-69.49],[61.84,-69.49],[61.84,-42.25],[-5.12,-42.25],[-5.12,-19.38],[-26.26,-19.38]];
    block('terracotta',tower,10.56,h,'roof');fen(tower,10.6,h-.95,7,4.51,'old');
    wrap('ivory',tower.map(p=>mix(centroid(tower),p,1.004)),h-.70,h-.48);
    box('warm',17,-57,27,11,h-.05,h+4.85,'stone');
    box('warm',-18,-30,9,11,h-.06,h+2.5,'roof');
    box('warm',45,-57,9,8,h-.12,h+2.8,'roof');
    for(let i=0;i<5;i++)box('metal',7+4.8*i,-56,3,6,h+4.84,h+5.05);
    box('lawn',23,-32.8,51,14,10.58,10.77);
    for(let j=0;j<7;j++)tree([.3+j*7.5,-34+Math.sin(j)*3],1.3+(j%3)*.39,1.28,10.77,j%2?'leaf':'verdant');
    box('glaze',34,-22.42,24,.46,-.05,4.45);
    for(let j=0;j<=10;j++)box('metal',22+j*2.4,-22.16,.095,.11,.06,4.52);

   }else if(key==='new'){
    lower(ring,15.7,'glaze');
    face(ring,(p,f,L,i,dx,dz)=>{
     const n=Math.round(L/2.47);for(let j=0;j<=n;j++)f('metal',j*L/n,.092,.02,15.74,.12);
     for(let k=1;k<=3;k++)p('slate',0,L,k*3.93-.32,k*3.93+.17,.15);
     if(Math.abs(dz)>.85){p('warm',0,L*.33,0,15.6,.19);p('warm',L*.67,L,0,15.6,.19)}
    });
    const upper=ring.map(p=>mix(b.center,p,.978));
    block('warm',upper,15.67,h,'roof');fen(upper,15.9,h-.86,8,3.28,'new');
    wrap('limestone',upper.map(p=>mix(b.center,p,1.004)),h-.92,h-.62);
    box('warm',-16,32,42,15,h-.05,h+3.21,'stone');
    box('warm',-8,32,24,12,h+3.16,h+5.53,'roof');
    for(let j=0;j<3;j++)box('shadow',4.04,32,.1,9,h+3.3+j*.76,h+3.49+j*.76);
    // Retain the earlier entrance outline; the published entrance image shows gray
    // square ceiling panels, but does not determine the outer canopy extent or scale.
    const entryRoof=rect(-10,13.85,35,2.9);
    block('limestone',entryRoof,4.9,5.14);
    cap('soffit',entryRoof,4.89);
    for(let x=-25.5;x<7;x+=2.6)box('linkGrout',x,13.85,.025,2.89,4.878,4.883);
    for(const z of [13.15,14.55])box('linkGrout',-10,z,34.99,.025,4.877,4.883);
   }else{
    lower(ring,h,'warm');
    face(ring,(p,f,L,i,u,d)=>{
     const n=Math.round(L/4.6);
     for(let j=0;j<9;j++){
      const y=j*h/9,s=y+(j?.62:.12),t=y+h/9-.84;
      p('ink',0,L,s,t,.046);
      for(let k=0;k<n;k++){
       p(k%4===1?'glaze':'slate',k*L/n+.17,(k+1)*L/n-.17,s+.24,t-.17,.074);
       p('metal',(k+.5)*L/n-.04,(k+.5)*L/n+.04,s,t,.12);
      }
     }
     for(let k=0;k<=n;k++)f('warm',k*L/n,.43,.12,h+.21,.46);
     if(Math.abs(d)>.9){f('brass',.9,.72,.14,h-5,.65);f('brass',L-.9,.72,.14,h-5,.65);
      for(let j=0;j<13;j++)f('metal',L*.33+j*L*.028,.09,.12,h,.58)}
    });
    box('lawn',60,24,41,20,h-.02,h+.13);
    box('slate',59,25,21,11,h+.08,h+3.9,'metal');
    for(let j=0;j<23;j++)box('metal',49+j*.92,19.4,.16,.27,h+.12,h+3.9);
   }
   const group=done();group.position.y=base;group.userData.id=b.id;return group
  }
  function makePublic(){
   const {v,quad,block,box,tree,done}=maker('public','美崙街步道、文昌路口及公園側植栽');
   for(const {id,points} of lines)for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i],L=dist(a,b),x=(b[1]-a[1])/L,z=-(b[0]-a[0])/L;
    const at=(q,w,y)=>{const p=mix(a,b,q/L);p[0]+=x*w;p[1]+=z*w;return v(p,g(p)+y)};
    const belt=(k,l,r,s,t,h)=>quad(k,at(s,l,h),at(s,r,h),at(t,r,h),at(t,l,h));
    if(id===558654316){
     for(const dx of [-1,1]){
      belt('stone',dx-.10,dx+.10,0,L,.38);
      quad('stone',at(0,dx,-.26),at(L,dx,-.26),at(L,dx,.37),at(0,dx,.37))
     }
     for(let d=0;d<L-.25;d+=1.5)belt('limestone',-.89,.89,d,d+.10,.37)
    }else for(let d=.18;d<L-.48;d+=1.14)belt('paint',-1.24,1.24,d,d+.46,.33)
   }
   for(const {p,kind} of stops){
    const [x,z]=p,y=g(p);
    block('slate',circle(p,.085,7),y-.26,y+2.73);
    if(kind==='bus_stop'){
     box('teal',x,z,.74,.18,y+2.02,y+2.72);
     box('ivory',x,z,.49,.19,y+2.29,y+2.56);
     box('limestone',x,z,.51,.17,y+1.10,y+2.02)
    }else{
     box('ochre',x,z,1.0,.19,y+2.06,y+2.66);
     for(let i=-3;i<=3;i++)box('metal',x+1.09,z+i*.73,.25,.23,g([x+1.09,z+i*.73])-.14,g([x+1.09,z+i*.73])+.80)
    }
   }
   trees.forEach((p,i)=>tree(p,3.5+(i%5)*.44,1.75+(i%4)*.18,g(p),i%2?'verdant':'leaf'));
   return done()
  }
  /* Public street-side appearance only. Footprints and drive aisle sit in the existing
     OSM local frame. Vertical dimensions, pier placement and roof profile are
     estimated from exterior views; this is NOT a structural or circulation model. */
  const piers=[[18.3,14.5]],
    porticoPosts=[[13.6,-14.1],[17.8,-13.5],[22.1,-14.3]];
  function makeLink(){
   const main=blocks[0].base,other=blocks[1].base,base=Math.max(main,other);
   const {v,quad,wrap,cap,block,box,bar,done}=maker('bridge','玻璃跨接量體・兩式院前雨遮');
   const x=14.7,w=8.0,z0=-12.25,z1=15.2,L=z1-z0,low=base+5.05,edgeY=low+1.12;
   // The published street-facing aerial shows one level roof across the lane.
   // Eastern edge aligns with 桂蘭's mapped east end; the western edge is an estimate.
   // Fire Lion's stepped exterior requires a narrow return, instead of driving
   // a rectangular bridge through the original hospital mass.
   const east=x+w*.5,west=x-w*.5,knee=15.67,returnZ=-22.48,top=base+13.67;
   const full=[[west,z0],[knee,z0],[knee,returnZ],[east,returnZ],[east,z1],[west,z1]];
   block('linkSilver',full,low,edgeY,'linkRib');
   cap('soffitDark',full,low-.028);
   for(let u=west+1.48;u<east-.3;u+=1.5){
    const start=u>knee?returnZ:z0;
    box('panelLine',u,(start+z1)*.5,.025,z1-start-.03,low-.034,low-.029)
   }
   for(let z=returnZ+1.29;z<z1-.2;z+=2.05){
    const left=z<z0?knee:west;
    box('panelLine',(left+east)*.5,z,east-left-.04,.027,low-.035,low-.03)
   }
   block('linkGlass',full,edgeY-.016,top,'linkRib');
   const rows=4;
   for(const [u,a,b,sign] of [[west,z0,z1,-1],[east,returnZ,z1,1]]){
    const n=Math.ceil((b-a)/1.28);
    for(let i=0;i<=n;i++){
     const z=a+i*(b-a)/n;
     box('linkSilver',u,z,.094,.078,edgeY-.045,top+.045);
     if(i===n)continue;
     for(let j=0;j<rows;j++){
      const y=edgeY+(top-edgeY)*j/rows,yy=edgeY+(top-edgeY)*(j+1)/rows;
      const col=i/n>.68?'linkWarm':i/n<.42?'linkPale':'linkGlass';
      quad(col,v([u+sign*.014,z+.049],y+.034),v([u+sign*.014,z+(b-a)/n-.049],y+.034),v([u+sign*.014,z+(b-a)/n-.049],yy-.028),v([u+sign*.014,z+.049],yy-.028));
     }
    }
    for(let j=1;j<rows;j++){const y=edgeY+(top-edgeY)*j/rows;box('linkSilver',u,(a+b)*.5,.063,b-a,y-.019,y+.018)}
    box('linkSilver',u,(a+b)*.5,.1,b-a,top-.04,top+.076);
    for(let z=a+2.22;z<b-.25;z+=2.22)box('panelLine',u+sign*.011,z,.021,.023,low+.019,edgeY-.018)
   }
   for(const [u,z] of piers){
    const y=g([u,z]),wp=u<-22?.73:1.15;
    box('linkBrick',u,z,wp,1.22,y-.12,low+.01);
    for(let h=y+.11,i=0;h<low-.08;h+=.235,i++){
     wrap('linkGrout',rect(u,z,wp+.013,1.231),h,h+.018);
     if(i%3===1)box('linkBrick',u+wp*.5+.008,z-.27,.025,.028,h+.015,h+.214)
    }
   }
   // Silver semicircular forecourt portico and square white pillars.
   const lx=10.55,rx=24.7,wall=-19.8,side=-15.2,y=main+4.53;
   const portico=[[lx,wall],[rx,wall],...Array.from({length:19},(_,i)=>{
    const theta=i*Math.PI/18;return [(lx+rx)*.5+((rx-lx)*.5)*Math.cos(theta),side+2.85*Math.sin(theta)]
   })];
   block('linkSilver',portico,y,y+.42,'linkSilver');cap('soffitDark',portico,y-.028);
   const cx=(lx+rx)*.5,hw=(rx-lx)*.5;
   const forward=u=>side+2.85*Math.sqrt(Math.max(0,1-((u-cx)/hw)**2));
   const bounds=z=>z<=side?hw:hw*Math.sqrt(Math.max(0,1-((z-side)/2.85)**2));
   for(let u=lx+1.8;u<rx-.35;u+=2.12){
    const f=forward(u)-.14;if(f<=wall+.18)continue;
    box('panelLine',u,(wall+f)*.5,.026,f-wall-.07,y-.036,y-.03)
   }
   for(let z=wall+1.55;z<side+2.69;z+=1.52){
    const q=bounds(z)-.17;if(q>0)box('panelLine',cx,z,2*q,.024,y-.037,y-.031)
   }
   for(const [u,z] of [[13.1,-14.8],[15.1,-14.0],[17.6,-13.53],[20.0,-13.88],[22.25,-14.36],[17.6,-17.6],[20.0,-17.6]]){
    if(z>=forward(u)-.27)continue;
    cap('lightRing',circle([u,z],.13,14),y-.045);
    cap('lightLens',circle([u,z],.092,14),y-.049)
   }
   for(const [u,z] of porticoPosts)box('linkWhite',u,z,.35,.42,g([u,z])-.15,y+.012);
   // A short link between the curved and straight canopies is not a third cross-road route.
   box('linkSilver',25.1,-17.83,3.6,2.95,main+4.41,main+4.70,'linkSilver');
   const b1=main+4.73,front=-16.69,Ay=main+7.1;
   box('linkSilver',39.05,-19.74,25.7,6.1,b1,b1+.33,'linkSilver');
   cap('linkRib',rect(39.05,-19.74,25.7,6.1),b1-.026);
   for(const u of [31.3,45.55]){
    const apex=[u,Ay,-22.67],l=[u-3.32,b1+.32,front+.24],r=[u+3.32,b1+.32,front+.24];
    bar('linkSilver',l,apex,.124);bar('linkSilver',r,apex,.124);
    box('linkSilver',u,-22.61,.40,.26,Ay-.18,Ay+.19);
   }
   const group=done();group.userData.visualApproximation=true;group.userData.linkFootprint=full.map(p=>p.slice());
   group.userData.piers=piers.map(p=>p.slice());
   group.userData.estimatedOutsideOnly=true;
   return group
  }
  let next=0,rev=0,selected='overview',stamp='',publicGroup=null,linkGroup=null,waiting=false;
  // Replace only complete matching OSM exteriors. Disjoint wings, utility sheds and park lots remain.
  const edge=(p,r)=>{
   let d=Infinity;
   loop(r,(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1];const t=Math.min(1,Math.max(0,((p[0]-a[0])*dx+(p[1]-a[1])*dz)/(dx*dx+dz*dz||1)));d=Math.min(d,dist(p,mix(a,b,t)))});
   return d
  };
  function match(row){
   const r=row?.pts;
   if(!r||r.length<3||row.baseH>0||row.layer<0||row.underground||Math.abs(r[0][0]-X)>115||Math.abs(r[0][1]-Z)>115)return false;
   const q=r.map(local),a=Math.abs(area(q));
   return blocks.some(b=>a>b.area*.88&&a<b.area*1.13&&q.every(p=>edge(p,b.ring)<1.55)&&b.ring.every(p=>edge(p,q)<1.55))
  }
  const maskRow=r=>root.visible&&match(r);
  const omitFacility=(x,z,type)=>!!publicGroup?.visible&&root.visible&&stops.some(s=>s.kind===type&&dist(world(s.p),[x,z])<2.3);
  const cleaned=new Map(),muted=new Map(),roofs=new Map(),tested=new WeakMap(),seenMass=new WeakSet();
  function restore(){
   for(const [g,a] of cleaned)if(g.index===a.edit)g.setIndex(a.orig);
   for(const [o,rows]of muted){for(const [k,b] of rows)o.setMatrixAt(k,b);o.instanceMatrix.needsUpdate=true}
   for(const [c,u] of roofs)for(const [id,z]of u)if(c.parts.get(id)===z.edit){
    c.parts.set(id,z.orig);z.ctrl.drop(c);z.ctrl.dirty=true
   }
   cleaned.clear();muted.clear();roofs.clear()
  }
  // Do not rebuild whole skyline batches from source rows: nearby astronomy/visitor layers
  // can replace individual parts of that same batch independently. Work on the current index.
  function handoff(){
   const scan=(o,rows)=>{
    const G=o?.geometry;
    if(!rows?.length||!G?.index||!o.visible||tested.get(G)===rev||cleaned.has(G))return;
    tested.set(G,rev);const hit=rows.filter(match);
    if(!hit.length)return;
    const V=G.attributes.position.array,orig=G.index,idx=orig.array,out=[],marks=new Uint8Array(V.length/3);
    for(let k=0;k<V.length;k+=3){
     if(Math.abs(V[k]-X)>110||Math.abs(V[k+2]-Z)>106)continue;
     const n=hit.findIndex(r=>r.pts.some(([x,z])=>Math.abs(x-V[k])<.022&&Math.abs(z-V[k+2])<.022));marks[k/3]=n+1
    }
    for(let j=0;j<idx.length;j+=3){
     const k=marks[idx[j]];
     if(!k||k!==marks[idx[j+1]]||k!==marks[idx[j+2]])out.push(idx[j],idx[j+1],idx[j+2])
    }
    if(out.length===idx.length)return;
    const edit=new orig.constructor(new idx.constructor(out),1);G.setIndex(edit);cleaned.set(G,{orig,edit})
   };
   for(const o of m.region?.urban?.children||[])scan(o,o.userData?.survey?.rows);
   for(const c of m.studio?.live?.cells?.values?.()||[])scan(c.obj,c.domeSourceRows);
   const mass=m.studio?.mass;
   for(const p of mass?.parts||[]){
    if(Math.hypot(p.x-X,p.z-Z)>4130)continue;
    scan(p.detail,p.detail?.userData?.domeRows);
    const o=p.mesh;if(!o?.isInstancedMesh||seenMass.has(o))continue;seenMass.add(o);
    for(const {rec,slot} of o.userData?.domeRows||[]){
     const [x,z,w,d,c,s]=rec;
     if(rec.skip||Math.abs(x-X)>100||Math.abs(z-Z)>110)continue;
     const pts=rec.ring?mass.points(rec):[[-w,-d],[w,-d],[w,d],[-w,d]].map(([a,b])=>[x+c*a-s*b,z+s*a+c*b]);
     if(!match({pts}))continue;
     const a=o.matrix.clone();o.getMatrixAt(slot,a);if(!muted.has(o))muted.set(o,[]);
     muted.get(o).push([slot,a]);o.setMatrixAt(slot,a.clone().scale(new api.Vector3(.00001,.00001,.00001)));o.instanceMatrix.needsUpdate=true
    }
   }
   const ctrl=m.region?.roof;if(ctrl?.cells)for(let i=Math.floor((X-100)/ctrl.pitch);i<=Math.floor((X+100)/ctrl.pitch);i++)
    for(let j=Math.floor((Z-105)/ctrl.pitch);j<=Math.floor((Z+85)/ctrl.pitch);j++){
     const c=ctrl.cells.get(i+','+j);if(!c)continue;
     for(const [id,orig] of c.parts){
      if(roofs.get(c)?.get(id)?.edit===orig)continue;
      const edit=orig.filter(row=>!match(row.b));if(edit.length===orig.length)continue;
      if(!roofs.has(c))roofs.set(c,new Map());roofs.get(c).set(id,{ctrl,orig,edit});c.parts.set(id,edit);ctrl.drop(c);ctrl.dirty=true
     }
    }
  }
  const panel=document.createElement('details');panel.className='county-audit';panel.id='tpskh-panel';
  panel.innerHTML='<summary>新光醫院｜火獅・桂蘭・友誼</summary><div class="nation-buttons"></div><label><input type="checkbox" id="tpskh-on" checked> 建築外觀</label>　<label><input type="checkbox" id="tpskh-outdoor" checked> 街角設施</label><br><label><input type="checkbox" id="tpskh-link" checked> 玻璃跨接量體與雨遮</label><small style="display:block;color:#f4deba">玻璃量體外觀與雨遮依現場照片近似，非實測；已按院方空拍移到文昌路側。院方另證實火獅與桂蘭在 B1 地下相通；未判定玻璃量體的院內動線。</small><small style="display:block" id="tpskh-note"></small><small id="tpskh-status" style="display:block"></small><small>高度、門窗、色彩和植栽為示意，非測量或院內動線。</small><br>';
  const linkCB=panel.querySelector('#tpskh-link');
  const badge=document.createElement('div');badge.id='tpskh-link-badge';badge.hidden=true;
  badge.style.cssText='pointer-events:none;position:fixed;z-index:1180;top:max(5.4rem,calc(env(safe-area-inset-top) + 4.9rem));left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100vw - 1.5rem);box-sizing:border-box;padding:.32rem .52rem;border:1px solid #aec8d2;border-radius:.65rem;background:#142333eb;color:#e1f3fb;font:650 13px/1.3 system-ui,sans-serif;text-align:center;box-shadow:0 2px 10px #0007';
  badge.innerHTML='<b>外觀按照片近似</b> · 位置與高度非實測';
  document.body.append(badge);
  const cb=panel.querySelector('#tpskh-on'),publicCB=panel.querySelector('#tpskh-outdoor'),msg=panel.querySelector('#tpskh-note'),status=panel.querySelector('#tpskh-status');
  for(const [k,a] of Object.entries(shots)){
   const b=document.createElement('button');b.type='button';b.dataset.skh=k;b.textContent=a[0];b.onclick=()=>{focus(k);document.getElementById('native-national-panel').open=false};panel.querySelector('.nation-buttons').append(b)
  }
  for(const [t,u] of links){
   const a=document.createElement('a');a.href=u;a.textContent=t;a.target='_blank';a.rel='noopener noreferrer';panel.append(a,' ')
  }
  document.getElementById('county-layer-status')?.after(panel);
  function focus(key){
   selected=Object.hasOwn(shots,key)?key:'overview';const [label,x,z,d,h,a,b,note]=shots[selected];
   panel.open=true;cb.checked=true;msg.textContent=note;
   if(['street','park'].includes(selected))publicCB.checked=true;
   if(['bridge','canopy','streeteye','soffit'].includes(selected))linkCB.checked=true;
   const [lon,lat]=api.worldToGeo(...world([x,z]));
   const ratio=Math.max(1,Math.min(2.12,.94*m.camera.aspect**-1));
   const eye=selected==='streeteye'?[49,4.4,3.4]:selected==='soffit'?[33.5,-7.7,2.85]:null;
   const cameraPoint=eye?api.worldToGeo(...world(eye.slice(0,2))):undefined;
   go({lon,lat,height:d*ratio,targetAbove:h,approach:[a,b],terrainHint:7,cameraPoint,eyeAboveGround:eye?.[2]});
   if(eye){
    const [tx,tz]=world([x,z]),[ex,ez]=world(eye.slice(0,2));
    const gy=g([x,z]),ey=g(eye.slice(0,2));
    if(Number.isFinite(gy)&&Number.isFinite(ey)){
     m.cameraRig.cancelTransition();m.controls.target.set(tx,gy+h,tz);
     m.camera.position.set(ex,ey+eye[2],ez);m.controls.update();
    }
   }
   return true
  }
  function update(force=false){
   const t=m.controls.target,now=performance.now(),range=m.camera.position.distanceTo(t);
   if(!force&&now<next)return;next=now+220;
   const want=cb.checked&&state.buildings!==false&&range<1110&&Math.hypot(t.x-X,t.z-Z)<525&&!m.studio?.rail?.isolated;
   const H=want?blocks.map(b=>b.probes.map(g)):[];
   waiting=want&&!H.every(r=>r.every(Number.isFinite));
   const show=want&&!waiting;
   const sig=show?H.map(r=>r.map(y=>Math.round(10*y)).join(',')).join('|'):'';
   if(sig!==stamp){
    for(const child of [...root.children]){child.removeFromParent();child.traverse(o=>o.geometry?.dispose())}
    publicGroup=null;linkGroup=null;stamp=sig;
    if(show)blocks.forEach((b,i)=>{
     const y=Math.max(...H[i]);b.base=y;const obj=makeBuilding(b,y);obj.userData.groundRange=[Math.min(...H[i]),y];root.add(obj)
    })
   }
   const surroundings=show&&publicCB.checked&&[...stops.map(s=>s.p),...trees,...lines.flatMap(l=>l.points)].every(p=>Number.isFinite(g(p)));
   if(surroundings&&!publicGroup){publicGroup=makePublic();root.add(publicGroup)}
   if(show!==root.visible){if(!show){for(const o of muted.keys())seenMass.delete(o);restore()}rev++;root.visible=show}
   if(surroundings!==!!publicGroup?.userData.enabled){if(publicGroup){publicGroup.visible=surroundings;publicGroup.userData.enabled=surroundings}rev++}
   const detail=show&&linkCB.checked&&[...piers,...porticoPosts].every(p=>Number.isFinite(g(p)));
   if(detail&&!linkGroup){linkGroup=makeLink();root.add(linkGroup)}
   if(linkGroup)linkGroup.visible=detail;
   badge.hidden=!(detail&&['bridge','canopy','streeteye','soffit'].includes(selected)&&!document.body.classList.contains('sky-on'));
   if(show)handoff();
   const text=waiting?'等待原地形載入。':show?'院區三棟 · '+(surroundings?'公車站、自行車站與步道':'街角設施未顯示'):'請選擇視角或拉近文昌路。';
   if(status.textContent!==text)status.textContent=text
  }
  cb.onchange=publicCB.onchange=linkCB.onchange=()=>update(true);msg.textContent=shots.overview[7];
  return {root,focus,maskRow,omitFacility,update,revision:()=>rev,stats:()=>({selected,visible:root.visible,waiting,ids:root.visible?blocks.map(b=>b.id):[],bases:root.visible?blocks.map(b=>b.base):[],masks:[cleaned.size,muted.size,roofs.size],surroundings:root.visible&&!!publicGroup?.visible,linkExterior:root.visible&&!!linkGroup?.visible,trees:root.visible&&publicGroup?.visible?trees.length:0})}
 }
 globalThis.A21Tpskh={install,data,shots};
})();
