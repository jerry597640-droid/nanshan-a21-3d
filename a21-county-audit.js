/* County building QA. Applies only a verified duplicate/underground exclusion. */
(() => {
const sourceTile={x:13732,y:7009};
const masks=[{lon:121.73999494314194,lat:25.134026797606868,area:2518,h:5},{lon:121.7392680644989,lat:25.132513503668285,area:2315,h:15}];
function omitAboveGround(row,x,y,toGeo){
 if(x!==sourceTile.x||y!==sourceTile.y)return false;
 const [lo,la]=toGeo(row.x,row.z), h=row.rawHeight??row.h;
 return masks.some(t=>Math.abs(row.area-t.area)<85&&h===t.h&&Math.abs(lo-t.lon)<0.000025&&Math.abs(la-t.lat)<0.000025)
}
function install(api,{go,ground}){
 const selectEl=document.getElementById('native-audit-place'), card=document.getElementById('native-audit-card');
 if(!selectEl||!card)return null;
 const ds=new Map((globalThis.a21CountyAuditCases||[]).map(c=>[c.id,c]));
 const group=new api.Group();group.name='基隆新北建物核對輪廓';api.manager.scene.add(group);
 let current=null,last=0,lastGround=null,roofBase=null;
 const roofRoot=new api.Group();roofRoot.name='基隆城際轉運站主屋頂｜公開輪廓；示意高程';api.manager.scene.add(roofRoot);
 const roof=globalThis.a21CountyAuditRoof, roofXY=roof?.centroid?api.geoToWorld(...roof.centroid):null;
 function updateRoof(p,range){
   if(!roofXY||!api.triangulate)return;
   roofRoot.visible=Math.hypot(p.x-roofXY[0],p.z-roofXY[1])<2700&&range<6600;
   if(!roofRoot.visible)return;
   const y=(ground(...roofXY)||0)+roof.modelHeight;
   if(roofBase!==null&&Math.abs(y-roofBase)<.8) return;
   roofBase=y;
   for(const m of [...roofRoot.children]){roofRoot.remove(m);m.geometry.dispose();m.material.dispose()}
   const ring=roof.points.slice(0,-1).map(([lon,lat])=>api.geoToWorld(lon,lat));
   const faces=api.triangulate(ring),vertices=ring.flatMap(([x,z])=>[x,y,z]);
   if(!faces.length)return;
   const geometry=new api.BufferGeometry();geometry.setAttribute('position',new api.Float32BufferAttribute(vertices,3));geometry.setIndex(faces.flat());geometry.computeVertexNormals();
   const m=new api.Mesh(geometry,new api.MeshStandardMaterial({color:0x9faeb5,metalness:.46,roughness:.58,side:2}));
   m.name='基隆轉運站屋頂｜平面來源 OSM 1501704606，10.22 m 為展示參考';m.receiveShadow=true;
   roofRoot.add(m)
 }
 for(const row of ds.values())selectEl.add(new Option(row.county+'｜'+row.name,row.id));
 function renderCard(){
  card.replaceChildren();if(!current)return;
  const b=document.createElement('b');b.textContent=current.label;card.append(b);
  const p=document.createElement('div');p.textContent=current.note;card.append(p);
  const sources=[...current.links,{name:'Google Earth 同點對照',url:'https://earth.google.com/web/@'+current.lat+','+current.lon+',0a,600d,35y,0h,42t,0r'}];
  for(const s of sources){const x=document.createElement('a');x.textContent=s.name;x.href=s.url;x.target='_blank';x.rel='noopener noreferrer';card.append(x)}
 }
 function redraw(){
   for(const s of [...group.children]){group.remove(s);s.geometry.dispose();s.material.dispose()}
   if(!current)return;
   for(const feature of current.outlines||[]){
     const color=feature.color||'#44e3df', xyz=[];
     for(const [lon,lat] of feature.points){
       const [x,z]=api.geoToWorld(lon,lat);
       xyz.push(x,(ground(x,z)||0)+4.5,z);
     }
     if(xyz.length<9)continue;
     const g=new api.BufferGeometry();g.setAttribute('position',new api.Float32BufferAttribute(xyz,3));
     const material=new api.LineBasicMaterial({color,transparent:true,opacity:.94,depthTest:false,depthWrite:false,fog:false});
     const line=new api.Line(g,material);line.renderOrder=190;group.add(line);
   }
 }
 function select(id){
   const v=ds.get(id);
   current=v||null;lastGround=null;
   if(!v){renderCard();redraw();return false}
   selectEl.value=id;selectEl.closest('details').open=true;
   go({lon:v.lon,lat:v.lat,height:440});renderCard();redraw();
   return true
 }
 function update(){
  const now=performance.now();if(now<last)return;last=now+850;
  const p=api.manager.controls.target,range=api.manager.camera.position.distanceTo(p);updateRoof(p,range);
  if(!current)return;
  const [x,z]=api.geoToWorld(current.lon,current.lat);
  group.visible=Math.hypot(p.x-x,p.z-z)<1400&&api.manager.camera.position.distanceTo(p)<2400;
  const z0=ground(x,z);if(lastGround===null||Math.abs((z0||0)-(lastGround||0))>1.1){lastGround=z0||0;redraw()}
 }
 selectEl.onchange=()=>select(selectEl.value);
 return {select,update,group,roofRoot,get current(){return current}}
}
globalThis.A21CountyAudit={omitAboveGround,install};
})();
