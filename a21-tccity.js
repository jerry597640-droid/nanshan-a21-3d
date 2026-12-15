/* Taichung 29 districts · public exterior visualisation, not survey data.
 * OSM, Taichung municipal B0001 (114 edition) and public parking locations.
 * Coordinates: A21 decimetres; for identifiers and limitations see data/tccity/README.md. */
(()=>{
'use strict';
const districts={
 "central": [
  "中區",
  120.679558,
  24.143867,
  90
 ],
 "east": [
  "東區",
  120.70367,
  24.136636,
  86
 ],
 "south": [
  "南區",
  120.663598,
  24.117107,
  57
 ],
 "west": [
  "西區",
  120.671182,
  24.141227,
  97
 ],
 "north": [
  "北區",
  120.682312,
  24.165899,
  117
 ],
 "xitun": [
  "西屯區",
  120.633618,
  24.165461,
  81
 ],
 "nantun": [
  "南屯區",
  120.644293,
  24.134452,
  67
 ],
 "beitun": [
  "北屯區",
  120.686645,
  24.182731,
  126
 ],
 "fengyuan": [
  "豐原區",
  120.71809,
  24.241762,
  209
 ],
 "dongshi": [
  "東勢區",
  120.827961,
  24.258663,
  365
 ],
 "dajia": [
  "大甲區",
  120.62257,
  24.34928,
  47
 ],
 "qingshui": [
  "清水區",
  120.559673,
  24.268366,
  8
 ],
 "shalu": [
  "沙鹿區",
  120.566329,
  24.233374,
  36
 ],
 "wuqi": [
  "梧棲區",
  120.531732,
  24.25486,
  11
 ],
 "houli": [
  "后里區",
  120.710747,
  24.305017,
  217
 ],
 "shengang": [
  "神岡區",
  120.661417,
  24.25801,
  177
 ],
 "tanzi": [
  "潭子區",
  120.72336,
  24.203614,
  187
 ],
 "daya": [
  "大雅區",
  120.647802,
  24.229014,
  144
 ],
 "xinshe": [
  "新社區",
  120.809465,
  24.233861,
  448
 ],
 "shigang": [
  "石岡區",
  120.780284,
  24.274796,
  298
 ],
 "waipu": [
  "外埔區",
  120.654292,
  24.332153,
  149
 ],
 "daan": [
  "大安區",
  120.586632,
  24.346304,
  25
 ],
 "wuri": [
  "烏日區",
  120.623823,
  24.104872,
  32
 ],
 "dadu": [
  "大肚區",
  120.54572,
  24.151114,
  20
 ],
 "longjing": [
  "龍井區",
  120.545641,
  24.192803,
  7
 ],
 "wufeng": [
  "霧峰區",
  120.700139,
  24.061114,
  64
 ],
 "taiping": [
  "太平區",
  120.718239,
  24.126601,
  90
 ],
 "dali": [
  "大里區",
  120.68599,
  24.100024,
  49
 ],
 "heping": [
  "和平區",
  120.883674,
  24.175217,
  557
 ]
};
const walls=[
 [0xb1a89b,0xbaa99d,0xc9bdaf,0xccc2af,0xb8ad9f,0xb6b7b4],
 [0x9d7856,0xad8a6c,0x97735c],
 [0xb58366,0xba8667,0xb49d82,0xc8a88f,0xc7ac87],
 [0x9eaeb0,0x9fadb4,0xb4bfba,0xbac4bd,0xb8b6ae],
 [0xd2c6b1,0xb3b8b4,0xb3afa7,0xbfb8ab,0xcabca7,0xc0b5aa,0xbfae97,0xb9b7af],
 [0xc4b9aa,0xbfb9ad,0xb7ad9e]
];
const structures=['','木造','磚造','鐵架搭建','RC 或鋼骨','其他'];
const housing=['','獨戶','雙併','連棟透天','連棟公寓','獨棟公寓','大廈'];
// Decode only an in-view gzip member. Floor counts and structural classifications
// are public records; finish, storey height and colours remain estimates.
function decode(data){
 if(!data.tc)return;
 const bytes=atob(data.tc);delete data.tc;
 let cursor=0,id=0,x=0,z=0;
 function get(){
  let n=0;
  for(let k=0;k<32&&cursor<bytes.length;k+=7){
   const c=bytes.charCodeAt(cursor++);n|=(c&127)<<k;
   if(c<128)return n
  }
  throw Error('invalid TC data')
 }
 const delta=()=>{const n=get();return (n>>>1)^-(n&1)};
 while(cursor<bytes.length){
  id+=delta();
  const codes=get(),floors=codes>>>6,frame=codes>>3&7,kind=codes&7;
  x+=delta();z+=delta();
  const n=get(),ring=[];let px=x,pz=z;
  if(n<3||n>400||floors<1||floors>90||id<=0||x< -1240000||x> -30000||z<480000||z>1450000)throw Error('TC member range');
  for(let i=0;i<n;i++)ring.push([px+=delta(),pz+=delta()]);
  const tall=kind===6,metal=frame===3;
  const style=metal?2:tall?3:0;
  const palette=walls[frame]||walls[0],wall=palette[id%palette.length];
  const height=metal&&floors===1?48:floors*(metal?38:tall?33:32);
  const name=[housing[kind],structures[frame]&&('結構：'+structures[frame]),'地上 '+floors+' 層'].filter(Boolean).join('・');
  data.b.push(['tc'+id,x,z,height,style,wall,1,[ring],name]);
 }
}
const describe=id=>id.startsWith('tc')?'臺中市建物 GIS 114 年版 #'+id.slice(2):'';
const detail=globalThis.A21CityLayer({id:'tccity',city:'臺中市',counties:['tc'],districts,version:'tccity2',official:true,decode,describe,radii:[245,350]});
// Only the licensed municipal inventory and OSM are used here.
globalThis.A21TcCity={install(...args){
 const layer=detail.install(...args);
 if(!layer)return null;
 const credits=document.getElementById('tccity-panel');
 const note=credits.querySelector('small:not([id])');
 if(note)note.append(' 精細地形無回應時改用同源較粗地形（z11），山區可能有偏差。');
 for(const [host,id,label] of [['docs.overturemaps.org',158889,'臺中市建物 GIS'],['zenodo.org',84195,'市府停車點']]){
  const a=credits.querySelector('a[href*="'+host+'"]');
  if(a){a.href='https://data.gov.tw/dataset/'+id;a.textContent=label}
 }
 return layer
}};
})();
