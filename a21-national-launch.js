/* Hooks a hash-pinned static A21 renderer without repacking the legacy bundle. */
const source=new URL('./assets/a21-studio-91f46dec9c.js',location.href);
const expected='91f46dec9c4ca254ed7df7a8713e8be3fc7127581bb8e8d166998657722d81d1';
const hook='n.setQuality(i.getQuality(),"initial");try{const s=await i.init();';
const add='n.setQuality(i.getQuality(),"initial");try{globalThis.installA21Nation?.({manager:i,Group:lt,BufferGeometry:it,Float32BufferAttribute:ze,Vector3:A,Vector2:q,triangulate:(ring)=>Rs.triangulateShape(ring.map(p=>new q(p[0],p[1])),[]),Raycaster:xv,insideLegacy:inRegion,Mesh:rt,MeshBasicMaterial:Et,MeshStandardMaterial:Ie,Line:Os,LineSegments:cl,LineBasicMaterial:ss,CylinderGeometry:Kn,SphereGeometry:Gs,TextureLoader:tv,SRGBColorSpace:"srgb",geoToWorld:(lon,lat)=>[(lon-qo)*jo,(Fr-lat)*Yo],worldToGeo:studioCoords,decodeBuildings:(raw,x,y)=>studioFootprints(raw,x,y,true),buildGeometry:districtBuildings});}catch(err){console.warn("National A21 extension failed",err)}try{const s=await i.init();';
const loop='this.updateDistrictView(),this.district.update';
const decoder='function studioFootprints(raw,tx,ty){', regionGuard='if(!inRegion(x,z)||Math.hypot(x,z)<1080)continue;';
const footprintFeed='const selected=surveySelect(pts,this.mass),buildings=selected.add;';
const rowMarker='owner={x,z,h,colour,area,baseH:min||0,meta:(style<<2)+(determined?0:2),pts:project()};';
const blockMarker='tiles.push({x,z,buildings,roads,areas});';
const massMark='o.updateMatrix();mesh.setMatrixAt(slot,o.matrix);';
const massDetail='const buildings=part.complex.map(r=>({h:r.h,meta:r.meta,pts:this.points(r)}));';
const terrainLOD='if(!obj.visible)continue;\n  const idx=near&&d<detail+3410?m.dem.lod0:d<11800&&range<14200?m.dem.lod1:m.dem.far;';
const stationRoof='roof.castShadow=roof.receiveShadow=true;root.add(roof);k.finish();';
let objectUrl;
try{
 const response=await fetch(source);
 if(!response.ok)throw Error('A21 asset '+response.status);
 const bin=await response.arrayBuffer();
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bin)),x=>x.toString(16).padStart(2,'0')).join('');
 if(hash!==expected)throw Error('A21 source changed: native extension disabled to protect original');
 let code=new TextDecoder().decode(bin);
 if([hook,loop,decoder,regionGuard,rowMarker,footprintFeed,blockMarker,massMark,massDetail].some(x=>code.split(x).length!==2))throw Error('A21 integration anchor changed');
 code=code.replace(hook,add).replace(loop,'globalThis.a21Nation?.tick?.(),'+loop).replace(decoder,'function studioFootprints(raw,tx,ty,allTaiwan=false){').replace(regionGuard,'if((!allTaiwan&&!inRegion(x,z))||Math.hypot(x,z)<1080)continue;').replace(rowMarker,rowMarker+'if(allTaiwan)owner.rawHeight=height;').replace(footprintFeed,'const selected=surveySelect(pts.filter(row=>!globalThis.A21CountyAudit?.omitAboveGround?.(row,cell.x,cell.y,studioCoords)&&!globalThis.A21TaipeiDetail?.skipLive?.(row,cell.x,cell.y)&&!globalThis.A21KeelungUrban?.maskLive?.(row,cell.x,cell.y)),this.mass),buildings=selected.add;');
 code=code.replace(blockMarker,'const loadedTile={x,z,buildings,roads,areas}; globalThis.A21TaipeiDetail?.filterDistrict?.(loadedTile); globalThis.A21KeelungUrban?.maskDistrict?.(loadedTile); tiles.push(loadedTile);')
 .replace(massMark,'rec.skip=globalThis.A21TaipeiDetail?.skipMass?.(mode,x,z,i)||globalThis.A21KeelungUrban?.maskMass?.(mode,x,z,i);if(rec.skip)o.scale.setScalar(.0001);'+massMark)
 .replace(massDetail,'const buildings=part.complex.filter(r=>!r.skip).map(r=>({h:r.h,meta:r.meta,pts:this.points(r)}));if(!buildings.length)return;');
 if(code.split(terrainLOD).length===2)code=code.replace(terrainLOD,'const kl=globalThis.a21Nation,kb=kl?.keelungBounds,full=kb&&kl.usesKeelungGround()&&cell.x+2250>=kb[0]&&cell.x-2250<=kb[2]&&cell.z+2250>=kb[1]&&cell.z-2250<=kb[3];if(full)obj.visible=true;if(!obj.visible)continue;const idx=full||near&&d<detail+3410?m.dem.lod0:d<11800&&range<14200?m.dem.lod1:m.dem.far;');
 if(code.split(stationRoof).length===2)code=code.replace(stationRoof,'globalThis.A21TaipeiMaterials?.station?.(roof.material);'+stationRoof);
 objectUrl=URL.createObjectURL(new Blob([code],{type:'text/javascript'}));
}catch(err){
 console.warn(err);
 const tip=document.getElementById('native-status');
 if(tip)tip.textContent='全台擴展未能啟動；原 A21 場景仍可使用。';
}
await import(objectUrl||source.href);
if(objectUrl)setTimeout(()=>URL.revokeObjectURL(objectUrl),60000);
