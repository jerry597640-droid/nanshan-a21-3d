/* 桃園楊梅 櫻花馥 • independent massing study of the proposed exterior.
 * The building count and relative arrangement are from public project descriptions.
 * The original footprint modules below are approximate; not as-built or cadastral data.
 * No satellite images, marketing images, third-party models or interior data included.
 */
(() => {
  'use strict';
  const site={
    name:'櫻花馥',address:'桃園市楊梅區金溪路、金溪路285巷一帶',
    lon:121.173692,lat:24.900989,levels:7,basements:2,groundFloor:4.2,
    status:'planned-exterior',
    note:'櫻花馥｜不同於櫻花旭。建商 2026-11-25 公開工進記錄為室內裝修及中庭景觀施作；尚未確認完工。金溪路側依施工照片配黃褐橫磚、灰白矩形框、煙灰窗及深古銅直欄；門廊及雨遮骨架依照片示意，中庭與未見側面按公開設計推估。地上 7 層、六棟；高度、輪廓與材質配色非竣工測量。',
    sources:[
      {name:'櫻花建設工進與現場照（2026-11-25）',url:'https://www.sakurad.com.tw/web/ProductsList.aspx?T=Engineering&Id=145'},
      {name:'規劃、進度與外觀示意｜591',url:'https://newhouse.591.com.tw/137737'},
      {name:'分棟及中庭配置｜591',url:'https://newhouse.591.com.tw/home/housingArticle/detail?id=10215'},
      {name:'基地參考點｜BPM',url:'https://bpm.com.tw/property/p-xlmvob/'},
      {name:'街廓及鄰案位置比對｜國土測繪中心',url:'https://maps.nlsc.gov.tw/'}
    ]
  };
  // x northeast towards the other project; y northwest. Dimensions in metres.
  const angle=39*Math.PI/180, c=Math.cos(angle),s=Math.sin(angle);
  const ll=([x,y])=>[+(site.lon+(x*c-y*s)/101032).toFixed(7),+(site.lat+(x*s+y*c)/110770).toFixed(7)];
  const street=[[-38,-28.9],[-17.5,-28.9],[-17.5,-20.1],[-20.2,-20.1],[-20.2,-1.3],[-38,-1.3],[-38,-10.3],[-37.5,-10.3],[-37.5,-19.9],[-38,-19.9]];
  const wing=(l,r,near,far)=>[[l,near],[l+6,near],[l+6,near+0.55],[r-6,near+0.55],[r-6,near],[r,near],[r,far],[r-8,far],[r-8,far-0.55],[l+8,far-0.55],[l+8,far],[l,far]];
  const outline=[
    ['C 棟｜金溪路西北側',street.slice().reverse().map(([x,y])=>[x,-y])],
    ['D 棟｜金溪路東南側',street],
    ['B 棟｜中庭北側',wing(-15.2,14.4,3.2,23.8)],
    ['E 棟｜中庭南側',wing(-13.8,14.4,-28.9,-10.7)],
    ['A 棟｜東北側',wing(16.1,44.2,3.2,21.4)],
    ['F 棟｜東側',wing(16.1,44.2,-28.9,-10.7)]
  ];
  const buildings=outline.map(([label,pts])=>({
    label:'櫻花馥 '+label,ring:pts.map(ll),estimated:true,
    retailEdges:label.startsWith('C')?[1,3,9]:label.startsWith('D')?[0,5,7,9]:/^[EF]/.test(label)?[0,2,4]:[],
    crown:false,
    height:23.4,levels:site.levels,groundFloor:site.groundFloor,status:site.status
  }));
  const palette={wall:0xd8d6ce,stone:0xcfc5b6,dark:0xb99e84,glass:0x46444a,metal:0x4a3d34,white:0xeeece3,band:0xd7d4cb,seam:0x9a7e63};
  window.A21SakuraFu={site,buildings,palette};
})();
