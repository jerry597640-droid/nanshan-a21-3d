# A21 臺北東側｜信義、南港十處地標

原 A21 地圖，臺北市「東側」區域內的近景模組。沒有新增地圖伺服器或重複信義／大巨蛋模型。通用參數：`?county=tpe&detail3d=1&tpeastland=tmc`。沒有指定縣市時，從專題參數自動選臺北東側；手動勾選其他區域才會載入其他區。以選單切換，下列參數也可直接進入。

| 參數 | 位置 | 建置方式 |
|---|---|---|
| `one` | 台北101 | 直接使用信義的 `xy-101` |
| `tao` | 陶朱隱園 | 直接使用原址雙螺旋近景 `xy-taozhu` |
| `tmc` | 臺北流行音樂中心 | 新建北基地表演廳、南基地文化館及產業區；`hallm`、`culture`、`industry` 可各自定位 |
| `fubon` | 富邦美術館 | 信義 `xy-museum`；雙展館、白色鋼頂與紅色吊臂，不是辦公塔全棟 |
| `nanshan` | 臺北南山廣場 | 信義 `xy-ns`，保留收斜上段；A20 與 A21 分開 |
| `dome` | 台北大巨蛋 | 原大巨蛋 `stadium`（`dome-main`） |
| `le` | 砳建築 | 南港重陽路479號；主塔與相鄰低量體外框分開，曲面、玻璃豎桿及西向模組化植栽 |
| `sky` | 台北天空塔 | 信義 `xy-sky`，保留既有玻璃、斜切與屋冠；不表示目前營業狀態 |
| `gc` | 廣慈博愛園區 | 行政中心 A、社福大樓 B、社宅 C／D／E；`gcA`、`gcB`、`gcC`、`gcDE` 可分別選擇 |
| `sys` | 國父紀念館 | 原大巨蛋專題 `hall`（`sys-hall`） |

## 資料、外框與可視細節

- 臺北流行音樂中心：[營運方空間導覽](https://www.tmc.taipei/tw/venue-guide)、[設計單位提供的建築師期刊資料](https://www.twarchitect.org.tw/works/%E8%87%BA%E5%8C%97%E6%B5%81%E8%A1%8C%E9%9F%B3%E6%A8%82%E4%B8%AD%E5%BF%83/)。設計高度表演廳 35.5 m、文化館 46.7 m、產業區 30 m，是參考，不是竣工實測。主體用原創的折板、方盒、玻璃及廣場層；文化館圖資的長外框涵蓋低層公共平台，方盒是位於同框內的獨立較高部分。公開建物外框 #558011738、#1021360169、#1021360172、#1021360170。
- 砳建築：[Aedas 60 公尺設計描述](https://www.aedas.com/en/news/le-architecture-wins-ctbuh-award-of-excellence/)、[設計者的作品資料](https://www.aedas.com/sc/project/le-architecture/)。使用 #705366780 主量體及 #705366781 相鄰低量體；相鄰低量體不宣稱用途或實測高度。
- 廣慈：[都發局公共服務說明](https://english.udd.gov.taipei/News_Content.aspx?n=DD9CEC17A97FBC64&s=DB35B0AA7F572D35&sms=72544237BBE4C5F6)、[建築師 A／B 規劃與石材／丁掛磚／帷幕](https://www.twarchitect.org.tw/works/%E5%BB%A3%E6%85%88%E5%8D%9A%E6%84%9B%E5%9C%92%E5%8D%80%E8%A1%8C%E6%94%BF%E5%A4%A7%E6%A8%93%E5%8F%8A%E7%A4%BE%E7%A6%8F%E5%A4%A7%E6%A8%93a%E3%80%81b%E5%9F%BA%E5%9C%B0/)、[住宅中心公開全區圖（PDF 第5頁）](https://rent.thurc.org.taipei/documents/guangci_d_e/%E5%BB%A3%E6%85%882%E5%8D%80%E7%A4%BE%E5%AE%85%E4%BD%8F%E6%88%B6%E6%89%8B%E5%86%8A%28112.06%29.pdf#page=5)。行政中心一棟 #1067738131；B 以 #1024315179、#1024314196、#1024314195、#1067738250 的相鄰外框合併並保留中央開口；C #1024315180 共用基座內放置兩塔，D #1024315183/#991024390 與 E #1024315182/#1024315181 各兩塔。A／B 13／8 層及 C／D／E 樓層與分棟查手冊及交通部規劃，模型高度、屋頂細部分割及窗位為推估，不能混同現場測量。 
- 以上 OSM 形狀擷取 Geofabrik 臺灣 2026-12-14 快照；© [OpenStreetMap contributors](https://www.openstreetmap.org/copyright)，輪廓資料 ODbL。附帶模型以公開尺寸、文字及配置原創，不從圖片取樣材質，不含 Google 地圖圖塊、網格或攝影相片。

## 道路、停車、地形

- 保留原 A21 道路、景觀、公車與周邊量體。市民大道八段、南港路二段、忠孝東路七段及福德街、大道路、重陽路沒有重畫或覆蓋既有道路。13 個外框逐一與 OSM 平面車路線及地面停車區檢查；無有效交集，互相無重疊。道路緩衝／實際車道、導航及限制不在精準驗證範圍。
- `tmcPark`：北流官方 [交通資訊](https://www.tmc.taipei/tw/venue-transportation) 與 OSM 節點 #13698093987 近似定位地下入口。 `gcPark`：廣慈 A 行政中心地下停車入口參考 #11351211694。不是車位或營運狀態。 `r01`：以 [捷運局](https://www.dorts.gov.taipei/cp.aspx?n=0ac527d5fc9e596a&s=FF0FF59E0012F61C) 與 OSM #14134499628 定位；不建地下站體、不增建導向道路。
- 只有近距離及有可辨認地形表面時，才在同一 Three.js scene 畫新模型、釋放舊量體顯示並移除精模。圖台地形是視覺地形非工程高程。只對載入後同址且重疊度高的公開背景輪廓或實例做可逆去重；沒有外框依據的路口、路上設施與其他地址保持原狀。
- Google 按鈕僅開啟 A21 已有官方即時 3D 對照；依使用者的 Google Maps Platform 設定及覆蓋決定可用性。此專題不下載、不複用 Google Earth 紋理／模型，也不使用附件程式。

### 南港砳建築｜七張街景補模

只重畫既有 `le` 與 `leSide` 的近景外殼，地號對位沿用現有 OSM 建物輪廓 `705366780`、`705366781`。改成逐段獨立的立向銀白鋁肋、退入端部的深色窗帶與開放露台視覺、較低兩層玻璃拱殼，並在主樓西側表現植栽。依使用者提供的七種實景視角和 [Aedas 外觀說明](https://www.aedas.com/en/news/le-architecture-wins-best-international-office-architecture-and-is-on-ettoday/) 估繪；主樓約 60 m 依 [Aedas 設計說明](https://www.aedas.com/en/news/le-architecture-wins-ctbuh-award-of-excellence/)，附樓約 8.1 m 是圖台模型取值。肋距、窗格與露台深度非測繪成果。沒有重發參考影像或擷取圖磚。原地形、道路、交通、停車及同址替換規則不變。
