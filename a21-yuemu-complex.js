/* 月沐青一期 | Approximate exterior massing, not cadastral, permit or survey geometry.
 * The 4 RC blocks, 7 floors over B2 and first-floor height are public project specifications.
 * The two side wings are paired with a split back wing around a SW-facing courtyard.
 * Site center and orientation are deliberately approximate. Cross-check: Jinxi Rd Ln 285
 * vs the separate phase II shopfronts on Jinxi Rd; the generic sales pin falls on phase II.
 * NLSC EMAP (2026-11) + PHOTO2025 were viewed for comparison only; no tiles,
 * copied meshes, exported map paths or third-party textures here. Geometry below uses
 * an original metric massing template and estimated vertical dimensions, not a traced roof.
 * Four labels are descriptive sectors, not actual building letter or access identifiers.
 */
(() => {
  'use strict';
  const site = {
    name: '月沐青一期', address: '桃園市楊梅區金溪路285巷',
    lon: 121.17455, lat: 24.90074, levels: 7, basements: 2, groundFloor: 4.2,
    note: '楊梅金溪路285巷｜公開建案資料：住宅4棟，地上7層、地下2層，首層4.2公尺。比對國土測繪中心2025年正射影像及2026年11月電子地圖。僅建地上外觀；分棟、輪廓、主體高約23.4公尺及材質為推估，非竣工測量。',
    sources: [
      {name:'社區位置及門牌｜樂屋網',url:'https://community.rakuya.com.tw/89366'},
      {name:'樓層與構造｜591社區規劃',url:'https://market.591.com.tw/5894455/overview'},
      {name:'首層高度與外觀參考｜591建案介紹',url:'https://newhouse.591.com.tw/home/housingArticle/detail?id=1350'},
      {name:'國土測繪中心｜臺灣通用電子地圖及114年正射影像',url:'https://maps.nlsc.gov.tw/'}
    ]
  };
  // Local x runs along the street towards NE, y towards NW. Corners in metres.
  const a = 40 * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const wgs = ([x, y]) => [
    +(site.lon + (x*s - y*c)/101032).toFixed(7),
    +(site.lat + (x*c + y*s)/110770).toFixed(7)
  ];
  const blocks = [
    ['臨巷側・西南段', [[-25,7.5],[2.8,7.5],[2.8,25.8],[-8,25.8],[-8,26.6],[-19,26.6],[-19,25.8],[-25,25.8]]],
    ['臨巷側・東北段', [[3.1,7.5],[4.8,7.5],[4.8,0.15],[25,0.15],[25,25.8],[13.8,25.8],[13.8,24.6],[3.1,24.6]]],
    ['庭園側・東北段', [[3.1,-25.8],[25,-25.8],[25,-0.15],[4.8,-0.15],[4.8,-7.5],[3.1,-7.5]]],
    ['庭園側・西南段', [[-25,-25.8],[-18.8,-25.8],[-18.8,-26.6],[-8.2,-26.6],[-8.2,-25.8],[2.8,-25.8],[2.8,-7.5],[-25,-7.5]]]
  ];
  const buildings = blocks.map(([label,p])=>({
    label, ring:p.map(wgs), estimated:true, levels:site.levels, height:23.4
  }));
  const palette = {wall:0x726e6c,stone:0xdad9d5,dark:0x383a3d,glass:0x566775,metal:0x353639,white:0xe9e8e2};
  window.A21YuemuComplex = {site, buildings, palette};
})();
