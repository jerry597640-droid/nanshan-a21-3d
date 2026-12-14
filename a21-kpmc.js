/* Kaohsiung Music Center outdoor facilities; WGS84 OpenStreetMap contributors under ODbL. See map panel for official sources and model limitations. */
(()=>{
"use strict";
const paths={
435657340:[[120.2862544,22.6173223],[120.2868386,22.6170535],[120.2872589,22.6168601],[120.2885833,22.6162507],[120.2891666,22.6173338],[120.2899684,22.6188227]],
610831306:[[120.2863721,22.6179701],[120.2863558,22.6179706],[120.2863406,22.617976],[120.2863282,22.6179858],[120.2863199,22.6179987],[120.2863166,22.6180135],[120.2863188,22.6180284],[120.2863262,22.6180419],[120.2863379,22.6180524],[120.2863524,22.6180586],[120.2863683,22.6180603],[120.2863839,22.6180571],[120.2863976,22.6180495],[120.2864079,22.6180382],[120.2864137,22.6180244],[120.2864145,22.6180097],[120.28641,22.6179955],[120.2864009,22.6179834],[120.2863877,22.6179745],[120.2863721,22.6179701]],
1019915763:[[120.293177,22.6174966],[120.2931741,22.6176474],[120.2931589,22.6177868],[120.2931173,22.617946],[120.293058,22.6181438],[120.2930156,22.6182641],[120.2929917,22.6183172],[120.2929049,22.6184801],[120.2928098,22.6185985],[120.2927424,22.6186812],[120.292585,22.6188432],[120.2925159,22.6189087],[120.292365,22.6190244],[120.2922892,22.6190777],[120.2922513,22.6191003],[120.2922319,22.6191124],[120.2920825,22.6191809],[120.2920134,22.6192148],[120.2918347,22.6192892],[120.2915765,22.6193751],[120.2914907,22.6193964],[120.2913031,22.6194405],[120.291243,22.6194532],[120.290918,22.6195297],[120.2908472,22.6195402],[120.2907731,22.6195429],[120.2906765,22.6195356],[120.2906078,22.6195263],[120.2905605,22.6195154],[120.2899268,22.6193516],[120.2898727,22.6193228]],
1019915767:[[120.2905605,22.6195154],[120.290556,22.6195289],[120.2905579,22.6195362],[120.2905648,22.6195415],[120.2905733,22.6195439],[120.2906465,22.6195595],[120.2907531,22.6195865],[120.2908604,22.6195996],[120.2909725,22.6196074],[120.2911837,22.6196051],[120.2912617,22.6195957],[120.2913588,22.6195742],[120.2914393,22.6195385],[120.2914917,22.6195041],[120.2915177,22.6194733],[120.2915249,22.619444],[120.2915241,22.61943]],
1094903427:[[120.2869379,22.617523],[120.2868246,22.6175097],[120.2867317,22.6174596],[120.2867662,22.6174084],[120.2867667,22.6173722],[120.2867364,22.6173036],[120.2871864,22.6170968],[120.2873227,22.6173542],[120.2872389,22.6173893],[120.2872107,22.6173546],[120.2871793,22.6173513],[120.2871391,22.6173701],[120.2871728,22.6174054],[120.2871528,22.6174651],[120.2870796,22.6174463],[120.2870125,22.6174498],[120.2869483,22.6174538],[120.2869379,22.617523]],
1137765108:[[120.2913706,22.6178272],[120.2914644,22.6179919],[120.2916576,22.617909],[120.2918771,22.6179313],[120.2924984,22.6179944],[120.2925226,22.6177852],[120.2925075,22.6177831],[120.2924859,22.6179639],[120.2923285,22.6179479],[120.29217,22.6179317],[120.2920107,22.6179155],[120.2918415,22.6178983],[120.2916855,22.6178824],[120.2916549,22.6178792],[120.2915872,22.6179103],[120.2914738,22.6179622],[120.2913987,22.6178124],[120.2913706,22.6178272]],
1137765109:[[120.2912579,22.6174918],[120.2912955,22.617472],[120.2911882,22.6172714],[120.2913703,22.6171855],[120.2915183,22.6171157],[120.2916635,22.6170472],[120.2918136,22.6169764],[120.2919599,22.6169074],[120.29211,22.6168365],[120.2923455,22.6167255],[120.2924515,22.6168901],[120.2924676,22.6168839],[120.2922517,22.6164717],[120.2922704,22.616458],[120.2922644,22.6164466],[120.2922515,22.6164222],[120.2922302,22.6164333],[120.292017,22.6160359],[120.2920022,22.6160421],[120.2920612,22.6161572],[120.2919483,22.6162111],[120.2918316,22.6162668],[120.2917107,22.6163245],[120.2915983,22.6163781],[120.2914879,22.6164308],[120.291367,22.6164885],[120.291254,22.6165424],[120.2911346,22.6165994],[120.2910185,22.6166548],[120.2909119,22.6167057],[120.2908301,22.6165534],[120.2907925,22.6165769],[120.2909629,22.6168889],[120.2909977,22.6168715],[120.2909226,22.6167242],[120.2910649,22.6166576],[120.2911788,22.6166042],[120.2912975,22.6165486],[120.2914099,22.6164959],[120.2915339,22.6164378],[120.2916441,22.6163862],[120.2917607,22.6163315],[120.2918767,22.6162771],[120.2920612,22.6161907],[120.2923375,22.6166933],[120.29221,22.6167537],[120.2920936,22.6168088],[120.2919795,22.6168629],[120.2918668,22.6169163],[120.2917533,22.6169701],[120.2916363,22.6170255],[120.291519,22.6170811],[120.2914048,22.6171352],[120.291289,22.6171901],[120.2911748,22.6172442],[120.2910956,22.6170993],[120.2910541,22.6171142],[120.2912579,22.6174918]],
1137765110:[[120.2914671,22.6173605],[120.2913703,22.6171855]],
1137765111:[[120.291289,22.6171901],[120.2912271,22.617082]],
1137765112:[[120.2920559,22.6170869],[120.2919599,22.6169074]],
1137765113:[[120.2919016,22.6171476],[120.2918136,22.6169764]],
1137765114:[[120.2917622,22.6172231],[120.2916635,22.6170472]],
1137765115:[[120.2916146,22.6172962],[120.2915183,22.6171157]],
1137765116:[[120.2922034,22.6170189],[120.29211,22.6168365]],
1137765117:[[120.2915872,22.6179103],[120.2915221,22.6177889]],
1137765118:[[120.2916855,22.6178824],[120.2917032,22.6176985]],
1137765121:[[120.2918415,22.6178983],[120.2918641,22.6177195]],
1137765122:[[120.29217,22.6179317],[120.2921927,22.6177554]],
1137765123:[[120.2920344,22.6177394],[120.2920107,22.6179155]],
1137765124:[[120.2923549,22.6177753],[120.2923285,22.6179479]],
1137765125:[[120.2914048,22.6171352],[120.2913437,22.6170201]],
1137765126:[[120.291519,22.6170811],[120.2914577,22.6169681]],
1137765127:[[120.2916363,22.6170255],[120.2915825,22.6169186]],
1137765128:[[120.2916965,22.6168604],[120.2917533,22.6169701]],
1137765129:[[120.2918091,22.616801],[120.2918668,22.6169163]],
1137765130:[[120.2919795,22.6168629],[120.2919204,22.6167403]],
1137765131:[[120.2920398,22.6166933],[120.2920936,22.6168088]],
1137765132:[[120.2921565,22.6166413],[120.29221,22.6167537]],
1137765133:[[120.2910185,22.6166548],[120.2909588,22.6165373]],
1137765134:[[120.2911346,22.6165994],[120.2910742,22.6164853]],
1137765135:[[120.291254,22.6165424],[120.2911922,22.6164271]],
1137765136:[[120.2910649,22.6166576],[120.2911386,22.6167898]],
1137765137:[[120.2912525,22.6167403],[120.2911788,22.6166042]],
1137765138:[[120.2913699,22.6166858],[120.2912975,22.6165486]],
1137765139:[[120.2914892,22.6166375],[120.2914099,22.6164959]],
1137765140:[[120.2916086,22.6165756],[120.2915339,22.6164378]],
1137765141:[[120.2917186,22.6165224],[120.2916441,22.6163862]],
1137765142:[[120.2918312,22.616463],[120.2917607,22.6163315]],
1137765143:[[120.2919492,22.6164085],[120.2918767,22.6162771]],
1137765144:[[120.291367,22.6164885],[120.2913558,22.6164668],[120.2913075,22.6163732]],
1137765145:[[120.2914879,22.6164308],[120.2914255,22.6163187]],
1137765146:[[120.2915983,22.6163781],[120.2915422,22.6162692]],
1137765147:[[120.2917107,22.6163245],[120.2916521,22.6162135]],
1137765148:[[120.2918316,22.6162668],[120.2917701,22.6161503]],
1137765149:[[120.2919483,22.6162111],[120.2918895,22.6160996]],
1253266024:[[120.2912444,22.6194803],[120.291243,22.6194532],[120.2912407,22.6194422],[120.2912356,22.6194177],[120.2912334,22.6194072],[120.291293,22.6193947],[120.2912969,22.6194075],[120.2913031,22.6194405],[120.2913049,22.619468],[120.2912444,22.6194803]],
1253266028:[[120.2923092,22.6191077],[120.2922892,22.6190777],[120.2922792,22.6190646],[120.2922631,22.6190434],[120.2922522,22.6190291],[120.2923274,22.6189795],[120.2923389,22.6189932],[120.292365,22.6190244],[120.2923848,22.6190531],[120.2923092,22.6191077]],
1253266032:[[120.292928,22.6184751],[120.2929049,22.6184801],[120.2928906,22.6184723],[120.2928663,22.6184592],[120.292855,22.6184531],[120.2928997,22.6183639],[120.2929146,22.6183706],[120.2929355,22.6183801],[120.2929756,22.6183102],[120.2929917,22.6183172],[120.2930216,22.6183134],[120.292928,22.6184751]],
1253266036:[[120.2931931,22.6176475],[120.2931741,22.6176474],[120.2931521,22.6176474],[120.2931524,22.6176127],[120.2931526,22.61758],[120.2931532,22.6174975],[120.293177,22.6174966],[120.293196,22.617495],[120.2931931,22.6176475]],
1331175781:[[120.2875594,22.6173537],[120.2876656,22.6173169],[120.2875961,22.6171457],[120.2876839,22.6169793],[120.2876497,22.616966],[120.287599,22.6170639],[120.2875565,22.6171461],[120.2875517,22.6171554],[120.2874878,22.6171775],[120.2875404,22.6173069],[120.2875594,22.6173537]],
1337639071:[[120.2912119,22.6191391],[120.2912421,22.6191241],[120.2912158,22.619079],[120.2912668,22.6190537],[120.2912493,22.6190236],[120.2911153,22.6190901],[120.2911317,22.6191184],[120.2911845,22.6190921],[120.2912119,22.6191391]],
1589086019:[[120.2898727,22.6193228],[120.2898257,22.6192924],[120.2897713,22.6192499],[120.2897247,22.6192019],[120.2896973,22.6191709],[120.2896796,22.6191354],[120.2896468,22.6190713],[120.2896059,22.6190049],[120.2895467,22.6189448],[120.2894156,22.6188586]],
};
const SITE=[120.2898,22.61772], source='https://kpmc.com.tw/venue-info/', transport='https://kpmc.com.tw/transportation/';
const P=(id)=>paths[id], first=p=>p[0], last=p=>p.at(-1);
const spots=[
 ['campus','高流園區｜雙岸全景',SITE,535,'沿愛河灣的兩岸場館與水岸設施。'],
 ['plaza','海風廣場｜戶外展演及岸線',[120.28738,22.61751],175,'戶外廣場、草地及海側階座的概略配置；舞台依活動而變，不當作永久建築。'],
 ['sky','海豚天空步道｜跨愛河段',[120.29046,22.61943],120,'空橋以公開中心線建模，欄杆、樓梯及高程為示意。'],
 ['coral-lookout','珊瑚礁群好望角｜遊艇浮碼頭',[120.29179,22.61792],125,'露台、浮動棧橋與繫泊指棧。浮碼頭非公開通行導引。'],
 ['whale-shore','鯨魚堤岸｜水岸步道',[120.29218,22.61582],130,'沿堤岸的景觀步行空間、護欄與遊艇浮碼頭。'],
 ['parking','地面停車及地下入口｜音浪塔側',[120.28712,22.61746],82,'地面停車區與地下入口示意；沒有臆測地下室配置。'],
 ['parking-whale','鯨魚堤岸 B1｜入口位置',[120.29172,22.61490],78,'地下停車入口位置示意；不表示動線或可停車位。'],
 ['services','海風廣場公共廁所',[120.287585,22.617178],63,'以公開建物外框建模；無障礙設施與開放情況請查高流官網。'],
 ['art','水岸地景｜椅子樂譜',[120.286366,22.61801],65,'以公開藝術裝置輪廓定位，座椅形狀簡化。'],
 ['c11','C11｜輕軌真愛碼頭站',[120.2894256,22.6192654],88,'開啟原有的高雄輕軌站體和列車圖層。'],
 ['c10','C10｜輕軌光榮碼頭站',[120.293176,22.6167333],88,'開啟原有的高雄輕軌站體和列車圖層。']
];
function pointIn(p,poly){
 let b=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
  const [x,y]=poly[i],[X,Y]=poly[j];
  if((y>p[1])!==(Y>p[1])&&p[0]<(X-x)*(p[1]-y)/(Y-y)+x)b=!b;
 }
 return b;
}
function install(api,{go,grade,kmr}){
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,triangulate}=api;
 const root=new Group(), outdoor=new Group();root.name='高雄流行音樂中心｜海音與愛河灣設施';outdoor.name='高流｜戶外設施';root.add(outdoor);m.scene.add(root);
 const [ox,oz]=api.geoToWorld(...SITE), local=p=>{const [x,z]=api.geoToWorld(...p);return [x-ox,z-oz]};
 const centre=api.geoToWorld(...SITE), terrains=[];
 let groundKey="", park=null, child=null, lastUpdate=0, selected='campus', buildings=true, facilities=true, enabled=true, signature=0, wasMasked=0;
 outdoor.position.set(ox,0,oz);root.visible=false;
 const sample=([x,z])=>{const g=grade(ox+x,oz+z);return g&&!g.key?.endsWith(':flat')&&Number.isFinite(g.y)?g.y:NaN};
 const mid=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
 const paint={
  stone:0xacaaa4,wood:0xb79b76,rail:0xf2f3ee,concrete:0xd5d3cc,grass:0x608254,
  dark:0x454d50, white:0xf9f4d9, steel:0x677b7e, glass:0x5e8a94, planter:0x8d7770, leaf:0x5c794c
 };
 function build(){
  const buckets=new Map();
  const pos=(p,y=0,relative=true)=>({p,y,relative});
  const add=(name,data,i)=>{if(!buckets.has(name))buckets.set(name,{v:[],i:[]});const b=buckets.get(name),n=b.v.length;b.v.push(...data);b.i.push(...i.map(x=>x+n))};
  const square=(k,a,b,c,d)=>add(k,[a,b,c,d],[0,1,2,0,2,3]);
  function area(k,geo,y=.12,relative=true){
   let ring=geo.map(local);if(Math.hypot(ring[0][0]-last(ring)[0],ring[0][1]-last(ring)[1])<.01)ring.pop();
   const tris=triangulate(ring).flat();if(tris.length)add(k,ring.map(p=>pos(p,y,relative)),tris);
  }
  function beam(k,a,b,w,ya,yb=ya,thickness=.13,relative=true){
   const d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<.04||w<=0)return;
   const v=[(b[1]-a[1])/d*w/2,(a[0]-b[0])/d*w/2];
   const pp=(p,s,h)=>pos([p[0]+v[0]*s,p[1]+v[1]*s],h,relative);
   const A=pp(a,1,ya),B=pp(a,-1,ya),C=pp(b,-1,yb),D=pp(b,1,yb);
   square(k,A,B,C,D);
   if(thickness>.025){
    const below=v=>pos(v.p,v.y-thickness,v.relative);
    for(const [X,Y] of [[A,B],[B,C],[C,D],[D,A]])square(k,X,Y,below(Y),below(X));
   }
  }
  function column(k,p,size,bottom,top,relative=true){
   const [x,z]=p,a=size*.5;
   const v=[[x-a,z-a],[x+a,z-a],[x+a,z+a],[x-a,z+a]];
   for(let i=0;i<4;i++)square(k,pos(v[i],top,relative),pos(v[(i+1)%4],top,relative),pos(v[(i+1)%4],bottom,relative),pos(v[i],bottom,relative));
   square(k,...v.map(p=>pos(p,top,relative)));
  }
  function walk(geo,width,level,{finish='concrete',rail=true,pier=false,absolute=false,supports=false}={}){
   const p=geo.map(local);
   let s=0,left=null,right=null;const relative=absolute==='crossing'?'crossing':!absolute;
   for(let i=0;i<p.length-1;i++){
    const a=p[i],b=p[i+1],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d<.04)continue;
    const div=Math.ceil(d/(rail?2.5:8));
    const n=[(b[1]-a[1])/d,(a[0]-b[0])/d];
    for(let j=0;j<div;j++){
     const x=mid(a,b,j/div),z=mid(a,b,(j+1)/div);
     const y=level(s+d*j/div,x), y2=level(s+d*(j+1)/div,z);
     beam(finish,x,z,width,y,y2,pier?.24:.18,relative);
     if(rail){
      const L=[x[0]+n[0]*(width/2-.1),x[1]+n[1]*(width/2-.1)],R=[x[0]-n[0]*(width/2-.1),x[1]-n[1]*(width/2-.1)];
      const L2=[z[0]+n[0]*(width/2-.1),z[1]+n[1]*(width/2-.1)],R2=[z[0]-n[0]*(width/2-.1),z[1]-n[1]*(width/2-.1)];
      for(const [A,B] of [[L,L2],[R,R2]]){beam('rail',A,B,.075,y+1.16,y2+1.16,.065,relative);beam('steel',A,B,.028,y+.64,y2+.64,.03,relative);column('rail',A,.082,y,y+1.14,relative)}
      if(j===0&&left){beam('rail',left,L,.075,y+1.16,y+1.16,.065,relative);beam('rail',right,R,.075,y+1.16,y+1.16,.065,relative)}
      left=L2;right=R2;
     }
     if(supports&&j===0&&d>10)column('concrete',x,.82,.03,y-.17,relative);
    }
    s+=d;
   }
  }
  const connector=P(1019915763);
  // Across the river the deck shares an interpolated bank datum, never a water DEM sample.
  const west=last(connector),east=connector[27],w=local(west),e=local(east),span=Math.hypot(e[0]-w[0],e[1]-w[1]);
  const ramp=P(1589086019), rampL=ramp.map(local).slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-local(ramp[i])[0],p[1]-local(ramp[i])[1]),0);
  walk(connector.slice(0,28),5.6,()=>5.6,{supports:true});
  // Add mapped landing pads at four buildings and an independent ramp to street grade.
  for(const id of [1253266024,1253266028,1253266032,1253266036])area('concrete',P(id),5.58);
  walk([east,west],5.75,s=>5.60+.95*Math.sin(Math.PI*s/span),{absolute:'crossing'});
  walk(ramp,4.7,s=>5.60-Math.min(s/rampL,1)*5.46,{supports:true});
  walk(P(1019915767),3.3,()=>5.59);
  // Coastal edge along OpenStreetMap shoreline and the public side of Whale Promenade.
  walk([[120.28652,22.61726],[120.28727,22.61693],[120.28832,22.61643],[120.28855,22.61635],[120.28910,22.61737],[120.28986,22.61880]],4.2,()=>.19,{finish:'wood'});
  walk([[120.2918748,22.6179411],[120.29225,22.61772],[120.29257,22.61734],[120.29264,22.61700],[120.29239,22.61648],[120.29217,22.61603],[120.29191,22.61552],[120.29166,22.61502]],4.4,()=>.2,{finish:'wood'});
  // Sea Breeze Plaza, generalized public realm only; the drawing is not a stage plan.
  const steps=[[120.28693,22.61718],[120.28745,22.61695],[120.28779,22.61679]];
  for(let i=0;i<5;i++)walk(steps.map(([x,z])=>[x+i*.000010,z+i*.000019]),2.15,()=>.16+i*.19,{finish:i%2?'stone':'concrete',rail:false});
  const parking=P(1094903427);
  area('dark',parking,.085);
  const lots=parking.map(local);const xmin=Math.min(...lots.map(p=>p[0])), xmax=Math.max(...lots.map(p=>p[0])), zmin=Math.min(...lots.map(p=>p[1])),zmax=Math.max(...lots.map(p=>p[1]));
  for(let z=zmin+4;z<zmax-4;z+=12)for(let x=xmin+3;x<xmax-3;x+=2.7){
   const a=[x,z],b=[x,z+4.7];if(pointIn(a,lots)&&pointIn(b,lots))beam('white',a,b,.075,.13,.13,.015)
  }
  for(const pt of [[120.28745,22.61750],[120.29172,22.61490]]){
   const p=local(pt);beam('stone',[p[0]-1.4,p[1]-7],[p[0]+1.4,p[1]+7],5.3,.23,.025,.17);
   column('concrete',[p[0]-2.3,p[1]-4],.35,.12,2.82);column('concrete',[p[0]+2.3,p[1]-4],.35,.12,2.82);
   beam('dark',[p[0]-2.75,p[1]-4],[p[0]+2.75,p[1]-4],1.1,3,3,.2);
  }
  area('concrete',P(1331175781),3.35);
  const rest=P(1331175781).map(local);for(let i=1;i<rest.length;i++){
   const a=rest[i-1],b=rest[i];square(i%3?'stone':'glass',pos(a,.02),pos(b,.02),pos(b,3.35),pos(a,3.35))
  }
  area('stone',P(610831306),.14);
  const art=local([120.286366,22.61801]);for(let i=0;i<8;i++){const a=i*Math.PI/4,p=[art[0]+Math.sin(a)*3.05,art[1]+Math.cos(a)*3.05];column('wood',p,.8,.18,.68);column('dark',[p[0]+Math.sin(a)*.23,p[1]+Math.cos(a)*.23],.35,.65,1.24)}
  for(const id of [1137765108,1137765109,1337639071]){
   area('wood',P(id),.39,false);
   const edge=P(id).map(local);for(let i=1;i<edge.length;i++){const a=edge[i-1],b=edge[i];beam('steel',a,b,.22,.38,.38,.32,false)}
  }
  for(const id of [...Array(40)].map((_,i)=>1137765110+i).filter(id=>paths[id])){
    walk(P(id),2.0,()=>.39,{finish:'wood',rail:false,absolute:true,pier:true});
    const p=local(last(P(id)));column('steel',p,.24,.28,.87,false)
  }
  for(const [k,b] of buckets){
   const g=new BufferGeometry(),raw=new Float32BufferAttribute(new Float32Array(b.v.length*3),3);
   g.setAttribute('position',raw);g.setIndex(b.i);
   const material=new MeshStandardMaterial({color:paint[k],roughness:.87,metalness:k==='steel'?.38:0,side:2,polygonOffset:true,polygonOffsetFactor:-1});
   const mesh=new Mesh(g,material);mesh.name='高流設施｜'+k;mesh.receiveShadow=true;
   outdoor.add(mesh);terrains.push({g,raw,v:b.v,mesh});
  }
  park={west:local([120.28963,22.61926]),east:local([120.29077,22.61954]),w,e};
 }
 function updateGround(){
  if(!park)return false;
  const A=grade(park.west[0]+ox,park.west[1]+oz),B=grade(park.east[0]+ox,park.east[1]+oz);
  const a=sample(park.west),b=sample(park.east); if(!Number.isFinite(a)||!Number.isFinite(b))return false;
  const key=[A?.key,B?.key,a,b,m.nationalTerrain?.stats?.().cached,m.nationalTerrain?.stats?.().active,m.nationalTerrain?.stats?.().dem].join('/');
  if(key===groundKey)return true;groundKey=key;
  const bankCache=new Map(), sampleGround=(p)=>{const k=Math.round(p[0]*20)+'/'+Math.round(p[1]*20);if(!bankCache.has(k))bankCache.set(k,sample(p));return bankCache.get(k)};
  for(const {g,raw,v,mesh} of terrains){
   let okay=true;
   for(let i=0;i<v.length;i++){
    const {p,y,relative}=v[i];
    let base=0;
    if(relative===true)base=sampleGround(p);
    else if(relative==='crossing'){
     const dx=park.e[0]-park.w[0],dz=park.e[1]-park.w[1];
     const t=Math.min(1,Math.max(0,((p[0]-park.w[0])*dx+(p[1]-park.w[1])*dz)/(dx*dx+dz*dz)));
     base=a+(b-a)*t;
    }
    okay&&=Number.isFinite(base);raw.setXYZ(i,p[0],Number.isFinite(base)?base+y:y,p[1]);
   }
   mesh.visible=okay;raw.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere();
  }
  return true;
 }
 const el=id=>document.getElementById('kpmc-'+id), panel=el('panel'), select=el('place'), status=el('status'), note=el('note');
 const nation=document.getElementById('native-national-panel');
 const buildingsData=()=>globalThis.A21KpmcBuildings?.entries||child?.entries||[];
 const keys=()=>[...spots,...buildingsData().map(x=>[x.id,x.name,[x.lon,x.lat],Math.max(75,x.height*2.5),'場館外觀重建；高度與細節依公開來源或估算。'])];
 function focus(id='campus'){
  enabled=true;const all=keys(), match=all.find(v=>v[0]===id)||all[0];selected=match[0];
  if(nation)nation.open=true;if(panel)panel.open=true;if(select)select.value=selected;
  if(note)note.textContent=match[4];
  if(selected==='c11'||selected==='c10')kmr?.focus(selected==='c11'?'C11':'C10');
  else go({lon:match[2][0],lat:match[2][1],height:match[3],approach:[-.48,.76]});
  sync();
 }
 function sync(){
  for(const [id,q] of [['on',enabled],['buildings',buildings],['facilities',facilities]])el(id)?.setAttribute('aria-pressed',String(q))
 }
 if(select){
  const groups=[['園區及戶外設施',spots],['場館建築',keys().slice(spots.length)]];
  for(const [label,items] of groups){
   if(!items.length)continue;
   const group=document.createElement('optgroup');group.label=label;
   for(const [id,name] of items){const op=document.createElement('option');op.value=id;op.textContent=name;group.append(op)}
   select.append(group)
  }
  select.onchange=()=>focus(select.value)
 }
 if(el('quick'))el('quick').onclick=()=>focus();
 if(el('on'))el('on').onclick=()=>{if(!enabled)focus(selected);else{enabled=false;sync();update(true)}};
 if(el('buildings'))el('buildings').onclick=()=>{buildings=!buildings;sync();update(true)};
 if(el('facilities'))el('facilities').onclick=()=>{facilities=!facilities;sync();update(true)};
 if(el('google'))el('google').onclick=()=>{
   const item=keys().find(v=>v[0]===selected)||spots[0],[x,y]=item[2];
   const q=new URLSearchParams({detail3d:'1',kpmc:selected,x:String(x),y:String(y),google3d:'1',v:'kpmc1'});
   window.open(location.pathname+'?'+q.toString(),'_blank','noopener,noreferrer')
 };
 sync();
 function update(force=false){
  const p=m.controls.target, dist=m.camera.position.distanceTo(p), near=Math.hypot(p.x-centre[0],p.z-centre[1])<1400&&dist<2400&&!m.studio?.rail?.isolated;
  const now=performance.now();if(!force&&now-lastUpdate<480)return;
  lastUpdate=now;root.visible=enabled&&near;
  let mapped=false;
  if(root.visible){
   if(!park)build();
   if(!child&&globalThis.A21KpmcBuildings){child=globalThis.A21KpmcBuildings.create(api,{grade});root.add(child.root)}
   const datum=sample(local([120.2888,22.6179]));mapped=Number.isFinite(datum);
   if(child){child.root.visible=buildings&&mapped;if(child.root.visible)child.update()}
   outdoor.visible=facilities&&mapped&&updateGround();
  }
  const mask=(root.visible&&!!child?.root.visible?1:0)+(root.visible&&outdoor.visible?2:0);
  if(mask!==wasMasked){wasMasked=mask;signature++}
  if(status){
   const line=!enabled?'園區圖層已關閉':!near?'選擇位置，快速飛往愛河灣':!mapped?'等待原地圖地形，避免建物浮空':keys().length-spots.length+' 個建築模型｜'+(outdoor.visible?'戶外設施已貼地':'戶外設施未顯示');
   if(status.textContent!==line)status.textContent=line;
  }
 }
 return {root,focus,update,get entries(){return keys()},maskVersion:()=>signature,
  maskRow(row){
   if(!root.visible)return false;
   const geo=api.worldToGeo(row.x,row.z);
   if(outdoor.visible&&pointIn(geo,P(1331175781)))return true;
   return !!(wasMasked&1)&&!!child?.contains(...geo);
  },
  inspect:()=>({visible:root.visible,buildings:!!child?.root.visible,facilities:root.visible&&outdoor.visible,models:child?.entries.length||0,outdoor:outdoor.children.length,source,transport,selected})
 };
}
globalThis.A21Kpmc={install};
})();
