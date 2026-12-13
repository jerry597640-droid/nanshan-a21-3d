/* Danjiang Bridge, planning/visualization only. Horizontal outlines derived from
 * © OpenStreetMap contributors (ODbL): ways 1103110593 v6 & 1548802522 v2.
 * Not an as-built survey. Main bridge only; approach ramps not modeled.
 * Positions [longitude,latitude,z] WGS 84; z is schematic meters unless marked
 * official design EL in publicFacts. Draw with Graphic elevation absolute-height.
 * deck.rings = WGS84 clockwise outer rings; deckPaths = 2 lane massing axes.
 * towerPath / piers / cables are arrays prepared for ArcGIS Polyline paths.
 */
(() => {
  "use strict";
  const bridgeRing = [
    [121.4183555,25.1782646],[121.4188142,25.1781433],[121.4182967,25.1759131],
    [121.4181464,25.1752848],[121.4179711,25.1746272],[121.4167978,25.1708254],
    [121.4167218,25.1705804],[121.4166042,25.1702516],[121.416545,25.1701181],
    [121.4161156,25.1702614],[121.4161549,25.1703518],[121.4162677,25.1706619],
    [121.4163465,25.1709087],[121.417246,25.1747369],[121.4174491,25.1754846],
    [121.4176387,25.1760807],[121.4183555,25.1782646]
  ];
  const towerRing = [
    [121.417805,25.1756014],[121.4179188,25.1755723],[121.4178694,25.1755287],
    [121.417887,25.1754704],[121.4177732,25.1754995],[121.4178172,25.175541],
    [121.417805,25.1756014]
  ];
  const yMin=25.17021, yMax=25.17818, towerXY=[121.417846,25.175536];
  const towerAt=(towerXY[1]-yMin)/(yMax-yMin), length=920;
  const at=t=>yMin+(yMax-yMin)*t;
  const zAt=t=>18+10*Math.sin(Math.PI*t);
  function spanAt(y) {
    const xs=[];
    for(let i=0;i<bridgeRing.length-1;i++){
      const [a,b]=bridgeRing[i],[c,d]=bridgeRing[i+1];
      if((b<=y&&y<d)||(d<=y&&y<b))xs.push(a+(c-a)*(y-b)/(d-b));
    }
    if(xs.length<2)throw new Error("Bridge plan bounds");
    return [Math.min(...xs),Math.max(...xs)];
  }
  function atFrac(t,f) {
    const y=at(t),[l,r]=spanAt(y);
    return [+(l+f*(r-l)).toFixed(7),+y.toFixed(7),+zAt(t).toFixed(2)];
  }
  function centralGap(t) {
    const dy=Math.abs(t-towerAt)*length;
    return 0.18*Math.max(0,1-dy/110);
  }
  const samples=[...new Set(Array.from({length:47},(_,i)=>i/46).concat(towerAt))].sort((a,b)=>a-b);
  const path=samples.map(t=>atFrac(t,.5));
  const deckPaths=[samples.map(t=>atFrac(t,.23)),samples.map(t=>atFrac(t,.77))];
  const deckOutline=bridgeRing.map(([x,y])=>[x,y,zAt(Math.max(0,Math.min(1,(y-yMin)/(yMax-yMin))))]);
  const band=(a,b)=> {
    const ring=samples.map(t=>atFrac(t,a(t))).concat([...samples].reverse().map(t=>atFrac(t,b(t))));
    ring.push([...ring[0]]);
    return ring;
  };
  const splitRings=[band(()=>0,t=>.5-centralGap(t)),band(t=>.5+centralGap(t),()=>1)];
  const tower=[...towerXY,-11.4];
  const towerPath=[
    tower,[121.417846,25.175536,25],[121.417846,25.175542,65],
    [121.417845,25.175549,112],[121.417842,25.175558,160],[121.417839,25.175567,200]
  ];
  function towerPoint(z){
    const hi=towerPath.findIndex(p=>p[2]>=z),a=towerPath[hi-1],b=towerPath[hi];
    if(hi<=0)return towerPath[Math.max(0,hi)];
    const f=(z-a[2])/(b[2]-a[2]);return [a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1]),z];
  }
  const cables=[];
  for(const {count,sign,span} of [{count:27,sign:-1,span:450},{count:20,sign:1,span:175}]){
    for(const side of [.22,.78]){
      for(let i=0;i<count;i++){
        const f=i/(count-1), t=towerAt+sign*(25+(span-52)*f)/length;
        const anchor=atFrac(t,side),top=towerPoint(77+115*f).slice();
        top[0]+=(side<.5?-1:1)*0.000014;
        cables.push([top,anchor]);
      }
    }
  }
  const piers=[0,75,150,775,850,920].map(m=>{
    const p=atFrac(m/length,.5);
    return [[p[0],p[1],-2],[p[0],p[1],p[2]-1]];
  });
  globalThis.twBridgeData={
    title:"淡江大橋・主橋 3D 示意",
    focus:[121.41743,25.17460], path, deck:{rings:[deckOutline],splitRings}, deckPaths,
    tower, towerPath, towerFootprint:towerRing, cables, piers,
    publicFacts:{completed:"2026-04",opened:"2026-05-12",mainBridgeM:920,mainSpanM:450,backSpanM:175,towerTopELM:200,towerBaseELM:-11.4,cableCount:94},
    note:"2026 年 5 月 12 日已通車。平面依 OpenStreetMap 橋體及主塔；橋面高程、塔身輪廓、橋墩及斜索定位為展示示意，非竣工圖或實測高程。主橋 920 公尺、主跨 450 公尺、塔頂設計 EL +200 公尺；預留輕軌不表示已通車。",
    sources:[
      {label:"交通部公路局｜正式通車",url:"https://www.thb.gov.tw/News_Content_table.aspx?n=12181&s=296948&sms=14672"},
      {label:"新北市政府｜工程完工與通車",url:"https://wedid.ntpc.gov.tw/governance/detail/6YdLEBEnlR7b"},
      {label:"交通部公路局｜工程配置及設計高程",url:"https://ws.thb.gov.tw/001/Upload/OldFile/resource/html/doc/出版品-台灣公路工程/4711-12WEB.pdf#page=4"},
      {label:"台灣世曦｜淡江大橋維護管理系統規劃及建立",url:"https://www.tpti.com.tw/upload/202603/177365405410024.pdf#page=2"},
      {label:"© OpenStreetMap contributors",url:"https://www.openstreetmap.org/copyright"},
      {label:"OpenStreetMap｜主橋輪廓",url:"https://www.openstreetmap.org/way/1103110593"},
      {label:"OpenStreetMap｜主塔輪廓",url:"https://www.openstreetmap.org/way/1548802522"}
    ]
  };
})();
