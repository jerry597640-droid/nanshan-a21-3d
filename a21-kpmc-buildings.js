/* Independent Three.js architectural interpretation | Kaohsiung Music Center
 * Footprints © OpenStreetMap contributors (ODbL 1.0); WGS84 OSM way IDs below.
 * https://www.openstreetmap.org/copyright | https://kpmc.com.tw/venue-info/
 * City sources: https://ncd.kcg.gov.tw/News_Content.aspx?n=1EB5B25D698645A9&s=3ABA9DAF86A74480&sms=EC0B3F39C6CD71A1
 * https://cissearch.kcc.gov.tw/Upload/Attachment/ProjectReport/3144/b66ffeb6-4550-414e-8350-d3e1137c0ff3.pdf#page=37
 * KPMC published venue photos informed form and palette, not reused as textures.
 * The hall and two towers are an estimated split of one public outline. City
 * height ranges are 11–13 m for stage 1 and 12–68 m for stage 2. Individual
 * dimensions, façade layout, roof levels and ground details are illustrative.
 * LIVE WAREHOUSE is one C10 exterior with two venues; no interior survey.
 */
(()=>{
'use strict';
const rows=[
["hall","海音館",913343429,28,120.2891795,22.6183773,[[120.2886661,22.6182289],[120.288647,22.6182595],[120.2886725,22.618316],[120.2887159,22.618349],[120.2887248,22.6183785],[120.2887082,22.6184008],[120.2887261,22.6184385],[120.2886829,22.6184609],[120.2886906,22.61849],[120.2887464,22.6185306],[120.2887593,22.6185801],[120.2887957,22.6186128],[120.2887958,22.6186644],[120.2888481,22.6186986],[120.2888877,22.6186833],[120.2889413,22.6187315],[120.2889846,22.6187339],[120.2890306,22.6187704],[120.2890816,22.6187669],[120.2891377,22.6188034],[120.2891849,22.6187916],[120.2892449,22.6188163],[120.289301,22.6187904],[120.2892959,22.6187374],[120.289361,22.6186927],[120.2893674,22.6186467],[120.289435,22.6185773],[120.2894758,22.6185784],[120.2895205,22.6185313],[120.2895192,22.6184842],[120.2895792,22.6184077],[120.2895932,22.61841],[120.2896047,22.6183888],[120.2895881,22.6183523],[120.2896047,22.6183123],[120.2895894,22.6182675],[120.2895396,22.618251],[120.2895231,22.6182169],[120.2895715,22.6181698],[120.2895486,22.6181038],[120.2894822,22.6180767],[120.2894343,22.618001],[120.2893679,22.6179784],[120.2893074,22.6178577],[120.2892666,22.6178529],[120.2892207,22.6178789]]],
["high","音浪塔・高音塔",913343429,68,120.2888147,22.6179545,[[120.2886661,22.6182289],[120.2892207,22.6178789],[120.288953,22.6175785],[120.2884528,22.6179475]]],
["low","音浪塔・低音塔",913343429,46,120.2885229,22.6176164,[[120.2888914,22.6176222],[120.2885512,22.6172196],[120.2881341,22.6175291],[120.2884865,22.6179319]]],
["coral","珊瑚礁群",660815346,16,120.29198,22.61862,[[120.2917703,22.6192333],[120.2917146,22.6192004],[120.2916446,22.619227],[120.291644,22.6192904],[120.2915732,22.619318],[120.2915106,22.6192789],[120.2915178,22.6192045],[120.2915861,22.6191781],[120.2915913,22.6191183],[120.291661,22.6190899],[120.2916669,22.61902],[120.29173,22.6189967],[120.2917328,22.618943],[120.2916806,22.6189095],[120.2916843,22.6188492],[120.2916282,22.6188144],[120.2916322,22.6187534],[120.2915789,22.6187165],[120.29158,22.6186415],[120.2916515,22.6186163],[120.2916533,22.6185633],[120.2915989,22.6185279],[120.2916021,22.6184602],[120.2915419,22.618427],[120.291545,22.6183591],[120.291488,22.6183194],[120.2914893,22.6182453],[120.2915591,22.6182134],[120.2915618,22.6181455],[120.2916301,22.6181195],[120.2916888,22.6181587],[120.2917572,22.6181242],[120.2918155,22.6181626],[120.2918823,22.6181337],[120.2919366,22.6181701],[120.2920046,22.6181377],[120.29206,22.6181741],[120.2921226,22.6181423],[120.2921801,22.618178],[120.292244,22.6181411],[120.2923019,22.6181769],[120.2923003,22.6182399],[120.2923476,22.61827],[120.2924087,22.6182372],[120.2924631,22.6182721],[120.2925182,22.6182335],[120.292581,22.6182667],[120.2926436,22.6182359],[120.2927017,22.6182659],[120.2927644,22.6182378],[120.2928329,22.6182774],[120.2928325,22.6183512],[120.2927612,22.6183854],[120.2927024,22.6183561],[120.2926397,22.618384],[120.2926382,22.6184489],[120.2925697,22.6184777],[120.2925692,22.6185435],[120.2925029,22.6185751],[120.2925004,22.6186338],[120.2924298,22.6186714],[120.2923749,22.6186387],[120.2923072,22.6186694],[120.2922524,22.6186365],[120.2921927,22.6186678],[120.2921878,22.6187314],[120.2921235,22.6187628],[120.2921217,22.618813],[120.2921735,22.6188486],[120.2921615,22.6189182],[120.2921283,22.618934],[120.2921065,22.6189431],[120.2921042,22.6190162],[120.2920364,22.6190505],[120.2920337,22.6191139],[120.2919593,22.6191442],[120.2919039,22.6191107],[120.2918445,22.6191387],[120.2918429,22.6191982]]],
["whale01","鯨魚01館",444746709,11,120.2928015,22.6166688,[[120.2926488,22.6167347],[120.2927532,22.6168318],[120.2928388,22.6167743],[120.2928619,22.6167588],[120.2929542,22.616601],[120.292947,22.6165934],[120.2928623,22.6165057],[120.2927338,22.6166193],[120.2927194,22.6166387]]],
["whale02","鯨魚02館",444746705,12,120.2926402,22.6163952,[[120.2924185,22.6163918],[120.2924929,22.6165379],[120.2926006,22.6165052],[120.2926904,22.616478],[120.2928619,22.6163991],[120.2928525,22.6163832],[120.29278,22.6162524],[120.2926064,22.6162783],[120.2925254,22.6163272]]],
["whale03","鯨魚03館",444746708,13,120.2924346,22.6160516,[[120.292186,22.6160601],[120.2922784,22.6162268],[120.2924134,22.6161785],[120.292457,22.6161629],[120.2926833,22.616031],[120.2926742,22.6160111],[120.2926106,22.6158765],[120.2923752,22.6159463],[120.2923187,22.6159803]]],
["whale04","鯨魚04館",444746704,11,120.2922473,22.6156914,[[120.2920781,22.6157004],[120.2921462,22.61582],[120.2922436,22.6157892],[120.292283,22.6157767],[120.2924166,22.615657],[120.292407,22.6156447],[120.2923432,22.6155628],[120.2922101,22.615609],[120.2921641,22.6156408]]],
["whale05","鯨魚05館",444746707,13,120.292073,22.6153508,[[120.2918333,22.615351],[120.2919101,22.6155141],[120.2920416,22.6154746],[120.2921008,22.6154568],[120.2923128,22.6153303],[120.2923031,22.6153138],[120.2922376,22.6151876],[120.2920421,22.6152371],[120.2919466,22.6152892]]],
["whale06","鯨魚06館",444746706,12,120.2918693,22.6150027,[[120.2916631,22.6149533],[120.2916853,22.6150988],[120.2918153,22.6151033],[120.2919209,22.615107],[120.2920756,22.6150685],[120.2920723,22.6150539],[120.2920471,22.6149325],[120.2918812,22.6148985],[120.2917878,22.6149219]]],
["dolphin01","海豚01館",913343430,12.4,120.2893735,22.6190751,[[120.2891005,22.6189588],[120.2893996,22.6191082],[120.2896358,22.6192279],[120.2896466,22.6192106],[120.2895797,22.6190847],[120.2895247,22.6190263],[120.2894682,22.6189839],[120.2893753,22.6189486],[120.2892982,22.618932],[120.2891896,22.6189223],[120.2891047,22.6189289]]],
["dolphin02","海豚02館",1253266023,12.4,120.2912867,22.6195043,[[120.2910698,22.619535],[120.2910679,22.6195164],[120.2912444,22.6194803],[120.2913049,22.619468],[120.2914967,22.6194288],[120.2915056,22.6194468],[120.2914117,22.6195214],[120.2913701,22.6195474],[120.2913081,22.619573],[120.2912637,22.6195784],[120.2912376,22.6195799],[120.2911735,22.6195699],[120.2911286,22.6195592]]],
["dolphin03","海豚03館",1253266027,12.4,120.2924068,22.619055,[[120.2921714,22.6192352],[120.2921594,22.6192159],[120.2923092,22.6191077],[120.2923848,22.6190531],[120.2926317,22.6188748],[120.2926542,22.6188922],[120.2926298,22.6189342],[120.2926106,22.6189681],[120.2925512,22.6190652],[120.2925225,22.6191],[120.2924849,22.6191327],[120.2924498,22.6191651],[120.2923861,22.6191972],[120.2923334,22.6192112],[120.292288,22.6192223],[120.2922389,22.619228]]],
["dolphin04","海豚04館",1253266031,12.4,120.2929838,22.6184091,[[120.2928281,22.6186478],[120.2928482,22.6186601],[120.2929026,22.6186352],[120.2929911,22.6185787],[120.2930307,22.618543],[120.2930845,22.618475],[120.2931107,22.6184234],[120.2931395,22.6183448],[120.2931395,22.6182612],[120.2931393,22.6181644],[120.2931114,22.6181581],[120.2930216,22.6183134],[120.292928,22.6184751]]],
["dolphin05","海豚05館",1253266035,12.4,120.2932615,22.6175825,[[120.2931891,22.6178634],[120.2932178,22.6178649],[120.2932724,22.6177925],[120.2933227,22.6176911],[120.2933277,22.6176524],[120.2933338,22.6175856],[120.2933155,22.6174734],[120.2932907,22.6174163],[120.2932239,22.6173001],[120.2931996,22.6173093],[120.293196,22.617495],[120.2931931,22.6176475]]],
["warehouse","LIVE WAREHOUSE・駁二大義 C10（大庫／小庫）",203315637,9,120.2858954,22.6183515,[[120.2859936,22.6187337],[120.2861657,22.6186549],[120.2857975,22.6179694],[120.2856252,22.6180482]]]
];
const mainOrigin=[120.2888694, 22.61801795];
const whole=[[120.2887958,22.6186644],[120.2888481,22.6186986],[120.2888877,22.6186833],[120.2889413,22.6187315],[120.2889846,22.6187339],[120.2890306,22.6187704],[120.2890816,22.6187669],[120.2891377,22.6188034],[120.2891849,22.6187916],[120.2892449,22.6188163],[120.289301,22.6187904],[120.2892959,22.6187374],[120.289361,22.6186927],[120.2893674,22.6186467],[120.289435,22.6185773],[120.2894758,22.6185784],[120.2895205,22.6185313],[120.2895192,22.6184842],[120.2895792,22.6184077],[120.2895932,22.61841],[120.2896047,22.6183888],[120.2895881,22.6183523],[120.2896047,22.6183123],[120.2895894,22.6182675],[120.2895396,22.618251],[120.2895231,22.6182169],[120.2895715,22.6181698],[120.2895486,22.6181038],[120.2894822,22.6180767],[120.2894343,22.618001],[120.2893679,22.6179784],[120.2893074,22.6178577],[120.2892666,22.6178529],[120.2892207,22.6178789],[120.288953,22.6175785],[120.2888914,22.6176222],[120.2885512,22.6172196],[120.2881341,22.6175291],[120.2884865,22.6179319],[120.2884528,22.6179475],[120.2886661,22.6182289],[120.288647,22.6182595],[120.2886725,22.618316],[120.2887159,22.618349],[120.2887248,22.6183785],[120.2887082,22.6184008],[120.2887261,22.6184385],[120.2886829,22.6184609],[120.2886906,22.61849],[120.2887464,22.6185306],[120.2887593,22.6185801],[120.2887957,22.6186128]];
const entries=rows.map(([id,name,way,height,lon,lat,footprint])=>({
 id,name,way,height,lon,lat,footprint,
 source:'https://www.openstreetmap.org/way/'+way,
 note:way===913343429?'共用外輪廓，分棟及高度為視覺推估':id==='warehouse'?'大庫與小庫共用 C10 外殼，非主場館基地':'參照公開外框，屋頂與高度為視覺推估'
}));
function inside(x,y,p){
 let hit=false;
 for(let i=0,j=p.length-1;i<p.length;j=i++){
  const [a,b]=p[i],[c,d]=p[j];
  if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit
 }
 return hit;
}
const masks=[whole,...rows.slice(3).map(v=>v[6])].map(p=>{
 const xs=p.map(a=>a[0]),zs=p.map(a=>a[1]);return [Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs),p]
});
const contains=(x,y)=>x>=120.285&&x<=120.294&&y>=22.614&&y<=22.620&&masks.some(([l,r,b,t,p])=>x>=l&&x<=r&&y>=b&&y<=t&&inside(x,y,p));
const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k);
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),mid=(a,b)=>mix(a,b,.5);
const len=a=>Math.hypot(...a),unit=a=>mul(a,1/(len(a)||1)),cross=([x,y,z],[u,v,w])=>[y*w-z*v,z*u-x*w,x*v-y*u];
const up=(a,h)=>[a[0],a[1]+h,a[2]],at=([x,z],h=0)=>[x,h,z],pi=Math.PI,rad=pi/3;
const W=0xf5f4ee,S=0xc4d1d3,B=0x768e98,D=0x254353,GL=0x365b69,A=0x547b88,K=0x152d3a,P=0x922746;
const rgb=new Map();
function linear(c){if(!rgb.has(c))rgb.set(c,[c>>16,c>>8&255,c&255].map(v=>v<=10?v/3294.6:((v/255+.055)/1.055)**2.4));return rgb.get(c)}
function batch(api,material,group){
 const xyz=[],col=[],idx=[];
 function face(c,a,b,d,e){
  const i=xyz.length/3,rgb=linear(c);
  xyz.push(...a,...b,...d);col.push(...rgb,...rgb,...rgb);idx.push(i,i+1,i+2);
  if(e){xyz.push(...e);col.push(...rgb);idx.push(i,i+2,i+3)}
 }
 function bar(c,a,b,w,s=4){
  const d=sub(b,a);if(len(d)<.012)return;
  const u=mul(unit(cross(d,Math.abs(d[1])>len(d)*.9?[1,0,0]:[0,1,0])),w*.58),v=cross(unit(d),u);
  const ring=Array.from({length:s},(_,i)=>add(mul(u,Math.cos((i+.5)*2*pi/s)),mul(v,Math.sin((i+.5)*2*pi/s))));
  for(let i=0;i<s;i++){let p=ring[i],q=ring[(i+1)%s];face(c,add(a,p),add(a,q),add(b,q),add(b,p))}
 }
 function fill(c,q,o){for(let i=0;i<q.length;i++)face(c,o,q[i],q[(i+1)%q.length])}
 function loop(c,q,w){for(let i=0;i<q.length;i++)bar(c,q[i],q[(i+1)%q.length],w)}
 function band(c,a,b){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;face(c,a[i],a[j],b[j],b[i])}}
 function finish(){
  const geo=new api.BufferGeometry();geo.setAttribute('position',new api.Float32BufferAttribute(xyz,3));geo.setAttribute('color',new api.Float32BufferAttribute(col,3));
  geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingSphere();
  const o=new api.Mesh(geo,material);o.name=group.name+'｜外觀';o.userData.kpmc=group.userData.kpmc;group.add(o)
 }
 return {face,bar,fill,band,loop,finish}
}
// Local u points toward Love Bay; positive v runs from the plaza toward the hall.
function waveTower(a,f,low){
 const {face,bar,loop,band,fill}=a;
 const rows=low?
 [[0,24,-84,-46],[5.2,27,-82,-46],[10.4,24,-80,-46],[15.6,27,-78,-46],[20.8,24,-76,-46],[26,21,-74,-46],[31.2,18,-72,-46],[36.4,21,-70,-46],[41.6,18,-68,-46],[46,15,-66,-46]]:
 [[0,31,-32,9],[5.2,34,-32,9],[10.4,31,-32,9],[15.6,34,-32,9],[20.8,31,-31,9],[26,28,-30,9],[31.2,25,-29,8],[36.4,28,-28,6],[41.6,25,-27,5],[46.8,28,-26,5],[52,25,-25,5],[57.2,22,-24,5],[62.4,19,-23,5],[68,16,-22,5]];
 const pt=(r,s,t,w=0)=>f(1.8+s*(r[1]+w),r[2]+(r[3]-r[2])*t,r[0]);
 const corners=r=>[pt(r,-1,0),pt(r,1,0),pt(r,1,1),pt(r,-1,1)];
 const top=rows[rows.length-1];
 band(D,corners(rows[0]).map(p=>up(p,-5.5)),corners(rows[0]));fill(S,corners(top),f(1.8,(top[2]+top[3])/2,top[0]));loop(W,corners(top),.5);
 for(let i=1;i<rows.length;i++){
  const r=rows[i-1],q=rows[i];
  for(let t=0;t<=1;t++){
   const left=pt(r,-1,t),right=pt(r,1,t),L=pt(q,-1,t),R=pt(q,1,t);
   face(i%2===1?D:GL,left,right,R,L);bar(W,left,right,.38);bar(W,left,L,.66);bar(W,right,R,.66);
   const n=Math.round(len(sub(left,right))/6),start=Math.min(r[1],q[1]);
   for(let j=0;j<=n;j++){
    const pos=-r[1]+j*2*r[1]/n;
    for(const s of [-1,1]){
     const b=pos+s*3;
     if(Math.abs(b)<=q[1]+.02)bar(W,f(1.8+pos,r[t+2],r[0]),f(1.8+b,q[t+2],q[0]),.52);
    }
   }
   // Raised hexagonal and triangular reveals on the outside of each tower.
   if((t===1&&!low)||(t===0&&low)){
    const ext=v=>v*(t?1:-1),depth=(low?1.25:1.06);
    for(let u=-18;u<=18;u+=9){
     if(Math.abs(u)+5>start||(i+(u+27)/9)%2!==0||i===rows.length-1||(!t&&i<=2&&Math.abs(u)<10))continue;
     const y=q[0],yy=rows[i+1],z=q[2+t],r0=5.25;
     const base=Array.from({length:6},(_,k)=>f(1.8+u+r0*Math.cos(k*rad),z+(Math.sin(k*rad)>0?yy[2+t]-z:r[2+t]-z)*Math.abs(Math.sin(k*rad))/.866,y+r0*Math.sin(k*rad)));
     const d=depth*(1+((u+27)/9+i)%4*.34);
     const ring=base.map((_,k)=>f(1.8+u+r0*Math.cos(k*rad),z+ext(d),y+r0*Math.sin(k*rad)));
     band(i%3===0?S:W,base,ring);loop(W,ring,.40);
     const o=f(1.8+u,z+ext(d),y);
     if((u/9+i)%7===0)fill(W,ring,o);else{fill(K,ring,o);for(const v of ring)bar(W,o,v,.29)}
    }
   }
  }
  for(const side of [-1,1]){
   const n=low?3:4;
   for(let j=0;j<n;j++){
    const a=pt(r,side,j/n),b=pt(r,side,(j+1)/n),c=pt(q,side,(j+1)/n),d=pt(q,side,j/n);
    face(i%3===1?D:GL,a,b,c,d);bar(S,a,b,.28);bar(S,a,d,.19);bar(W,(i+j)%2?a:b,(i+j)%2?c:d,.23);
   }
   for(let j=1;j<7;j++){const a=mix(r,q,j/7);bar(S,pt(a,side,0,.17),pt(a,side,1,.17),.14)}
  }
 }
 if(low){
  // Recessed outdoor-stage aperture and its deep white perimeter.
  const q=(x,h,z=0)=>f(x,-86+h*.36-z,h),r=[q(-11,0),q(15,0),q(15,10.6),q(-11,10.6)];
  face(K,...r);for(let i=0;i<4;i++)bar(W,r[i],r[(i+1)%4],1.2);
  for(const x of [-7,0,7])bar(B,q(x,0,.11),q(x,10.5,.11),.28);
 }else{
  // A shaded atrium behind the wave screen and a glazed link to the hall.
  for(const [v0,v1,w,y0,y1] of [[-47,-30,13.5,-5,21],[4,23,26,-5,22]]){
   const rim=[f(-w,v0,y0),f(w,v0,y0),f(w,v1,y0),f(-w,v1,y0)],q=rim.map(p=>up(p,y1-y0));
   band(K,rim,q);fill(B,q,f(0,(v0+v1)/2,y1));loop(S,q,.25);
   for(let j=0;j<8;j++)for(let side of [-1,1]){
    let v=v0+j*(v1-v0)/8;bar(B,f(side*w,v,y0),f(side*w,v,y1),.24)
   }
  }
  for(const y of [9,18]){
   const q=[f(-9,-47,y),f(12,-47,y),f(12,-29,y),f(-9,-29,y)];
   band(GL,q,q.map(x=>up(x,4)));fill(B,q.map(x=>up(x,4)),f(1.5,-38,y+4));loop(S,q,.55);
   for(let k=0;k<=6;k++)for(let t of [-9,12])bar(W,f(t,-47+k*3,y),f(t,-47+k*3,y+4),.18)
  }
 }
}
function hall(a,ring){
 const {bar,face,band,fill,loop}=a;
 const height=([x,z])=>27.55-.0021*x*x-.0018*z*z-.025*x+.018*z;
 const centroid=[0,0],scale=(q,k)=>mix(centroid,q,k);
 const roof=ring.map(p=>at(p,height(p))),ground=ring.map(p=>at(scale(p,.87),2.1));
 const base=ring.map(p=>at(scale(p,.87),-6));
 band(K,base,ground);
 const corners=ring.map(p=>at(scale(p,.98),height(p)-.95));
 band(S,corners,roof);
 fill(S,roof,[0,27.55,0]);
 for(let i=0;i<ring.length;i++){
  const j=(i+1)%ring.length,p=ground[i],q=ground[j],l=corners[i],r=corners[j],w=mid(p,q);
  face(i%3===0?GL:D,p,q,r,l);bar(W,l,r,.36);bar(S,p,l,.23);
  bar(i%4?B:W,i%2?p:q,i%2?r:l,.21);
  if(i%3===1){face(A,l,r,w);bar(W,l,w,.18);bar(W,r,w,.18)}
  for(let k=1;k<8;k++){const t=k/8;bar(B,mix(p,l,t),mix(q,r,t),.078)}
 }
 // Low-relief hexagons follow the gently arched shell.
 const R=6.15;
 for(let k=-6;k<=6;k++)for(let j=-6;j<=6;j++){
  const p=[j*1.5*R,(k+(j%2)/2)*1.732*R];
  if(!inside(...p,ring))continue;
  const h=height(p);
  const q=Array.from({length:6},(_,n)=>[p[0]+R*.976*Math.cos(n*rad),p[1]+R*.976*Math.sin(n*rad)]);
  if(q.filter(t=>inside(...t,ring)).length<4)continue;
  const top=q.map(v=>at(v,height(v)+.32)),edge=top.map(v=>up(v,-1.16));
  band(B,edge,top);fill((k+j)%5?W:0xe4e8e6,top,at(p,h+.50));
 }
}
function coral(a,ring){
 const {bar,face,band,fill,loop}=a,unit=7.25;
 // Approximate roof-module centers: pointy-top staggered grid in local metres.
 const cells=[];
 for(let i=-1;i<=12;i++)for(let j=-3;j<=12;j++){
   const x=-54.7+j*12.53+(i%2)*6.265-i*.35,z=59.2-i*10.79-j*.24;
   if(inside(x,z,ring))cells.push([x,z]);
 }
 const nearest=(x,z)=>cells.reduce((a,b)=>len(sub(a,[x,z]))<len(sub(b,[x,z]))?a:b);
 const towers=[nearest(-40,21),nearest(-20,-24),nearest(23,35)];
 for(const p of cells){
  const [x,z]=p,near=cells.filter(q=>q!==p&&len(sub(p,q))<14),rim=near.length<6,shaft=towers.includes(p);
  const n=cells.indexOf(p),oculus=(rim&&(n%3!==1))||n%6===1;
  const R=(r,y)=>Array.from({length:6},(_,i)=>[x+r*Math.cos(i*rad+pi/6-.025),y,z+r*Math.sin(i*rad+pi/6-.025)]);
  const y=12.2+.22*Math.cos(x/19)*Math.sin(z/37),outer=R(unit*.986,y),edge=R(unit*.986,y-1.65),inner=R(shaft?5.35:oculus?3.54:3.05,y+(shaft?3.55:oculus?0:.62));
  band(W,edge,outer);band(shaft?P:n%3?W:0xe4e8e8,outer,inner);fill(shaft?D:oculus?K:W,inner,[x,inner[0][1],z]);loop(shaft?P:W,inner,.16);
  if(!rim||near.length>=4){
   const midlevel=R(7.23,5.24);
   band(n%3?D:GL,R(7.23,-5),midlevel);band(A,midlevel,R(7.23,y-1.65));loop(B,midlevel,.28);
   for(let i=0;i<6;i++){const j=(i+1)%6;bar(S,up(midlevel[i],-5.65),edge[i],.19);bar(B,up(mid(midlevel[i],midlevel[j]),-5.65),mid(edge[i],edge[j]),.13)}
  }else{
   const foot=[x,-3,z],node=[x,7.1,z];bar(S,foot,node,.58);
   for(const i of [0,2,4])bar(W,node,edge[i],.35);
   if(!oculus){const low=R(4.25,-3);band(GL,low,R(4.25,5.44));fill(B,R(4.25,5.44),[x,5.44,z])}
  }
 }
}
function whale(a,p,h,n){
 const {bar,face,fill,band}=a;
 const sides=[[p[0],p[8],p[7],p[6]],[p[1],p[2],p[3],p[4]]];
 function edge(q,t){
  const b=t<.32?0:t<.53?1:2;
  const stops=[0,.32,.53,1];return mix(q[b],q[b+1],(t-stops[b])/(stops[b+1]-stops[b]))
 }
 const pt=(t,s,y)=>at(mix(edge(sides[0],t),edge(sides[1],t),s),y);
 const roof=t=>h-(h-1.35)*Math.pow(t,2.15);
 const r=(t,s,k=0)=>pt(t,s,roof(t)+k);
 const count=28;
 for(let i=0;i<count;i++){
  const u=i/count,v=(i+1)/count;
  for(let s of [0,1]){
   face(0xdfe2dd,pt(u,s,-4.5),pt(v,s,-4.5),r(v,s),r(u,s));bar(S,r(u,s,.06),r(v,s,.06),.37);
   if(i%4===0)bar(S,pt(u,s,.05),r(u,s),.075);
  }
  for(const [s,t,c] of [[0,.08,S],[.08,.86,i%3?0x819a55:0x77924b],[.86,1,B]]){
   face(c,r(u,s),r(v,s),r(v,t),r(u,t));
  }
  bar(W,r(u,.86,.10),r(v,.86,.10),.18);bar(S,r(u,.86,.04),r(u,1,.04),.21);
  if(i<17)bar(0xb8c0b1,r(u,.08,.04),r(u,.86,.04),.10);
 }
 face(D,pt(0,0,-4.5),pt(0,1,-4.5),r(0,1),r(0,0));face(S,pt(1,0,-4.5),pt(1,1,-4.5),r(1,1),r(1,0));
 for(let k=0;k<=7;k++)bar(S,pt(0,k/7,0),r(0,k/7),.19);
 for(let k=0;k<=2;k++)bar(S,pt(0,0,h*k*.473),pt(0,1,h*k*.473),.27);
 for(const s of [-.007,1.007]){
  const src=(u,y)=>pt(u,s,y);
  for(let j=0;j<3;j++){
   const u=.129+.077*j,y=h*(.52+(j%2)*.06);
   face(K,src(u,y),src(u+.045,y),src(u+.044,y+.72),src(u,y+.72))
  }
  // 01…06, white stencil numeral near the head end.
  const glyphs=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111'];
  for(let m=0;m<=1;m++)for(let i=0;i<15;i++)if(glyphs[m?n:0][i]==='1'){
   const u=.021+(s<0?6-(i%3+4*m):(i%3+4*m))*.009,y=1.1+(4-Math.floor(i/3))*.36;
   face(B,src(u,y),src(u+.009,y),src(u+.009,y+.36),src(u,y+.36))
  }
 }
}
function dolphin(a,p,h,n){
 const {face,bar,loop,fill,band}=a;
 const low=5.6,high=h-.26,v=p.map(q=>at(q,low)),z=p.map(q=>at(q,high)),c=p.reduce((a,q)=>add(a,mul(q,1/p.length)),[0,0]);
 const center=at(c,high),base=at(c,low);fill(0x918e88,z,center);fill(S,v,base);loop(W,z,.39);
 const [i,j]=[[0,2],[1,4],[1,4],[10,0],[9,0]][n-1];
 const rearA=v[i],rearB=v[j],rear=mid(rearA,rearB),across=sub(base,rear);
 for(let k=0;k<p.length;k++){
  const j=(k+1)%p.length,l=v[k],r=v[j],t=z[k],u=z[j];
  const along=Math.abs(cross(unit(sub(r,l)),unit(sub(rearA,rearB)))[1])<.05;
  face(along?W:A,l,r,u,t);bar(S,l,r,.57);bar(W,l,t,.37);
  const m=Math.max(1,Math.round(len(sub(l,r))/2));
  for(let i=1;i<m;i++)bar(W,mix(l,r,i/m),mix(t,u,i/m),along?.10:.37);
 }
 for(let i=0;i<6;i++){
  const u=(i+.5)/6;
  const foot=add(mix(rearA,rearB,u),mul(across,.33+.70*Math.sin(u*pi)));
  for(const k of [-1,1]){
   bar(S,up(foot,-low-1.0),add(foot,mul(sub(rearB,rearA),k*.070)),.54);
  }
 }
 for(let i=0;i<9;i++){
   const s=.18+i*.069,t=s+.063;
   const panel=(t,b)=>up(add(mix(rearA,rearB,t),mul(across,b)),high-low+.29+b*.19);
   face(0x273e56,panel(s,.23),panel(t,.23),panel(t,1.15),panel(s,1.15));
   bar(B,panel(s,.69),panel(t,.69),.073)
 }
}
function warehouse(a,p){
 const {face,bar,band}=a;
 const f=(s,t,y)=>at(mix(mix(p[0],p[1],s),mix(p[3],p[2],s),t),y);
 const q=p.map(v=>at(v,7.5));band(0x927965,p.map(v=>at(v,-5)),q);
 for(const s of [0,1]){
  face(0x9e9d96,f(s,0,7.5),f(s,1,7.5),f(.5,1,9),f(.5,0,9));bar(S,f(s,0,7.5),f(s,1,7.5),.29);
  const v=s===0?-.01:1.01;
  for(let i=0;i<14;i++){
   const u=i/14;bar(0xc6bba0,f(v,u,-.2),f(v,u,7.55),.59);
   face(i%5===0?B:K,f(v,u+.019,.55),f(v,u+.053,.55),f(v,u+.053,6.5),f(v,u+.019,6.5));
  }
 }
 const type={L:'100100100100111',I:'111010010010111',V:'101101101101010',E:'111100110100111',W:'101101101111101',A:'010101111101101',R:'110101110101101',H:'101101111101101',O:'111101101101111',U:'101101101101111',S:'111100111001111'};
 for(const s of [0,1]){
  const z=s===0?-.003:1.003,pt=(t,y)=>f(s?1-t:t,z,y);
  face(0x978471,pt(0,7.5),pt(.5,9),pt(1,7.5));
  face(K,pt(.313,0),pt(.687,0),pt(.687,4.2),pt(.313,4.2));
  for(const t of [.05,.28,.72,.95])bar(0xc6bba0,pt(t,0),pt(t,7.5),.42);
  face(K,pt(.025,7.6),pt(.975,7.6),pt(.975,10.03),pt(.025,10.03));
  const str='LIVEWAREHOUSE';
  for(let k=0;k<str.length;k++)for(let i=0;i<15;i++)if(type[str[k]][i]==='1'){
   const x=.042+(k*4+i%3)*.018,y=7.8+(4-Math.floor(i/3))*.405;
   const g=(t,h)=>f(s?t:1-t,s?1.004:-.004,h);
   face(k===1?0xbd302e:W,g(x,y),g(x+.018,y),g(x+.018,y+.405),g(x,y+.405))
  }
 }
}
function create(api,{grade=()=>null}={}){
 const root=new api.Group(),mat=new api.MeshStandardMaterial({vertexColors:true,roughness:.72,metalness:.12,side:2});
 root.name='高雄流行音樂中心｜場館建築';
 const base=api.geoToWorld(...mainOrigin),x=api.geoToWorld(mainOrigin[0]+1,mainOrigin[1]),z=api.geoToWorld(mainOrigin[0],mainOrigin[1]-1);
 const sx=(x[0]-base[0])/102800,sz=(z[1]-base[1])/110850;
 const models=entries.map(e=>{
  const group=new api.Group(),origin=api.geoToWorld(e.lon,e.lat),id=e.id,n=Number(id.slice(-2)),local=e.footprint.map(ll=>sub(api.geoToWorld(...ll),origin));
  group.name=e.name;group.userData.kpmc=id;group.position.set(origin[0],0,origin[1]);root.add(group);
  const a=batch(api,mat,group),f=(u,v,y)=>[base[0]-origin[0]+(.781*u+.625*v)*sx,y,base[1]-origin[1]+(.625*u-.781*v)*sz];
  if(id==='hall')hall(a,local);
  else if(id==='high'||id==='low')waveTower(a,f,id==='low');
  else if(id==='coral')coral(a,local.map(([x,z])=>[x-(120.29216-e.lon)*102800*sx,z-(e.lat-22.618719)*110850*sz]));
  else if(id==='warehouse')warehouse(a,local);
  else if(id.startsWith('whale'))whale(a,local,e.height,n);
  else dolphin(a,local,e.height,n);
  a.finish();
  if(id==='coral')group.children[0].position.set((120.29216-e.lon)*102800*sx,0,(e.lat-22.618719)*110850*sz);
  return {...e,group,origin};
 });
 function update(){
  const read=([x,z])=>{const r=grade(x,z);return Number.isFinite(r?.y)?r.y:0};
  const anchor=read(base);
  for(const e of models)e.group.position.y=e.way===913343429?anchor:read(e.origin)
 }
 function dispose(){for(const e of models)e.group.traverse(o=>o.geometry?.dispose());mat.dispose();root.removeFromParent()}
 update();return {root,entries:models,update,contains,dispose}
}
globalThis.A21KpmcBuildings={entries,contains,create};
})();
