# 臺中｜草悟道與七期地標

使用原 A21 地圖的「臺中｜草悟道與七期建築」，不新增網站。臺中市圖層勾選後可直接開啟：

- [國泰層峰](../../?county=tc&detail3d=1&tcplaces=cathay)
- [台中之鑽（設計外觀，未確認啟用）](../../?county=tc&detail3d=1&tcplaces=diamond)
- [勤美誠品綠園道](../../?county=tc&detail3d=1&tcplaces=eslite)
- [勤美之森住宅](../../?county=tc&detail3d=1&tcplaces=cmp)
- [忠泰老佛爺](../../?county=tc&detail3d=1&tcplaces=jut)

另可前往 [PARK2 草悟廣場](../../?county=tc&detail3d=1&tcplaces=park2)與[勤美洲際酒店](../../?county=tc&detail3d=1&tcplaces=hotel)。兩者皆與勤美誠品、勤美之森住宅分開，只提供現有圖資定位，不偽造地下空間。臺中國際會展中心一期沿用[水湳現有模型](../../?county=tc&detail3d=1&taiwantower=expo)，沒有疊一棟。豐蒔使用[原單獨住宅專題模型](../../?county=tc&detail3d=1&tcres=belle)，也不另建。

| 項目 | 權威參考與模型處理 |
|---|---|
| 國泰層峰 | [建商](https://www.cathay-red.com.tw/tw/About/CasesDetail/6)、[建築師](https://www.cylee.com/project/Taichung-Cathay-Housing)：惠中路一段168號與市政北二路，地上32層／111.44 m。石材、立柱、錯層綠化露臺及屋頂收分為外觀近似。使用 OSM [way 853837242](https://www.openstreetmap.org/way/853837242) 替換同一現有七期殼體，非同名的浩瀚中港層峰。 |
| 台中之鑽 | [臺中市政府](https://www.taichung.gov.tw/8868/8872/9962/1113246/)、[建築師](https://www.ysl-architecture.com.tw/portfolio/%E5%8F%B0%E4%B8%AD%E9%8A%80%E8%A1%8C%E7%B8%BD%E9%83%A8%E5%A4%A7%E6%A8%93/)及[基礎工程承包商](https://www.tungfeng.com.tw/zh_TW/project-details/1750151820001)：西屯市政路、河南路口的臺中商銀企業總部，公布規劃38層／225 m。採 OSM [way 1529973208](https://www.openstreetmap.org/way/1529973208) 的公開外廓；其 36 層／182 m 標註與市府設計高度不同，不能當成同一量測。以設計資料近似兩翼玻璃、鏤空與懸挑盒體，不重建室內，竣工實測、使用執照與營運尚未確認。 |
| 勤美誠品綠園道 | [勤美集團](https://www.cmp.com.tw/cht/business/lifestyle)確認植生牆及外部自然採光，地址公益路68號。OSM [way 238733789](https://www.openstreetmap.org/way/238733789) 繼續使用，替換既有科博館片區同址簡模；綠牆植栽、玻璃分格及立體停車窗帶為示意，不重建店家室內。既有 [OSM 停車通道](https://www.openstreetmap.org/way/456617668) 短段與上層外框相交，模型僅讓地面裙房略退保留穿接，不畫坡度或視為實測門洞。 |
| 勤美之森 | [璞真建設](https://www.pj.com.tw/tw/projects/%E5%8B%A4%E7%BE%8E%E4%B9%8B%E6%A3%AE)與[大陸工程](https://www.continental-engineering.com/zh/projects/%E5%8B%A4%E7%BE%8E%E4%B9%8B%E6%A3%AE/)確認住宅分為35／32層、另有旅館。兩個住宅外框 [954141800](https://www.openstreetmap.org/way/954141800)、[1104040875](https://www.openstreetmap.org/way/1104040875) 不與酒店 [954141801](https://www.openstreetmap.org/way/954141801) 重疊。OSM 兩面皆註記35層；本模型依建商已確認的35／32層配置，較大北翼對應35層及高度以樓層換算，屬外觀推估。酒店、美術館、教堂不納入這兩棟住宅。 |
| 忠泰老佛爺 | [忠泰建設](https://www.jut.com.tw/project/%E8%80%81%E4%BD%9B%E7%88%BA/)與[完工外觀工程案例](https://www.gfc.com.tw/achievement/61)：臺灣大道二段、館前路交界；34層為專案最高樓層。查核[市府報備資料原檔](https://data.gov.tw/dataset/105739)「113-00093／忠泰老佛爺／北區」；建商網站分類和市府行政區不一致，以市府為準。兩翼分用 OSM [1086326095](https://www.openstreetmap.org/way/1086326095)、[1086326096](https://www.openstreetmap.org/way/1086326096)，第二翼沿用 OSM 30層。外牆呈灰米白、深窗、水平飾帶；翼別高度與模型造型為近似，不當成現況測繪。 |

[市府報備原檔](https://data.gov.tw/dataset/105739)亦核對國泰層峰108-01127、勤美之森112-01471。報備編號不替代原使用執照圖面。外牆參照業主、營造與建築師公開圖文，以 Three.js 重新描繪，不收錄圖片或繪圖來源的原始模型。

## 周邊與停車

沿用[臺中市29區的公共輪廓、道路、路側設施及停車層](../tccity/README.md)，保留七期、科博館、草悟道與市民廣場。PARK2 位在英才路534號，是公共開放空間，不等於公益路68號勤美誠品。市府路外停車 [84195](https://data.gov.tw/dataset/84195) 提供分開定位：勤美誠品地下及立體 #872、PARK2草悟廣場地下 #1253、博館二街 #702、市政北一路 #874、朝富路213號 #1348。這些是公示場站／地址點，非私人車道、實測出入口或即時車位。草悟道地下場另可參照[市府公有路外停車總表](https://tcparking.taichung.gov.tw/ParkWeb/FileHandler.ashx?fileid=51178)。住宅住戶車道不做推測。

地標輪廓取自 [© OpenStreetMap 貢獻者](https://www.openstreetmap.org/copyright)／[Geofabrik Taiwan 2026-12-14](https://download.geofabrik.de/asia/taiwan/taiwan-261214.osm.pbf)，ODbL；市府資料依政府資料開放授權。可靠地形尚未讀到時，不把模型放到零高程。原圖的「Google 3D 對照」使用 Map Tiles API 授權即時檢視及使用者自己的金鑰，未複製 Google 幾何、影像或貼圖。
