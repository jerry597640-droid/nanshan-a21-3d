/* Exact native-city GLB components replaced by source-traceable public buildings.
   Retain all unaffected indices and keep the original fallback for far views. */
(()=>{
'use strict';
// Native xinyi_nanshan_a21.glb components verified by world bounds and per-component vertex count.
const TARGETS={"xy-taozhu":{"Outer_Taipei2025_OfficeCurtain":[{"key":"0.0574141,1.3521,94.7506","b":[532.19,-0.53,-366.94,604.683,94.751,-293.615,4184]}],"Outer_Taipei2025_RooftopPenthouses":[{"key":"0.5584108,81.0466,86.5395","b":[561.426,81.047,-337.268,575.464,86.539,-323.23,24]},{"key":"0.8652336,92.6427,98.1355","b":[561.223,92.643,-333.402,575.26,98.136,-327.401,24]},{"key":"0.6378451,94.3719,99.8648","b":[566.105,94.372,-332.487,570.378,99.865,-328.113,24]},{"key":"0.1732099,94.6770,97.1183","b":[568.648,94.677,-330.046,570.886,97.118,-327.91,48]},{"key":"0.9070575,92.9478,95.3891","b":[572.005,92.948,-329.74,574.243,95.389,-327.503,48]},{"key":"0.9736050,81.3518,83.7930","b":[572.209,81.352,-327.197,574.446,83.793,-324.96,48]},{"key":"0.9644582,85.1154,90.6083","b":[590.722,85.115,-332.894,594.892,90.608,-327.91,24]},{"key":"0.1066558,85.4205,87.8618","b":[593.163,85.421,-329.944,595.401,87.862,-327.808,48]}]},"xy-ns":{"Outer_Taipei2025_OfficeCurtain":[{"key":"0.5389870,1.7681,270.8347","b":[248.563,-0.53,96.932,273.628,270.835,157.984,152]}],"Outer_Taipei2025_RooftopPenthouses":[{"key":"0.7436758,270.5506,276.0435","b":[257.589,270.551,120.471,264.608,276.043,134.509,24]},{"key":"0.9942513,270.8558,273.1953","b":[262.472,270.856,130.542,264.71,273.195,132.78,48]}]}};
function install(api,{xinyi}){
 if(!xinyi)return null;
 const {manager:m,BufferGeometry,Vector3}=api;
 let last='',root=null,checked=null,next=0;
 const active=new Map(),clean=new WeakMap();
 const key=(a,i)=>[a.getX(i).toFixed(7),a.getY(i).toFixed(4),a.getZ(i).toFixed(4)].join(',');
 function release(){
  for(const [o,{original,reduced}] of active){
   if(o.geometry===reduced)o.geometry=original;
  }
  active.clear();
 }
 function replace(o,spec){
  const old=o.geometry,f=old?.getAttribute('aBld'),p=old?.getAttribute('position'),ind=old?.getIndex();
  if(!f||f.itemSize!==3||!p||!ind||old.groups?.length>1)return;
  const present=new Map(),targets=new Map(spec.map(v=>[v.key,v.b])),tmp=new Vector3();
  o.updateWorldMatrix(true,false);
  for(let i=0;i<p.count;i++){
   const k=key(f,i);if(!targets.has(k))continue;
   tmp.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);
   const b=present.get(k)||[Infinity,Infinity,Infinity,-Infinity,-Infinity,-Infinity,0];
   b[0]=Math.min(b[0],tmp.x);b[1]=Math.min(b[1],tmp.y);b[2]=Math.min(b[2],tmp.z);
   b[3]=Math.max(b[3],tmp.x);b[4]=Math.max(b[4],tmp.y);b[5]=Math.max(b[5],tmp.z);b[6]++;
   present.set(k,b);
  }
  const selected=new Set();
  for(const [k,b] of present){const e=targets.get(k);if(e&&e[6]===b[6]&&[0,2,3,4,5].every(i=>Math.abs(e[i]-b[i])<.075))selected.add(k)}
  if(selected.size!==spec.length)return;
  const id2=new Uint8Array(p.count);
  for(let i=0;i<p.count;i++)id2[i]=Number(selected.has(key(f,i)));
  const values=[],src=ind.array;
  for(let i=0;i<ind.count;i+=3){const a=src[i],b=src[i+1],c=src[i+2];if(!id2[a]||!id2[b]||!id2[c])values.push(a,b,c);}
  if(values.length===ind.count||!values.length)return;
  const g=new BufferGeometry();
  for(const [n,v] of Object.entries(old.attributes))g.setAttribute(n,v);
  g.setIndex(new ind.constructor(new src.constructor(values),1));
  g.boundingBox=old.boundingBox?.clone()||null;g.boundingSphere=old.boundingSphere?.clone()||null;
  const v={original:old,reduced:g,triangles:(ind.count-values.length)/3,components:selected.size};
  clean.set(o,{selection:last,value:v});return v
 }
 function update(){
  const ids=xinyi.root.visible?xinyi.inspect().shownIDs:[],wanted=Object.keys(TARGETS).filter(x=>ids.includes(x));
  const selection=wanted.join(',');
  root=root?.parent?root:m.scene.getObjectByName('Xinyi_City_Root');
  const now=performance.now();if(selection===last&&(!selection||!root||checked===root||now<next))return;
  release();last=selection;checked=null;next=now+500;
  if(!selection||!root)return;
  const spec=new Map();
  for(const id of wanted)for(const [n,v] of Object.entries(TARGETS[id]))spec.set(n,[...(spec.get(n)||[]),...v]);
  const found=new Set(),pending=[];
  root.traverse(o=>{
   if(!o.isMesh||!spec.has(o.name)||!o.geometry?.getAttribute('aBld'))return;
   found.add(o.name);
   const prev=clean.get(o);
   if(prev&&prev.selection!==last&&prev.value.original===o.geometry)prev.value.reduced.dispose();
   const v=prev?.selection===last&&prev.value.original===o.geometry?prev.value:replace(o,spec.get(o.name));
   if(v)pending.push([o,v]);
  });
  if(found.size===spec.size&&pending.length===spec.size){for(const [o,v] of pending){o.geometry=v.reduced;active.set(o,v);}checked=root;}
 }
 return {update,inspect:()=>({active:[...active].map(([n,c])=>({mesh:n.name,triangles:c.triangles,components:c.components})),selection:last})};
}
globalThis.A21LegacyComponents={install};
})();
