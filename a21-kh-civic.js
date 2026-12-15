/* 原 A21 高雄公共建築｜公開輪廓與手工參數建模，非工程竣工模型。
 * © OpenStreetMap contributors. No Google model, imagery or material copies. */
(()=>{
'use strict';
const openData={"station":[[[120.2993302,22.6398645],[120.3005788,22.6397271],[120.3007183,22.6397023],[120.3011823,22.6396033],[120.3014721,22.639562],[120.301641,22.6395578],[120.3018759,22.6395846],[120.3019436,22.6395842],[120.3020105,22.6395748],[120.3020753,22.6395566],[120.3021365,22.6395301],[120.302193,22.6394957],[120.3022435,22.6394541],[120.302286,22.6394055],[120.3023402,22.6393153],[120.3023696,22.6392158],[120.3023725,22.6391126],[120.3023487,22.6390118],[120.3022978,22.6389123],[120.3022654,22.6388879],[120.3022435,22.6388853],[120.3022269,22.6386863],[120.3022719,22.6386721],[120.3022753,22.6385983],[120.3022633,22.6385549],[120.3022359,22.6385023],[120.302165,22.6384057],[120.3020751,22.6383238],[120.3019312,22.6382312],[120.3019052,22.6381925],[120.3018948,22.6381481],[120.301901,22.638103],[120.3019233,22.6380624],[120.301959,22.638031],[120.302004,22.6380125],[120.3020531,22.6380089],[120.3021007,22.6380207],[120.3021413,22.6380466],[120.3021701,22.6380834],[120.302184,22.6381271],[120.3021786,22.6382274],[120.3021862,22.6382819],[120.3022037,22.6383344],[120.3022308,22.6383834],[120.3022664,22.6384273],[120.3023097,22.6384651],[120.3023591,22.6384958],[120.3024192,22.6385185],[120.302483,22.6385295],[120.302548,22.6385286],[120.3026114,22.6385157],[120.3026707,22.6384913],[120.3027236,22.6384565],[120.3027678,22.6384127],[120.3028058,22.6383619],[120.3028355,22.6383064],[120.3028576,22.6382481],[120.3028717,22.6381876],[120.3028777,22.638126],[120.3028718,22.6380233],[120.3028886,22.6379849],[120.3029215,22.6379568],[120.3029641,22.6379441],[120.3030086,22.6379493],[120.3030465,22.6379714],[120.3030708,22.6380062],[120.3030768,22.6380472],[120.3030634,22.6380867],[120.303001,22.638149],[120.3029746,22.6381851],[120.302942,22.6382665],[120.3029384,22.6383533],[120.3029643,22.6384367],[120.3030082,22.6385077],[120.303042,22.6385366],[120.3030767,22.6385478],[120.3031172,22.63855],[120.30318,22.6385352],[120.3032518,22.6385071],[120.3032921,22.6385215],[120.3033048,22.6385465],[120.303308,22.6385721],[120.3032801,22.6386228],[120.3032589,22.6386335],[120.3032243,22.6386319],[120.3031722,22.6386106],[120.3031405,22.6386056],[120.3030923,22.6386009],[120.3030516,22.6386102],[120.3028386,22.6387814],[120.3027983,22.638826],[120.3027581,22.6388916],[120.3027395,22.6389574],[120.3027565,22.6391275],[120.3027741,22.6391856],[120.3027995,22.6392302],[120.3028714,22.6393178],[120.3029713,22.639388],[120.3030196,22.6394115],[120.3030746,22.6394226],[120.3032221,22.63943],[120.3058006,22.6394036],[120.3057808,22.639464],[120.303415,22.6398256],[120.3033447,22.6398423],[120.303277,22.6398665],[120.3032129,22.6398979],[120.3031532,22.639936],[120.3030987,22.6399803],[120.3030503,22.6400302],[120.3029758,22.6401404],[120.3029322,22.6402599],[120.3029195,22.6403855],[120.3029385,22.6405104],[120.302988,22.6406279],[120.3030235,22.6406819],[120.3030718,22.6407312],[120.3030922,22.6407622],[120.303104,22.6407963],[120.3031053,22.6408321],[120.303096,22.6408669],[120.3030768,22.640898],[120.3030491,22.6409231],[120.3030151,22.6409403],[120.3029773,22.6409483],[120.3029385,22.6409465],[120.3029018,22.640935],[120.3028698,22.6409147],[120.302845,22.6408872],[120.3028293,22.6408545],[120.3028238,22.6408191],[120.302829,22.6407836],[120.3028626,22.6407014],[120.3028708,22.6406493],[120.3028707,22.6405968],[120.3028621,22.6405448],[120.3028453,22.6404945],[120.3028207,22.6404471],[120.3027888,22.6404036],[120.3027502,22.6403649],[120.3027059,22.6403319],[120.3026567,22.6403055],[120.302592,22.6402851],[120.3025249,22.640273],[120.3024566,22.6402694],[120.3023884,22.6402743],[120.3023216,22.6402878],[120.3022574,22.6403094],[120.302197,22.640339],[120.3021414,22.6403757],[120.3020918,22.6404191],[120.302049,22.6404684],[120.302026,22.6404848],[120.3019979,22.6404924],[120.3019686,22.6404906],[120.3019417,22.6404798],[120.3019205,22.640461],[120.3019075,22.6404368],[120.3019043,22.6404099],[120.3019113,22.6403836],[120.3019276,22.640361],[120.3019512,22.640345],[120.3019794,22.6403374],[120.3020612,22.6403358],[120.3021122,22.6403237],[120.3021601,22.6403034],[120.3022032,22.6402754],[120.3022402,22.6402408],[120.3022698,22.6402006],[120.3023059,22.6401109],[120.3023103,22.6400184],[120.3022839,22.6399311],[120.3022285,22.6398562],[120.3021917,22.639826],[120.3021046,22.6397839],[120.3020076,22.6397698],[120.3019585,22.6397738],[120.3019108,22.6397852],[120.3018657,22.6398035],[120.3017857,22.6398567],[120.3016696,22.6399109],[120.301545,22.6399452],[120.3014157,22.6399586],[120.3007129,22.6399524],[120.2993356,22.6399152]],[[120.3010189,22.6397918],[120.3010343,22.6398358],[120.3010509,22.6398534],[120.3011062,22.6398794],[120.3011643,22.6398887],[120.3011919,22.6398852],[120.3012391,22.6398589],[120.3012553,22.639838],[120.3012674,22.6397926],[120.3012547,22.6397473],[120.3012203,22.6397097],[120.3011967,22.6396959],[120.3011425,22.6396845],[120.3010884,22.6396959],[120.3010647,22.6397097],[120.3010301,22.6397468]],[[120.3016101,22.6397124],[120.3016128,22.6397285],[120.3016356,22.6397502],[120.3016731,22.6397601],[120.301704,22.6397601],[120.3017482,22.639752],[120.301769,22.6397396],[120.3017811,22.639726],[120.3017824,22.6397013],[120.3017744,22.6396734],[120.3017482,22.6396542],[120.301704,22.6396524],[120.3016343,22.6396815],[120.3016155,22.6396982]],[[120.3021144,22.6396889],[120.3021197,22.639726],[120.3021519,22.6397631],[120.3021814,22.63977],[120.3022103,22.6397687],[120.3022331,22.639757],[120.3022418,22.6397347],[120.3022344,22.6396883],[120.302222,22.6396672],[120.3022042,22.6396524],[120.3021834,22.6396443],[120.3021439,22.6396483],[120.3021217,22.6396678]],[[120.3023449,22.6387779],[120.3023527,22.6388006],[120.3023619,22.6388092],[120.3023864,22.6388167],[120.3024111,22.6388095],[120.3024211,22.6388002],[120.3024285,22.6387753],[120.3024173,22.6387516],[120.3023924,22.6387397],[120.302365,22.638745],[120.3023543,22.6387536]],[[120.3024724,22.6401496],[120.3024745,22.6401831],[120.3024832,22.6401998],[120.3024966,22.640219],[120.3025308,22.6402394],[120.3025945,22.6402623],[120.302679,22.6402672],[120.3027159,22.6402586],[120.3027521,22.6402419],[120.3027775,22.6402171],[120.302797,22.6401837],[120.302803,22.6401472],[120.3027963,22.640115],[120.3027635,22.6400636],[120.3027433,22.6400494],[120.3027024,22.6400345],[120.3026662,22.6400327],[120.3025791,22.6400525],[120.3025321,22.6400741],[120.3025053,22.6400939],[120.3024852,22.6401181]],[[120.3024872,22.6389348],[120.3025001,22.6389916],[120.3025386,22.6390356],[120.3025571,22.6390421],[120.3025961,22.6390384],[120.3026256,22.6390145],[120.3026344,22.6389794],[120.3026247,22.6389416],[120.3026029,22.6389083],[120.3025712,22.6388828],[120.3025525,22.6388737],[120.3025188,22.6388746],[120.3024945,22.6388965]],[[120.3026307,22.6395667],[120.3026622,22.6396007],[120.3026951,22.6396149],[120.3027205,22.6396186],[120.3027668,22.6396094],[120.3027903,22.6395939],[120.3028084,22.6395753],[120.3028104,22.6395499],[120.3027869,22.639514],[120.3027299,22.6394955],[120.3026964,22.6394967],[120.302674,22.6395026],[120.3026401,22.6395308],[120.3026314,22.6395468]],[[120.3029787,22.6396524],[120.3029975,22.6397081],[120.3030297,22.6397489],[120.3030723,22.6397755],[120.3031283,22.639784],[120.3031604,22.6397817],[120.3032087,22.6397631],[120.303245,22.6397418],[120.3032811,22.6396982],[120.3032972,22.6396846],[120.30332,22.6396771],[120.3033495,22.639679],[120.3033945,22.6397005],[120.3034213,22.6397062],[120.3034515,22.639705],[120.3034796,22.6396932],[120.3034944,22.6396802],[120.3035125,22.639648],[120.3035131,22.6396041],[120.303487,22.639562],[120.3034421,22.6395404],[120.3033877,22.6395465],[120.3033086,22.6395905],[120.3032597,22.6395942],[120.3032476,22.6395602],[120.3032171,22.6395351],[120.30314,22.6395165],[120.3030806,22.6395181],[120.3030404,22.6395329],[120.3029982,22.6395732],[120.3029854,22.6395998]],[[120.3036925,22.6396216],[120.3037061,22.6396684],[120.3037226,22.6396875],[120.3037439,22.6397019],[120.3037951,22.6397125],[120.3038536,22.6397023],[120.3039054,22.6396756],[120.3039244,22.6396547],[120.3039355,22.6396295],[120.3039377,22.6396023],[120.3039208,22.6395513],[120.3039003,22.6395294],[120.303874,22.6395135],[120.3038441,22.6395049],[120.3038127,22.6395043],[120.3037527,22.639525],[120.3037276,22.6395446],[120.3037085,22.6395693]]],"neiwei":[[[120.2821123,22.6566625],[120.2822202,22.6565579],[120.2823168,22.6566012],[120.2823798,22.6567992],[120.2824643,22.6569539],[120.2823557,22.6570789],[120.2824818,22.6571656],[120.2824308,22.6574799],[120.2825421,22.6575567],[120.2824724,22.6577064],[120.2826092,22.6577373],[120.2825676,22.6579143],[120.2827044,22.6580492],[120.2826159,22.6581136],[120.2827191,22.6581445],[120.2826507,22.6583104],[120.2827473,22.6583165],[120.2828425,22.6584601],[120.2827312,22.6584898],[120.2827138,22.6586173],[120.2825703,22.6585975],[120.2825569,22.6585715],[120.2825803,22.6584595],[120.2824972,22.6584329],[120.2825515,22.6582584],[120.2824824,22.6582683],[120.2824992,22.6581383],[120.2823825,22.6580857],[120.2824295,22.6578549],[120.2822927,22.6577708],[120.2823476,22.6576198],[120.282235,22.6575727],[120.282243,22.6574614],[120.2823369,22.6573995],[120.2822068,22.6572708],[120.2822645,22.6571421],[120.282184,22.6570839],[120.2822544,22.6570041],[120.2821257,22.6569119],[120.2822041,22.656751]]],"theatre":[[[120.3625394,22.6245645],[120.3632568,22.624442],[120.3633361,22.624838],[120.3626188,22.6249605]]],"gallery":[[[120.3635191,22.6245582],[120.3639086,22.6243537],[120.3641237,22.6247027],[120.3637342,22.6249072]]],"office":[[[120.362501,22.6243559],[120.3632196,22.6242346],[120.36330574,22.62418937],[120.36337251,22.62436066],[120.3632448,22.6243822],[120.3625301,22.6245029]]],"library":[[[120.36330574,22.62418937],[120.363949,22.6238516],[120.3640502,22.6240159],[120.3639594,22.6240635],[120.3634037,22.6243554],[120.36337251,22.62436066]]],"greenPlaza":[[[120.3625056,22.62459178],[120.36266449,22.62440527],[120.3634045,22.62418217],[120.36408953,22.62405913],[120.36422727,22.62422609],[120.36432217,22.62449061],[120.36424831,22.62465964],[120.36411628,22.62480513],[120.36365787,22.62502361],[120.36341845,22.62510832],[120.36261741,22.62509544]]],"supports":[[120.30307586,22.64081951],[120.30297672,22.63955568],[120.30552456,22.63946541],[120.30374008,22.63946541],[120.30284784,22.63838213],[120.3039681,22.63955568],[120.30195561,22.63820159],[120.30218362,22.63955568],[120.30129138,22.63973623],[120.30129138,22.63991677],[120.30039915,22.63991677],[120.30245129,22.63874323],[120.30245129,22.63856268],[120.30245129,22.63892377],[120.30089483,22.63991677],[120.30383922,22.63946541],[120.30495947,22.63955568],[120.30294698,22.63964596],[120.30205474,22.64036814],[120.30228276,22.63973623],[120.30228276,22.6388335],[120.30116251,22.63964596],[120.30139052,22.63991677],[120.30049828,22.63991677],[120.30433491,22.63964596],[120.30344267,22.63946541],[120.30255043,22.63856268],[120.30367069,22.63955568],[120.30277845,22.64027787],[120.30099397,22.63973623],[120.30099397,22.63991677],[120.30393836,22.63946541],[120.3023819,22.63901404],[120.30148966,22.63991677],[120.30059742,22.63991677],[120.30264957,22.64000705],[120.30376982,22.63973623],[120.30264957,22.63892377],[120.30287759,22.64045841],[120.30287759,22.63829186],[120.30198535,22.63973623],[120.30198535,22.64045841],[120.29997286,22.6398265],[120.30109311,22.63991677],[120.30403749,22.63946541],[120.30314526,22.63946541],[120.30314526,22.6398265],[120.30225302,22.6398265],[120.30225302,22.63964596],[120.30069656,22.63973623],[120.30069656,22.63991677],[120.30364094,22.63946541],[120.30274871,22.64000705],[120.30297672,22.63973623],[120.30297672,22.63811131],[120.30208448,22.63973623],[120.30208448,22.63829186],[120.30007199,22.6398265],[120.30119225,22.63991677],[120.30413663,22.63946541],[120.30324439,22.63946541],[120.30235216,22.64000705],[120.30347241,22.63973623],[120.30235216,22.63892377],[120.3007957,22.63991677],[120.30463232,22.63946541],[120.30486034,22.63955568],[120.30284784,22.64018759],[120.30307586,22.63991677],[120.30195561,22.63964596],[120.30017113,22.6398265],[120.30512801,22.63946541],[120.30423577,22.63946541],[120.30423577,22.63964596],[120.30473146,22.63946541],[120.30294698,22.63802104],[120.30522714,22.63946541],[120.30433491,22.63946541],[120.30255043,22.64000705]],"fun":[[120.36278076,22.62501452,12.93],[120.36303585,22.6249621,12.31],[120.36327879,22.62491217,11.18],[120.36348785,22.62483369,10.34],[120.3634412,22.62464801,10.34],[120.36338241,22.62446482,10.27],[120.36357325,22.62439009,10.27],[120.36378231,22.62431162,10.57],[120.36397922,22.62423565,10.57],[120.36406391,22.62441943,10.02],[120.36415594,22.62458395,10.02]],"neiroof":[[[120.2827312,22.6584898],[120.2827138,22.6586173],[120.2825703,22.6585975],[120.2825569,22.6585715],[120.28257602,22.65848001],[120.2827679,22.65848001]],[[120.2828425,22.6584601],[120.2827679,22.65848001],[120.28257602,22.65848001],[120.2825803,22.6584595],[120.2824972,22.6584329],[120.28252526,22.65834271],[120.28276468,22.65834271]],[[120.2826507,22.6583104],[120.2827473,22.6583165],[120.28276468,22.65834271],[120.28252526,22.65834271],[120.2825515,22.6582584],[120.2824824,22.6582683],[120.28249053,22.65820542],[120.28269398,22.65820542]],[[120.2826159,22.6581136],[120.2827191,22.6581445],[120.28269398,22.65820542],[120.28249053,22.65820542],[120.2824992,22.6581383],[120.2823825,22.6580857],[120.28238608,22.65806813],[120.28267839,22.65806813]],[[120.2827044,22.6580492],[120.28267839,22.65806813],[120.28238608,22.65806813],[120.28241404,22.65793083],[120.28258437,22.65793083]],[[120.2825676,22.6579143],[120.28258437,22.65793083],[120.28241404,22.65793083],[120.2824295,22.6578549],[120.28232969,22.65779354],[120.28259598,22.65779354]],[[120.2824724,22.6577064],[120.2826092,22.6577373],[120.28259598,22.65779354],[120.28232969,22.65779354],[120.2822927,22.6577708],[120.28233435,22.65765625],[120.28249575,22.65765625]],[[120.2825421,22.6575567],[120.28249575,22.65765625],[120.28233435,22.65765625],[120.2823476,22.6576198],[120.282235,22.6575727],[120.28223886,22.65751895],[120.2824874,22.65751895]],[[120.2824308,22.6574799],[120.2824874,22.65751895],[120.28223886,22.65751895],[120.282243,22.6574614],[120.2823369,22.6573995],[120.28231887,22.65738166],[120.28244674,22.65738166]],[[120.28244674,22.65738166],[120.28231887,22.65738166],[120.2822068,22.6572708],[120.28221865,22.65724437],[120.28246902,22.65724437]],[[120.2824818,22.6571656],[120.28246902,22.65724437],[120.28221865,22.65724437],[120.2822645,22.6571421],[120.28221605,22.65710707],[120.28239668,22.65710707]],[[120.2823557,22.6570789],[120.28239668,22.65710707],[120.28221605,22.65710707],[120.282184,22.6570839],[120.2822544,22.6570041],[120.28220649,22.65696978],[120.2824505,22.65696978]],[[120.2824643,22.6569539],[120.2824505,22.65696978],[120.28220649,22.65696978],[120.2821257,22.6569119],[120.28216439,22.65683249],[120.28239798,22.65683249]],[[120.2823798,22.6567992],[120.28239798,22.65683249],[120.28216439,22.65683249],[120.2822041,22.656751],[120.28214621,22.65669519],[120.28234671,22.65669519]],[[120.2822202,22.6565579],[120.2823168,22.6566012],[120.28234671,22.65669519],[120.28214621,22.65669519],[120.2821123,22.6566625]]]};
const atlas={
 station:['高雄車站・高雄綠之丘',[120.30260,22.63933],180,8,[.41,1.08],'綠屋頂、人行步道、雲朵天花與花瓣柱。臺鐵和捷運 R11 沿用原交通模型。'],
 canopy:['高雄車站・雲朵天棚',[120.30257,22.63935],108,4,[.12,1.08],'公眾區天棚、花瓣柱及階梯廣場。下沉深度壓縮作視覺展示，未繪製地下月台。'],
 r11:['高雄車站・高捷 R11',[120.30260,22.63921],95,4,[.36,1.07],'捷運紅線 R11，沿用原高雄捷運，不另外覆畫出口或列車。','kmr','R11'],
 old:['前廣場・舊高雄車站',[120.302516,22.638353],66,4,[.38,1.18],'前廣場歷史站房，沿用既有建物輪廓；此處不是新站的屋頂。'],
 neiwei:['內惟藝術中心',[120.282496,22.65761],132,4,[-1.1,1.13],'馬卡道路與兒童美術館之間，白色鋸齒帶狀量體，沿用美術館園區底圖。'],
 c21a:['內惟藝術中心・輕軌 C21A',[120.2828409,22.65497],64,2,[.48,.88],'為影響園區南側的輕軌站，並非藝術中心本體；沿用原高雄輕軌。','kmr','C21A'],
 artparking:['美術館立體停車場',[120.2827211,22.6555364],67,3,[.66,.9],'沿用原高雄市圖層與公開外框，無即時車位。'],
 dadong:['大東文化藝術中心',[120.3635772,22.624405],162,5,[.42,-1.21],'演藝廳、展覽館、行政管理棟與圖書館，清水混凝土與 X 形玻璃立面，11 座倒錐薄膜。'],
 o13:['大東文化藝術中心・捷運 O13 2 號出口',[120.3628142,22.6251996],65,3,[.27,-.97],'入口在大東園區西北角、光遠路側。橘線 O13 的原站體與出入口保留。','kmr','O13'],
 dadongparking:['大東文化藝術中心・地下停車入口',[120.362637,22.6242153],64,2,[-.7,.77],'地下停車入口在行政管理棟外側；不把落客區或卸貨區畫成停車場。'],
 kpmc:['高雄流行音樂中心・原高流園區',[120.2888,22.6179],260,3,[.58,1.03],'海音館、音浪塔與鯨魚堤岸沿用原高流近景，不複建。','kpmc','campus'],
 weiwuying:['衛武營・原精細場館',[120.3423926,22.6229169],224,11,[.6,1.06],'切換至原衛武營曲面屋頂與榕樹廣場。','weiwuying','all'],
 library:['高雄市立圖書館總館・原細模',[120.3017,22.6103],126,4,[.58,1.01],'切換至原圖的高市圖總館及空中花園。','khwaterfront','library'],
 expo:['高雄展覽館・原細模',[120.2974,22.6095],146,5,[.59,1.13],'切換至原圖的高雄展覽館白色海浪量體。','khwaterfront','expo'],
 lotus:['左營龍虎塔',[120.29245,22.68049],68,12,[-1.02,1.26],'切到龍虎雙塔、龍虎口和九曲橋。','khheritage','lotus'],
 consulate:['打狗英國領事館文化園區',[120.26699,22.61854],116,12,[-.29,1.10],'切到山上官邸、山下辦公室和登山古道。','khheritage','consulate'],
 guomao:['果貿社區',[120.28809,22.67034],208,15,[-.66,1.14],'切到 13 棟住宅與中央第 8、9 棟雙 C。','khheritage','guomao'],
};
const sourceLabel={station:'station',neiwei:'neiwei',theatre:'dadong',gallery:'dadong',office:'dadong',library:'dadong'};
const sourceId={station:14940189,neiwei:1111577600,theatre:204522557,gallery:204522559,office:204522558,library:204522558};
const name={station:'高雄車站・雲朵天棚及綠屋頂',neiwei:'內惟藝術中心・白色帶狀量體',theatre:'大東・演藝廳',gallery:'大東・展覽館',office:'大東・行政管理棟',library:'大東・藝術圖書館'};
const base={station:[120.30260,22.63933],neiwei:[120.28250,22.65764],dadong:[120.36354,22.62446]};
const PI=Math.PI,clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const average=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t));
const area=ring=>Math.abs(ring.reduce((sum,p,i)=>{const q=ring[(i+1)%ring.length];return sum+p[0]*q[1]-p[1]*q[0]},0)/2);
const bbox=r=>[Math.min(...r.map(p=>p[0])),Math.min(...r.map(p=>p[1])),Math.max(...r.map(p=>p[0])),Math.max(...r.map(p=>p[1]))];
const overlap=(a,b)=>a[0]<=b[2]&&a[2]>=b[0]&&a[1]<=b[3]&&a[3]>=b[1];
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const bol=(p,r)=>{let f=false;for(let i=0,j=r.length-1;i<r.length;j=i++){
 const [a,b]=r[i],[x,z]=r[j];if((b>p[1])!==(z>p[1])&&p[0]<a+(x-a)*(p[1]-b)/(z-b))f=!f;
}return f};
const segment=(p,a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=dx*dx+dz*dz;if(l<.0001)return dist(p,a);const f=clamp(((p[0]-a[0])*dx+(p[1]-a[1])*dz)/l,0,1);return dist(p,[a[0]+f*dx,a[1]+f*dz])};
const near=(p,r)=>Math.min(...r.map((a,i)=>segment(p,a,r[(i+1)%r.length])));
const K={
 white:[0xeef0eb,.19,.52],warm:[0xe3e5dc,.14,.56],cream:[0xdbddd3,.12,.69],glaze:[0x566c65,.33,.33],
 darker:[0x344541,.21,.63], roof:[0xebebe1,.18,.67],steel:[0xabaeaa,.37,.52],tight:[0xc8ccbf,.10,.67],
 paving:[0xdad9ce,.02,.96],rail:[0x8a9b97,.34,.56],shadow:[0x939e95,.15,.78],
 grass:[0x819a5e,0,.86],grass2:[0x96a96d,0,.9],foliage:[0x678458,0,.92],leaf:[0x4b7051,0,.94],
 bark:[0x756955,0,.9],stone:[0xaeb1a7,.01,.91],concrete:[0xbcbdb4,.02,.88],darkGlass:[0x4f6867,.27,.40],
 membrane:[0xedead5,.04,.77,.90],panel:[0xe0e5db,.12,.53],seal:[0x8a9791,.3,.53],slate:[0x58635b,.08,.84],
 glassRail:[0xa1bbb3,.19,.36,.57],pBlue:[0x28728c,.09,.68],line:[0xb3bdab,.08,.76],
};
function install(api,{go,grade,state,kmr,kpmc,transit}){
 if(!globalThis.A21CountyLayers?.ids.includes('kh'))return null;
 const {manager:m,Group,Mesh,MeshStandardMaterial,BufferGeometry,Float32BufferAttribute,Vector2,Raycaster,LineSegments,LineBasicMaterial}=api;
 const root=new Group();root.name='高雄公共建築｜原 A21 近景';m.scene.add(root);
 const world=q=>api.geoToWorld(...q),positions=Object.fromEntries(Object.entries(base).map(([k,p])=>[k,world(p)]));
 const local=(k,q)=>{const [x,z]=world(q),[a,b]=positions[k];return[x-a,z-b]};
 const ground=(x,z)=>{const f=grade(x,z);return f&&Number.isFinite(f.y)&&!f.key.endsWith(':flat')?f.y:NaN};
 const groundLocal=(k,x,z)=>ground(positions[k][0]+x,positions[k][1]+z);
 const makeLocal=(k,r)=>r.map(p=>p.map(v=>local(k,v)));
 const wr=Object.fromEntries(Object.keys(sourceLabel).map(k=>[k,openData[k].map(r=>r.map(world))]));
 const maskRecords=Object.keys(sourceLabel).map(k=>({k,id:sourceId[k],r:wr[k][0],holes:wr[k].slice(1),b:bbox(wr[k][0]),a:area(wr[k][0])}));
 const mats=Object.fromEntries(Object.entries(K).map(([k,[color,metalness,roughness,opacity]])=>[k,new MeshStandardMaterial({color,metalness,roughness,side:2,...(opacity?{transparent:true,opacity,depthWrite:false}:{})})]));
 const lineMat=new LineBasicMaterial({color:0x979e91,transparent:true,opacity:.48});
 const cy=(p,y)=>[p[0],typeof y==='function'?y(...p):y,p[1]];
 const oval=(x,z,a,b,n=32,turn=0)=>Array.from({length:n},(_,i)=>[x+Math.cos(i*PI*2/n+turn)*a,z+Math.sin(i*PI*2/n+turn)*b]);
 const sq=(x,z,w,d)=>[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]];
 function make(g){
  const data={},line=[];
  function tri(k,...p){(data[k]??=[]).push(...p.flat())}
  function quad(k,a,b,c,d){tri(k,a,b,c);tri(k,a,c,d)}
  const stroke=(...p)=>line.push(...p.flat());
  function wall(k,r,a,b){
   for(let i=0;i<r.length;i++){const p=r[i],q=r[(i+1)%r.length];quad(k,cy(p,a),cy(q,a),cy(q,b),cy(p,b))}
  }
  function loft(k,p,q,a,b){
   for(let i=0;i<p.length;i++){const j=(i+1)%p.length;quad(k,cy(p[i],a),cy(p[j],a),cy(q[j],b),cy(q[i],b))}
  }
  function top(k,r,y,h=[]){
   const p=r.concat(h.flat());
   for(const tr of api.triangulate(r,h))tri(k,...tr.map(i=>cy(p[i],y)));
  }
  function tess(k,r,f,holes=[],size=7){
   const a=r.concat(holes.flat());
   for(const ii of api.triangulate(r,holes)){
    const [p,q,s]=ii.map(x=>a[x]);
    const n=clamp(Math.ceil(Math.max(dist(p,q),dist(q,s),dist(s,p))/size),1,22);
    const at=(i,j)=>{const u=p[0]+(q[0]-p[0])*i/n+(s[0]-p[0])*j/n,v=p[1]+(q[1]-p[1])*i/n+(s[1]-p[1])*j/n;return[u,f(u,v),v]};
    for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
     tri(k,at(i,j),at(i+1,j),at(i,j+1));if(i+j<n-1)tri(k,at(i+1,j),at(i+1,j+1),at(i,j+1));
    }
   }
  }
  function prism(k,r,a,b,cap=k,h=[]){wall(k,r,a,b);for(const hole of h)wall(k,hole,a,b);top(cap,r,b,h)}
  function tube(k,a,b,r,s=5){
   const w=b.map((v,i)=>v-a[i]),l=Math.hypot(...w);
   if(l<.0001)return;
   const v=w.map(x=>x/l),e=Math.abs(v[1])>.85?[1,0,0]:[0,1,0];
   const cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
   const X=cr(v,e),L=Math.hypot(...X);for(let i=0;i<3;i++)X[i]/=L;
   const Z=cr(v,X),row=Array.from({length:s},(_,i)=>X.map((p,j)=>r*(p*Math.cos(i*PI*2/s)+Z[j]*Math.sin(i*PI*2/s))));
   const vtx=(p,i)=>p.map((q,j)=>q+row[i][j]);
   for(let i=0;i<s;i++){const j=(i+1)%s;quad(k,vtx(a,i),vtx(a,j),vtx(b,j),vtx(b,i))}
  }
  function path(k,p,y,r){for(let i=0;i<p.length;i++){const q=p[(i+1)%p.length];tube(k,cy(p[i],y),cy(q,y),r)}}
  function done(){
   for(const [k,p]of Object.entries(data)){
    if(!p.length)continue;
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(p,3));geo.computeVertexNormals();geo.computeBoundingSphere();
    const mesh=new Mesh(geo,mats[k]);mesh.receiveShadow=true;mesh.name=g.name+'｜'+k;g.add(mesh);
   }
   if(LineSegments&&line.length){
    const geo=new BufferGeometry();geo.setAttribute('position',new Float32BufferAttribute(line,3));const mesh=new LineSegments(geo,lineMat);mesh.name=g.name+'｜面板接縫';g.add(mesh)
   }
  }
  return{tri,quad,stroke,wall,loft,top,tess,prism,tube,path,done};
 }
 const container=(parent,n,key)=>{const g=new Group();g.name=n;g.userData.site=key;parent.add(g);return g};
 function greenery(b,p,h,s,i){
  const [x,z]=p; b.tube('bark',[x,h,z],[x,h+s*.75,z],Math.max(.06,s*.08),5);
  const r=oval(x,z,s*.49,s*.46,7,i*1.7),a=cy(p,h+s*1.29),q=cy(p,h+s*.32);
  for(let j=0;j<r.length;j++){
   const X=cy(r[j],h+s*.73),Y=cy(r[(j+1)%r.length],h+s*.73);
   b.tri(j%3?'leaf':'foliage',X,Y,a);b.tri('leaf',Y,X,q);
  }
 }
 function edgeList(r){return r.map((a,i)=>{
  const b=r[(i+1)%r.length],L=dist(a,b),p=average(a,b,.5);
  let n=[(b[1]-a[1])/L,(a[0]-b[0])/L];if(bol([p[0]+n[0]*.12,p[1]+n[1]*.12],r))n=n.map(x=>-x);
  return {L,n,p,at:(t,d=0)=>[mix(a[0],b[0],t)+n[0]*d,mix(a[1],b[1],t)+n[1]*d]};
 }).filter(q=>Number.isFinite(q.L)&&q.L>.16)}
 function buildStation(gy){
  const g=container(root,name.station,'station'),b=make(g),[X,Z]=positions.station;g.position.set(X,gy,Z);
  const [r,...holes]=makeLocal('station',openData.station);
  const cover=(x,z)=>bol([x,z],r)&&!holes.some(a=>bol([x,z],a));
  const h=(x,z)=>7.0+8.53*Math.exp(-((x+2)*(x+2)/(146*146)+(z+7)*(z+7)/(108*108)))+1.03*Math.sin((x+z)*.015)*Math.exp(-z*z/25000);
  const compact=innerWidth<600||m.quality==='low';
  b.tess('paving',r,h,holes,compact?11.4:8.25);
  b.tess('darker',r,(x,z)=>h(x,z)-.98,holes,compact?12.1:9.2);
  b.wall('white',r,(x,z)=>h(x,z)-1.17,h);
  for(const q of holes)b.wall('white',q,(x,z)=>h(x,z)-1.15,h);
  const rails=[r,...holes];for(const ring of rails){
   for(const e of edgeList(ring)){
    const N=Math.ceil(e.L/4.3);
    for(let j=0;j<N;j++){
     const a=e.at(j/N),q=e.at((j+1)/N),l=h(...a),u=h(...q);
     b.quad('glassRail',cy(a,l+.18),cy(q,u+.18),cy(q,u+1.03),cy(a,l+1.03));
     b.tube('rail',cy(a,l+1.08),cy(q,u+1.08),.04,4);
     b.tube('rail',cy(a,l),cy(a,l+1.09),.035,4);
    }
   }
  }
  // Nine explicit OSM voids remain. Perimeter garden islands avoid the openings and are approximate planting.
  let l=0;
  for(const [x,z,a,d]of [[-172,-28,28,4],[171,1,34,4],[-143,-17,22,5],[123,-11,24,6],[-52,-48,14,6],[48,-42,16,6],[-78,34,11,5],[66,39,12,6],[-56,54,12,5],[45,76,7,5],[-64,-71,7,4],[27,-67,8,4],[-8,51,9,4],[-187,-21,12,4],[181,14,13,4],[79,27,7,5],[-20,-11,12,4],[24,-3,8,5]]){
   for(const sc of [1,.67,.45]){
    const points=oval(x,z,a*sc,d*sc,20,.18);
    if(!points.every(q=>cover(...q)))continue;
    b.tess(l%4===0?'grass2':'grass',points,(x,z)=>h(x,z)+.19,[],5);
    b.wall('stone',points,h,(x,z)=>h(x,z)+.20);
    for(let j=0;j<4;j++){
     const p=[x+a*sc*.63*Math.sin(j*2.6+l),z+d*sc*.63*Math.cos(j*2.6+l)];
     if(cover(...p))greenery(b,p,h(...p)+.22,1.5+(j%3)*.6,l+j)
    }
    l++;break;
   }
  }
  // Flower columns: visualization positions sampled only from the mapped canopy and clear of above-grade road centre lines.
  openData.supports.forEach((p,i)=>{
   const q=local('station',p),top=h(...q)-.97;
   const y0=groundLocal('station',...q);
   if(!Number.isFinite(y0)||top-1<y0-gy)return;
   const u=y0-gy-.28,stem=oval(...q,.56,.56,9,.15),crown=oval(...q,1.18,1.18,9,.15);
   b.wall('white',stem,u,top-3.1);
   b.loft('white',stem,crown,top-3.1,top);
   for(let j=0;j<3;j++){
    const a=i*.37+j*PI*2/3,q2=[q[0]+Math.cos(a)*1.65,q[1]+Math.sin(a)*1.65];
    b.tube('warm',cy(q,top-4.0),cy(q2,top-.05),.265,7);
   }
  });
  // Public concourse section is compressed to the visible ground. Do not cut the base terrain or draw underground platforms.
  const ctr=[-1,-3],n=compact?56:72,inner=oval(...ctr,23.0,18.2,n);
  const floor=(x,z)=>{const h=groundLocal('station',x,z);return Number.isFinite(h)?h-gy+.16:.16};
  b.tess('paving',inner,floor,[],6);
  for(let j=0;j<9;j++){
   const a=oval(...ctr,23+j*1.22,18.2+j*.89,n),c=oval(...ctr,23+(j+1)*1.22,18.2+(j+1)*.89,n);
   const level=(p,k)=>floor(...p)+k*.23;
   for(let i=0;i<n;i++){
    if(i>=52&&i<=62||i>=16&&i<=26)continue;
    const d=(i+1)%n;
    b.quad(j%3===0?'warm':'stone',cy(a[i],level(a[i],j)),cy(a[d],level(a[d],j)),cy(c[d],level(c[d],j)),cy(c[i],level(c[i],j)));
    b.quad('shadow',cy(c[i],level(c[i],j)),cy(c[d],level(c[d],j)),cy(c[d],level(c[d],j+1)),cy(c[i],level(c[i],j+1)));
   }
  }
  // Pattern of discrete ellipsoidal ceiling panels suspended from the central roof, independent of the structural underside.
  let panels=0;
  for(let z=-48;z<53;z+=7.1)for(let x=-39;x<43;x+=6.85){
   const i=panels+Math.round(x+z),dx=2.15+.65*(.5+.5*Math.sin(i*4.61)),dz=1.92+.40*Math.cos(i*3.07);
   const q=oval(x+(Math.round(z/7)%2)*1.62,z,dx,dz,14);
   if(!q.every(p=>cover(...p)))continue;
   const kx=x+(Math.round(z/7)%2)*1.62,mid=[kx,z],y=h(...mid)-1.13;
   b.top('white',q,y);
   for(let j=0;j<q.length;j++)b.tri('cream',cy(q[j],y),cy(q[(j+1)%q.length],y),cy(mid,y-.32));
   panels++;
  }
  b.done();g.userData.panels=panels;g.userData.supports=openData.supports.length;g.userData.skylights=holes.length;return g;
 }
 function buildNeiwei(gy){
  const g=container(root,name.neiwei,'neiwei'),b=make(g);g.position.set(...[positions.neiwei[0],gy,positions.neiwei[1]]);
  const r=makeLocal('neiwei',openData.neiwei)[0],R=bbox(r),H=[4.5,6.1,5.3,6.6,5.7,7.1,6.0,6.7,5.25,6.9,5.8,7.35,6.26,7.2,5.68];
  b.wall('white',r,(x,z)=>{const h=groundLocal('neiwei',x,z);return Number.isFinite(h)?Math.min(.07,h-gy)-.49:-.42},4.1);
  b.top('paving',r,.08);
  openData.neiroof.forEach((pts,i)=>{
   const q=pts.map(p=>local('neiwei',p)),bb=bbox(q),w=bb[2]-bb[0],d=Math.max(1,bb[3]-bb[1]);
   const roof=(x,z)=>H[i%H.length]+.6*clamp(1-Math.abs(x-mix(bb[0],bb[2],.55))/Math.max(.5,w*.55),0,1)+(.82*(i%2?1:-1))*(z-bb[1])/d;
   b.tess(i%3===1?'panel':'white',q,roof,[],4.2);b.wall('white',q,4.095,roof);
   for(const e of edgeList(q))if(e.L>2.6){
    const a=e.at(0),c=e.at(1);b.stroke(cy(a,roof(...a)+.022),cy(c,roof(...c)+.022));
   }
  });
  for(const [i,e]of edgeList(r).entries()){
   if(e.L<2.65)continue;
   const glazed=(i%3===0||i%8===4)&&e.L>3.8,segments=Math.ceil(e.L/(glazed?2.42:1.68));
   if(glazed){
    const p=e.at(.025,.052),q=e.at(.975,.052);
    b.quad('darkGlass',cy(p,.27),cy(q,.27),cy(q,3.68),cy(p,3.68));
   }
   for(let j=0;j<=segments;j++){
    const p=e.at(j/segments,.076);
    if(glazed)b.tube('warm',cy(p,.25),cy(p,3.77),.033,4);
    else b.stroke(cy(p,.14),cy(p,4.05));
   }
   if(glazed){
    for(const v of [.22,2.11,3.75])b.tube('cream',cy(e.at(.013,.075),v),cy(e.at(.986,.075),v),.063,4)
   }
  }
  b.done();g.userData.strips=openData.neiroof.length;return g;
 }
 function buildDadong(gy){
  const g=container(root,'大東文化藝術中心・四館與倒錐薄膜','dadong'),[X,Z]=positions.dadong;g.position.set(X,gy,Z);
  const courtyard=makeLocal('dadong',openData.greenPlaza)[0];
  const floor=(x,z)=>{const k=groundLocal('dadong',x,z);return Number.isFinite(k)?k-gy+.16:.16};
  const p=container(g,'園區・公共穿行廣場','dadong'),b=make(p);
  b.tess('paving',courtyard,floor,[],9.7);
  for(const [i,[key,h]]of [['theatre',12.6],['gallery',10.8],['office',8.75],['library',10.7]].entries()){
   const q=container(g,name[key],key==='library'?'dadong':key==='theatre'?'dadong':key);
   const T=make(q),[ring]=makeLocal('dadong',openData[key]);
   const center=[ring.reduce((a,p)=>a+p[0],0)/ring.length,ring.reduce((a,p)=>a+p[1],0)/ring.length];
   T.prism('concrete',ring,(x,z)=>floor(x,z)-.48,h,'roof');
   const edge=edgeList(ring);
   for(const [j,e]of edge.entries()){
    if(e.L<3)continue;
    const N=Math.max(1,Math.ceil(e.L/(i===2?9.0:7.8))),lo=i===2?.61:.72,hi=h-.67;
    for(let n=0;n<N;n++){
     const A=e.at(n/N,.043),B=e.at((n+1)/N,.043),C=e.at((n+.5)/N,.065);
     const D=e.at((n+.5)/N,.048);
     if(i!==2||n%3!==0){
      T.tri('darkGlass',cy(A,lo),cy(B,lo),cy(C,hi));
      if(n%3!==2||key==='gallery')T.tri('glaze',cy(A,hi),cy(B,hi),cy(D,lo));
      T.tube('steel',cy(A,lo),cy(B,hi),i===2?.106:.149,4);T.tube('tight',cy(A,hi),cy(B,lo),i===2?.19:.24,4);
      T.stroke(cy(C,lo),cy(C,hi));
     }
     T.stroke(cy(A,lo),cy(A,hi));
    }
    T.tube('shadow',cy(e.at(0,.07),h-.32),cy(e.at(1,.07),h-.32),.095,4);
   }
   if(key==='theatre'){
    // Rounded fly tower, constrained to the actual rooftop outline.
    const R=oval(center[0]-4,center[1]+.6,18.4,11.17,40);
    if(R.every(p=>bol(p,ring)))T.prism('cream',R,h-.002,h+5.25,'roof');
   }
   T.done();
  }
  for(const [i,[lon,lat,r]]of openData.fun.entries()){
   const [x,z]=local('dadong',[lon,lat]),h0=floor(x,z),hi=12.55+(i%4)*.17,lo=h0+3.15+(i%3)*.34;
   const neck=Math.max(1.85,r*.244),w0=r,w1=r*(.91+(i%3)*.033),N=36,S=11;
   const wave=t=>Math.pow(t,1.46) * .23 + Math.pow(t,2.34)*.77;
   const at=(j,f)=>{
    const a=j*PI*2/N;
    return [x+Math.cos(a)*mix(neck,w0,wave(f)),mix(lo,hi,f),z+Math.sin(a)*mix(neck*.96,w1,wave(f))];
   };
   for(let j=0;j<N;j++){
    for(let q=0;q<S;q++){
     const f=q/S,t=(q+1)/S;
     b.quad('membrane',at(j,f),at(j+1,f),at(j+1,t),at(j,t));
     if(j%3===0)b.stroke(at(j,f),at(j,t));
    }
    b.tube('rail',at(j,0),at(j+1,0),.08,5);
    b.tube('steel',at(j,1),at(j+1,1),.11,5);
   }
   const inner=oval(x,z,neck*.85,neck*.84,24),outer=oval(x,z,neck*1.34,neck*1.27,24);
   b.wall('stone',outer,(x,z)=>floor(x,z)-.06,(x,z)=>floor(x,z)+.22);b.top('shadow',outer,(x,z)=>floor(x,z)+.22,[inner]);
   b.tess('glaze',inner,(x,z)=>floor(x,z)+.065,[],3.1);
   for(const a of [PI*.3+i*.65,PI*1.25+i*.65]){
    const p2=[x+Math.cos(a)*(w0*.86),z+Math.sin(a)*(w1*.86)];
    if(bol(p2,courtyard)&&!['theatre','gallery','office','library'].some(k=>bol(p2,makeLocal('dadong',openData[k])[0]))){
     b.tube('steel',cy(p2,floor(...p2)-.015),cy(p2,hi-.07),.115,6);
    }
   }
  }
  const P=local('dadong',[120.362637,22.6242153]),py=floor(...P);
  b.prism('rail',sq(...P,.15,.15),py-.17,py+2.55);
  b.prism('pBlue',sq(P[0]+.07,P[1],.22,1.11),py+1.38,py+2.60);
  for(const x of [P[0]-.046,P[0]+.184])for(const [z,y,w,h]of [[-.25,1.59,.09,.76],[-.18,2.27,.42,.09],[-.18,1.97,.42,.09],[.15,2.01,.09,.32]]){
   b.quad('white',[x,py+y,P[1]+z],[x,py+y,P[1]+z+w],[x,py+y+h,P[1]+z+w],[x,py+y+h,P[1]+z]);
  }
  b.done();g.userData.membranes=openData.fun.length;return g;
 }
 const panels=document.createElement('details');panels.id='khcivic-panel';panels.className='county-audit';
 panels.innerHTML='<summary>高雄十大地標｜交通、藝文與港城</summary><div style="display:flex;flex-wrap:wrap;gap:.4rem"><select id="khcivic-select" aria-label="高雄公共地標定位" style="min-width:0;flex:1 1 172px"></select><button id="khcivic-go" type="button" style="min-height:36px">前往</button><button id="khcivic-google" type="button" style="min-height:36px">Google 3D 對照</button></div><label style="display:flex;gap:.35rem;align-items:center;min-height:35px"><input id="khcivic-model" type="checkbox" checked>場館精細外觀</label><small id="khcivic-status" role="status" style="display:block;color:#a5e4e1;line-height:1.55"></small><small id="khcivic-info" style="display:block;color:#ffddb3;line-height:1.55"></small><small><a href="./data/kh-civic/README.md" target="_blank" rel="noopener" style="color:#a5d8ff">資料來源與模型限制</a></small>';
 document.getElementById('county-layer-status').after(panels);
 const $=k=>document.getElementById('khcivic-'+k),select=$('select');
 for(const [k,[n]]of Object.entries(atlas))select.add(new Option(n,k));
 $('info').textContent=atlas.station[5];
 function focus(requested='station'){
  const k=Object.hasOwn(atlas,requested)?requested:'station';
  const [, [lon,lat],height,targetAbove,approach,info,delegate,id]=atlas[k];
  panels.open=true;select.value=k;$('info').textContent=info;
  const native=delegate==='kmr'?kmr:delegate==='kpmc'?kpmc:globalThis.a21Nation?.[delegate];
  if(native?.focus){native.focus(id);if(delegate!=='kmr'||k==='c21a')return}
  if(k==='canopy'){go({lon,lat:22.63925,height,targetAbove:5.3,cameraPoint:[120.30257,22.63859],eyeAboveGround:5.15,terrainHint:9});return}
  go({lon,lat,height:innerWidth<600?height*1.42:height,targetAbove,approach,terrainHint:9});
 }
 $('go').onclick=()=>focus(select.value);select.onchange=()=>focus(select.value);
 $('google').onclick=()=>document.getElementById('native-google3d')?.click();
 $('model').onchange=()=>update(true);
 const builds={station:buildStation,neiwei:buildNeiwei,dadong:buildDadong},models={station:null,neiwei:null,dadong:null};
 const stamps={},clear=g=>{g.traverse(x=>x.geometry?.dispose());g.removeFromParent()};
 const probes=Object.fromEntries(Object.keys(base).map(k=>[k,[positions[k],...maskRecords.filter(x=>sourceLabel[x.k]===k).flatMap(q=>q.r.filter((p,i)=>i%Math.max(1,Math.floor(q.r.length/17))===0))]]));
 let next=0,REV=0,msg='';
 function update(force=false){
  const now=performance.now();if(!force&&now<next)return;next=now+245;
  const t=m.controls.target,R=m.camera.position.distanceTo(t),enabled=$('model').checked&&state.buildings;
  let waiting=0,shown=[];
  for(const k of ['station','neiwei','dadong']){
   const [x,z]=positions[k];
   const wants=enabled&&Math.hypot(t.x-x,t.z-z)<(k==='station'?1240:900)&&R<1950;
   const yy=wants?probes[k].map(p=>ground(...p)):[];
   const sig=yy.length&&yy.every(Number.isFinite)?yy.map(n=>Math.round(n*8)).join('/'):'';
   if(wants&&!sig)waiting++;
   if(stamps[k]!==sig){
    const had=!!models[k];if(models[k])clear(models[k]);
    models[k]=sig?builds[k](yy[0]):null;stamps[k]=sig;
    if(had!==!!models[k])REV++;
   }
   if(models[k])shown.push(k)
  }
  root.visible=shown.length>0;
  const status=(shown.length?'目前載入 '+shown.length+' 組細模，周邊道路、停車與交通系統沿用原圖。':waiting?'等待地形，不先放置漂浮模型。':'靠近三個新場館以載入細模；高流使用原圖台既有圖層。');
  if(status!==msg){msg=status;$('status').textContent=status}
 }
 function maskRow(row){
  if(!root.visible||!row?.pts?.length)return false;
  const p=[row.x,row.z],rr=row.pts;
  for(const v of maskRecords){
   if(!models[sourceLabel[v.k]])continue;
   if(String(row.id).replace(/^[wr]/,'')===String(v.id))return true;
   if(p[0]<v.b[0]||p[0]>v.b[2]||p[1]<v.b[1]||p[1]>v.b[3]||!bol(p,v.r)||v.holes.some(h=>bol(p,h)))continue;
   if(!overlap(v.b,bbox(rr))||area(rr)>v.a*1.18||area(rr)<8)continue;
   if(rr.filter(q=>(bol(q,v.r)||near(q,v.r)<1)&&!v.holes.some(h=>bol(q,h))).length>=Math.ceil(rr.length*.91))return true;
  }
  return false;
 }
 const ray=new Raycaster(),canvas=m.renderer.domElement;let start=null;
 canvas.addEventListener('pointerdown',e=>{if(e.isPrimary!==false)start=[e.clientX,e.clientY]});
 canvas.addEventListener('pointerup',e=>{
  const p=start;start=null;if(!p||!root.visible||e.isPrimary===false||Math.hypot(e.clientX-p[0],e.clientY-p[1])>5)return;
  const b=canvas.getBoundingClientRect(),o=[];root.traverseVisible(g=>{if(g.isMesh)o.push(g)});
  ray.setFromCamera(new Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),m.camera);
  const k=ray.intersectObjects(o,false)[0]?.object?.parent.userData.site;if(!atlas[k])return;
  panels.open=true;select.value=k;$('info').textContent=atlas[k][0]+'｜'+atlas[k][5];
 });
 return{root,focus,update,maskRow,revision:()=>REV,stats:()=>({visible:root.visible,active:Object.keys(models).filter(k=>models[k]),selected:select.value,children:root.children.map(o=>o.name),supports:models.station?.userData.supports||0,clouds:models.station?.userData.panels||0,roofVoids:models.station?.userData.skylights||0,sawteeth:models.neiwei?.userData.strips||0,membranes:models.dadong?.userData.membranes||0,kpmc:select.value==='kpmc'?kpmc?.inspect?.():undefined})};
}
globalThis.A21KhCivic={install,atlas};
})();
