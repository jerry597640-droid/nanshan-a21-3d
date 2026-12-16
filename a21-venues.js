/* Taiwan culture & licensed recreation POIs. Only supplied OSM geometries
 * are outlined. A geometric icon is not a measured building or ride. */
(()=>{
'use strict';
const LABEL={museum:'博物館',art:'美術館',park:'遊樂園'};
const COLORS={museum:0x319ab6,art:0xc973ad,park:0xef9a46};
const AT={amusement_ride:'遊樂設施',water_slide:'滑水道',roller_coaster:'雲霄飛車',drop_tower:'自由落體',carousel:'旋轉木馬',swing_carousel:'旋轉椅',log_flume:'激流設施',train:'園區小火車',maze:'迷宮',pirate_ship:'海盜船'};
function install(api,{go,goNation,grade}){
 const D=globalThis.A21VenueData;if(!D?.places?.length)return null;
 const {manager:m,Group,Mesh,BufferGeometry,Float32BufferAttribute,MeshStandardMaterial,MeshBasicMaterial}=api;
 const root=new Group(),over=new Group(),near=new Group(),shapes=new Group(),feature=new Group();
 root.name='全台館舍與遊樂園';over.name='全台文化與遊樂位置標誌';near.name='附近館舍資訊標誌';shapes.name='可核對的園區／建物外框';feature.name='有來源的個別設施';
 root.add(over,near,shapes,feature);m.scene.add(root);root.visible=false;
 const pts=D.places.map((p,i)=>({...p,id:String(i+1),xy:api.geoToWorld(p.lon,p.lat)}));
 const materials=new Map();
 const mat=(c,far=false)=>{
  const a=c+':'+far;
  if(!materials.has(a))materials.set(a,far?new MeshBasicMaterial({color:c,side:2,depthTest:false,depthWrite:false}):new MeshStandardMaterial({color:c,roughness:.87,side:2}));
  return materials.get(a)
 };
 function geo(g,c,p,i,far=false){
  const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));b.setIndex(i);b.computeVertexNormals();b.computeBoundingSphere();const o=new Mesh(b,mat(c,far));o.renderOrder=far?15:0;g.add(o);return o
 }
 function box(g,c,x,y,z,a,b,d){
  const v=[],e=[],w=[x-a/2,x+a/2],h=[y-b/2,y+b/2],l=[z-d/2,z+d/2];
  w.forEach(X=>h.forEach(Y=>l.forEach(Z=>v.push(X,Y,Z))));
  return geo(g,c,v,[0,2,3,0,3,1,0,4,6,0,6,2,0,1,5,0,5,4,7,3,2,7,2,6,7,5,1,7,1,3,7,6,4,7,4,5])
 }
 function clear(g){for(const o of g.children.slice()){o.traverse(v=>v.geometry?.dispose());o.removeFromParent()}}
 const $=s=>document.getElementById('venue-'+s);
 const state={enabled:false,museum:true,art:true,park:true,selected:'',query:'',city:'',kind:''};
 const city=$('city'),search=$('search'),choice=$('place'),result=$('status'),info=$('info'),quick=$('quick');
 let key='',last=0,old='',regional='',selected=null,rideKey='';
 function sync(){
  for(const [id,k] of [['on','enabled'],['museum','museum'],['art','art'],['park','park']])$(id)?.setAttribute('aria-pressed',String(state[k]));
  if($('title'))$('title').textContent=selected?.name||'館舍與遊樂園';
  const rp=$('ride');if(rp&&selected?.name!==rideKey){
   rideKey=selected?.name;rp.replaceChildren();const title=document.createElement('option');title.value='';title.textContent='選擇已核對的遊樂設施';rp.append(title);
   const matches=[...(D.rides||[]).filter(r=>r.site===rideKey),...(D.amenities||[]).filter(r=>r.park===rideKey)];
   for(const [i,r] of matches.entries()){const x=document.createElement('option');x.value=String(i+1);x.textContent=r.name||AT[r.type]||'設施標誌';rp.append(x)}
   rp.hidden=!matches.length;
   rp.onchange=()=>{const r=matches[Number(rp.value)-1];if(r)go({lon:r.lon,lat:r.lat,height:r.outerDiameter?Math.max(105,r.outerDiameter*1.28):86,approach:[.22,.3]})};
  }
  if(info){
    info.replaceChildren();
    if(selected){
     const name=document.createElement('strong');name.textContent=selected.name+'｜'+LABEL[selected.category];
     info.append(name);
     const row=document.createElement('div');
     row.textContent=(selected.city||'')+'　'+(D.shapes?.[selected.name]?.length?'有公開輪廓，標示外框':'公開點位；不是館舍或遊具外形');
     if(selected.category==='park')row.textContent+='｜具尺寸才建外形，其餘是設施標誌／投影路徑';
     info.append(row);
     if(selected.source){
      const a=document.createElement('a');a.textContent='看圖資來源';a.href=selected.source;a.target='_blank';a.rel='noopener';info.append(a)
     }
    }
  }
 }
 const category=r=>!!state[r.category];
 const match=r=>category(r)&&(!state.city||state.city===r.city)&&(!state.kind||state.kind===r.category)
  &&(!state.query||[r.name,r.city,r.type,r.category,LABEL[r.category]].some(x=>String(x||'').toLowerCase().replaceAll('台','臺').includes(state.query)));
 function populate(){
  if(!choice)return;const current=selected?.id;choice.replaceChildren();const prompt=document.createElement('option');prompt.value='';prompt.textContent='選擇場館或園區';choice.append(prompt);
  const pool=pts.filter(match).sort((a,b)=>a.city.localeCompare(b.city,'zh-Hant')||a.name.localeCompare(b.name,'zh-Hant'));
  for(const r of pool){const o=document.createElement('option');o.value=r.id;o.textContent=r.city+'｜'+r.name;choice.append(o)}
  choice.value=current||'';
  if(result)result.textContent=pool.length+' 筆符合篩選　｜　博物館 '+pool.filter(x=>x.category==='museum').length+'　美術館 '+pool.filter(x=>x.category==='art').length+'　遊樂園 '+pool.filter(x=>x.category==='park').length;
  key='';last=0;
 }
 if(city){for(const k of [...new Set(pts.map(x=>x.city).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'zh-Hant'))){const o=document.createElement('option');o.value=k;o.textContent=k;city.append(o)}city.onchange=()=>{state.city=city.value;populate()}}
 if(choice)choice.onchange=()=>{if(choice.value)focus(choice.value)};
 if(search)search.oninput=()=>{state.query=search.value.trim().toLowerCase().replaceAll('台','臺');populate()};
 for(const k of ['museum','art','park'])if($(k))$(k).onclick=()=>{state[k]=!state[k];sync();populate()};
 if($('on'))$('on').onclick=()=>{state.enabled=!state.enabled;key='';sync()};
 if($('overview'))$('overview').onclick=()=>focus('overview');
 if($('qmenu'))$('qmenu').onclick=()=>{document.getElementById('native-national-panel').open=true;$('panel').open=true};
 function focus(id){
  state.enabled=true;
  if(id==='overview'||!id){selected=null;state.selected='';goNation();sync();return}
  const r=pts.find(a=>a.id===id||a.name===id||a.name.includes(id));
  if(r){
   selected=r;state.selected=r.name;if(!state[r.category])state[r.category]=true;state.city='';if(city)city.value='';state.query='';if(search)search.value='';
   go({lon:r.lon,lat:r.lat,height:r.category==='park'?235:185,approach:[.12,.2]});populate();sync();
  }
 }
 function surface(x,z){
  const g=grade(x,z);return g?.key&&!g.key.endsWith(':flat')&&Number.isFinite(g.y)?g.y:null
 }
 function drawMap(groups,far){
  clear(groups);
  for(const k of Object.keys(COLORS)){
   const p=[],i=[];
   for(const r of pts.filter(a=>a.category===k&&match(a))){
    const [x,z]=r.xy,y=far?284:surface(x,z);
    if(y==null||!far&&Math.hypot(m.controls.target.x-x,m.controls.target.z-z)>2400)continue;
    const w=far?135:3.15,H=far?74:4.3,a=p.length/3;
    p.push(x-w,y+H,z,x,y+H,z-w,x+w,y+H,z,x,y+H,z+w,x,y+H+w*.86,z,x,y+H-w*.53,z);
    i.push(a,a+1,a+4,a+1,a+2,a+4,a+2,a+3,a+4,a+3,a,a+4,a,a+5,a+1,a+1,a+5,a+2,a+2,a+5,a+3,a+3,a+5,a);
    if(!far){
     const o=a+6,w0=.21;
     p.push(x-w0,y,z-w0,x+w0,y,z-w0,x+w0,y+4.1,z-w0,x-w0,y+4.1,z-w0);
     i.push(o,o+1,o+2,o,o+2,o+3);
    }
   }
   if(i.length)geo(groups,COLORS[k],p,i,far)
  }
 }
 function boundary(ok){
  clear(shapes);if(!ok||!selected)return;
  const rr=D.shapes?.[selected.name]||[];
  for(const p0 of rr){
   const q=Array.isArray(p0[0])?p0:p0.ring;
   if(!Array.isArray(q)||q.length<3)continue;
   const poly=q.map(ll=>api.geoToWorld(...ll)),pp=[],ii=[];
   for(let i=0;i<poly.length;i++){
    const A=poly[i],B=poly[(i+1)%poly.length],dx=B[0]-A[0],dz=B[1]-A[1],d=Math.hypot(dx,dz);if(d<.05)continue;
    const n=Math.ceil(d/7);
    for(let j=0;j<n;j++){
     const a=[A[0]+dx*j/n,A[1]+dz*j/n],b=[A[0]+dx*(j+1)/n,A[1]+dz*(j+1)/n];
     const x=surface(...a),z=surface(...b);if(x==null||z==null)continue;
     const v=pp.length/3;pp.push(a[0],x+.38,a[1],b[0],z+.38,b[1],b[0],z+1.15,b[1],a[0],x+1.15,a[1]);ii.push(v,v+1,v+2,v,v+2,v+3)
    }
   }
   if(ii.length)geo(shapes,COLORS[selected.category],pp,ii)
  }
 }
 function wheel(item){
  const [x,z]=api.geoToWorld(item.lon,item.lat),y=surface(x,z);if(y==null)return;
  const r=item.outerDiameter*.5, pedestal=item.base||0, c=y+(item.height||r*2+4)-r, g=new Group(), p=[],i=[],shade=COLORS.park;
  g.position.set(x,0,z);g.rotation.y=(item.heading||0)*Math.PI/180;g.name=item.name+'｜依公開尺寸建模，非竣工模型';feature.add(g);
  function band(a,b,w,dep){
   const v=p.length/3,L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,u=-(b[1]-a[1])*w/L,t=(b[0]-a[0])*w/L;
   p.push(a[0]+u,a[1]+t,dep,b[0]+u,b[1]+t,dep,b[0]-u,b[1]-t,dep,a[0]-u,a[1]-t,dep);i.push(v,v+1,v+2,v,v+2,v+3)
  }
  const N=72;
  for(let j=0;j<N;j++){
   const a=j/N*Math.PI*2,b=(j+1)/N*Math.PI*2;
   const A=[Math.cos(a)*r,c+Math.sin(a)*r],B=[Math.cos(b)*r,c+Math.sin(b)*r];
   for(const z of [-.78,.78])band(A,B,Math.max(.22,r*.018),z);
   if(j%3===0){band([0,c],A,.11,0);
    if(item.cabins==null||item.cabins===N/3)box(g,0xadd2e4,A[0],A[1]-r*.07,0,Math.max(1.1,r*.075),Math.max(1.25,r*.085),Math.max(1.08,r*.072))
   }
  }
  if(item.cabins&&item.cabins!==N/3)for(let i=0;i<item.cabins;i++){
    const a=i/item.cabins*2*Math.PI;
    box(g,0xadd2e4,Math.cos(a)*r,c+Math.sin(a)*r-r*.07,0,Math.max(1.1,r*.075),Math.max(1.25,r*.085),Math.max(1.08,r*.072));
  }
  if(pedestal>0)box(g,0x9aadb0,0,y+pedestal*.5,0,r*1.35,pedestal,r*.35);
  for(const z of [-1.25,1.25]){band([-r*.55,y+pedestal],[0,c],Math.max(.4,r*.065),z);band([r*.55,y+pedestal],[0,c],Math.max(.4,r*.065),z)}
  if(i.length)geo(g,shade,p,i);
 }
 function facilityMarker(item){
  const [x,z]=api.geoToWorld(item.lon,item.lat),y=surface(x,z);if(y==null)return;
  const g=new Group();g.position.set(x,y,z);g.name=(item.name||AT[item.type]||'遊具')+'｜OSM 定位示意';feature.add(g);
  const c=item.type==='water_slide'||item.type==='log_flume'?0x68acc9:item.type==='roller_coaster'?0xbf6c47:0xc69155;
  box(g,0x687582,0,.83,0,.08,1.66,.08);box(g,c,0,1.90,0,.72,.55,.19);
  if(Array.isArray(item.path)&&item.path.length>2){
   const p=[];
   for(let i=1;i<item.path.length;i++){const a=api.geoToWorld(...item.path[i-1]),b=api.geoToWorld(...item.path[i]),A=surface(...a),B=surface(...b);
    if(A!=null&&B!=null)p.push(a[0]-x,A-y+.29,a[1]-z,b[0]-x,B-y+.29,b[1]-z);
   }
   if(p.length){const b=new BufferGeometry();b.setAttribute('position',new Float32BufferAttribute(p,3));g.add(new api.LineSegments(b,new api.LineBasicMaterial({color:c})));}
  }
 }
 function update(now=performance.now()){
  root.visible=state.enabled&&!m.studio?.rail?.isolated;
  const t=m.controls.target,range=m.camera.position.distanceTo(t),far=range>5700, n=selected?Math.hypot(t.x-selected.xy[0],t.z-selected.xy[1]):Infinity;
  if(quick)quick.hidden=!(root.visible&&n<210&&range<500);
  if(!root.visible)return;
  near.visible=!far;over.visible=far;shapes.visible=!far;feature.visible=!far;
  if(now<last)return;last=now+830;
  const next=[far,Math.floor(t.x/420),Math.floor(t.z/420),state.city,state.query,state.museum,state.art,state.park,far?0:m.nationalTerrain?.stats?.().surfaceRevision].join('|');
  if(key!==next){key=next;drawMap(far?over:near,far)}
  const palaceReplaced=selected?.name==='國立故宮博物院'&&globalThis.a21Nation?.tpnpalace?.root.visible;
  const zooReplaced=selected?.name==='臺北市立動物園'&&globalThis.a21Nation?.tpzoo?.replaceVenue?.();
  const e=[selected?.id,n<1600,far,m.nationalTerrain?.stats?.().surfaceRevision,palaceReplaced,zooReplaced].join('|');
  if(e!==regional){
   regional=e;boundary(n<1600&&!far&&!palaceReplaced&&!zooReplaced);clear(feature);
   if(!far&&selected?.category==='park'&&n<1600){for(const i of (D.rides||[]).filter(x=>x.site===selected.name))wheel(i);for(const item of (D.amenities||[]).filter(x=>x.park===selected.name))facilityMarker(item);}
  }
 }
 populate();sync();
 return {root,focus,update,pts,get selected(){return selected},inspect:()=>({...state,total:pts.length,shown:pts.filter(match).length,shapes:shapes.children.length,features:feature.children.length})};
}
globalThis.A21Venues={install};
})();
