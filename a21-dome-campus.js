/* More legible public landmarks in the existing Taipei Dome scene. */
(()=>{
'use strict';
const govt='https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=C1BC0F9161682CEF',
 park='https://www.farglorydome.com.tw/park/',
 shell='https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=F589EC754D56A720&sms=72544237BBE4C5F6',
 hall='https://sunology.yatsen.gov.tw/chronology-detail/6042161784c6194f3aaedb5d148cbfb4/',
 study='https://file.moc.gov.tw/Download.ashx?icon=.pdf&n=Njg0M2FkMGUtNDI1NS00MTJjLWI5N2ItYzZhNTIxNjg4ZDhjLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvT2xkRmlsZXMvQWRtaW5VcGxvYWRzL2ZpbGVzLzIwMjMwMy82ODQzYWQwZS00MjU1LTQxMmMtYjk3Yi1jNmE1MjE2ODhkOGMucGRm#page=21';
const views=[
 {id:'dome-campus-overview',button:'雙地標全景',name:'大巨蛋 × 國父紀念館｜街廓全景',point:[121.55991,25.04119],d:325,targetAbove:26,approach:[-.11,1.39],source:govt,note:'同一張 A21 圖台：南側為國父紀念館和中山公園，北側為大巨蛋、Garden City、秀泰影城、洲際酒店與巨蛋國際中心。保留松菸、既有街道、出入口與停車定位。'},
 {id:'dome-roof-detail',button:'大巨蛋鈦板屋頂',name:'臺北大巨蛋｜鈦板屋頂近看',point:[121.559575,25.042377],d:115,targetAbove:30,approach:[-.87,1.16],source:shell,note:'沿用原址曲面屋蓋，細化消光鈦板立縫、交錯端接及環形玻璃帶。板縫密度、間距與金屬色調為近似，不是施工分割圖。'},
 {id:'hall-eaves-detail',button:'國父紀念館黃瓦',name:'國父紀念館｜南側反曲黃瓦與柱廊',point:[121.5602924,25.03986],d:57,targetAbove:8,approach:[-.34,1.74],source:study,note:'沿用原有王大閎館體與 54 支柱。補黃瓦檐口立體收邊、簡化如意浮飾、南面 3.45 m 門扇和方格鋁窗；樣式與間距近似。中山公園、映池保持原位置；不表示館舍開放狀態。'},
 {id:'dome-retail-front',button:'Garden City／秀泰',name:'園區西側｜Garden City 與秀泰影城',point:[121.55835,25.04351],d:134,targetAbove:17,approach:[-1.35,.25],source:park,note:'園區西側商場棟與影城棟各自保留量體，補商場玻璃面板分格。地下連通與商場室內不以外廊替代。'},
 {id:'dome-towers-front',button:'洲際酒店／國際中心',name:'園區東側｜臺北洲際酒店與巨蛋國際中心',point:[121.56140,25.04236],d:117,targetAbove:35,approach:[1.12,.73],source:govt,note:'酒店與商辦分棟，保留原裙樓；加強玻璃分格與水平腰帶，以公開外觀為近似。'}
];
const names={'dome-cinema':'臺北大巨蛋｜秀泰影城','dome-hotel':'臺北洲際酒店｜旅館棟'};
function decorate(b){return names[b.id]?{...b,name:names[b.id],source:govt}:b}
globalThis.A21DomeCampus={views,decorate,sources:[{name:'臺北市：園區五大主體',url:govt},{name:'大巨蛋園區官方配置',url:park},{name:'國父紀念館建築史',url:hall},{name:'文化部：屋簷、門扇與窗櫺研究',url:study}]};
})();
