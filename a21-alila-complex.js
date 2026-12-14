/* Taoyuan / Yangmei • 宜誠阿麗拉 · original six-volume courtyard model.
 * Published project size, programme, floor counts, courtyard arrangement and address references
 * inform these approximate metric prisms, independently dimensioned for the A21 map.
 * NLSC EMAP + dated aerial imagery checked for location/orientation only.
 * Not cadastral boundaries, as-built measurements, Google geometry or republished textures.
 */
(() => {
  'use strict';
  const site = {
    name:'宜誠阿麗拉', address:'桃園市楊梅區金溪路381號一帶',
    lon:121.17584, lat:24.89950, levels:10, basements:3, groundFloor:4.2,
    note:'桃園楊梅金溪路｜1幢6棟，地上10層、地下3層；282戶住宅、3戶店面。按公開配置重建地上外觀：白灰立框、深灰褐二丁掛色、暖米色裙樓、灰藍玻璃；4.2公尺取自迎賓大廳，標準層3.1公尺、主體約32.1公尺、分棟位置、輪廓與配色皆為示意，非竣工測量。',
    sources:[
      {name:'社區規模、棟戶與位置參考｜BPM',url:'https://bpm.com.tw/property/p-3vr8y2/'},
      {name:'金溪路門牌｜樂屋網',url:'https://community.rakuya.com.tw/67223'},
      {name:'配置、樓層與迎賓大廳｜地產天下',url:'https://estate.ltn.com.tw/article/16827'},
      {name:'外觀示意對照｜樂居',url:'https://www.leju.com.tw/page_blog/view/1810'},
      {name:'外牆建材：二丁掛｜信義房屋',url:'https://www.sinyi.com.tw/buy/house/AS137438HB'},
      {name:'位置核對｜國土測繪中心通用電子地圖、正射影像',url:'https://maps.nlsc.gov.tw/'}
    ]
  };
  // Local metres: x southeast along Jinxi Road, y northeast towards the hill.
  const a=31*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
  const wgs=([x,y])=>[
    +(site.lon+(x*c+y*s)/101032).toFixed(7),
    +(site.lat+(-x*s+y*c)/110770).toFixed(7)
  ];
  // Three exterior modules per wing; repeated paired offsets give the street and garden
  // facades an articulated profile while keeping a continuous open-air inner court.
  const end=[[-27.8,-33.0],[-20.2,-33.0],[-20.2,-32.4],[-10.4,-32.4],[-10.4,-33.0],[-2.3,-33.0],[-2.3,-13.5],[-12,-13.5],[-12,-14.1],[-17.3,-14.1],[-17.3,-13.5],[-27.8,-13.5]];
  const mid=[[-27.8,-12.8],[-10.9,-12.8],[-10.9,-4.8],[-11.5,-4.8],[-11.5,4.8],[-10.9,4.8],[-10.9,12.8],[-27.8,12.8],[-27.8,4.6],[-27.2,4.6],[-27.2,-4.6],[-27.8,-4.6]];
  const blocks=[
    ['A 棟｜金溪路西側',end,1,1], ['F 棟｜金溪路東側',end,-1,1],
    ['B 棟｜中庭西北側',mid,1,1], ['E 棟｜中庭東南側',mid,-1,1],
    ['C 棟｜後側西翼',end,1,-1], ['D 棟｜後側東翼',end,-1,-1]
  ];
  const buildings=blocks.map(([label,p,u,v])=>{
    const ring=p.map(([x,y])=>wgs([u*x,v*y]));
    if(u*v<0)ring.reverse();
    return {label,ring,levels:site.levels,height:32.1,estimated:true};
  });
  const palette={wall:0xe1e0da,dark:0x60574f,stone:0xc4b29a,glass:0x597384,metal:0x393d40,white:0xf3f2eb};
  window.A21AlilaComplex={site,buildings,palette};
})();
