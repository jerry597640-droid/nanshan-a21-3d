/* Yangmei • 牛津 Villa phases I & II · A21 native exterior data only.
 * Original geometric study: runs of individual townhouses on both sides of two
 * lanes, plus a shop-house row with two taller ends on Jinxi Rd. Public addresses,
 * floor counts and NLSC EMAP / aerial context are used to check block orientation.
 * Dimensions, colours, roof details and individual bay locations are estimates,
 * not a cadastral map or a survey. No third-party image, texture or mesh embedded.
 */
(() => {
  'use strict';
  const lon=121.17313,lat=24.90155;
  // x points down the alleys to the south-east; y points north-east. Local metres.
  const a=57*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const geo=([x,y])=>[+(lon+(x*c+y*s)/101032).toFixed(7),+(lat+(-x*s+y*c)/110770).toFixed(7)];
  const first=[],second=[];
  // Ring is CCW in lon/lat, edge 0 looks out to the lane and edge 2 is the rear.
  // Side elevations face party walls except at the ends of each row.
  function row(phase,name,n,left,right,y0,y1,positive,shopfront=false) {
    const endWidth=shopfront?8.65:0;
    const pitch=shopfront?(right-left-2*endWidth)/(n-2):(right-left)/n;
    let x=left;
    for(let i=0;i<n;i++){
      const end=i===0||i===n-1;
      const w=shopfront&&end?endWidth:pitch;
      const x0=x+.05,x1=x+w-.05;
      const ring=(positive?[[x1,y1],[x0,y1],[x0,y0],[x1,y0]]:
                           [[x0,y0],[x1,y0],[x1,y1],[x0,y1]]).map(geo);
      const levels=shopfront&&end?5:4, groundFloor=shopfront?3.9:3.6;
      const label=name+'・外觀單元 '+String(i+1).padStart(2,'0');
      (phase===1?first:second).push({label,ring,levels,groundFloor,
        height:+(groundFloor+3.2*(levels-1)).toFixed(1),phase,shopfront,facadeSides:[0,2],
        end,estimated:true});
      x+=w;
    }
  }
  // Phase I: 21 exterior sections / 21 dwellings.
  row(1,'一期・6弄東側',10,-21.7,27.1,31.3,43.8,false);
  row(1,'一期・6弄西側',11,-22.6,29.1,13.6,25.8,true);
  // Phase II: 25 houses and 11 street frontages, including two apartment blocks.
  // 25 + 9 shop-houses + 2 shops + 7 flats = 43, represented by 36 sections.
  row(2,'二期・2弄東側',12,-24.9,32.7,0.0,12.8,false);
  row(2,'二期・2弄西側',13,-27.8,33.9,-22.9,-10.2,true);
  row(2,'二期・金溪路店住',11,-28.5,34.0,-35.2,-23.7,false,true);
  const nlsc={name:'國土測繪中心｜臺灣通用電子地圖及正射影像',url:'https://maps.nlsc.gov.tw/'};
  const site={name:'牛津 Villa 一期',address:'桃園市楊梅區金溪路215巷6弄',
    lon,lat,phaseCenter:geo([3.0,28.1]),levels:4,groundFloor:3.6,
    developer:'香柏樹建設事業有限公司',construction:'RC',units:21,
    note:'一期｜215巷6弄，4層連棟透天，按公開規劃21戶分段。米褐磚紋、淺色框帶及黑色欄杆參考外觀示意圖。地上量體、13.2公尺主體高度及配色為推估，非實測。',
    sources:[
      {name:'一期規劃與樓層｜591',url:'https://market.591.com.tw/5859691/overview'},
      {name:'一期門牌及外觀示意｜591',url:'https://market.591.com.tw/5859691'},nlsc
    ]};
  const site2={name:'牛津 Villa 二期',address:'桃園市楊梅區金溪路215巷2弄及金溪路沿街',
    lon,lat,phaseCenter:geo([3.1,-11.6]),levels:5,basements:1,groundFloor:3.6,
    developer:site.developer,construction:'RC',units:43,
    note:'二期｜2弄及金溪路側共36個外觀單元，涵蓋25戶透天、9戶店住、2戶店面及7戶公寓。沿街兩端5層，其餘以4層示意。僅繪地上部分，13.2至16.7公尺主體高度、各戶分界和顏色均為推估。',
    sources:[
      {name:'二期規劃及戶數｜591',url:'https://market.591.com.tw/5880701/overview'},
      {name:'二期門牌及外觀示意｜591',url:'https://market.591.com.tw/5880701'},
      {name:'金溪路西北端樓層｜實價雷達',url:'https://housetw.com/addr/桃園市-楊梅區-金溪路217號'},
      {name:'金溪路東南端樓層｜實價雷達',url:'https://housetw.com/addr/桃園市-楊梅區-金溪路237號'},nlsc
    ]};
  const palette={wall:0xc6b39c,dark:0x695748,stone:0xc1ad94,glass:0x526271,metal:0x2e3030,
    white:0xf3f0e8,band:0xe9e4d8,seam:0x9b866d,deck:0x836448,roof:0x3b3938};
  const palette2={...palette,wall:0xd0b99c,dark:0x755f4e,stone:0xbfa98c,glass:0x5c696d,
    white:0xf5f0e8,band:0xeee7d9,seam:0xa58f74};
  window.A21OxfordComplex={site,buildings:first,palette};
  window.A21OxfordPhase2={site:site2,buildings:second,palette:palette2};
})();
