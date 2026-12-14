/* Adjacent neighborhood only: 月沐青2 (NOT part of the four phase-I blocks).
 * House numbers and separate status: https://www.leju.com.tw/community/L7d7141441e5f2c
 * 1 assembly, 4 buildings, 7F/B2, housing and shops: https://market.591.com.tw/5934064/overview
 * RC floors: https://www.dyf.com.tw/archcase2.php?ID=518
 * General arrangement reference: https://newhouse.591.com.tw/home/housingArticle/detail?id=2470
 * Position checked against NLSC EMAP 2026-11 and dated PHOTO2025.
 * Original metric approximation only: no published geometry, interior or survey claim.
 */
(() => {
  'use strict';
  const a = 40 * Math.PI / 180, s = Math.sin(a), c = Math.cos(a);
  const wgs = ([x,y])=>[+(121.17455+(x*s-y*c)/101032).toFixed(7), +(24.90074+(x*c+y*s)/110770).toFixed(7)];
  const parts = [
    ['金溪路側・西北段',[[-74,0.2],[-54,0.2],[-54,7.2],[-52,7.2],[-52,27.8],[-74,27.8]]],
    ['金溪路側・東南段',[[-74,-27.8],[-52,-27.8],[-52,-7.2],[-54,-7.2],[-54,-0.2],[-74,-0.2]]],
    ['中庭側・西北段',[[-51.6,7.2],[-27.8,7.2],[-27.8,26.8],[-36,26.8],[-36,27.8],[-51.6,27.8]]],
    ['中庭側・東南段',[[-51.6,-27.8],[-36,-27.8],[-36,-26.8],[-27.8,-26.8],[-27.8,-7.2],[-51.6,-7.2]]]
  ];
  window.A21YuemuAdjacent = parts.map(([label,p],i)=>({
    id:'yuemu2-'+(i+1),storefronts:[{5:5,4:2},{5:4},{4:2},{}][i],label:'月沐青2｜'+label,ring:p.map(wgs),levels:7,height:23.4,estimated:true,
    source:'https://market.591.com.tw/5934064/overview',
    note:'周邊另案「月沐青2」：地上7層、地下2層，含店面。四棟地上外觀、分棟位置與高度推估，非一期或竣工測量。'
  }));
})();
