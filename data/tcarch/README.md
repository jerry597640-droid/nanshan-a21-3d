# 臺中｜現代建築與宗教地標

同一張南山 A21 的臺中市圖層。開啟「臺中｜現代建築與宗教地標」後選擇地點。可直接用原網頁的查詢字串 `?county=tc&detail3d=1&tcarch=asia|luce|nlpi|grace|ibs`（擇一）。在近景以 Three.js 重建外觀，保留臺中 29 區原有建築、道路、停車及公共設施圖資。只替換相同外框，不替換相鄰地標；遠景保留原圖層。底座根據當時顯示的地形取樣，無有效地形時不畫精模。**不是竣工測繪、結構模型、道路導航或室內圖。**

| 選擇 | 位置及開放輪廓 | 有資料支持的特徵與 Three.js 近似 |
|---|---|---|
| 亞洲大學附屬現代美術館 `asia` | 霧峰柳豐路 500 號；[OSM #263473925](https://www.openstreetmap.org/way/263473925) | [館方建築特色](https://asiamodern.asia.edu.tw/p/412-1005-193.php?Lang=zh-tw)：安藤忠雄三層錯位三角環、露天三角中庭、清水混凝土、帷幕玻璃與 V 形鋼架。平台偏移、色票、約 15.6m 高及部件尺寸為模型近似。 |
| 東海路思義教堂 `luce` | 西屯臺灣大道四段 1727 號；[OSM #227101621](https://www.openstreetmap.org/way/227101621) | [國定古蹟登錄](https://nchdb.boch.gov.tw/city/TC/assets/overview/monument/20190515000003/)及[東海大學館藏第 44 頁](https://dcollection.lib.thu.edu.tw/wp-content/uploads/2025/07/%E6%A2%81%E7%A2%A7%E5%B3%AF%E6%95%99%E6%8E%88%E8%91%97%E4%BD%9C-%E8%B2%9D%E8%81%BF%E9%8A%98%E8%88%87%E6%9D%B1%E6%B5%B7%E5%A4%A7%E5%AD%B8%E9%AD%AF%E6%96%AF%E7%B4%80%E5%BF%B5%E6%95%99%E5%A0%82%E7%9A%84%E6%95%85%E4%BA%8B.pdf#page=44)：四片分離的薄殼、高低約 19.2／17.15 m、一線天及黃色菱形琉璃；殼面、瓦片與端窗為視覺近似。 |
| 畢律斯鐘樓 `bell` | [OSM #3714871469 點位](https://www.openstreetmap.org/node/3714871469) | [臺中市文化資產處](https://www.tchac.taichung.gov.tw/building?pid=170&uid=33)：另列市定古蹟，不併作教堂本體。兩片黃色面磚牆及銅鐘；4.1 m 模型採 OSM，尺寸出處互有差異。 |
| 國立公共資訊圖書館 `nlpi` | 南區五權南路 100 號總館；[OSM #240137757](https://www.openstreetmap.org/way/240137757) | [總館介紹](https://www.nlpi.edu.tw/StaticPage/main-floors)及[館方設計理念](https://www.nlpi.edu.tw/StaticPage/introduction-space)：L 型開向廣場、地上 5 層／地下 2 層、暖白馬賽克及水平玻璃窗帶，以變化曲線呈現立面，未建地下或館內。約 22 m 為模型值。 |
| 救恩之光教會 `grace` | 北區進化路 428 號；[OSM #547395775](https://www.openstreetmap.org/way/547395775) | [廖偉立／立建築師事務所](https://ambi.com.tw/project/10)：厚實轉折清水模基座與頂層鈦鋅板方舟，刻意不封閉所有地面層。外牆分割與約 18.8 m 屋頂為推估。 |
| IBS 菩薩寺 `ibs` | 大里永隆路 147 號；[OSM #3998483347 點位](https://www.openstreetmap.org/node/3998483347)與[臺中市建物 GIS 114 版](https://data.gov.tw/dataset/158889) B0001 ID 125515 的相鄰主量體 | [寺方](https://www.ibs.tw/Home.aspx?LnType=zh-tw)、[臺中市影視協拍](https://filmtaichung.org.tw/scenesContent/399)、[市府建築介紹](https://www.taichung.gov.tw/media/271341/59214375171.pdf#page=42)：江文淵／半畝塘的清水混凝土、出簷、淺色上層與植栽。以靠近 OSM 地標的主面域保留周邊各棟，不把其他相鄰街屋或維摩舍認作寺院。地籍、深度及約 10 m 高為近似。 |

## 道路、停車與地圖來源

- 亞大沿用柳豐路、校園步道及 OSM 的兩塊地面停車輪廓 #[1150899720](https://www.openstreetmap.org/way/1150899720)、#[677202122](https://www.openstreetmap.org/way/677202122)；[館方交通說明](https://asiamodern.asia.edu.tw/p/412-1005-198.php?Lang=zh-tw)確認對外收費停車，車道／車位不另外重畫。
- 國資圖[館方交通](https://tour.nlpi.edu.tw/index.php?inter=traffic)將地下車道設在復興園路側；定位指向臨路範圍，與[OSM 地面場](https://www.openstreetmap.org/way/1382479469)區分。
- 東海校園道路、步道與停車維持原圖，不指示訪客可用。救恩堂進化路 [OSM #635466545](https://www.openstreetmap.org/way/635466545)及大里東榮路 [OSM #386169451](https://www.openstreetmap.org/way/386169451)僅作周邊地面停車定位，非教會、寺方專屬。
- 建築／道路基底：© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，ODbL，Geofabrik 台灣資料（2026-12-14）。地形依原 A21 公共 DEM，粗地形時精度有限。材質、色澤比對參考上述公開文字與照片，未搬用照片貼圖。Google 3D 按鈕使用原地圖授權即時對照（需使用者自有設定及圖磚覆蓋），不擷取、不替代模型資料。
