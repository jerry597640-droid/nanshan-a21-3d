/* Hooks a hash-pinned static A21 renderer without repacking the legacy bundle. */
const county=globalThis.A21CountyLayers;
const source=new URL('./assets/a21-studio-91f46dec9c.js',location.href);
const expected='91f46dec9c4ca254ed7df7a8713e8be3fc7127581bb8e8d166998657722d81d1';
const hook='n.setQuality(i.getQuality(),"initial");try{const s=await i.init();';
const add='n.setQuality(i.getQuality(),"initial");try{globalThis.installA21Nation?.({manager:i,Group:lt,BufferGeometry:it,Float32BufferAttribute:ze,Vector3:A,Vector2:q,triangulate:(ring,holes=[])=>Rs.triangulateShape(ring.map(p=>new q(p[0],p[1])),holes.map(line=>line.map(p=>new q(p[0],p[1])))),Raycaster:xv,insideLegacy:inRegion,Mesh:rt,MeshBasicMaterial:Et,MeshStandardMaterial:Ie,Line:Os,LineSegments:cl,LineBasicMaterial:ss,CylinderGeometry:Kn,SphereGeometry:Gs,TextureLoader:tv,CanvasTexture:ul,SRGBColorSpace:"srgb",geoToWorld:(lon,lat)=>[(lon-qo)*jo,(Fr-lat)*Yo],worldToGeo:studioCoords,decodeBuildings:(raw,x,y)=>studioFootprints(raw,x,y,true),buildGeometry:districtBuildings,buildRoads:districtRoads,syncStationEnvelopes:()=>studioEnvelopeView(i),LocalRoofDetails});}catch(err){console.warn("National A21 extension failed",err)}try{const s=await i.init();';
const loop='this.updateDistrictView(),this.district.update';
const decoder='function studioFootprints(raw,tx,ty){', regionGuard='if(!inRegion(x,z)||Math.hypot(x,z)<1080)continue;';
const footprintFeed='const selected=surveySelect(pts,this.mass),buildings=selected.add;';
const rowMarker='owner={x,z,h,colour,area,baseH:min||0,meta:(style<<2)+(determined?0:2),pts:project()};';
const blockMarker='tiles.push({x,z,buildings,roads,areas});';
const countyInit='async init(){this.callbacks.onStatus?.("正在載入信義區…");const[e]=await Promise.all([';
const countyEnd='this.district?.load(this.terrain),this.region?.load(),this.region&&this.installAirport(),';
const originalCity='this.city.load(t=>this.callbacks.onStatus?.(`載入 3D 場景模型 ${t}%…`))';
const cityExtras='this.traffic.load(),this.transit.load().catch(t=>console.warn("[transit] layer unavailable",t)),this.greenery.load().catch(t=>console.warn("[greenery] layer unavailable",t)),';
const terrainOriginal='this.terrain.load().catch(t=>console.warn("[terrain] layer unavailable",t))';
const massPacks='for(const pack of studioCityIndex.chunks){';
const massQueue='do{this.make(this.queue.pop())}while(this.queue.length&&performance.now()-start<4);';
const defs="const id=prefix+x+','+z;this.defs.set(id,{id,x,z,pack:p});";
const districtLoad='for(const spec of areaSpec.blocks){';
const legacyLayers='this.active=l.district!==false;';
const districtFrame='this.district.update(this.camera,this.controls.target,this.quality),this.region.update(this.camera,this.controls.target,this.quality,i)';
const legacyTraffic='this.studio?.trafficActive===false||(this.traffic.update(Math.min(t,.25),i,this.camera),this.furniture.update()),this.transit.update(n,i,this.camera)';
const guanghuaLink="const lines=north.concat(west).filter(l=>l.name!=='龍壽陸橋');";
const W='globalThis.A21CountyLayers';
const gateWorld=`((x,z)=>${W}.allowed(qo+x/jo,Fr-z/Yo))`;
const nearWorld=`((x,z)=>${W}.activeViewport(qo+x/jo,Fr-z/Yo))`;
// OSM way 1071282030. The pinned district feed gave this building an unverified
// 13.2m extrusion, cutting through both surveyed-map render paths for the ramp.
// Match all four original decimetre corners at the exact tile before going to
// the mesh worker. The 5.5m cap clears the native deck underside in the scene;
// the published real-world building height and clearance are not known.
globalThis.A21MaishuaiClearance=(t)=>{
 if(t.x!==960||t.z!==-1920)return 0;
 const ref=[[536.4,-2122.7],[542.9,-2093.6],[554.7,-2096.2],[548.1,-2125.3]];
 let corrected=0;
 for(const r of t.buildings){
  if(r.pts.length!==4||Math.abs(r.h-13.2)>.06)continue;
  if(ref.every(([x,z])=>r.pts.some(([a,b])=>Math.hypot(x-a,z-b)<.12))){
   r.h=5.5;corrected++;
  }
 }
 return corrected;
};
const domeMassMeta="obj.name='Regional_Polygon_'+part.key;";
const massMark='o.updateMatrix();mesh.setMatrixAt(slot,o.matrix);';
const massDetail='const buildings=part.complex.map(r=>({h:r.h,meta:r.meta,pts:this.points(r)}));';
const terrainLOD='if(!obj.visible)continue;\n  const idx=near&&d<detail+3410?m.dem.lod0:d<11800&&range<14200?m.dem.lod1:m.dem.far;';
const stationRoof='roof.castShadow=roof.receiveShadow=true;root.add(roof);k.finish();';
const domeDistrictRows='this.blocks.add(m);row.buildings=m;this.count+=g.userData.roofs;';
const roadDistrict='this.streets.add(m);\n      row.road=m;';
const roadRegion='this.road.add(m);meshes.push(m);';
const massStrip="g.deleteAttribute('unitPanel');";
const massDraw='if(use){part.detail.visible=true;this.refined+=complex.length}';
const nearbyGuard='if(high)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){';
const facadeDetail='if(!high||maxY-minY>2.5||height<6||faces>maxFaces-170)continue;';
const facadePlacement='const paint=office?graphite:civic?0xb8ac94:industrial?steel:0xc3b6a2;';
let objectUrl;
try{
 const response=await fetch(source);
 if(!response.ok)throw Error('A21 asset '+response.status);
 const bin=await response.arrayBuffer();
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bin)),x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==expected)throw Error('A21 source changed: native extension disabled to protect original');
 let code=new TextDecoder().decode(bin);
 if([hook,loop,decoder,regionGuard,rowMarker,footprintFeed,blockMarker,massMark,massDetail,roadDistrict,roadRegion,massStrip,massDraw,nearbyGuard,facadeDetail,facadePlacement,domeDistrictRows,domeMassMeta].some(x=>code.split(x).length!==2))throw Error('A21 integration anchor changed');
 code=code.replace(hook,add).replace(loop,'globalThis.a21Nation?.tick?.(),'+loop).replace(decoder,'function studioFootprints(raw,tx,ty,allTaiwan=false){').replace(regionGuard,'if((!allTaiwan&&!inRegion(x,z))||Math.hypot(x,z)<1080)continue;').replace(rowMarker,rowMarker+'if(allTaiwan)owner.rawHeight=height;').replace(footprintFeed,'const selected=surveySelect(pts.filter(row=>!globalThis.A21CountyAudit?.omitAboveGround?.(row,cell.x,cell.y,studioCoords)&&!globalThis.A21TaipeiDetail?.skipLive?.(row,cell.x,cell.y)&&!globalThis.A21KeelungUrban?.maskLive?.(row,cell.x,cell.y)),this.mass),buildings=selected.add;cell.domeSourceRows=buildings;');
 code=code.replace(blockMarker,'const loadedTile={x,z,buildings,roads,areas}; globalThis.A21MaishuaiClearance?.(loadedTile); globalThis.A21TaipeiDetail?.filterDistrict?.(loadedTile); globalThis.A21KeelungUrban?.maskDistrict?.(loadedTile); tiles.push(loadedTile);')
 .replace(massMark,'rec.skip=globalThis.A21TaipeiDetail?.skipMass?.(mode,x,z,i)||globalThis.A21KeelungUrban?.maskMass?.(mode,x,z,i);if(rec.skip)o.scale.setScalar(.0001);if(!rec.skip&&(Math.hypot(X+500,Z+690)<850||(((X>-10000&&X<2450&&Z>-6900&&Z<3300)||(X>-27100&&X<-23300&&Z>3400&&Z<7300)))||globalThis.A21TpEastLandmarks?.nearMass?.(qo+X/jo,Fr-Z/Yo)||globalThis.A21Ntuh?.nearMass?.(qo+X/jo,Fr-Z/Yo)))(mesh.userData.domeRows??=[]).push({rec,slot});'+massMark)
 .replace(massDetail,'const buildings=part.complex.filter(r=>!r.skip).map(r=>({h:r.h,meta:r.meta,pts:this.points(r)}));if(!buildings.length)return;');
 if(county&&!county.shared){
  const anchors=[countyInit,countyEnd,originalCity,cityExtras,terrainOriginal,massPacks,massQueue,defs,districtLoad,legacyLayers,districtFrame,legacyTraffic];
  if(anchors.some(a=>code.split(a).length!==2))throw Error('County renderer anchors changed: '+anchors.filter(a=>code.split(a).length!==2).join('; '));
  code=code
   .replace(originalCity,`${W}.isHome?${originalCity}:Promise.resolve([])`)
   .replace(cityExtras,`${W}.isHome?this.traffic.load():null,${W}.legacy?this.transit.load().catch(t=>console.warn("[transit] layer unavailable",t)):null,${W}.isHome?this.greenery.load().catch(t=>console.warn("[greenery] layer unavailable",t)):null,`)
   .replace(terrainOriginal,`${W}.legacy?${terrainOriginal}:null`)
   .replace(countyEnd,`(${W}.ids.includes("tpe")||${W}.ids.includes("ntp"))&&this.district?.load(this.terrain),${W}.legacy&&this.region?.load(),${W}.legacy&&this.region&&this.installAirport(),`)
   .replace(massPacks,`for(const pack of ${W}.mass){`)
   .replace(massQueue,`const t=m.controls.target,r=m.camera.position.distanceTo(t),stamp=performance.now();if(r<26000&&stamp>(this.countyNext||0)){this.countyNext=stamp+85;let i=this.queue.length;while(i--&&performance.now()-start<5){const a=this.queue[i];if(Math.hypot(a.x-t.x,a.z-t.z)<Math.min(14000,5000+r*.7))this.make(this.queue.splice(i,1)[0])}}`)
   .replace('this.next=0;\n  }\n  this.ready=this.fetched&&!this.queue.length;', 'if(this.cacheDrawCount!==this.count){this.cacheDrawCount=this.count;this.next=0}\n  }\n  this.ready=this.fetched;')
   .replace('const pos=new Float32Array(10201*3),normal=new Int8Array(10201*3),tex=new Float32Array(10201*2);',`if(!${W}.terrainNearby(qo+(x0+(ix+.5)*step*100)/jo,Fr-(z0+(iz+.5)*step*100)/Yo))continue;const pos=new Float32Array(10201*3),normal=new Int8Array(10201*3),tex=new Float32Array(10201*2);`)
   .replace(defs,`if(!${nearWorld}(x,z))continue;${defs}`)
   .replace(districtLoad,`if(!${W}.ids.includes("tpe")&&!${W}.ids.includes("ntp"))return;for(const spec of (${W}.districtFiles||areaSpec.blocks)){`)
   .replace('this.loaded.size===areaSpec.blocks.length',`this.loaded.size===(${W}.districtFiles||areaSpec.blocks).length`)
   .replace(legacyLayers,`this.active=${W}.legacy&&l.district!==false;`)
   .replace(districtFrame,`${W}.legacy&&(${districtFrame})`)
   .replace(legacyTraffic,`${W}.isHome&&(${legacyTraffic})`)
   .replace('tiles.push(loadedTile);',`
    const countyPoint=${gateWorld},countyNear=${nearWorld};
    if(!countyNear(x,z)){loadedTile.buildings=[];loadedTile.roads=[];loadedTile.areas=[]}
    else{
     loadedTile.buildings=loadedTile.buildings.filter(b=>{const n=b.pts.length;if(!n)return false;let a=0,c=0;for(const [x,z] of b.pts){a+=x;c+=z}return countyPoint(a/n,c/n)});
     const lineIn=p=>p?.some(([x,z])=>countyPoint(x,z));
     loadedTile.roads=loadedTile.roads.filter(r=>lineIn(r.pts));
     loadedTile.areas=loadedTile.areas.filter(r=>lineIn(r.rings[0]));
    }
    if(sharedDistrict){
     const book=sharedDistrict.keys;
     const key=x+','+z;
     let seen=book.get(key);
     if(!seen){seen=new Set();book.set(key,seen)}
     const unique=(kind,row)=>{const key=kind+JSON.stringify(row);if(seen.has(key)){sharedDistrict.duplicates++;return false}seen.add(key);return true};
     loadedTile.roads=loadedTile.roads.filter(r=>unique('r',r));
     loadedTile.areas=loadedTile.areas.filter(r=>unique('a',r));
    }
    tiles.push(loadedTile);`)
   .replace('function readDistrictBlock(buffer,off=[0,0]){','function readDistrictBlock(buffer,off=[0,0],sharedDistrict){')
   .replace('tiles=readDistrictBlock(data);',`tiles=readDistrictBlock(data,undefined,${W}.districtFiles&&${W}.taipeiZones.length>1?(this.sharedDistrict??={keys:new Map(),duplicates:0}):null);`)
   .replace("const retry=document.getElementById('district-retry');","if(!fail.length)this.sharedDistrict?.keys.clear();const retry=document.getElementById('district-retry');")
   .replace('surveySelect(pts.filter(row=>','surveySelect(pts.filter(row=>'+gateWorld+'(row.x,row.z)&&')
   .replace("this.roof?.register(t.x+','+t.z,t.buildings);",`this.roof?.register(t.x+','+t.z+(${W}.taipeiZones.length>1?':'+this.rows.length:''),t.buildings);`)
   .replace(guanghuaLink,`const inCounty=${gateWorld}; const keeps=line=>line.pts?.some(([a,b])=>inCounty(a,b)); const lines=north.concat(west).filter(l=>l.name!=='龍壽陸橋'&&keeps(l));`)
   .replace('this.ground,north);','this.ground,north.filter(keeps));')
   .replace('this.ground,west);','this.ground,west.filter(keeps));');
 }
 // Outside Taipei the lightweight initializer does not populate city.landmarks.
 // The native visibility callback must still resume the already-initialized county scene.
 code=code.replace('this.city.landmarks.length>0&&(this.clock.getDelta()', '(this.city.landmarks.length>0||globalThis.a21Nation?.manager===this)&&!globalThis.A21CountyPickerOpen&&(this.clock.getDelta()');
 code=code.replace(domeMassMeta,domeMassMeta+'obj.userData.domeRows=buildings;');
 code=code.replace(domeDistrictRows,'row.domeSourceRows=t.buildings;'+domeDistrictRows);
 code=code.replace(roadDistrict,'m.userData.detailRoadPaths=surfaceRoads;'+roadDistrict)
   .replace(roadRegion,'m.userData.detailRoadPaths=t.roads;'+roadRegion)
   .replace(massStrip,'/* Preserve unitPanel for the existing near facade shader. */')
   .replace(massDraw,'if(use){part.detail.visible=true;const detailedFacade=!low&&range<5200&&Math.hypot(focus.x-part.x,focus.z-part.z)<2300&&m.studio?.facade!==false&&part.detail.geometry.getAttribute("unitPanel");part.detail.material=detailedFacade?m.district.nearMat:m.district.farMat;this.refined+=complex.length}')
   .replace(nearbyGuard,'for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){')
   .replace(facadeDetail,'if(maxY-minY>2.5||height<6||faces>maxFaces-(high?170:95)||!high&&Math.hypot(x-this.center.x,z-this.center.z)>660)continue;')
   .replace('for(let k=0;k<Math.min(4,edges.length);k++){','for(let k=0;k<Math.min(high?4:1,edges.length);k++){')
   .replace(facadePlacement,facadePlacement+`if(!high){
       block(p,0,y0+sill,.5*d,w,.19,d+.04,paint,light,true);
       block(p,0,y0-.08,.05,Math.min(w*.65,3.6),sill+.06,.13,industrial?steel:windowBlue);
       if(residential&&levels>2&&level>=2.65)for(let j=2;j<=Math.min(4,levels-1);j++){
         const by=floor+j*level;
         block(p,0,by,.49,.68*w,.14,.97,paint,light,true);
         block(p,0,by+.13,.94,.68*w,.86,.085,seed>.45?0x708481:0xaa8b75);
       }
       continue;
     }`);
 const roof49Old=" // Shallow compound hip with projecting lip, three copper ridges and\n // upturned ends. Each side meets the next on a shared diagonal.\n for(let face=0;face<4;face++){\n  const ang=face*Math.PI*.5,C=Math.cos(ang),S=Math.sin(ang);\n  const half=face%2?55:74.5,outer=face%2?74.5:55;\n  const p=(u,y,v)=>[C*u+S*v,y,C*v-S*u];\n  const box=(u,y,v,w,h,d,color,rx=0,kind='solid')=>b(...p(u,y,v),w,h,d,color,0,rx,ang,kind);\n  const courses=[[4,23.36],[4.1,23.95],[3.45,24.4],[2,24.86],[-1,26.45],[-5.55,29.36],[-6.95,30.21],[-7.56,30.22],[-8,29.75],[-8.25,26.62]];\n  const shades=[0x7e4136,0xbc5541,0xa63d2a,0xb8422d,0xb24b36,0xaa3e2b,0xcc6449,0x77362a,0x784136];\n  const stripes=Math.round((half+4)*2/.71);\n  const point=(i,j)=>{\n    const [o,y]=courses[i],u=(j/stripes*2-1)*(half+o);\n    return p(u,y+1.05*Math.max(0,1-(half+o-Math.abs(u))/10)**2,outer+o);\n  };\n  for(let i=1;i<courses.length;i++){\n    for(let j=0;j<stripes;j++){\n     const col=j%3===1&&i>=3&&i<=6?shades[i-1]+0x090706:shades[i-1];\n     facet(point(i-1,j),point(i-1,j+1),point(i,j+1),point(i,j),col);\n    }\n  }\n";
 const roof49New="// Taipei Main Station exterior roof, reconstructed from the photo + official exterior reference.\n const baseHip=[[4,23.37],[4.1,23.93],[3.40,24.42],[2.34,24.91]];\n const innerY=31.2,innerX=40.7,innerZ=24.65;\n const glaze=0x84979d,glazeLight=0xb0b7b7,seam=0xc4c6c2;\n const roofPalette=[0xa94736,0xad4939,0xb34d3e,0xb55244,0xb14d3d,0xad4a3a];\n for(let u=-3;u<3;u++){\n   const x=(u+.5)*12.2;\n   for(const f of [-1,1]){\n     b(x,31.68,f*20.8,10.75,.37,5.4,0x737d7e,0,0,0,'metal');\n     b(x,32.14,f*9.7,10.66,.34,20.1,(u%2===0)?glazeLight:glaze,0,f*.046,0,'metal');\n   }\n   b(x,32.48,0,10.85,.21,.28,seam);\n   b(x-5.87,32.22,0,.35,.36,40.2,seam);\n }\n for(const s of [-1,1]){\n   b(0,31.19,s*24.22,82.23,1.78,.9,0xe0d1bc);\n   b(s*40.5,31.19,0,.9,1.78,49.4,0xe0d1bc);\n   b(s*39.1,32.48,0,1.4,.22,42.9,0xbfc2bf);\n   for(let j=-1;j<=1;j++){\n    b(s*38.2,31.98,j*13.2,2.43,1.25,6.65,0x929690,0,0,0,'metal');\n    b(s*38.2,32.69,j*13.2,2.54,.21,6.77,0xa2a6a0);\n   }\n }\n for(let face=0;face<4;face++){\n  const ang=face*Math.PI*.5,C=Math.cos(ang),S=Math.sin(ang);\n  const half=face%2?55:74.5,outer=face%2?74.5:55,ih=face%2?innerZ:innerX,iv=face%2?innerX:innerZ;\n  const p=(u,y,v)=>[C*u+S*v,y,C*v-S*u];\n  const box=(u,y,v,w,h,d,color,rx=0,kind='solid')=>b(...p(u,y,v),w,h,d,color,0,rx,ang,kind);\n  const base=(i,t)=>{const [o,y]=baseHip[i],x=(2*t-1)*(half+o);return p(x,y+.8*Math.max(0,1-(half+o-Math.abs(x))/8)**2,outer+o)};\n  const roofPoint=(r,t)=>{\n   const A=base(3,t),B=p((2*t-1)*ih,innerY,iv);\n   return [A[0]+(B[0]-A[0])*r,A[1]+(B[1]-A[1])*r+.27*r*(1-r),A[2]+(B[2]-A[2])*r];\n  };\n  const n=96;\n  for(let j=0;j<n;j++){\n   const q=j/n,w=(j+1)/n;\n   for(let i=1;i<baseHip.length;i++)facet(base(i-1,q),base(i-1,w),base(i,w),base(i,q),i===1?0xe3d6c6:i===2?0xa95c49:0xc0a495);\n   for(let i=0;i<8;i++){\n    const a=i/8,d=(i+1)/8;\n    facet(roofPoint(a,q),roofPoint(a,w),roofPoint(d,w),roofPoint(d,q),roofPalette[(j*17+i*7)%roofPalette.length]);\n   }\n  }\n  // Warm white diagonal flashing follows the hip exactly instead of floating.\n  for(let i=0;i<13;i++){\n   const a=i/13,d=(i+1)/13,lo=roofPoint(a,0),hi=roofPoint(d,0);\n   const c=roofPoint(d,.0038),e=roofPoint(a,.0038);\n   const up=v=>[v[0],v[1]+.025,v[2]];\n   facet(up(lo),up(e),up(c),up(hi),0xded4c2);\n  }\n";
 const roof49Deck=" b(0,25.1,0,139,3.1,100,0xac9a8d);\n b(0,26.69,0,136.4,.23,97.5,0xa69e98);\n // Raised central skylight, transverse profiles and service plant on the\n // recessed flat deck. Roof over the atrium uses sloped glazed facets.\n b(0,27.1,0,67.2,1.08,42.4,0x676462);\n for(let s of [-1,1]){\n  const pitch=Math.atan(2.4/20);\n  b(0,28.68,s*10,65.8,.37,20.23,0x708f91,0,pitch*s,0,'metal');\n  for(let i=-8;i<=8;i++)b(4.08*i,28.95,s*10,.33,.34,20.34,0xbebeb7,0,pitch*s);\n  for(let t of [4,9,14,19])b(0,29.99-t*.12,s*t,66.2,.15,.24,0xa9aea8);\n  for(let j=-1;j<=1;j++){\n    b(s*48,27.62,j*21,13,2.1,12,0xc8b5a4);\n    b(s*48,28.78,j*21,13.5,.3,12.5,0x988f86);\n    for(let h of [-1,1]){\n      b(s*48,29.34,j*21+h*2.86,8.7,1.1,4.12,0xbebbb1);\n      for(let x of [-2.11,2.11])b(s*48+x,29.96,j*21+h*2.86,2.85,.23,2.85,0x575f62,0,0,0,'round');\n    }\n  }\n }\n b(0,30.02,0,66.35,.58,.95,0xb7bab8);\n";
 if(code.split(roof49Old).length===2&&code.split(roof49Deck).length===2){
  code=code.replace(roof49Deck,' b(0,24.22,0,139,1.04,100,0xa29990);\n')
    .replace(roof49Old,roof49New);
 }else console.warn('Taipei Main roof anchors differ; preserved original roof.');
 code=code.replace('0xb7b3aa,0xb3aba1,0xbfbab1,0xc3b9a9,0xa99d90,0x858381','0xbca899,0xb5a194,0xc1b09e,0xc7b3a0,0xaa9281,0x8c7b74');
 // Only the two overlong, default circular Xinhai bores are superseded.
 // Preserve the original transit/footbridge batches, including their layer and LOD controls.
 if(globalThis.A21XyPrecinct)code=globalThis.A21XyPrecinct.instrument(code);
 const hpBore='if(bore)tunnel(path,line,width*.5,L);';
 if(code.split(hpBore).length===2)code=code.replace(hpBore,'if(bore){if(!globalThis.A21Heping56?.replace?.(line))tunnel(path,line,width*.5,L);}');
 const scopedLink=county&&!county.shared?"const lines=north.concat(west).filter(l=>l.name!=='龍壽陸橋'&&keeps(l));":guanghuaLink;
 if(code.split(scopedLink).length===2)code=code.replace(scopedLink,scopedLink+"globalThis.A21Guanghua72?.alignLink?.(lines,this.ground);");
 const stationFrame='this.studio?.before(),this.useComposer()';
 if(code.split(stationFrame).length===2)code=code.replace(stationFrame,'this.studio?.before(),this.studio?.stationBuildings&&studioEnvelopeView(this),this.useComposer()');
 if(code.split(terrainLOD).length===2)code=code.replace(terrainLOD,'const kl=globalThis.a21Nation,kb=kl?.keelungBounds,full=kb&&kl.usesKeelungGround()&&cell.x+2250>=kb[0]&&cell.x-2250<=kb[2]&&cell.z+2250>=kb[1]&&cell.z-2250<=kb[3];if(full)obj.visible=true;if(!obj.visible)continue;const idx=full||near&&d<detail+3410?m.dem.lod0:d<11800&&range<14200?m.dem.lod1:m.dem.far;');
 if(code.split(stationRoof).length===2)code=code.replace(stationRoof,'globalThis.A21TaipeiMaterials?.station?.(roof.material);'+stationRoof);
 objectUrl=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
}catch(err){
 console.warn(err);
 const tip=document.getElementById('native-status');
 if(tip)tip.textContent='全台擴展未能啟動；原 A21 場景仍可使用。';
}
 await Promise.all([globalThis.A21XinyiDataReady,globalThis.A21DaanDataReady,globalThis.A21LocalPhotoDataReady,globalThis.A21WanhuaPhotoDataReady,globalThis.A21Minsheng51Ready,globalThis.A21NccuReady]);
await import(objectUrl||source.href);
if(objectUrl)setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
