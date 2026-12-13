/* Native transport overlays for the existing A21 Three.js scene.
 * No canvas or renderer is created. Install after the A21 manager is ready.
 * Asset/source declarations live in transport-bridge.js, transport-rail.js,
 * and transport-roads-ports.js. Route/station displays are plan overlays, not
 * tunnel or viaduct alignments, and the bridge is a schematic main span model.
 */
(() => {
  "use strict";
  const ownScript = document.currentScript?.src;
  const sharedLoads = new Map();
  function loadClassic(base, path, globalName) {
    if (window[globalName]) return Promise.resolve(window[globalName]);
    const url = new URL(path, base).href;
    if (sharedLoads.has(url)) return sharedLoads.get(url);
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = () => window[globalName] ? resolve(window[globalName]) : reject(new Error("Missing " + globalName));
      script.onerror = () => reject(new Error("Could not load " + path));
      document.head.appendChild(script);
    }).catch(error => {
      sharedLoads.delete(url);
      throw error;
    });
    sharedLoads.set(url, promise);
    return promise;
  }
  window.installA21NationTransport = function (api) {
    const {
      manager, Group, BufferGeometry, Float32BufferAttribute, Vector3,
      Mesh, MeshBasicMaterial, LineSegments, LineBasicMaterial, geoToWorld
    } = api;
    if (!manager?.scene?.add || !manager?.cameraRig?.flyTo || typeof geoToWorld !== "function") {
      throw new Error("A21 transport API missing scene, cameraRig, or geoToWorld");
    }
    const base = new URL(api.assetBase || "./", ownScript || location.href);
    const group = new Group();
    group.name = "A21 national transport overlays";
    const bridge = new Group(), rail = new Group(), ports = new Group();
    bridge.name = "淡江大橋（主橋展示模型）";
    rail.name = "官方捷運與輕軌路線（平面示意）";
    ports.name = "臺灣主要商港（代表點）";
    group.add(bridge, rail, ports);
    manager.scene.add(group);
    const state = {
      bridge: true, rail: false, ports: false, disposed: false,
      bridgeStatus: "waiting", railStatus: "waiting", portsStatus: "waiting",
      sources: {bridge: [], rail: [], ports: []}
    };
    rail.visible = ports.visible = false;
    let lastElevationUpdate = -Infinity;
    const clampedObjects = [];
    const rigs = manager.cameraRig;
    const requestedHeight = (x, z) => {
      const v = manager.nationalTerrain?.heightAt?.(x, z);
      if (Number.isFinite(v)) return v;
      const q = manager.terrain?.heightAt?.(x, z);
      return Number.isFinite(q) ? q : 0;
    };
    const ortho = z => typeof api.orthometricToWorldY === "function" ? api.orthometricToWorldY(z) : z;
    const map = (x, y) => {
      const result = geoToWorld(x, y);
      return Array.isArray(result) || ArrayBuffer.isView(result) ? [result[0], result[1]] : [result.x, result.z];
    };
    function position([lon, lat, h], lift, clamp) {
      const [x, z] = map(lon, lat);
      return [x, (clamp ? requestedHeight(x, z) + lift : ortho(h)) , z];
    }
    const valid = p => Array.isArray(p) && p.length >= 2 && p.slice(0,2).every(Number.isFinite);
    function segmentLines(paths, color, lift=0, clamp=false) {
      const positions = [], coords = [];
      for (const path of paths) {
        for (let i=1; i<path.length; i++) {
          if (!valid(path[i-1]) || !valid(path[i])) continue;
          for (const p of [path[i-1], path[i]]) {
            const q = position(p, lift, clamp);
            if (!q.every(Number.isFinite)) continue;
            positions.push(...q);
            if (clamp) coords.push(q[0], q[2]);
          }
        }
      }
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
      const object = new LineSegments(geometry, new LineBasicMaterial({color, depthWrite:!clamp}));
      if (clamp) clampedObjects.push({object, coords, lift, batch:1});
      return object;
    }
    function triangleGeometry(vertices, faces) {
      const geometry = new BufferGeometry();
      geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));
      if (faces?.length) geometry.setIndex(faces);
      geometry.computeVertexNormals?.();
      return geometry;
    }
    // Mesh the sampled left/right edges of each monotone deck band. Every
    // top strip has 2 matching points; duplicate lower vertices give it depth.
    function deckMesh(ring, color) {
      const n=(ring.length-1)/2;
      if (!Number.isInteger(n) || n < 2) return null;
      const vertices=[], faces=[];
      for(let i=0;i<n;i++){
        for(const p of [ring[i],ring[2*n-1-i]]) {
          const [x,y,z]=position(p,0,false);
          vertices.push(x,y,z,x,y-4,z);
        }
      }
      const quad=(a,b,c,d) => faces.push(a,b,c,a,c,d);
      quad(0,1,3,2);
      for(let i=0;i<n-1;i++) {
        const j=i*4,k=j+4;
        quad(j,k,k+2,j+2);             // road surface
        quad(j+1,j+3,k+3,k+1);         // box girder bottom
        quad(j,j+1,k+1,k);             // west fascia
        quad(j+2,k+2,k+3,j+3);         // east fascia
      }
      const k=(n-1)*4;quad(k,k+2,k+3,k+1);
      return new Mesh(triangleGeometry(vertices,faces), new MeshBasicMaterial({color,side:2}));
    }
    function loft(points, radius, color, sides=8) {
      const vertices=[], indices=[];
      points.forEach((point,k)=>{
        const [x,y,z]=position(point,0,false),r=radius[k]||radius[0];
        for(let i=0;i<sides;i++){
          const a=2*Math.PI*i/sides;
          vertices.push(x+Math.sin(a)*r,y,z+Math.cos(a)*r);
        }
      });
      for(let i=0;i<sides;i++){
        const q=(i+1)%sides;
        for(let k=0;k<points.length-1;k++){
          const a=k*sides+i,c=k*sides+q,b=a+sides,d=c+sides;
          indices.push(a,b,c,c,b,d);
        }
      }
      for(let i=1;i<sides-1;i++){const t=(points.length-1)*sides;indices.push(0,i+1,i,t,t+i,t+i+1)}
      return new Mesh(triangleGeometry(vertices,indices),new MeshBasicMaterial({color,side:2}));
    }
    function populateBridge(data) {
      if (state.disposed) return;
      for (const ring of data.deck?.splitRings || []) {
        const deck=deckMesh(ring,0x435065);
        if (deck) bridge.add(deck);
      }
      bridge.add(segmentLines(data.deckPaths || [],0xa7b2bd));
      if(data.towerPath?.length)bridge.add(loft(data.towerPath,[7,7,6,4.5,3.2,1.4],0xe5e8e9));
      for(const pier of data.piers || []) if(pier.length===2)bridge.add(loft(pier,[5.4,3.8],0xa9b5ba,6));
      bridge.add(segmentLines(data.cables || [],0xf4eee1));
      bridge.userData={name:data.title,notice:data.note,publicFacts:data.publicFacts,sources:data.sources};
      state.sources.bridge=data.sources || [];
    }
    // Store nearby labels in userData without recreating 258 HTML labels.
    // All station markers from the layer are batched into one mesh as octahedra.
    function markers(features, color, lift, radius) {
      const vertices=[], faces=[], coords=[];
      const points=features.filter(f=>f.geometry?.type==="Point" && valid(f.geometry.coordinates));
      for(const f of points) {
        const [x,y,z]=position(f.geometry.coordinates,lift,true),v=vertices.length/3;
        if (![x,y,z].every(Number.isFinite))continue;
        coords.push(x,z);
        vertices.push(x,y+radius,z, x,y-radius,z, x-radius,y,z, x+radius,y,z, x,y,z-radius, x,y,z+radius);
        for(const [a,b,c] of [[0,2,4],[0,4,3],[0,3,5],[0,5,2],[1,4,2],[1,3,4],[1,5,3],[1,2,5]])faces.push(v+a,v+b,v+c);
      }
      const object=new Mesh(triangleGeometry(vertices,faces),new MeshBasicMaterial({color,side:2}));
      object.userData.features=points;
      clampedObjects.push({object, coords, lift, batch:6, radius});
      return object;
    }
    function populateRail(data) {
      if (state.disposed) return;
      const grouped = new Map();
      for(const feature of data.routes?.features || []) {
        const {type,coordinates}=feature.geometry || {};
        const k=feature.properties?.color || "#55e5ff";
        if(!grouped.has(k))grouped.set(k,[]);
        if(type==="LineString")grouped.get(k).push(coordinates);
        if(type==="MultiLineString")grouped.get(k).push(...coordinates);
      }
      for(const [color,paths] of grouped)rail.add(segmentLines(paths,color,11,true));
      rail.add(markers(data.stations?.features || [],0xffffff,14,13));
      rail.userData={sources:data.sources,stationCount:data.stations?.features?.length??0};
      state.sources.rail=data.sources || [];
    }
    function populatePorts(data) {
      if (state.disposed) return;
      const points=data.ports?.features || [];
      ports.add(markers(points,0x42d0e5,32,22));
      ports.userData={sources:data.sources,points,notice:"港區代表點，不是港界或航道。"};
      state.sources.ports=data.sources || [];
    }
    const specs={
      bridge:["transport-bridge.js","twBridgeData",bridge,populateBridge],
      rail:["transport-rail.js","twRailData",rail,populateRail],
      ports:["transport-roads-ports.js","twRoadPortData",ports,populatePorts]
    };
    function ensure(k) {
      const [path,key,,populate]=specs[k];
      const status=k+"Status";
      if(state[status]==="ready" || state[status]==="loading" || state.disposed)return;
      state[status]="loading";
      const finish = data => {
        if(state.disposed)return;
        populate(data);state[status]="ready";
      };
      if(window[key]) {
        try {finish(window[key])}catch(error){state[status]="error";console.warn("A21 " + key,error)}
      } else {
        loadClassic(base,path,key).then(finish).catch(error=>{
          if(state.disposed)return;
          state[status]="error";console.warn("A21 " + key,error);
        });
      }
    }
    function toggle(k, force) {
      if(state.disposed)return false;
      state[k]=typeof force==="boolean" ? force : !state[k];
      specs[k][2].visible=state[k];
      if(state[k])ensure(k);
      return state[k];
    }
    function fly(lon,lat, scale, baseY) {
      if(state.disposed)return false;
      const [x,z]=map(lon,lat);
      if (!Number.isFinite(x)||!Number.isFinite(z))return false;
      const y=typeof baseY==="number" ? baseY : requestedHeight(x,z);
      rigs.cancelTransition?.();
      rigs.setAutoOrbit?.(false);
      const eye=new Vector3(x+scale*.74,y+scale*.66,z+scale*.69), target=new Vector3(x,y+22,z);
      rigs.flyTo(eye,target,1.65);
      return true;
    }
    function focusBridge() {
      toggle("bridge",true);
      const point=window.twBridgeData?.focus || [121.41743,25.17460];
      return fly(point[0],point[1],1120,ortho(25));
    }
    function focusPort(name) {
      const item=window.twRoadPortData?.ports?.features?.find(f=>f.properties?.name===name);
      if(!item)return false;
      toggle("ports",true);
      return fly(...item.geometry.coordinates,1700);
    }
    // Tiled ground may fill in after the first route draw. Limit rebasing to
    // the current region every ~2 seconds (and only for visible overlay groups).
    function update() {
      if(state.disposed || (!state.rail&&!state.ports))return;
      const now=performance.now();
      if(now-lastElevationUpdate<1900)return;
      lastElevationUpdate=now;
      const target=rigs.controls?.target || manager.controls?.target || rigs.camera?.position;
      for(const entry of clampedObjects){
        const {object,coords,lift,batch,radius}=entry;
        if(!object.parent?.visible)continue;
        const buffer=object.geometry.getAttribute("position");
        let dirty=false;
        for(let i=0;i<coords.length;i+=2){
          const x=coords[i],z=coords[i+1],idx=i/2*batch;
          if(target && Math.hypot(x-target.x,z-target.z)>70000)continue;
          const y=requestedHeight(x,z)+lift;
          const prev=buffer.getY(idx)-(batch>1?radius:0);
          if (Math.abs(prev-y)<.5)continue;
          for(let j=0;j<batch;j++)buffer.setY(idx+j,y+(batch>1?(j===0?radius:j===1?-radius:0):0));
          dirty=true;
        }
        if(dirty){buffer.needsUpdate=true;object.geometry.computeBoundingSphere?.();}
      }
    }
    function dispose() {
      state.disposed=true;
      group.traverse(object=>{object.geometry?.dispose?.();object.material?.dispose?.()});
      manager.scene.remove(group);
    }
    ensure("bridge");
    const localRailOverride=(active)=>{rail.visible=state.rail&&!active};
    return {group,state,focusBridge,focusPort,localRailOverride,toggleBridge:force=>toggle("bridge",force),toggleRail:force=>toggle("rail",force),togglePorts:force=>toggle("ports",force),update,dispose};
  };
})();
