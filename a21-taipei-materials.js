/* Mesh material treatments use deterministic procedural patterns, not copied photographs. */
(()=>{
 const base={
  gate:[0x8e8980,0x9d5140,0x413e3b,0xb7a581,0x40322b,0x904b3a,0x65783a,0x7a4b26],
  post:[0xcbbd9e,0xe4dac0,0x8c8c83,0xf2e6cb,0x415156,0xaaa28c,0x72817e,0x68443a],
  moca:[0x90594d,0xaa6150,0x494643,0xd4b99c,0x464246,0x9b7563,0x6b843f,0x573427],
  spot:[0xddd9cb,0xebeadf,0x685652,0xfff7e5,0x536260,0xc5baa1,0x5c7742,0x503c29],
  warehouse:[0xb1a28a,0xb39a80,0x655751,0xc7b9a2,0x534742,0x918471,0xa29273,0x653d2b]
 };
 const tones={
  gate:[0x817e75,0x964d3f,0x404548,0xb5a18a,0x312922,0x864d3c,0x65783a,0x7a4b26],
  post:[0x777c77,0xae9980,0x81766b,0xb8a38a,0x4b4944,0x7e634e,0x72817e,0x68443a],
  moca:[0x85746a,0x9a4d3f,0x484945,0xc9b69d,0x3c4244,0x634635,0x6b843f,0x573427],
  spot:[0x918e84,0xefece2,0x686259,0xe1d9c7,0x42382e,0x6b503b,0x5c7742,0x503c29],
  warehouse:[0x7a6757,0x8f6554,0x7d776a,0xada28c,0x403c35,0x938471,0x516a2d,0x765343]
 };
 const surface={
  gate:['stone','brick','tile','stone','plain','tile','ivy','plain'],
  post:['stone','aggregate','plain','aggregate','glass','plain','plain','wood'],
  moca:['stone','brick','tile','aggregate','glass','wood','ivy','wood'],
  spot:['stone','plaster','tile','plaster','glass','wood','ivy','wood'],
  warehouse:['stone','brick','corrugated','aggregate','glass','plain','ivy','wood']
 };
 const refs={
  station:{photo:'https://tip.railway.gov.tw/tra-tip-web/tip/file/c2a1ae72-d5d5-4fa0-b1b9-db1a0520fee2#page=41',text:'磚紅陶瓦｜臺鐵年鑑確認翻修後採陶瓦；模型保留原站屋頂形狀。',uncertainty:'陶瓦色依公開參考作視覺近似，非現場色票。',colors:[['陶瓦',0xb74c30]]},
  beimen:{photo:'https://tcmb.culture.tw/zh-tw/detail?id=19980903000001&indexCode=BOCH_CountryCulture_11',text:'安山岩石座與拱券、紅磚城樓、單簷歇山燕尾與石額；屋面、雕刻與石縫為示意。',uncertainty:'石縫、磚縫與瓦色為模型示意，不是修復紀錄。',colors:[['安山岩',tones.gate[0]],['紅磚',tones.gate[1]],['屋瓦',tones.gate[2]]]},
  post:{photo:'https://tcmb.culture.tw/zh-tw/detail?id=299927&indexCode=Culture_Object',text:'延伸既有暖灰米褐立面，補主街側凸柱、柱頭、線腳與窗台深度；不重建後側都更量體。',uncertainty:'後側與屋面材色未逐面確認，維持中性色。',colors:[['灰基座',tones.post[0]],['暖灰米褐牆',tones.post[1]],['深色窗框',tones.post[5]]]},
  moca:{photo:'https://www.moca.taipei/upload/2025_03_273/20250327172530fflkujurc1.png',text:'紅磚、灰黑色瓦、淺色入口拱框與細長窗比例；柱帶及入口輪廓按館方照片簡化。',uncertainty:'窗扇數、磚縫和入口轉角不是精測。',colors:[['紅磚',tones.moca[1]],['灰黑瓦',tones.moca[2]],['淺色飾帶',tones.moca[3]]]},
  spot:{photo:'https://culture.gov.taipei/cp.aspx?n=0F9F54FC659C9D08',text:'白色洋式外牆、深色木框、灰基座；庭院側保留柱廊、兩個拱口和樓上欄杆。',uncertainty:'看不清楚的背側與屋面材色維持中性示意。',colors:[['白色牆',tones.spot[1]],['木框',tones.spot[5]],['灰基座',tones.spot[0]]]},
 };
 for(const [i,k] of ['a','b','c','d'].entries()){
  refs['huashan-'+k]={photo:k==='d'?'https://www.huashan1914.com/w/huashan1914/creative_18060511552326036':'https://cloud.huashan1914.com/w/huashan1914/AppPlaceInfo?pid='+[26,28,29,30][i],text:'園區照片顯示入口山牆有綠色藤蔓與深木色門；露出的側牆用磚色，窗邊留洗石子色。',uncertainty:(k==='d'?'D 棟以園區合照參考，未據近照定位開口。':'藤蔓會隨季節及修剪改變。')+' 未確認現況屋面材料，以暗灰波紋示意。',colors:[['藤蔓',tones.warehouse[6]],['側牆磚色',tones.warehouse[1]],['窗緣洗石子',tones.warehouse[3]]]};
 }
 let previous=false;
 const shaders={
  brick:`vec2 v=vec2(f*4.65,TPp.y*13.05);v.x+=mod(floor(v.y),2.)*.5;vec2 q=abs(fract(v)-.5);
         float mortar=smoothstep(.443,.49,max(q.x,q.y));
         float grain=hashTP(floor(vec3(v,0.)));
         strength=mix(.84+grain*.24,.73,mortar*.73);`,
  stone:`vec2 s=vec2(f*1.85,TPp.y*3.8);s.x+=mod(floor(s.y),2.)*.5;float n=hashTP(floor(vec3(s,0.)));
         float seam=smoothstep(.45,.493,max(abs(fract(s.x)-.5),abs(fract(s.y)-.5)));
         strength=.90+n*.19-seam*.13;`,
  tile:`vec2 r=TPp.xz*3.5;float wave=.5+.5*cos(6.283185*(fract(r.x)+.16*fract(r.y)));
         strength=.91+wave*.13-.09*smoothstep(.45,.5,abs(fract(r.y)-.5));`,
  ceramic:`float corr=.5+.5*cos(6.283185*fract(f*1.8));strength=.96+corr*.11;diffuseColor.rgb*=vec3(1.055,1.012,.95);`,
  aggregate:`strength=.94+hashTP(floor(TPp*27.))*.105;`,
  wood:`strength=.89+.21*hashTP(floor(vec3(f*38.,TPp.y*1.7,2.)));`,
  corrugated:`strength=.92+.14*cos(6.283185*fract(TPp.z*3.2));`,
  plaster:`strength=.97+.07*hashTP(floor(TPp*16.));`,
  ivy:`float n=hashTP(floor(TPp*12.));float big=hashTP(floor(TPp*1.7));
         strength=.65+n*.56+big*.28;diffuseColor.rgb*=mix(vec3(1.08,.92,.73),vec3(.84,1.17,.79),big);
         strength-=.15*smoothstep(.3,.5,abs(fract(TPp.y*12.)-.5));`,
 };
 function apply(mat,kind){
  if(!shaders[kind])return mat;
  mat.onBeforeCompile=shader=>{
   shader.uniforms.tpMaterials={value:previous?0:1}; mat.userData.tpUniform=shader.uniforms.tpMaterials;
   shader.vertexShader='varying vec3 TPp;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nTPp=position;');
   shader.fragmentShader=`varying vec3 TPp;uniform float tpMaterials;
    float hashTP(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
    `+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    if(tpMaterials>.5){
     vec3 normalTP=abs(cross(dFdx(TPp),dFdy(TPp)));
     float f=mix(TPp.x,TPp.z,step(normalTP.z,normalTP.x));
     float strength=1.;${shaders[kind]}
     float aa=1.-smoothstep(.026,.24,max(length(dFdx(TPp)),length(dFdy(TPp))));
     diffuseColor.rgb*=mix(1.,max(.35,strength),aa);
    }`);
  };
  mat.customProgramCacheKey=()=>('TP-material-2-'+kind);
  return mat;
 }
 let stationMat=null;
 function station(mat){if(mat){stationMat=mat;apply(mat,'ceramic')}return mat}
 function mode(v,models){
  previous=!!v;
  for(const g of models)for(const mesh of g.children){
   const {tpStyle:s,tpIndex:i}=mesh.userData,mat=mesh.material;if(!s||!mat)continue;
   mat.color.setHex((previous?base:tones)[s][i]);
   if(mat.userData.tpUniform)mat.userData.tpUniform.value=previous?0:1;
  }
  if(stationMat?.userData.tpUniform)stationMat.userData.tpUniform.value=previous?0:1
 }
 function create(api,s,i){
  const mat=new api.MeshStandardMaterial({color:(previous?base:tones)[s][i],side:2,roughness:i===4?.67:i===6?.98:.9,metalness:0});
  return apply(mat,surface[s][i])
 }
 window.A21TaipeiMaterials={refs,create,mode,station};
})();
