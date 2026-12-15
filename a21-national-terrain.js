/* 3D terrain extension for the original A21 Three.js renderer.
 * Elevation: Mapzen/Tilezen Terrain Tiles, AWS Registry of Open Data.
 * Imagery and optional transportation-reference raster: Esri World Imagery / World Transportation.
 * This is a visual DEM, not survey data or an engineering vertical datum.
 */
(() => {
  "use strict";
  const PR = 'https://';
  const ELEV = PR+'s3.amazonaws.com/elevation-tiles-prod/terrarium/';
  const IMAGERY = PR+'services.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/';
  const ROADS = PR+'services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Transportation/MapServer/tile/';
  const sources = [
    {label:'地形 Mapzen / Tilezen · AWS Terrain Tiles',url:PR+'registry.opendata.aws/terrain-tiles/'},
    {label:'Terrain Tiles 資料來源與授權',url:PR+'github.com/tilezen/joerd/blob/master/docs/attribution.md'},
    {label:'衛星影像 © Esri World Imagery',url:IMAGERY.replace('/tile/','')},
    {label:'道路參考 © Esri World Transportation（亦可能含軌道與機場標示）',url:ROADS.replace('/tile/','')}
  ];
  const D=Math.PI/180;
  const bounds=[117.95,21.82,122.4,26.48]; // includes main island + Penghu, Kinmen, Matsu
  const xy=(lon,lat,n)=>[(lon+180)*n/360,(1-Math.asinh(Math.tan(lat*D))/Math.PI)*n/2];
  const ll=(x,y,n)=>[x*360/n-180,Math.atan(Math.sinh(Math.PI*(1-y/n*2)))/D];
  const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
  function inside(lon,lat){return lon>=bounds[0]&&lon<=bounds[2]&&lat>=bounds[1]&&lat<=bounds[3]}
  const decode=(r,g,b)=>256*r+g+b/256-32768;
  function plan(lon,lat,d,aspect){
    const width=Math.max(250,d*Math.max(1,Math.min(2,aspect)));
    // Estimate tile size from camera range; native shaded/imagery relief remains bounded per viewport.
    const z=clamp(Math.round(Math.log2(8.8e7/width)),7,15), n=1<<z;
    const [cx,cy]=xy(lon,lat,n), [minX,minY]=xy(bounds[0],bounds[3],n),[maxX,maxY]=xy(bounds[2],bounds[1],n);
    const ring=width>140000?3:2;
    const rows=[];
    for(let y=Math.max(Math.floor(minY),Math.floor(cy)-ring);y<=Math.min(Math.floor(maxY),Math.floor(cy)+ring);y++){
      for(let x=Math.max(Math.floor(minX),Math.floor(cx)-ring);x<=Math.min(Math.floor(maxX),Math.floor(cx)+ring);x++){
        rows.push({z,x,y,n,key:z+'/'+x+'/'+y,score:Math.hypot(x+.5-cx,y+.5-cy)});
      }
    }
    return rows.sort((a,b)=>a.score-b.score).slice(0,42);
  }
  function sample(data,u,v){
    if(!data)return undefined;
    if(data.coarse)return sample(data.coarse,(data.dx+u)/data.scale,(data.dy+v)/data.scale);
    const {h,w,t}=data;const x=clamp(u*w-.5,0,w-1),y=clamp(v*t-.5,0,t-1);
    const i=Math.floor(x),j=Math.floor(y),a=x-i,b=y-j,k=Math.min(w-1,i+1),l=Math.min(t-1,j+1);
    return (1-b)*((1-a)*h[j*w+i]+a*h[j*w+k])+b*((1-a)*h[l*w+i]+a*h[l*w+k]);
  }
  function install(api){
    const {manager,Group,BufferGeometry,Float32BufferAttribute,Mesh,MeshBasicMaterial,TextureLoader,SRGBColorSpace,geoToWorld,worldToGeo}=api;
    const root=new Group();root.name='臺灣全境數值地形與交通參考';manager.scene.add(root);
    const cache=new Map(), inFlight=new Set();
    let disposed=false, lastGate=0, selected=[], queued=[], roads=false, baseVisible=true, running=0, roadQueue=0, seenAt=0, displayZ=-1,surfaceRevision=0;
    const kl=api.legacyKeelungBounds;
    const klCoverage={value:0}, klTest=(x,z)=>kl&&x>=kl[0]&&x<=kl[2]&&z>=kl[1]&&z<=kl[3];
    const blendMeters=440;
    const smooth=(t)=>{t=clamp(t,0,1);return t*t*(3-2*t)};
    const edgeOffsets=[-28,0,15,32,58,90,145,210,290,365,440];
    function joinElevation(x,z,demSurface){
      if(!klCoverage.value||!kl||!api.legacyKeelungHeight)return demSurface;
      const X=clamp(x,kl[0],kl[2]),Z=clamp(z,kl[1],kl[3]),d=Math.hypot(x-X,z-Z);
      if(d>=blendMeters)return demSurface;
      const legacy=api.legacyKeelungHeight(X,Z);
      return Number.isFinite(legacy)?legacy+(demSurface-legacy)*smooth(d/blendMeters):demSurface;
    }
    function worldBox(tile){
      const [west,north]=ll(tile.x,tile.y,tile.n),[east,south]=ll(tile.x+1,tile.y+1,tile.n);
      const [x0,z0]=geoToWorld(Math.max(west,bounds[0]),Math.min(north,bounds[3])),[x1,z1]=geoToWorld(Math.min(east,bounds[2]),Math.max(south,bounds[1]));
      return [x0,z0,x1,z1];
    }
    function touchesJoint(tile,box=worldBox(tile)){
      if(!kl||tile.z<10)return false;
      const [x0,z0,x1,z1]=box,wide=x1>=kl[0]-blendMeters&&x0<=kl[2]+blendMeters,long=z1>=kl[1]-blendMeters&&z0<=kl[3]+blendMeters;
      return long&&([kl[0],kl[2]].some(v=>x0<=v+blendMeters&&x1>=v-blendMeters))||
             wide&&([kl[1],kl[3]].some(v=>z0<=v+blendMeters&&z1>=v-blendMeters));
    }
    function knots(vs,extra){
      const x0=vs[0],x1=vs.at(-1);
      return [...vs,...extra.filter(v=>v>x0+.003&&v<x1-.003)].sort((a,b)=>a-b).filter((v,i,a)=>!i||v-a[i-1]>.003);
    }
    function clipLegacy(mat){
      if(!kl)return;
      mat.onBeforeCompile=sh=>{
        sh.uniforms.a21KeelungCoverage=klCoverage;
        sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 a21TerrainXZ;').replace('#include <begin_vertex>','#include <begin_vertex>\na21TerrainXZ = (modelMatrix*vec4(transformed,1.0)).xz;');
        sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 a21TerrainXZ;uniform float a21KeelungCoverage;').replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
          if(a21KeelungCoverage > 0.5 && a21TerrainXZ.x >= ${kl[0]}.0 && a21TerrainXZ.x <= ${kl[2]}.0 && a21TerrainXZ.y >= ${kl[1]}.0 && a21TerrainXZ.y <= ${kl[3]}.0) discard;`);
      };
      mat.customProgramCacheKey=()=> 'a21-keelung-terrain-cut';
    }
    const originalHeightAt=api.originalHeightAt??(typeof manager.terrain?.heightAt==='function'?manager.terrain.heightAt.bind(manager.terrain):null);
    const loader=new TextureLoader();loader.setCrossOrigin?.('anonymous');
    const time=()=>globalThis.performance?.now?.()??Date.now();
    function texture(url,limit=14500){
      return new Promise((resolve,reject)=>{
        let timed=false;
        const t=setTimeout(()=>{timed=true;reject(Error("texture timeout"))},limit);
        loader.load(url,tex=>{clearTimeout(t);if(timed){tex.dispose();return}tex.colorSpace=SRGBColorSpace;tex.anisotropy=2;resolve(tex)},undefined,err=>{clearTimeout(t);if(!timed)reject(err)});
      });
    }
    // If an individual native zoom tile is unavailable, use the matching
    // child window of a coarser tile from the same elevation source. No
    // invented elevations: dem-less imagery remains an unreliable flat tile.
    const coarse=new Map();
    async function elevation(t){
      try{return await fetchElevation(t)}
      catch(err){
        const [lo,la]=ll(t.x+.5,t.y+.5,t.n);
        if(disposed||t.z<=11||!globalThis.A21CountyLayers?.ids.includes('tc')||
           lo<120.42||lo>121.49||la<23.96||la>24.48)throw err;
        const scale=2**(t.z-11),x=Math.floor(t.x/scale),y=Math.floor(t.y/scale),k=x+'/'+y;
        if(!coarse.has(k)){
          if(coarse.size>=10)coarse.delete(coarse.keys().next().value);
          const p=fetchElevation({x,y,z:11});
          coarse.set(k,p);p.catch(()=>{if(coarse.get(k)===p)coarse.delete(k)});
        }
        return {coarse:await coarse.get(k),scale,dx:t.x-x*scale,dy:t.y-y*scale}
      }
    }
    async function fetchElevation(t){
      const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),11500);inFlight.add(ctrl);
      try{
        const r=await fetch(ELEV+t.z+'/'+t.x+'/'+t.y+'.png',{signal:ctrl.signal,credentials:'omit'});
        if(!r.ok)throw Error('DEM '+r.status);
        const img=await createImageBitmap(await r.blob(),{colorSpaceConversion:'none',premultiplyAlpha:'none'});
        const c=document.createElement('canvas');c.width=img.width;c.height=img.height;
        const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);img.close?.();
        const {data}=ctx.getImageData(0,0,c.width,c.height);
        const h=new Float32Array(c.width*c.height);
        for(let i=0;i<h.length;i++)h[i]=Math.max(0,decode(data[i*4],data[i*4+1],data[i*4+2]));
        return {h,w:c.width,t:c.height};
      }finally{clearTimeout(timer);inFlight.delete(ctrl)}
    }
    function geometry(tile,data,useOriginal=false,isRoad=false){
      const {x,y,n}=tile, box=worldBox(tile), [x0,z0,x1,z1]=box;
      const [west,north]=worldToGeo(x0,z0),[east,south]=worldToGeo(x1,z1);
      const [u0,v0]=xy(west,north,n),[u1,v1]=xy(east,south,n);
      const joint=klCoverage.value===1&&touchesJoint(tile,box);
      const density=joint?48:tile.z<=9?32:24, p=[],uv=[],index=[];
      const baseX=[],baseZ=[];
      for(let i=0;i<=density;i++){
        const A=ll(u0+(u1-u0)*i/density,v0,n),B=ll(u0,v0+(v1-v0)*i/density,n);
        baseX.push(geoToWorld(...A)[0]);baseZ.push(geoToWorld(...B)[1]);
      }
      const xs=joint?knots(baseX,edgeOffsets.flatMap(d=>[kl[0]-d,kl[2]+d])):baseX;
      const zs=joint?knots(baseZ,edgeOffsets.flatMap(d=>[kl[1]-d,kl[3]+d])):baseZ;
      const step=xs.length;
      for(let j=0;j<zs.length;j++)for(let i=0;i<step;i++){
        const X=xs[i],Z=zs[j],[u,v]=xy(...worldToGeo(X,Z),n);
        const sampleY=sample(data,u-x,v-y);
        const raw=(sampleY??0)-.65;
        const original=isRoad&&klCoverage.value&&klTest(X,Z)?api.legacyKeelungHeight(X,Z):
          (useOriginal||api.blendOriginalHeight?.(X,Z))&&originalHeightAt?originalHeightAt(X,Z,Number.isFinite(sampleY)?raw:undefined):undefined;
        const surface=Number.isFinite(original)?original:joint?joinElevation(X,Z,raw):raw;
        p.push(X,surface,Z);uv.push(clamp(u-x,0,1),clamp(1-(v-y),0,1));
        if(i&&j){const k=j*step+i;index.push(k-1,k,k-step-1,k,k-step,k-step-1)}
      }
      if(!isRoad){tile.vertices={p,xs,zs,joint};tile.baseKL=klCoverage.value}
      const g=new BufferGeometry();g.setAttribute('position',new Float32BufferAttribute(p,3));g.setAttribute('uv',new Float32BufferAttribute(uv,2));g.setIndex(index);g.computeBoundingSphere?.();
      return g;
    }
    function release(rec){
      if(rec.road){root.remove(rec.road);rec.road.geometry.dispose();rec.road.material.map?.dispose();rec.road.material.dispose()}
      if(rec.mesh){root.remove(rec.mesh);rec.mesh.geometry.dispose();rec.mesh.material.map?.dispose();rec.mesh.material.dispose()}
      cache.delete(rec.key);
    }
    function apply(){
      if(disposed||!selected.length)return;
      const requestedZ=selected[0].z;
      const loaded=selected.filter(t=>cache.get(t.key)?.mesh);
      if(requestedZ!==displayZ&&(loaded.length>=Math.min(3,selected.length)||displayZ<0&&loaded.length)){
        displayZ=requestedZ;surfaceRevision++;
      }
      const selectedKeys=new Set(selected.map(t=>t.key));
      for(const rec of cache.values())if(rec.mesh){
        // Retain the prior footprint while the next zoom level loads; release it atomically once
        // the focus and nearby tiles arrive. Current zoom tiles fade in as independent tiles.
        const keep=rec.z===displayZ&&(rec.z!==requestedZ||selectedKeys.has(rec.key));
        rec.present=keep;rec.mesh.visible=keep&&baseVisible;if(rec.road){if(keep&&roads&&(rec.roadUsesOriginal===baseVisible||rec.roadKL!==klCoverage.value)){rec.road.geometry.dispose();rec.road.geometry=geometry(rec,rec.dem,!baseVisible,true);rec.roadUsesOriginal=!baseVisible;rec.roadKL=klCoverage.value}rec.road.visible=keep&&roads;}
      }
    }
    function ensureRoad(rec){
      if(!rec.mesh||rec.road||rec.roadPending||roadQueue>=2||!roads||!rec.present||rec.roadError>time())return;
      rec.roadPending=true;roadQueue++;
      texture(ROADS+rec.z+'/'+rec.y+'/'+rec.x).then(tex=>{
        if(disposed||!cache.has(rec.key)||cache.get(rec.key)!==rec){tex.dispose();return}
        const mat=new MeshBasicMaterial({map:tex,transparent:true,opacity:.85,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,fog:false});
        const layer=rec.road=new Mesh(geometry(rec,rec.dem,!baseVisible,true),mat);rec.roadUsesOriginal=!baseVisible;rec.roadKL=klCoverage.value;layer.name='交通參考圖 '+rec.key;layer.position.y=1.5;layer.visible=roads&&rec.present;layer.renderOrder=2;root.add(layer);
      },()=>{rec.roadError=time()+75000}).finally(()=>{rec.roadPending=false;roadQueue--});
    }
    function pump(){
      if(disposed)return;
      while(running<4&&queued.length){
        const tile=queued.shift(),old=cache.get(tile.key);
        if(old&&(old.mesh||old.pending||old.retry>time()))continue;
        const rec={...tile,pending:true,seen:seenAt};cache.set(tile.key,rec);running++;
        Promise.allSettled([elevation(tile),texture(IMAGERY+tile.z+'/'+tile.y+'/'+tile.x)]).then(([a,b])=>{
          const dem=a.status==='fulfilled'?a.value:null, tex=b.status==='fulfilled'?b.value:null;
          if(disposed||cache.get(rec.key)!==rec){tex?.dispose();return}
          if(!dem&&!tex){rec.retry=time()+45000;return}
          rec.dem=dem;if(dem)surfaceRevision++;
          const mat=new MeshBasicMaterial({map:tex,color:tex?0xffffff:0x556a55,fog:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1});
          clipLegacy(mat);const m=rec.mesh=new Mesh(geometry(rec,dem),mat);m.name='臺灣視覺地形 '+tile.key;m.visible=false;root.add(m);apply();
        }).finally(()=>{rec.pending=false;running--;pump()});
      }
    }
    function update(){
      const now=time();if(disposed||!root.visible||now<lastGate)return;
      lastGate=now+340;seenAt=now;
      const a=manager.controls.target,camera=manager.camera;
      const [lon,lat]=worldToGeo(a.x,a.z);const d=camera.position.distanceTo(a);
      // Permit contextual view in the surrounding seas; do not fetch foreign tiles outside bounds.
      const band=Math.min(2,d/110000);
      if(lon<bounds[0]-band||lat<bounds[1]-band||lon>bounds[2]+band||lat>bounds[3]+band){
        selected=[];queued=[];for(const rec of cache.values())if(rec.mesh){rec.present=false;rec.mesh.visible=false;if(rec.road)rec.road.visible=false}return;
      }
      selected=plan(lon,lat,d,camera.aspect??1);
      queued=selected.filter(t=>!cache.has(t.key)||(!cache.get(t.key).mesh&&!cache.get(t.key).pending&&!(cache.get(t.key).retry>now)));
      for(const t of selected){const rec=cache.get(t.key);if(rec)rec.seen=now}
      if(cache.size>52){
        const stale=[...cache.values()].filter(r=>r.seen!==now&&!r.pending&&!r.present).sort((p,q)=>p.seen-q.seen);
        for(const r of stale){if(cache.size<=52)break;release(r)}
      }
      apply();pump();
      if(roads)for(const t of selected){const rec=cache.get(t.key);if(rec)ensureRoad(rec)}
    }
    function heightAt(x,z){
      const [lon,lat]=worldToGeo(x,z);if(!inside(lon,lat))return;
      for(let zoom=15;zoom>=7;zoom--){
        const [u,v]=xy(lon,lat,1<<zoom),tx=Math.floor(u),ty=Math.floor(v),r=cache.get(zoom+'/'+tx+'/'+ty);
        if(r?.dem)return sample(r.dem,u-tx,v-ty)
      }
    }
    function axisCell(values,q){
      let lo=0,hi=values.length-1;
      while(hi-lo>1){const k=(lo+hi)>>1;if(values[k]<=q)lo=k;else hi=k}
      return lo;
    }
    function surfaceAt(x,z){
      if(!baseVisible||displayZ<0)return;
      const [lon,lat]=worldToGeo(x,z);if(!inside(lon,lat)||klCoverage.value&&klTest(x,z))return;
      const [u,v]=xy(lon,lat,1<<displayZ),tx=Math.floor(u),ty=Math.floor(v);
      const r=cache.get(displayZ+'/'+tx+'/'+ty),g=r?.vertices;if(!r?.present||!g)return;
      const {p,xs,zs,joint}=g;const step=xs.length;
      const i=axisCell(xs,x),j=axisCell(zs,z),k=(j*step+i)*3,e=k+step*3;
      const a=clamp((x-p[k])/(p[k+3]-p[k]),0,1),b=clamp((z-p[k+2])/(p[e+2]-p[k+2]),0,1);
      const y=a<=b?p[k+1]*(1-b)+p[e+1]*(b-a)+p[e+4]*a:
        p[k+1]*(1-a)+p[k+4]*(a-b)+p[e+4]*b;
      if(Number.isFinite(y))return {key:r.key+(joint?'/stitched':'')+':'+(r.dem?.coarse?'coarse11':r.dem?'dem':'flat'),y};
    }
    function setLegacyKeelung(on){
      const n=on?1:0;if(klCoverage.value===n)return;
      klCoverage.value=n;
      for(const rec of cache.values())if(rec.mesh&&rec.baseKL!==n&&touchesJoint(rec)){
        const g=rec.mesh.geometry;rec.mesh.geometry=geometry(rec,rec.dem);g.dispose();
      }
      surfaceRevision++;apply();
    }
    function setRoads(on){roads=!!on;lastGate=0;apply();update()}
    function setBaseVisible(on){if(baseVisible===!!on)return;baseVisible=!!on;apply()}
    function dispose(){disposed=true;coarse.clear();for(const c of inFlight)c.abort();for(const r of [...cache.values()])release(r);root.removeFromParent?.()}
    return {root,sources,bounds,update,heightAt,surfaceAt,setLegacyKeelung,setRoads,setBaseVisible,dispose,stats:()=>({cached:cache.size,pending:running,active:[...cache.values()].filter(r=>r.mesh?.visible).length,dem:[...cache.values()].filter(r=>r.dem).length,coarse11:[...cache.values()].filter(r=>r.present&&r.dem?.coarse).length,roads,zoom:displayZ,surfaceRevision,stitched:[...cache.values()].filter(r=>r.present&&r.vertices?.joint).length})}
  }
  install.internals={decode,plan,xy,ll,inside,bounds,sample};
  globalThis.installA21NationTerrain=install;
})();
