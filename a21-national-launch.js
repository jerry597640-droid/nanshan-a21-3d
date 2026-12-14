/* Hooks a hash-pinned static A21 renderer without repacking the legacy bundle. */
const source=new URL('./assets/a21-studio-91f46dec9c.js',location.href);
const expected='91f46dec9c4ca254ed7df7a8713e8be3fc7127581bb8e8d166998657722d81d1';
const hook='n.setQuality(i.getQuality(),"initial");try{const s=await i.init();';
const add='n.setQuality(i.getQuality(),"initial");try{globalThis.installA21Nation?.({manager:i,Group:lt,BufferGeometry:it,Float32BufferAttribute:ze,Vector3:A,Vector2:q,triangulate:(ring,holes=[])=>Rs.triangulateShape(ring.map(p=>new q(p[0],p[1])),holes.map(line=>line.map(p=>new q(p[0],p[1])))),Raycaster:xv,insideLegacy:inRegion,Mesh:rt,MeshBasicMaterial:Et,MeshStandardMaterial:Ie,Line:Os,LineSegments:cl,LineBasicMaterial:ss,CylinderGeometry:Kn,SphereGeometry:Gs,TextureLoader:tv,SRGBColorSpace:"srgb",geoToWorld:(lon,lat)=>[(lon-qo)*jo,(Fr-lat)*Yo],worldToGeo:studioCoords,decodeBuildings:(raw,x,y)=>studioFootprints(raw,x,y,true),buildGeometry:districtBuildings,buildRoads:districtRoads,LocalRoofDetails});}catch(err){console.warn("National A21 extension failed",err)}try{const s=await i.init();';
const loop='this.updateDistrictView(),this.district.update';
const decoder='function studioFootprints(raw,tx,ty){', regionGuard='if(!inRegion(x,z)||Math.hypot(x,z)<1080)continue;';
const footprintFeed='const selected=surveySelect(pts,this.mass),buildings=selected.add;';
const rowMarker='owner={x,z,h,colour,area,baseH:min||0,meta:(style<<2)+(determined?0:2),pts:project()};';
const blockMarker='tiles.push({x,z,buildings,roads,areas});';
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
 .replace(massMark,'rec.skip=globalThis.A21TaipeiDetail?.skipMass?.(mode,x,z,i)||globalThis.A21KeelungUrban?.maskMass?.(mode,x,z,i);if(rec.skip)o.scale.setScalar(.0001);if(!rec.skip&&(Math.hypot(X+500,Z+690)<850||(((X>-10000&&X<1790&&Z>-6900&&Z<3300)||(X>-27100&&X<-23300&&Z>3400&&Z<7300)))))(mesh.userData.domeRows??=[]).push({rec,slot});'+massMark)
 .replace(massDetail,'const buildings=part.complex.filter(r=>!r.skip).map(r=>({h:r.h,meta:r.meta,pts:this.points(r)}));if(!buildings.length)return;');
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
 if(code.split(terrainLOD).length===2)code=code.replace(terrainLOD,'const kl=globalThis.a21Nation,kb=kl?.keelungBounds,full=kb&&kl.usesKeelungGround()&&cell.x+2250>=kb[0]&&cell.x-2250<=kb[2]&&cell.z+2250>=kb[1]&&cell.z-2250<=kb[3];if(full)obj.visible=true;if(!obj.visible)continue;const idx=full||near&&d<detail+3410?m.dem.lod0:d<11800&&range<14200?m.dem.lod1:m.dem.far;');
 if(code.split(stationRoof).length===2)code=code.replace(stationRoof,'globalThis.A21TaipeiMaterials?.station?.(roof.material);'+stationRoof);
 objectUrl=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
}catch(err){
 console.warn(err);
 const tip=document.getElementById('native-status');
 if(tip)tip.textContent='全台擴展未能啟動；原 A21 場景仍可使用。';
}
 await Promise.all([globalThis.A21XinyiDataReady,globalThis.A21DaanDataReady,globalThis.A21LocalPhotoDataReady,globalThis.A21WanhuaPhotoDataReady]);
await import(objectUrl||source.href);
if(objectUrl)setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
