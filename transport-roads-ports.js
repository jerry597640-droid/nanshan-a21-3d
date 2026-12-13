/* Public port location facts from the links below. These are representative
 * points, not boundaries, facility footprints, navigable routes, or charts.
 * Road data are streamed from Esri (not copied into this repository). */
(() => {
  const TWPORT = 'https://www.twport.com.tw/zh-tw/business/PortInfo?a=';
  const KINMEN = 'https://harbor.kinmen.gov.tw/cp.aspx?Create=1&n=3123F82CF85F354C';
  const MATSU = 'https://www.motcmpb.gov.tw/Information/Detail/82f6a5bd-e4a1-4e95-bd82-7986983ee1e2?NodeId=483&SiteId=1';
  const intl = '國際商港', domestic = '國內商港';
  const dms = ([d,m,s=0]) => +(d+m/60+s/3600).toFixed(7);
  const data = [
    ['基隆港',intl,[121,44,22.5],[25,9,26.5],TWPORT+'311','臺灣港務公司代表座標'],
    ['臺北港',intl,[121,21,29],[25,9,49],TWPORT+'521','臺灣港務公司代表座標'],
    ['蘇澳港',intl,[121,52,24],[24,35,46],TWPORT+'524','臺灣港務公司代表座標'],
    ['臺中港',intl,[120,31,1],[24,17,24],TWPORT+'317','臺灣港務公司代表座標'],
    ['安平港',intl,[120,9,54],[22,58,9],TWPORT+'527','臺灣港務公司代表座標'],
    ['高雄港・第一港口',intl,[120,15,25],[22,37,1],TWPORT+'512','臺灣港務公司第一港口代表座標'],
    ['高雄港・第二港口',intl,[120,18,26],[22,33,21],TWPORT+'512','臺灣港務公司第二港口代表座標'],
    ['花蓮港',intl,[121,37,35],[23,59,11],TWPORT+'518','臺灣港務公司代表座標'],
    ['布袋港',domestic,[120,7],[23,22],TWPORT+'530','官方公佈到分，僅為概略點'],
    ['澎湖港・馬公碼頭區',domestic,[119,33,6],[23,33,42],TWPORT+'535','臺灣港務公司公布港口位置'],
    ['金門港・料羅港區',domestic,[118,25,30],[24,24,36],KINMEN,'金門縣港務處公布港口位置'],
    ['金門港・水頭港區',domestic,[118,17,7],[24,25,22],KINMEN,'金門縣港務處公布港口位置'],
    ['馬祖港・南竿福澳',domestic,[119,56,25.30],[26,9,47.10],MATSU,'以交通部航港局公布之福澳港口航標代表港區，非碼頭中心']
  ];
  window.twRoadPortData = {
    roadUrl:'./transport-road-style.json',
    roadType:'VectorTileLayer',
    fallbackRoadUrl:'https://services.arcgisonline.com/arcgis/rest/services/Reference/World_Transportation/MapServer',
    fallbackRoadType:'TileLayer',
    roadAttribution:'Esri、TomTom、Garmin、FAO、NOAA、USGS、© OpenStreetMap contributors 與 GIS 使用者社群（依服務標示）',
    roadLegend:[
      {color:'#ffbe69',label:'高速／快速道路'},
      {color:'#fff4bb',label:'主要道路'},
      {color:'#d0dce6',label:'一般道路（放大顯示）'},
      {color:'#badffa',label:'隧道路段（平面路線參考）'}
    ],
    ports:{type:'FeatureCollection',features:data.map(([name,type,lon,lat,source,note]) => ({
      type:'Feature',geometry:{type:'Point',coordinates:[dms(lon),dms(lat)]},
      properties:{name,type,source,note}
    }))},
    sources:[
      {name:'道路：Esri World Basemap v2（僅 Road／Road tunnel）',url:'https://basemaps.arcgis.com/arcgis/rest/services/World_Basemap_v2/VectorTileServer'},
      {name:'港口：臺灣港務公司港群導覽',url:'https://www.twport.com.tw/zh-tw/business/Guide?a=110'},
      {name:'國際、國內商港分類：交通部交通年鑑',url:'https://www.motc.gov.tw/ch/app/yearbook/doc?detailNo=2&id=21&module=directory&serno=13265&type=s&year=113#page=21'},
      {name:'金門港區位置：金門縣港務處',url:KINMEN},
      {name:'福澳港航標：交通部航港局',url:MATSU}
    ]
  };
})();
