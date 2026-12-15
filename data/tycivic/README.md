# 原 A21 桃園圖層 · 交通與人文地標

本圖層使用既有 A21 的 Three.js、道路和地形，未另建地圖。只有載入桃園縣市時讀取；可與其他縣市複選。原縣市街道、交通、底圖與停車不改。原來的 Google 3D 按鈕只把授權顯示切到相同座標，不擷取或再發布 Google 網格、圖磚或照片。

| 定位值（`?county=ty&detail3d=1&tycivic=…`） | 公開圖資、模型範圍 |
|---|---|
| `t1` 桃園機場第一航廈 | 121.237700、25.081200。沿用原 A21 第一航廈曲屋面、外部玻璃及公開落客景觀，並非新放一組航廈。交通部 [2013 工程年鑑](https://www.motc.gov.tw/uploaddowndoc?file=yearbook%2F102%2F102YB10%2F102YB100903.pdf&filedisplay=102YB100903.pdf&flag=doc) 和 [帷幕承攬商](https://www.ichuan.com.tw/en/album_info?id=20) 作外觀參考，僅公共外部；沒有新增空側／室內、作業或通行內容。OSM w9847873 作比對。 |
| `shrine` 桃園忠烈祠暨神社文化園區 | 121.325200、25.006150。[桃園市民政局館舍與園區圖](https://cab.tycg.gov.tw/cp.aspx?n=21311)、[國家文資網](https://nchdb.boch.gov.tw/assets/overview/monument/20110513000001)。OSM w254610000、w254610003、w1212705352、w254610005、w254610002、w254609987 和現有停車 w254610008；沿坡分層，木柱、灰綠屋面、石燈籠和留存的第五鳥居。已移除的四座鳥居不復建。 |
| `tea` 大溪老茶廠 | 121.328250、24.830680。[台灣農林](https://www.ttch.com.tw/zh/tea/content/ff8080816759635d0167598e6bb1001a) 及 [官方園區照片](https://www.daxitea.com/tw/index.php)，OSM w416631739、w416631738、w416631740、停車 w632806396。白灰牆、青灰窗框，配合已知步行位置；未確認的漆號或大面積內部不建。 |
| `church` 基國派老教堂 | 121.347625、24.840105。[內政部宗教文化地圖](https://taiwangods.moi.gov.tw/Religious_Culture/html/cultural/3_0011.aspx?i=101)、[文化部記憶庫](https://tcmb.culture.tw/zh-tw/detail?id=20040830000005&indexCode=BOCH_CountryCulture_12)。只精化歷史老教堂 w314845361，保留附近三民教會 w314845362，設有砌石、曲弧山牆、鑰匙孔入口與石基；外觀尺寸推估。 |
| `art` 桃園展演中心 | 121.298750、25.017420。[場館官方](https://www.afmc.gov.tw/Center_Art_Center)、[桃園文化局](https://culture.tycg.gov.tw/News_Content.aspx?Create=1&n=11168&s=1438892)，OSM w304360932。銀灰帶狀鋁板、格狀玻璃及角折紅入口；不以真雙螺旋取代原屋頂。東側圖書館、商場與原停車圖層不覆蓋，地下停車不顯示為地上停車。 |
| `park` 1895乙未保台紀念公園 | 121.204440、24.949490。[桃園客家局](https://www.hakka.tycg.gov.tw/cp.aspx?n=15947)、[建築師刊載的設計與照片](https://www.twarchitect.org.tw/works/1895乙未保台紀念公園/)。OSM w1006927896、w1006927903 的圓弧擬合中心線約 81 m 直徑，非竣工尺寸。原設計資料稱復馬路，本圖道路 w394517729 標為育達路二段，仍由環下穿越。橋面、玻璃欄杆、半月鏡池和紀念牆各自表現；跨道路段不設柱。保留地上已知電梯和通行線索，不編造地下車道。 |
| `library` 龍潭圖書館暨鄧雨賢台灣音樂紀念館 | 121.221930、24.871660。[桃園工務局說明與多幅現場圖](https://pwb.tycg.gov.tw/News_Content.aspx?n=5035&s=799470)、[館方](https://ltlib.typl.gov.tw/intro/about.aspx)。沿用 OSM w782268939 複合輪廓，按館舍公開照片分高低屋面，保留 A 棟圖書館及東側紀念館、B 棟較低的展演量體；不是新造另一棟鄧雨賢館。 |

模型外牆、顏色與高度都以外觀比對為目的，不代表測量、停車格清冊、結構、通行淨空或精確工料。現有通行動線/平面只使用公開資料；模型地基延伸或貼至當前顯示高程，資料不足時顯示等待而不是放置浮空建物。OpenStreetMap © contributors，原始圖資 ODbL。未重發官方照片。

[桃園市工務局乙未之環工程資料](https://pwb.tycg.gov.tw/News_Content.aspx?n=5039&s=608723&sms=10495) 記載停車場位於公園下方；本次不新增同址地面停車格，環下保留原圖道路。
