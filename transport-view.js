/* Additional Taiwan transport layers. Source locations are retained by each data file. */
window.TaiwanTransport=({map,view,Camera,focusEarth,focusArea})=>{
const $=id=>document.getElementById(id);
const status=$('transport-status'), pick=$('transport-pick'), sources=$('transport-sources');
const requests=new Map(), active=new Map(), layersByKey=new Map(), labels={roads:'道路',rail:'捷運／輕軌',ports:'港口',bridge:'淡江大橋'};
let clickSeq=0, transportEpoch=0;
function message(s){status.textContent=s}
function cite(list){sources.replaceChildren();for(const [i,s] of list.entries()){if(!s?.url||!s.url.startsWith('https:'))continue;if(i)sources.append(' · ');const a=document.createElement('a');a.href=s.url;a.textContent=s.name||s.label||'資料來源';a.target='_blank';a.rel='noopener noreferrer';sources.append(a)}}
function visibilityCredits(){const shown=[...layersByKey].filter(([k])=>active.get(k));const list=shown.flatMap(([,d])=>d.sources||[]); cite(list.filter((v,i,a)=>a.findIndex(w=>w.url===v.url)===i));const credit=$('map-credit');const osm=shown.some(([k,c])=>k==='bridge'||(c.sources||[]).some(v=>/openstreetmap\.org/.test(v.url||'')));credit.hidden=!osm;const legend=$('road-legend');legend.hidden=!active.get('roads');}
function button(k,on){const b=$(k+'-switch');b.setAttribute('aria-pressed',String(on));if(k==='bridge')b.textContent=on?'隱藏淡江大橋':'顯示淡江大橋'}
function clean(x){return String(x??'').trim().slice(0,100)}
function note(k,text){message(text||labels[k]+'已開啟。')}
let railLoad;
function getRail(){if(window.twRailData)return Promise.resolve(window.twRailData);return railLoad??=new Promise((resolve,reject)=>{const el=document.createElement('script');el.src=new URL('transport-rail.js',location.href).href;el.onload=()=>window.twRailData?resolve(window.twRailData):reject(Error('rail data missing'));el.onerror=()=>{railLoad=null;el.remove();reject(Error('rail data download failed'))};document.head.append(el)})}
window.require(['esri/layers/GraphicsLayer','esri/Graphic','esri/layers/GeoJSONLayer','esri/layers/TileLayer','esri/layers/WebTileLayer','esri/layers/VectorTileLayer','esri/layers/FeatureLayer','esri/layers/MapImageLayer'],
(GraphicsLayer,Graphic,GeoJSONLayer,TileLayer,WebTileLayer,VectorTileLayer,FeatureLayer,MapImageLayer)=>{
const rd=window.twRoadPortData, bd=window.twBridgeData;
for(const item of rd?.roadLegend||[]){if(!/^#[0-9a-f]{6}$/i.test(item.color||''))continue;
 const row=document.createElement('span'), swatch=document.createElement('b');swatch.style.backgroundColor=item.color;row.append(swatch,item.label||'');$('road-legend').append(row)}
const ports=rd?.ports?.features||[];
const portCounties={'基隆港':2,'臺北港':5,'蘇澳港':6,'臺中港':1,'安平港':3,'高雄港':4,'花蓮港':17,'布袋港':15,'澎湖港':19,'金門港':20,'馬祖港':21};
for(const [i,f] of ports.entries())$('port-focus').add(new Option(f.properties.name+'｜'+f.properties.type,String(i)));
$('port-focus').onchange=()=>{
 const k=$('port-focus').value;if(k==='')return;const row=ports[Number(k)], xy=row?.geometry?.coordinates;if(!xy)return;
 const [x,y]=xy, id=portCounties[row.properties.name.split('・')[0]];
 if(focusArea&&id!==undefined)focusArea(id,x,y);
 view.camera=new Camera({position:{longitude:x,latitude:y-.011,z:1300,spatialReference:{wkid:4326}},heading:0,tilt:45});
 if(focusEarth)focusEarth(x,y);enable('ports',true);
};
const localUrl=name=>new URL(name,location.href).href;
function pointSymbol(color,size){return {type:'simple-marker',style:'circle',size,color,outline:{color:'#0d3040',width:1.2}}}
function pointLayer({data,url,title,color,size=8,offset=5,byPortType=false}){
 const blob=data?URL.createObjectURL(new Blob([JSON.stringify(data)],{type:'application/geo+json'})):null;
 return new GeoJSONLayer({url:blob||url,title,geometryType:'point',renderer:byPortType?{type:'unique-value',field:'type',defaultSymbol:pointSymbol(color,size),uniqueValueInfos:[{value:'國際商港',symbol:pointSymbol('#18d8e8',size)},{value:'國內商港',symbol:pointSymbol('#ffbd63',size)}]}:{type:'simple',symbol:pointSymbol(color,size)},elevationInfo:{mode:'relative-to-ground',offset},popupEnabled:false,featureReduction:null,labelsVisible:false})
}
function roadLayer(d){
 const opts={url:d.roadUrl,title:'道路',opacity:.92,popupEnabled:false};
 if(d.roadType==='OpenStreetMap')return new WebTileLayer({urlTemplate:d.roadUrl,title:'OpenStreetMap 道路底圖',copyright:d.roadCredit||'© OpenStreetMap contributors'});
 if(d.roadType==='WebTileLayer')return new WebTileLayer({urlTemplate:d.roadUrl,title:'道路',copyright:d.roadCredit||''});
 if(d.roadType==='VectorTileLayer')return new VectorTileLayer({style:localUrl(d.roadUrl),title:'道路系統',opacity:.94});
 if(d.roadType==='FeatureLayer')return new FeatureLayer(opts);
 if(d.roadType==='MapImageLayer')return new MapImageLayer({...opts,sublayers:d.roadSublayers});
 return new TileLayer(opts)
}
function pathSymbol(color,width,height=width){return {type:'line-3d',symbolLayers:[{type:'path',profile:'quad',cap:'butt',join:'round',width,height,material:{color}}]}}
function bridge(data){
 const g=new GraphicsLayer({title:'淡江大橋 3D',elevationInfo:{mode:'absolute-height'}});
 const crs={wkid:4326},attrs={name:data.title,network:'公路・單塔不對稱斜張橋',label:'淡江大橋（主橋模型；橋面、橋墩及索位為示意）'};
 const line=(paths,symbol)=>new Graphic({geometry:{type:'polyline',paths,hasZ:true,spatialReference:crs},symbol,attributes:attrs});
 const rings=data.deck?.splitRings?.length?data.deck.splitRings:data.deck?.rings;
 if(rings?.length)g.add(new Graphic({geometry:{type:'polygon',rings,hasZ:true,spatialReference:crs},
      symbol:{type:'polygon-3d',symbolLayers:[{type:'fill',material:{color:'#5a6a74'}}]},attributes:attrs}));
 if(data.path?.length)g.add(line([data.path],pathSymbol('#b5bdc2',3,2)));
 if(data.deckPaths?.length)g.add(line(data.deckPaths,pathSymbol('#e0e8e8',.9,1.1)));
 if(data.towerPath?.length){
  for(let i=1;i<data.towerPath.length;i++){const w=Math.max(2.2,8.6-(i-1)*1.25);g.add(line([data.towerPath.slice(i-1,i+1)],pathSymbol('#ededdf',w,w*.82)))}
 }
 if(data.cables?.length)g.add(line(data.cables,pathSymbol('#fdf2d6',.32,.32)));
 if(data.piers?.length)g.add(line(data.piers,pathSymbol('#a8a89b',3.6,3.6)));
 return [g]
}
async function prepare(k){
 if(k==='roads'){
  if(!rd?.roadUrl)throw Error('road config not loaded');
  return {layers:[roadLayer(rd)],basemap:rd.roadType==='VectorTileLayer'||rd.roadType==='TileLayer'||rd.roadType==='WebTileLayer'||rd.roadType==='OpenStreetMap',sources:rd.roadSources||rd.sources||[],note:rd.roadNote||'道路已開啟：'+(typeof rd.roadLegend==='string'?rd.roadLegend:'依縮放顯示不同道路等級。')}
 }
 if(k==='rail'){
  const data=await getRail(), payload=data.routes||data.lines;
  if(!payload&&!data.routeUrl)throw Error('Rail route data missing');
  const normalized=payload?{...payload,features:payload.features.map(f=>({...f,properties:{...f.properties,styleKey:clean(f.properties?.network)+'／'+clean(f.properties?.name)}}))}:null;
  const ur=payload?URL.createObjectURL(new Blob([JSON.stringify(normalized)],{type:'application/geo+json'})):data.routeUrl;
  const sym=color=>({type:'simple-line',color,width:2.35});
  const mapping=new Map((normalized?.features||[]).map(f=>[f.properties.styleKey,/^#[0-9a-f]{6}$/i.test(f.properties.color||'')?f.properties.color:'#e42bd9']));
  const renderer=mapping.size?{type:'unique-value',field:'styleKey',defaultSymbol:sym('#e42bd9'),uniqueValueInfos:[...mapping].map(([value,color])=>({value,label:value,symbol:sym(color)}))}:{type:'simple',symbol:sym('#e42bd9')};
  const route=new GeoJSONLayer({url:ur,title:'捷運及輕軌路線',geometryType:'polyline',renderer,elevationInfo:{mode:'relative-to-ground',offset:3.5},popupEnabled:false});
  const stations=data.stations||data.stationUrl?[pointLayer({data:data.stations,url:data.stationUrl,title:'捷運及輕軌車站',color:'#ffc8f3',size:6,offset:7})]:[];
  return {layers:[route,...stations],sources:data.sources||data.source?.links||[],note:data.note||'彩線為捷運／輕軌圖資，粉點為來源提供的車站。線位以地表表示，含不一定已營運的路段，不能用來判斷通車或隧道高程。'}
 }
 if(k==='ports'){
  if(!rd?.ports&&!rd?.portUrl)throw Error('Port locations missing');
  return {layers:[pointLayer({data:rd.ports,url:rd.portUrl,title:'港口位置',color:'#35ddeb',size:12,offset:12,byPortType:true})],sources:rd.portSources||rd.sources||[],note:rd.portNote||('青色是國際商港、橙色是國內商港，共 '+(rd.ports?.features?.length||'')+' 個港口或港區代表點，不是港界或航線。')}
 }
 if(!bd?.path?.length)throw Error('Bridge data missing');
 return {layers:bridge(bd),sources:bd.sources||[],note:bd.note||'淡江大橋已通車；主橋 920 m、主跨 450 m，單塔。橋面、索位與部分高程為示意。'}
}
async function enable(k,yes){
 const req=(requests.get(k)||0)+1, id=++transportEpoch;requests.set(k,req);active.set(k,yes);button(k,yes);pick.textContent='';
 if(!yes){
    const cfg=layersByKey.get(k); for(const l of cfg?.layers||[])l.visible=false;
    note(k,labels[k]+'已隱藏。');visibilityCredits();return;
 }
 message('正在載入'+labels[k]+'…');
 try{
  let cfg=layersByKey.get(k);
  if(!cfg){cfg=await prepare(k);if(requests.get(k)!==req)return;layersByKey.set(k,cfg);for(const l of cfg.layers)if(cfg.basemap)map.basemap.baseLayers.add(l);else map.add(l)}
  for(const l of cfg.layers)l.visible=true;
  visibilityCredits();
  await Promise.all(cfg.layers.map(l=>l.load()));
  if(req!==requests.get(k)||id!==transportEpoch)return;
  note(k,cfg.note);visibilityCredits();
 }catch(e){
  if(req!==requests.get(k))return;
  active.set(k,false);button(k,false);const cfg=layersByKey.get(k);layersByKey.delete(k);
  for(const l of cfg?.layers||[]){if(cfg.basemap)map.basemap.baseLayers.remove(l);else map.remove(l);l.destroy()}
  visibilityCredits();if(id===transportEpoch)message(labels[k]+'目前無法載入，其他圖層仍可使用。');console.warn('Transport layer unavailable',k,e);
 }
}
for(const k of Object.keys(labels))$(k+'-switch').onclick=()=>enable(k,!active.get(k));
function goBridge(){
  if(!bd?.focus?.length){message('淡江大橋圖資目前無法讀取。');return}
  $('transport-panel').open=true;
  const [x,y]=bd.focus;
  if(focusArea)focusArea(5,x,y);
  view.camera=new Camera({position:{longitude:x-.0094,latitude:y-.0090,z:900,spatialReference:{wkid:4326}},heading:47,tilt:57});
  if(focusEarth)focusEarth(x,y);enable('bridge',true);
}
$('bridge-focus').onclick=goBridge;
view.on('click',async(e)=>{
 const ids=['rail','ports','bridge'];const targeted=ids.flatMap(k=>active.get(k)?layersByKey.get(k)?.layers||[]:[]);
 const seq=++clickSeq;pick.textContent='';
 if(!targeted.length)return;
 try{const res=await view.hitTest(e,{include:targeted});if(seq!==clickSeq)return;
 const g=res.results.find(v=>v.type==='graphic')?.graphic;
 if(g){const a=g.attributes||{};pick.textContent=[clean(a.name||a.station||a.STATIONNAME||a.label||a.LINE_NAME),clean(a.network||a.system||a.type)].filter(Boolean).join('｜')||g.layer?.title||''}}
 catch(e){}
});
window.twTransport={active,layersByKey,enable,goBridge};
if(new URLSearchParams(location.search).get('bridge')==='danjiang')goBridge();
},()=>message('交通圖層元件尚未載入。'));
};
