/* Building presentation rules for OSM/OpenMapTiles silhouettes.
 * OpenMapTiles render_height may be direct height, levels × source factor, or
 * its default 5 m. Do not describe the tile height as a measured building height.
 * Geometry category and exterior style are presentation assumptions only.
 */
(() => {
 const choices={
   tower:{label:'高層量體',skin:'玻璃帷幕風格',kind:1,colors:[0x6e8997,0x718896,0x8496a5,0x78919b]},
   middle:{label:'中層量體',skin:'混合飾面風格',kind:0,colors:[0xb2a89a,0xbcb6a9,0x9c9e9f,0xc9c2b5]},
   span:{label:'大跨低層量體',skin:'金屬板風格',kind:2,colors:[0xa1a8aa,0x99a8ac,0xb2b9b8,0xa0aeb3]},
   low:{label:'低層量體',skin:'灰泥／磚面混合風格',kind:0,colors:[0xc2aca0,0xbbb8aa,0xb9a58a,0xc6c1b3]},
   small:{label:'小型低層量體',skin:'灰泥風格',kind:0,colors:[0xb5b2a3,0xc2bdb3,0xadaba2,0xc3b4a7]}
 };
 const finite=v=>Number.isFinite(v);
 function bounds(r){
  let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity;
  for(const p of r.pts||[]){x0=Math.min(x0,p[0]);z0=Math.min(z0,p[1]);x1=Math.max(x1,p[0]);z1=Math.max(z1,p[1])}
  return [x0,z0,x1,z1]
 }
 function classify(r){
  const raw=finite(r.rawHeight)&&r.rawHeight>0?r.rawHeight:null, lower=finite(r.baseH)?r.baseH:0;
  const supplied=raw!==null&&raw>=2&&raw<=480&&raw!==5;
  const bb=bounds(r),a=Math.max(0,r.area||0),w=bb[2]-bb[0],d=bb[3]-bb[1],ratio=Math.max(w,d)/Math.max(1,Math.min(w,d));
  const elongated=a>=520&&ratio>1.7,wide=a>=1250;
  let cat, height=raw;
  if(supplied)cat=raw>=38?'tower':raw>=16?'middle':(wide||elongated?'span':a<40?'small':'low');
  else{
   cat=wide||elongated?'span':a>=220?'middle':a<40?'small':'low';
   height=cat==='span'?(a>=2200?12:9):cat==='middle'?15:cat==='small'?5.5:(a>=105?10.5:7.5);
   if(lower>0)height=Math.max(height,lower+2.5)
  }
  const pick=choices[cat],sourceColor=Number.isInteger(r.colour)&&r.colour>=0&&r.colour<=0xffffff;
  const id=(Math.abs(Math.round(r.x*173+r.z*227))||0)%pick.colors.length;
  return {...r,h:height,meta:(pick.kind<<2)+(supplied?0:2),colour:sourceColor?r.colour:pick.colors[id],bounds:bb,
   profile:{category:pick.label,facade:pick.skin,heightStatus:supplied?'圖資渲染高度（也可能由樓層數換算）':raw===5?'分類推估（原圖資 5 m 可能為預設）':'分類推估（沒有可辨識圖資高度）',sourceColor,rawHeight:raw,estimated:!supplied}};
 }
 function inside(x,z,ring){
  let inRing=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
   const [a,b]=ring[j],[c,d]=ring[i];const dx=c-a,dz=d-b,den=dx*dx+dz*dz;
   if(den){const t=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/den));if(Math.hypot(x-(a+dx*t),z-(b+dz*t))<.34)return true}
   if((b>z)!==(d>z)&&x<(c-a)*(z-b)/(d-b)+a)inRing=!inRing
  }
  return inRing
 }
 function hit(x,z,rows){
  return rows.filter(r=>{const [a,b,c,d]=r.bounds;return x>=a-.37&&x<=c+.37&&z>=b-.37&&z<=d+.37&&inside(x,z,r.pts)&&!(r.holes||[]).some(q=>inside(x,z,q))})
             .sort((a,b)=>b.h-a.h||a.area-b.area)[0]
 }
 globalThis.TaiwanBuildingRules={classify,hit};
})();
