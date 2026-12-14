/* 楊梅 櫻花旭 · A21 native Three.js exterior.
 * Original metre-based massing; no digitised commercial outlines, Google meshes or textures.
 * NLSC EMAP & orthophoto compared for address range, orientation and adjacent street clearance.
 * The commonly shown neighbourhood map pin lies west of the numbered buildings.
 * Sectors are descriptive, not official block names. Heights and all reveal depths estimated.
 */
(() => {
  'use strict';
  const site={
    name:'櫻花旭', address:'桃園市楊梅區金溪路215巷50至112號一帶',
    lon:121.17395, lat:24.90166, levels:7, basements:2, groundFloor:3.9,
    developer:'櫻花建設股份有限公司', construction:'RC', units:167, shops:3,
    note:'楊梅金溪路215巷｜2幢4棟，地上7層、地下2層，167戶住宅及3戶店面。依門牌與正射影像核對區位；灰褐二丁掛、淺色框帶及深色窗為外觀示意。僅繪地上部分，分棟輪廓、首層3.9公尺、主體約23.1公尺及顏色均為推估，非竣工測量。',
    sources:[
      {name:'櫻花建設｜沿革、樓層及用途',url:'https://www.sakurad.com.tw/web/AboutM.aspx'},
      {name:'國土測繪中心｜臺灣通用電子地圖及正射影像',url:'https://maps.nlsc.gov.tw/'},
      {name:'棟戶規劃與執照號碼｜591',url:'https://market.591.com.tw/5926077/overview'},
      {name:'社區門牌與外觀示意圖｜591',url:'https://market.591.com.tw/5926077'},
      {name:'社區門牌｜樂屋網',url:'https://community.rakuya.com.tw/94004'},
      {name:'外牆二丁掛｜信義房屋',url:'https://www.sinyi.com.tw/buy/house/ZS198456HB'}
    ]
  };
  // x along Ln 215 toward the southeast, y toward the northeast. Local metres.
  const a=50*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
  const wgs=([x,y])=>[+(site.lon+(x*c+y*s)/101032).toFixed(7),
                     +(site.lat+(-x*s+y*c)/110770).toFixed(7)];
  // One transverse end block then three longitudinal modules. The centre bays of the
  // two long faces are recessed. Keep the gap to the first block open to the sky.
  const modules=[
    ['西北端・轉角棟',-54.6,-31.8,-23.1, 9.0,true],
    ['臨巷・西北段',   -28.0, -1.1,-18.6, 9.4,false],
    ['臨巷・東南段',     1.4, 29.9,-16.5, 9.3,false],
    ['東南端・近285巷', 32.4, 63.0,-13.6, 9.4,false]
  ];
  const buildings=modules.map(([label,x0,x1,y0,y1,across])=>{
    const w=across?y1-y0:x1-x0, d=across?x1-x0:y1-y0;
    const p=[[0,0],[w*.30,0],[w*.30,.78],[w*.64,.78],[w*.64,0],[w,0],
       [w,d],[w*.67,d],[w*.67,d-.62],[w*.36,d-.62],[w*.36,d],[0,d]];
    const ring=p.map(([i,j])=>wgs(across?[x1-j,y0+i]:[x0+i,y0+j]));
    return {label,ring,levels:site.levels,height:23.1,estimated:true};
  });
  const palette={wall:0xb5a89a,dark:0x6e6259,stone:0xc7bcae,glass:0x536273,
    metal:0x34383c,white:0xf2eee9,band:0xe4ded7,seam:0x85796e,deck:0x887969};
  window.A21SakuraComplex={site,buildings,palette};
})();
