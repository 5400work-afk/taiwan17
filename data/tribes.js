/**
 * 臺灣原住民族 17 族互動教學資料（2026 年最新版・國小五年級簡明圖示條列版）
 * 每個文化面向皆採「圖示＋短句條列」，好讀好記！
 */
window.TRIBES_DATA = [
  {
    id: "amis",
    order: 1,
    name: "阿美族",
    nativeName: "Pangcah / Amis",
    region: "east",
    regionLabel: "東部海岸",
    location: "花蓮、臺東海岸與縱谷",
    mapPos: { x: 222, y: 244 },
    color: "#C84B31",
    isNew2026: false,
    greeting: { phrase: "Nga'ay ho, singsi!", phonetic: "恩阿愛．吼，星西！（老師好）", meaning: "見面問候平安健康（秀姑巒阿美語真人發音）", audioFile: "audio/amis.mp3" },
    summary: "人口最多、熱情歌舞的海洋與縱谷民族",
    quickIcons: ["🔥 豐年祭", "🌿 野菜王", "🎒 情人袋"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FEECE8"/><circle cx="32" cy="23" r="10" fill="#F59E0B"/><path d="M10 42 Q21 34 32 42 T54 42" fill="none" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/><path d="M12 50 Q22 43 32 50 T52 50" fill="none" stroke="#C84B31" stroke-width="3.5" stroke-linecap="round"/></svg>`,
    culture: {
      bullets: [
        { icon: "👨‍👩‍👧‍👧", title: "人口最多", text: "臺灣原住民族中人口數第一名" },
        { icon: "👩", title: "母系社會", text: "家中事務與財產多由女性管理" },
        { icon: "🛡️", title: "年齡階級", text: "男生依年齡分組，團結保護部落" }
      ],
      tip: "夏天旅外青年都會趕回部落參加豐年祭，超團結！"
    },
    ritual: {
      bullets: [
        { icon: "🌾", title: "豐年祭（7–8月）", text: "收割後手牽手圍圓圈歌舞，感謝祖靈豐收" },
        { icon: "🌊", title: "海祭", text: "靠海部落敬拜海神，祈求捕魚平安滿載" },
        { icon: "🙏", title: "參觀禮儀", text: "要聽從部落引導，不隨意闖入舞圈" }
      ]
    },
    legend: {
      title: "太陽、月亮與發光少女",
      steps: [
        { icon: "🌊", label: "起因", text: "古時一位少女落海，被善良的海神救起" },
        { icon: "🌙", label: "經過", text: "少女化身為溫柔的月亮，照亮黑夜的大海" },
        { icon: "💡", label: "啟示", text: "要愛護海洋與萬物，大自然就會守護我們" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "❤️", title: "繽紛色彩", text: "花蓮偏愛大紅色；臺東馬蘭偏愛藍黑色" },
        { icon: "👑", title: "特色頭冠與臀鈴", text: "頭戴花朵流蘇冠，腰間鈴鐺走起路來叮噹響" },
        { icon: "〰️", title: "圖紋密碼", text: "太陽紋與海浪紋，象徵陽光與開朗個性" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#C84B31"/><rect x="0" y="14" width="80" height="8" fill="#111827"/><rect x="0" y="26" width="80" height="6" fill="#FACC15"/><path d="M0 48 Q20 36 40 48 T80 48" fill="none" stroke="#FFFFFF" stroke-width="4"/><circle cx="20" cy="64" r="4" fill="#38BDF8"/><circle cx="40" cy="64" r="4" fill="#FACC15"/><circle cx="60" cy="64" r="4" fill="#38BDF8"/></svg>`
    },
    tools: [
      { icon: "🕸️", name: "八卦網與魚筌", desc: "用來在溪流和海邊聰明捕魚" },
      { icon: "🧺", name: "月桃編織籃", desc: "用月桃葉編成的耐用提籃與草蓆" },
      { icon: "🎒", name: "情人袋（Alofo）", desc: "男女外出必背的彩色刺繡斜背包" }
    ],
    food: [
      { icon: "🥬", name: "百種野菜料理", desc: "過貓、山苦瓜、龍葵煮出健康鮮湯" },
      { icon: "🍡", name: "杜侖（麻糬）", desc: "香Ｑ有嚼勁的傳統糯米麻糬" },
      { icon: "🍱", name: "阿里鳳鳳", desc: "月桃葉編織盒包著糯米蒸的情人便當" },
      { icon: "🪨", name: "石頭火鍋", desc: "把燒燙的石頭放進竹桶煮鮮魚湯" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "水稻耕作、沿岸捕魚與採集野菜貝類" },
      { icon: "🍽️", name: "現代新產業", desc: "無毒野菜農場、部落風味餐廳、海洋生態導覽與音樂體育人才" }
    ]
  },
  {
    id: "atayal",
    order: 2,
    name: "泰雅族",
    nativeName: "Atayal / Tayal",
    region: "north",
    regionLabel: "北部山林",
    location: "北中部山區（烏來、復興、尖石、和平等）",
    mapPos: { x: 188, y: 102 },
    color: "#B91C1C",
    isNew2026: false,
    greeting: { phrase: "Aw, lokah su!", phonetic: "奧，羅卡．蘇！（是的，你好）", meaning: "問候對方強壯有精神（賽考利克泰雅語真人發音）", audioFile: "audio/atayal.mp3" },
    summary: "守護祖靈訓示與菱形織紋的高山織布高手",
    quickIcons: ["👁️ 祖靈之眼", "🎋 口簧琴", "🍋 馬告香料"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FEE2E2"/><polygon points="32,10 52,32 32,54 12,32" fill="#B91C1C"/><polygon points="32,18 44,32 32,46 20,32" fill="#FFFFFF"/><circle cx="32" cy="32" r="5" fill="#1E293B"/></svg>`,
    culture: {
      bullets: [
        { icon: "📜", title: "祖靈規範（Gaga）", text: "教導族人誠實、分享、尊重長輩與愛護山林" },
        { icon: "🧶", title: "世界級織布工藝", text: "用天然苧麻紡線，在背帶織布機上織布" },
        { icon: "🏡", title: "高山家屋", text: "建半地下屋或高腳屋，保暖又防潮" }
      ],
      tip: "打獵或收穫一定會分享給鄰居，『分享』是最美的精神！"
    },
    ritual: {
      bullets: [
        { icon: "🙏", title: "祖靈祭（Mahow）", text: "小米收成後祭拜祖靈，感謝庇佑並祈求平安" },
        { icon: "🌱", title: "播種與收穫祭", text: "依季節祈求農作物順利長大、獵場平安" },
        { icon: "🤫", title: "祭儀氣氛", text: "虔誠安靜、重視家族團圓與分享" }
      ]
    },
    legend: {
      title: "射日英雄的接力故事",
      steps: [
        { icon: "☀️", label: "起因", text: "古時有兩個太陽輪流曬，大地沒有夜晚快熱壞了" },
        { icon: "🏹", label: "經過", text: "勇士背著嬰兒帶著橘苗出發，長大的孩子接力射下一顆太陽" },
        { icon: "🌙", label: "啟示", text: "傷太陽變成溫柔月亮與星星；堅持與接力能克服萬難！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🟥", title: "紅白黑三色", text: "以紅色代表熱情勇氣，搭配白色與黑色條紋" },
        { icon: "👁️", title: "菱形紋＝祖靈眼睛", text: "相信穿上菱形織紋，祖靈就會時時守護自己" },
        { icon: "🐚", title: "貝珠衣", text: "將珍貴白貝珠縫在衣上，閃亮莊重" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#B91C1C"/><rect x="0" y="10" width="80" height="10" fill="#FFFFFF"/><rect x="0" y="60" width="80" height="10" fill="#FFFFFF"/><polygon points="40,22 56,40 40,58 24,40" fill="#FFFFFF"/><polygon points="40,29 49,40 40,51 31,40" fill="#1E293B"/><circle cx="40" cy="40" r="3.5" fill="#F59E0B"/></svg>`
    },
    tools: [
      { icon: "🧵", name: "水平背帶織布機", desc: "席地而坐用身體拉緊經線織出美麗布匹" },
      { icon: "🎵", name: "口簧琴（Lubuw）", desc: "竹片與銅片製成，拉線會發出像說話的聲音" },
      { icon: "🧺", name: "竹編背簍", desc: "上山背農作物與山產的好幫手" }
    ],
    food: [
      { icon: "🎋", name: "竹筒飯", desc: "米飯裝進竹筒蒸熟，帶著清香竹膜" },
      { icon: "🍋", name: "馬告（山胡椒）", desc: "有檸檬香氣的天然香料，烤肉煮湯超香" },
      { icon: "🍠", name: "小米與地瓜", desc: "高山耐寒主食，營養又飽足" }
    ],
    industry: [
      { icon: "🏹", name: "傳統生計", desc: "高山旱作小米、採集與狩獵" },
      { icon: "🍑", name: "現代新產業", desc: "馬告香料、高山水蜜桃與甜柿、溫泉觀光與織布文創" }
    ]
  },
  {
    id: "paiwan",
    order: 3,
    name: "排灣族",
    nativeName: "Paiwan",
    region: "south",
    regionLabel: "南部山區",
    location: "屏東山區、恆春半島、臺東太麻里以南",
    mapPos: { x: 164, y: 404 },
    color: "#9A3412",
    isNew2026: false,
    greeting: { phrase: "Djavadjavai!", phonetic: "加瓦加外！（你好／打擾了）", meaning: "見面大聲問好或禮貌致意（北排灣語真人發音）", audioFile: "audio/paiwan.mp3" },
    summary: "重視長嗣繼承，擅長石板屋、木雕與琉璃珠",
    quickIcons: ["🐍 百步蛇紋", "🔮 琉璃珠", "🏠 石板屋"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FFEDD5"/><circle cx="32" cy="28" r="11" fill="#EA580C"/><path d="M12 46 L22 36 L32 46 L42 36 L52 46" fill="none" stroke="#1E293B" stroke-width="4" stroke-linejoin="round"/><circle cx="32" cy="28" r="4" fill="#FDE047"/></svg>`,
    culture: {
      bullets: [
        { icon: "👑", title: "頭目與貴族制度", text: "社會分頭目、貴族與平民，彼此分工互助" },
        { icon: "👧👦", title: "長嗣繼承", text: "由第一胎孩子繼承家屋，不論男生或女生！" },
        { icon: "🪨", title: "石板屋建築", text: "用片岩一片片疊成，冬暖夏涼超堅固" }
      ],
      tip: "門楣上刻有百步蛇與太陽，代表這戶是尊貴的頭目或貴族喔！"
    },
    ritual: {
      bullets: [
        { icon: "🎋", title: "五年祭（Maljeveq）", text: "每五年豎起高高竹竿，進行「刺藤球」祈福儀式" },
        { icon: "🌾", title: "收穫祭（Masalut）", text: "每年夏天感謝祖靈賜予小米與紅藜豐收" },
        { icon: "🎯", title: "刺球祝福", text: "刺中頭目拋出的藤球，代表獲得好運與榮耀" }
      ]
    },
    legend: {
      title: "太陽卵生與百步蛇守護",
      steps: [
        { icon: "☀️", label: "起因", text: "太陽神降臨大武山，生下紅白兩顆神聖的蛋" },
        { icon: "🐍", label: "經過", text: "由百步蛇細心守護孵化出男女祖先（另傳說從陶壺誕生）" },
        { icon: "✨", label: "啟示", text: "敬重百步蛇、太陽與陶壺，守護家族榮譽" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "✨", title: "華麗刺繡", text: "黑藍底布繡上太陽紋、人形紋與百步蛇紋" },
        { icon: "🔮", title: "琉璃珠項鍊", text: "每顆珠子都有名字與祝福故事" },
        { icon: "🪶", title: "鷹羽頭飾", text: "代表勇士與貴族的榮耀象徵" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#1E293B"/><circle cx="40" cy="24" r="10" fill="#F97316"/><circle cx="40" cy="24" r="4" fill="#FDE047"/><polygon points="10,64 25,44 40,64 55,44 70,64" fill="#EA580C" stroke="#FDE047" stroke-width="2"/></svg>`
    },
    tools: [
      { icon: "🏺", name: "排灣三寶", desc: "古陶壺、青銅刀、琉璃珠，象徵家族傳承" },
      { icon: "🪈", name: "雙管鼻笛", desc: "用鼻子吹奏兩根竹管，聲音悠揚像百步蛇鳴" },
      { icon: "🪵", name: "木雕與石雕", desc: "在門楣與柱子上雕刻祖先故事" }
    ],
    food: [
      { icon: "🌿", name: "吉拿富（Cinavu）", desc: "假酸漿葉包芋頭粉與肉，能幫助消化！" },
      { icon: "🍙", name: "阿拜（Abai）", desc: "口感紮實香濃的傳統小米糕" },
      { icon: "🍲", name: "樹豆排骨湯", desc: "營養滿分的部落傳統家常湯品" }
    ],
    industry: [
      { icon: "🌱", name: "傳統生計", desc: "種植小米、芋頭、紅藜與樹豆" },
      { icon: "🎨", name: "現代新產業", desc: "手工琉璃珠、皮雕木雕藝術、紅藜咖啡與石板屋部落旅遊" }
    ]
  },
  {
    id: "bunun",
    order: 4,
    name: "布農族",
    nativeName: "Bunun",
    region: "central",
    regionLabel: "中部山湖",
    location: "南投、花蓮、臺東、高雄中央山脈高山",
    mapPos: { x: 172, y: 246 },
    color: "#1E40AF",
    isNew2026: false,
    greeting: { phrase: "Mihumisang!", phonetic: "米呼米尚！（你好／祝福你）", meaning: "布農族充滿溫暖力量的見面祝福語（郡群布農語真人發音）", audioFile: "audio/bunun.mp3" },
    summary: "住得最高的高山民族，擁有世界級「八部合音」",
    quickIcons: ["🎵 八部合音", "📅 木刻畫曆", "🎯 打耳祭"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#DBEAFE"/><polygon points="10,48 26,20 40,48" fill="#1E40AF"/><polygon points="26,48 40,24 54,48" fill="#3B82F6"/><circle cx="46" cy="18" r="6" fill="#FDE047"/></svg>`,
    culture: {
      bullets: [
        { icon: "⛰️", title: "住得最高", text: "分布在中央山脈兩側，最擅長適應高山環境" },
        { icon: "📅", title: "獨創木刻畫曆", text: "在木板上刻圖畫符號，記錄何時播種與過節" },
        { icon: "👨‍👩‍👧‍👦", title: "大家族共居", text: "重視長幼有序、互相照顧與分享獵物" }
      ],
      tip: "布農族的「畫曆」是臺灣原住民族中唯一記錄月份的木板圖曆喔！"
    },
    ritual: {
      bullets: [
        { icon: "🎯", title: "打耳祭（4–5月）", text: "射擊鹿或山豬耳朵練習射箭，祈求平安與勇氣" },
        { icon: "🎵", title: "八部合音（播種祭）", text: "男子圍圈不看譜唱出漸升和聲，祈求小米豐收" },
        { icon: "🌍", title: "世界級音樂", text: "八部合音被聯合國文化機構收錄保存" }
      ]
    },
    legend: {
      title: "紅嘴黑鵯借火種",
      steps: [
        { icon: "🌊", label: "起因", text: "遠古大洪水時，族人逃到玉山頂上又冷又沒火" },
        { icon: "🐦", label: "經過", text: "勇敢的紅嘴黑鵯飛去抓回火炭，嘴與腳被燙紅" },
        { icon: "❤️", label: "啟示", text: "族人從此敬愛保護紅嘴黑鵯，懂得感恩報答" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🧥", title: "沉穩保暖背心", text: "以黑、深藍、白為底，適合高山涼冷氣候" },
        { icon: "🔷", title: "百步蛇菱紋", text: "背心上織有紅白藍紫幾何菱形，象徵自然守護" },
        { icon: "👒", title: "山豬牙皮帽", text: "男生戴著獸皮帽與飾品，英挺有精神" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#1E293B"/><rect x="8" y="8" width="64" height="64" rx="6" fill="none" stroke="#FFFFFF" stroke-width="3"/><polygon points="40,18 58,40 40,62 22,40" fill="#2563EB" stroke="#F8FAFC" stroke-width="2"/><polygon points="40,28 50,40 40,52 30,40" fill="#EF4444"/></svg>`
    },
    tools: [
      { icon: "🪵", name: "木刻畫曆", desc: "刻著圓點與線條的木板，就是古代行事曆" },
      { icon: "🎸", name: "弓琴與四弦琴", desc: "用木頭與竹子做成的傳統彈撥樂器" },
      { icon: "🎒", name: "獸皮衣帽與背簍", desc: "防風保暖的山林工作裝備" }
    ],
    food: [
      { icon: "🔥", name: "炭烤山豬肉", desc: "用火慢烤的傳統風味，香氣四溢" },
      { icon: "🌽", name: "小米與玉米", desc: "搭配地瓜是高山重要的日常主食" },
      { icon: "🍲", name: "樹豆蔬菜湯", desc: "喝起來暖呼呼又充滿體力" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "高山小米燒墾輪耕與山林狩獵" },
      { icon: "🥾", name: "現代新產業", desc: "玉山高山嚮導、生態解說員、有機梅子茶葉與八部合音展演" }
    ]
  },
  {
    id: "puyuma",
    order: 5,
    name: "卑南族",
    nativeName: "Pinuyumayan / Puyuma",
    region: "east",
    regionLabel: "東部海岸",
    location: "臺東縣卑南鄉、臺東市（八大部落）",
    mapPos: { x: 194, y: 348 },
    color: "#7C3AED",
    isNew2026: false,
    greeting: { phrase: "Inabayan!", phonetic: "伊那巴央！（大家好）", meaning: "親切溫暖的卑南族問候語（南王卑南語真人發音）", audioFile: "audio/puyuma.mp3" },
    summary: "會所訓練勇氣、鮮花花環迎接英雄的花環之鄉",
    quickIcons: ["💐 鮮花花環", "🏕️ 少年會所", "🧵 十字繡"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#EDE9FE"/><circle cx="32" cy="32" r="16" fill="none" stroke="#7C3AED" stroke-width="5" stroke-dasharray="6 4"/><circle cx="32" cy="16" r="4" fill="#F59E0B"/><circle cx="48" cy="32" r="4" fill="#EC4899"/><circle cx="32" cy="48" r="4" fill="#10B981"/><circle cx="16" cy="32" r="4" fill="#3B82F6"/></svg>`,
    culture: {
      bullets: [
        { icon: "🏕️", title: "少年與青年會所", text: "男孩從小學起進會所學習禮儀、求生與團結" },
        { icon: "💐", title: "花環文化", text: "女性善用鮮花編織花環，戴上花環代表最高祝福" },
        { icon: "🎤", title: "音樂人才輩出", text: "張惠妹、陳建年等許多金曲歌手皆有卑南族血統" }
      ],
      tip: "收到卑南族編的鮮花花環，代表你是部落非常歡迎的貴賓！"
    },
    ritual: {
      bullets: [
        { icon: "🐒", title: "年祭－猴祭", text: "訓練少年膽量（現已改用草編猴子，保護動物！）" },
        { icon: "🏕️", title: "年祭－大獵祭", text: "年底上山露營，返鄉時族人在凱旋門獻花環迎接" },
        { icon: "💃", title: "除喪與歌舞", text: "安慰失去親人的家庭，一起邁向嶄新一年" }
      ]
    },
    legend: {
      title: "石生與竹生兩大祖先",
      steps: [
        { icon: "🪨", label: "石生支系", text: "傳說知本海邊一塊巨石裂開，誕生了祖先" },
        { icon: "🎋", label: "竹生支系", text: "另一說祖先從神聖大竹子的竹節中出生" },
        { icon: "🤝", label: "啟示", text: "不管來自石頭或竹子，各部落都和平共處" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🧵", title: "精緻十字繡", text: "一針一線在護胸與腰帶繡出花草與八角星" },
        { icon: "🌸", title: "頭戴萬壽菊花環", text: "就像把春天的花朵戴在頭上一樣耀眼" },
        { icon: "🖤", title: "高雅藍黑配色", text: "男生穿花褲綁腿，女生穿黑白色刺繡長裙" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#1E293B"/><path d="M40 16 L46 34 L64 40 L46 46 L40 64 L34 46 L16 40 L34 34 Z" fill="#A855F7" stroke="#FDE047" stroke-width="2"/><circle cx="40" cy="40" r="6" fill="#EC4899"/></svg>`
    },
    tools: [
      { icon: "🔔", name: "銅鈴（Tawsiu）", desc: "祭典綁在身上，走路會發出清脆鈴聲" },
      { icon: "🛡️", name: "木盾與竹長矛", desc: "少年會所訓練勇氣用的傳統器物" },
      { icon: "🧺", name: "藤竹編器皿", desc: "用來裝花材、食物與生活用品" }
    ],
    food: [
      { icon: "🍙", name: "卑南粽（Abai）", desc: "糯米或小米包花生肉餡，長條形綁月桃葉水煮" },
      { icon: "🐟", name: "醃漬飛魚乾", desc: "海味十足的傳統下飯美食" },
      { icon: "🥬", name: "清甜野菜湯", desc: "採集平原當季嫩菜煮成的健康湯品" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "臺東平原旱稻與小米耕作、農閒打獵" },
      { icon: "🎶", name: "現代新產業", desc: "花環體驗、十字繡文創、音樂文化產業與臺東釋迦農業" }
    ]
  },
  {
    id: "rukai",
    order: 6,
    name: "魯凱族",
    nativeName: "Rukai / Drekay",
    region: "south",
    regionLabel: "南部山區",
    location: "高雄茂林、屏東霧臺、臺東東興村",
    mapPos: { x: 158, y: 356 },
    color: "#0F766E",
    isNew2026: false,
    greeting: { phrase: "Unu, sabaw!", phonetic: "烏努，撒巴烏！（是的，你好）", meaning: "禮貌又溫暖的招呼語（霧台魯凱語真人發音）", audioFile: "audio/rukai.mp3" },
    summary: "尊崇純白百合花與雲豹祖先的石板屋工匠",
    quickIcons: ["🌸 百合花族", "🐆 雲豹傳說", "☕ 神山咖啡"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#CCFBF1"/><path d="M32 12 C22 22 20 34 32 46 C44 34 42 22 32 12 Z" fill="#FFFFFF" stroke="#0F766E" stroke-width="2.5"/><path d="M22 26 C14 30 16 44 32 46" fill="none" stroke="#0F766E" stroke-width="2.5"/><path d="M42 26 C50 30 48 44 32 46" fill="none" stroke="#0F766E" stroke-width="2.5"/><circle cx="32" cy="30" r="3" fill="#F59E0B"/></svg>`,
    culture: {
      bullets: [
        { icon: "🌸", title: "百合花之族", text: "品德優良或勇敢的人才可獲得長老認可配戴百合花" },
        { icon: "👦", title: "長男繼承", text: "社會分頭目、貴族與平民，由家中長男繼承" },
        { icon: "🏠", title: "無水泥石板屋", text: "堆疊天然石板蓋成，堅固防風又涼爽" }
      ],
      tip: "魯凱族非常尊敬雲豹，絕對不可以獵殺雲豹喔！"
    },
    ritual: {
      bullets: [
        { icon: "🫓", title: "小米收穫祭（8月）", text: "用熱石烘烤小米餅占卜明年收成好不好" },
        { icon: "🎠", title: "高空盪鞦韆", text: "用長竹搭起鞦韆盪向天空，象徵祝福與幸福" },
        { icon: "🙏", title: "感恩祈福", text: "全村團聚唱歌跳舞感謝土地照顧" }
      ]
    },
    legend: {
      title: "雲豹帶領尋找新家園",
      steps: [
        { icon: "🐆", label: "起因", text: "祖先跟著一隻神祕雲豹與老鷹翻山越嶺" },
        { icon: "🏞️", label: "經過", text: "雲豹停在霧臺舊好茶不走了，那裡水質清甜肥沃" },
        { icon: "💚", label: "啟示", text: "族人定居下來，從此把雲豹當成領路恩人" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🌸", title: "頭戴白百合花", text: "純白百合花飾象徵聖潔與高尚品德" },
        { icon: "🦋", title: "蝴蝶與百步蛇繡", text: "深藍黑底布用紅黃綠線繡出蝴蝶與百步蛇" },
        { icon: "🪶", title: "雄鷹羽毛", text: "貴族盛裝可配戴雄鷹羽毛展現身分" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#0F172A"/><path d="M40 16 L48 36 L40 56 L32 36 Z" fill="#FFFFFF"/><path d="M20 26 L38 40 L20 54 Z" fill="#14B8A6"/><path d="M60 26 L42 40 L60 54 Z" fill="#14B8A6"/><circle cx="40" cy="40" r="5" fill="#FACC15"/></svg>`
    },
    tools: [
      { icon: "🥂", name: "木雕雙連杯", desc: "兩個連在一起的杯子，兩人共飲象徵深厚友誼" },
      { icon: "🔥", name: "石板烤窯", desc: "利用石板高溫烘烤芋頭乾與美食" },
      { icon: "🪵", name: "精美石雕木雕", desc: "把家族傳說刻畫在門窗與器具上" }
    ],
    food: [
      { icon: "🥔", name: "烘烤芋頭乾", desc: "把芋頭烘得香酥耐放，上山工作最方便" },
      { icon: "🌿", name: "奇拿富", desc: "小米與花生粉包在葉子裡蒸熟，香濃好吃" },
      { icon: "🍖", name: "石板烤肉", desc: "石板慢烤保留原汁原味的山產料理" }
    ],
    industry: [
      { icon: "🍠", name: "傳統生計", desc: "山坡種植小米、芋頭、地瓜與採愛玉" },
      { icon: "🦋", name: "現代新產業", desc: "霧臺神山咖啡、愛玉冰、石板屋民宿與茂林紫斑蝶生態觀光" }
    ]
  },
  {
    id: "tsou",
    order: 7,
    name: "鄒族",
    nativeName: "Cou / Tsou",
    region: "central",
    regionLabel: "中部山湖",
    location: "嘉義阿里山鄉、南投信義鄉久美村",
    mapPos: { x: 130, y: 268 },
    color: "#DC2626",
    isNew2026: false,
    greeting: { phrase: "Yokeoasu, sensei!", phonetic: "優給歐阿蘇，森賽！（老師，願你健康）", meaning: "阿里山鄒族祝福師長平安健康的問候（鄒語真人發音）", audioFile: "audio/tsou.mp3" },
    summary: "守護阿里山庫巴會所與神花金草的勇者",
    quickIcons: ["🏛️ 庫巴會所", "🌺 金草神花", "☕ 阿里山咖啡"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FEE2E2"/><path d="M16 42 L32 16 L48 42 Z" fill="#991B1B"/><rect x="20" y="42" width="24" height="8" rx="2" fill="#78350F"/><circle cx="32" cy="14" r="4" fill="#FDE047"/></svg>`,
    culture: {
      bullets: [
        { icon: "🏛️", title: "庫巴（男子會所）", text: "茅草蓋頂的架高建築，是部落議事與訓練中心" },
        { icon: "🌳", title: "門前神樹赤榕", text: "象徵天神降臨的階梯，大家都很愛護它" },
        { icon: "🌺", title: "金草石斛蘭（神花）", text: "種在庫巴屋頂上，代表戰神看顧族人" }
      ],
      tip: "庫巴是神聖場所，外人與女生不可以隨便爬上去喔！"
    },
    ritual: {
      bullets: [
        { icon: "⚔️", title: "戰祭（Mayasvi）", text: "修剪神樹、迎神與齊唱迎神曲，祈求勇士平安" },
        { icon: "🌾", title: "小米收穫祭", text: "感恩一年小米收成、凝聚家族感情" },
        { icon: "🌺", title: "插戴神花", text: "勇士皮帽插上金草與樹皮條，讓神明認出族人" }
      ]
    },
    legend: {
      title: "神樹楓葉與大螃蟹救災",
      steps: [
        { icon: "🍁", label: "起源", text: "哈莫大神搖動玉山巨楓，掉落的楓葉變成鄒族祖先" },
        { icon: "🦀", label: "大洪水", text: "大鰻魚塞住河道淹水，幸好大螃蟹夾走牠救了大家" },
        { icon: "🌲", label: "啟示", text: "天地萬物相連，小動物也能幫忙度過大難關！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🔥", title: "鮮紅戰袍", text: "男子穿紅色長袖袍，象徵火焰與太陽的力量" },
        { icon: "🦌", title: "柔軟獸皮衣帽", text: "搭配鹿皮或山羌皮製成的皮帽、披肩與皮褲" },
        { icon: "🪶", title: "帝雉羽毛", text: "皮帽上的長羽毛與白樹皮條超帥氣！" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#DC2626"/><rect x="0" y="34" width="80" height="12" fill="#1E293B"/><circle cx="40" cy="40" r="14" fill="#B45309" stroke="#FEF08A" stroke-width="3"/><line x1="40" y1="16" x2="40" y2="28" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    tools: [
      { icon: "🧥", name: "揉皮工藝", desc: "把鹿皮揉得軟軟的做皮衣，既防寒又防水" },
      { icon: "🏹", name: "弓箭與獵刀", desc: "竹木製成的傳統山林狩獵器具" },
      { icon: "🔥", name: "竹筒火把", desc: "祭典與夜間照明用的傳統竹器" }
    ],
    food: [
      { icon: "🎋", name: "阿里山竹筒飯", desc: "米飯裝竹筒烤熟，清香撲鼻" },
      { icon: "🎍", name: "轎篙筍料理", desc: "阿里山特產竹筍，煮湯清脆又鮮甜" },
      { icon: "🍡", name: "小米麻糬", desc: "節慶必備的香Ｑ美味" }
    ],
    industry: [
      { icon: "🦌", name: "傳統生計", desc: "狩獵、鞣製皮革、種小米與旱稻" },
      { icon: "☕", name: "現代新產業", desc: "世界冠軍級阿里山高山咖啡、高山茶、山葵與神話生態旅遊" }
    ]
  },
  {
    id: "saisiyat",
    order: 8,
    name: "賽夏族",
    nativeName: "Saisiyat / SaySiyat",
    region: "north",
    regionLabel: "北部山林",
    location: "新竹五峰鄉、苗栗南庄與獅潭鄉",
    mapPos: { x: 146, y: 128 },
    color: "#374151",
    isNew2026: false,
    greeting: { phrase: "So'o kayzaeh ay?", phonetic: "索歐．凱在．愛？（你好嗎）", meaning: "謙虛和善的問候（賽夏語真人發音）", audioFile: "audio/saisiyat.mp3" },
    summary: "姓氏來自大自然，擁有神聖「矮靈祭」與臀鈴聲",
    quickIcons: ["🔔 臀鈴聲", "🌾 矮靈祭", "🌿 五節芒結"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#F1F5F9"/><polygon points="32,12 46,32 32,52 18,32" fill="#1F2937"/><polygon points="32,20 40,32 32,44 24,32" fill="#DC2626"/><circle cx="32" cy="32" r="4" fill="#FFFFFF"/></svg>`,
    culture: {
      bullets: [
        { icon: "🍃", title: "大自然姓氏", text: "傳統姓氏有「風、日、絲、根、豆」等自然名字" },
        { icon: "🏔️", title: "南北賽夏", text: "分為新竹北賽夏與苗栗南賽夏兩大群" },
        { icon: "🤝", title: "重視謙虛反省", text: "透過世代傳唱祭歌，提醒族人不能驕傲欺負人" }
      ],
      tip: "姓『風』或姓『日』聽起來是不是像大自然裡的小精靈呢？"
    },
    ritual: {
      bullets: [
        { icon: "🌕", title: "矮靈祭（paSta'ay）", text: "每兩年一小祭、十年一大祭，連續三天三夜" },
        { icon: "🔔", title: "臀鈴歌舞", text: "族人圍圈共舞，背後臀鈴發出沙沙節奏向矮靈致歉感謝" },
        { icon: "🌾", title: "綁五節芒草結", text: "參加時要綁上芒草結，代表和平與避邪護身" }
      ]
    },
    legend: {
      title: "矮人（Ta'ay）教導種小米",
      steps: [
        { icon: "🌱", label: "起因", text: "聰明的大力士矮人教會賽夏族如何種植小米" },
        { icon: "😔", label: "經過", text: "後來族人犯錯引起衝突，矮人離別前留下叮嚀" },
        { icon: "🙏", label: "啟示", text: "舉辦矮靈祭反省感恩，永遠記住別人的恩情！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "⬛", title: "紅白黑三色", text: "色彩鮮明對比，象徵熱情、純潔與大地" },
        { icon: "❖", title: "萬字紋與菱紋", text: "背心與裙襬常見整齊交錯的幾何護身圖騰" },
        { icon: "🚩", title: "華麗姓氏肩旗", text: "祭典時男子斜背鏡片與鈴鐺肩旗，非常醒目" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#FFFFFF"/><rect x="0" y="0" width="80" height="18" fill="#111827"/><rect x="0" y="62" width="80" height="18" fill="#111827"/><path d="M22 40 L40 22 L58 40 L40 58 Z" fill="#DC2626"/><path d="M32 40 L40 32 L48 40 L40 48 Z" fill="#FFFFFF"/></svg>`
    },
    tools: [
      { icon: "🔔", name: "臀鈴（Tabaa'sang）", desc: "竹管與薏苡果實、銅鈴串成，跳舞會沙沙作響" },
      { icon: "🌾", name: "五節芒草結", desc: "祭典期間用來祈求平安的護身草結" },
      { icon: "🚩", name: "姓氏肩旗", desc: "代表各姓氏榮耀的高大裝飾旗幟" }
    ],
    food: [
      { icon: "🍡", name: "小米麻糬（Tapa'）", desc: "又軟又香的傳統節慶美食" },
      { icon: "🎋", name: "桂竹筍", desc: "春季盛產的清甜山產好滋味" },
      { icon: "🍄", name: "香菇與山豬肉", desc: "淺山豐富的經典家常菜" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "淺山種植小米、旱稻與狩獵" },
      { icon: "🌲", name: "現代新產業", desc: "南庄與五峰森林觀光、高冷蔬菜、桂竹筍、甜柿與臀鈴文創" }
    ]
  },
  {
    id: "tao",
    order: 9,
    name: "雅美族／達悟族",
    nativeName: "Tao / Yami",
    region: "island",
    regionLabel: "離島海洋",
    location: "臺東縣蘭嶼鄉（唯一海洋離島民族）",
    mapPos: { x: 278, y: 394 },
    color: "#0284C7",
    isNew2026: false,
    greeting: { phrase: "Akokey, sinsi namen!", phonetic: "阿扣凱，星西．那門！（老師好）", meaning: "蘭嶼海風中親切的海洋問候（雅美／達悟語真人發音）", audioFile: "audio/tao.mp3" },
    summary: "蘭嶼海洋航海家，打造「拼板舟」與過「飛魚季」",
    quickIcons: ["🛶 拼板舟", "🐟 飛魚季", "🏠 地下屋"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#E0F2FE"/><path d="M12 36 Q32 52 52 36 L46 44 Q32 50 18 44 Z" fill="#FFFFFF" stroke="#0F172A" stroke-width="2.5"/><circle cx="24" cy="38" r="3.5" fill="#DC2626"/><circle cx="40" cy="38" r="3.5" fill="#DC2626"/><path d="M10 50 Q21 44 32 50 T54 50" fill="none" stroke="#0284C7" stroke-width="3"/></svg>`,
    culture: {
      bullets: [
        { icon: "🏝️", title: "唯一海洋離島族", text: "世居蘭嶼，族人自稱 Tao（意思是「人」）" },
        { icon: "🏠", title: "抗颱地下屋", text: "房子半埋在地下，能躲避夏天強颱又冬暖夏涼" },
        { icon: "🐟", title: "飛魚曆永續智慧", text: "只在春天捕飛魚，其他季節讓魚群休息長大" }
      ],
      tip: "未經船主同意，千萬不能隨便摸或坐上美麗的拼板舟喔！"
    },
    ritual: {
      bullets: [
        { icon: "🐟", title: "招魚祭（春季）", text: "男子穿丁字褲戴銀盔在海邊祈求飛魚游來" },
        { icon: "🛶", title: "新船下水祭", text: "新造好大船時全村男子一起抬船拋向天空慶賀" },
        { icon: "🛑", title: "飛魚終食祭（夏末）", text: "把飛魚乾收起來，提醒大家停止捕抓飛魚" }
      ]
    },
    legend: {
      title: "黑翅飛魚王的海洋約定",
      steps: [
        { icon: "🤒", label: "起因", text: "古時族人把飛魚和其他海味混煮，結果大家生病了" },
        { icon: "💭", label: "經過", text: "飛魚王託夢教大家正確的捕魚季節與烹煮規矩" },
        { icon: "🌊", label: "啟示", text: "遵守規矩不過度捕撈，大海就會永遠照顧我們！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🔵", title: "藍白海洋條紋", text: "男子穿丁字褲與背心；女子穿斜肩衣配條紋長裙" },
        { icon: "🪖", title: "珍貴銀盔", text: "重要慶典男子戴上銀盔與黃金片飾，超威風" },
        { icon: "💃", title: "優雅甩髮舞", text: "女子隨著海浪節奏甩動長髮祈求海上平安" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#FFFFFF"/><rect x="0" y="12" width="80" height="10" fill="#0F172A"/><rect x="0" y="58" width="80" height="10" fill="#0F172A"/><circle cx="40" cy="40" r="14" fill="none" stroke="#DC2626" stroke-width="4"/><circle cx="40" cy="40" r="6" fill="#0F172A"/><path d="M40 20 L40 26 M40 54 L40 60 M20 40 L26 40 M54 40 L60 40" stroke="#DC2626" stroke-width="2.5"/></svg>`
    },
    tools: [
      { icon: "🛶", name: "拼板舟（Tatala）", desc: "不用一根鐵釘拼接而成，船身繪有「船眼紋」指路" },
      { icon: "🪖", name: "藤盔", desc: "用藤條編織的帽子，用來對抗不好的靈體" },
      { icon: "🏺", name: "蘭嶼陶偶", desc: "用陶土捏出可愛生動的捕魚與生活人物" }
    ],
    food: [
      { icon: "🥔", name: "水芋頭與地瓜", desc: "蘭嶼不種稻米，水芋頭是最重要的主食" },
      { icon: "🐟", name: "一夜干飛魚", desc: "海風吹乾的飛魚，烤起來鮮甜美味" },
      { icon: "🐚", name: "飛魚卵與海菜", desc: "充滿太平洋陽光味道的海鮮料理" }
    ],
    industry: [
      { icon: "🎣", name: "傳統生計", desc: "造船捕飛魚與種植水芋田" },
      { icon: "🤿", name: "現代新產業", desc: "蘭嶼潛水與海洋生態導覽、拼板舟體驗、風味餐廳與木雕文創" }
    ]
  },
  {
    id: "thao",
    order: 10,
    name: "邵族",
    nativeName: "Thao / Ita Thao",
    region: "central",
    regionLabel: "中部山湖",
    location: "南投縣魚池鄉日月潭畔（伊達邵）",
    mapPos: { x: 142, y: 214 },
    color: "#0D9488",
    isNew2026: false,
    greeting: { phrase: "Fuifuilh a shinshí, maqitan ihu?", phonetic: "呼伊呼伊・阿・星西，馬奇丹・伊呼？（老師，你好嗎）", meaning: "日月潭伊達邵的親切問候（邵語真人發音）", audioFile: "audio/thao.mp3" },
    summary: "守護日月潭的湖畔民族，擁有美妙「杵音」",
    quickIcons: ["🦌 白鹿傳說", "🎶 邵族杵音", "🧺 祖靈籃"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#CCFBF1"/><ellipse cx="32" cy="40" rx="20" ry="8" fill="#0284C7"/><path d="M18 36 L32 16 L46 36 Z" fill="#FFFFFF" stroke="#0D9488" stroke-width="2.5"/><circle cx="32" cy="27" r="4" fill="#F59E0B"/></svg>`,
    culture: {
      bullets: [
        { icon: "🏞️", title: "伊達邵＝我們是人", text: "人口雖少，卻在日月潭保存非常獨特的文化" },
        { icon: "🧺", title: "公媽籃（祖靈籃）", text: "不設神像，每戶供奉裝有祖先衣物的籃子" },
        { icon: "🏝️", title: "拉魯島聖地", text: "日月潭中央的小島，是最高祖靈居住的地方" }
      ],
      tip: "是由女性祭司『先生媽（Shinshi）』負責與祖靈溝通祈福喔！"
    },
    ritual: {
      bullets: [
        { icon: "🎊", title: "祖靈祭（換年祭）", text: "農曆八月最盛大的新年，持續好幾天祈福" },
        { icon: "🤝", title: "牽田圓圈舞", text: "全族手牽手跳起莊嚴溫暖的傳統歌舞" },
        { icon: "🎶", title: "深夜敲杵音", text: "祭典晚上敲擊木杵演奏美妙音階迎接新年" }
      ]
    },
    legend: {
      title: "追逐白鹿發現日月潭",
      steps: [
        { icon: "🦌", label: "起因", text: "祖先在阿里山打獵時，遇見一隻閃亮雪白的鹿" },
        { icon: "💧", label: "經過", text: "追著白鹿翻山越嶺，白鹿跑進美麗的日月潭消失" },
        { icon: "🏡", label: "啟示", text: "發現湖裡魚蝦豐富，族人從此定居守護這片湖水" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "❤️", title: "紅黑白經典色", text: "女生穿紅色長袖配黑白長裙；男生穿白背心短褲" },
        { icon: "📐", title: "簡潔條紋幾何", text: "象徵太陽的溫暖、湖水的深沉與祖先的祝福" },
        { icon: "🪶", title: "珠飾頭冠", text: "盛裝時頭戴串珠與羽毛飾品，典雅亮眼" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#DC2626"/><rect x="0" y="24" width="80" height="12" fill="#FFFFFF"/><rect x="0" y="44" width="80" height="12" fill="#0F172A"/><path d="M12 12 L28 12 L20 20 Z" fill="#FDE047"/><path d="M52 12 L68 12 L60 20 Z" fill="#FDE047"/></svg>`
    },
    tools: [
      { icon: "🎶", name: "長短木杵（杵音）", desc: "原本用來搗小米，敲石板卻發出 Do-Re-Mi 美妙音階！" },
      { icon: "🛶", name: "湖畔獨木舟", desc: "早期划行日月潭捕魚用的輕巧木船" },
      { icon: "🌿", name: "浮嶼誘魚法", desc: "在水面蓋小草屋吸引魚蝦來住，超有生態智慧" }
    ],
    food: [
      { icon: "🐟", name: "總統魚與奇力魚", desc: "靠湖吃湖，享用日月潭鮮甜的湖魚料理" },
      { icon: "🍡", name: "小米麻糬", desc: "用木杵搗出來的香Ｑ小米點心" },
      { icon: "🍵", name: "紅茶茶葉蛋", desc: "結合魚池鄉紅茶香的人氣小吃" }
    ],
    industry: [
      { icon: "🎣", name: "傳統生計", desc: "日月潭浮嶼捕魚與旱稻農耕" },
      { icon: "🚤", name: "現代新產業", desc: "伊達邵老街觀光、日月潭紅茶、杵音文化展演與生態導覽" }
    ]
  },
  {
    id: "kavalan",
    order: 11,
    name: "噶瑪蘭族",
    nativeName: "Kebalan / Kavalan",
    region: "east",
    regionLabel: "東部海岸",
    location: "發源宜蘭，現居花蓮豐濱新社、臺東長濱",
    mapPos: { x: 238, y: 138 },
    color: "#0369A1",
    isNew2026: false,
    greeting: { phrase: "Nngi aisu ni?", phonetic: "恩宜．愛蘇．尼？（你好嗎）", meaning: "來自海岸與平原的問候（噶瑪蘭語真人發音）", audioFile: "audio/kavalan.mp3" },
    summary: "擁有國家級「香蕉絲織布」工藝的海岸平原民族",
    quickIcons: ["🍌 香蕉絲織布", "🦀 浪花蟹", "🌾 海景梯田"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#E0F2FE"/><path d="M22 48 C18 30 24 16 32 12 C40 16 46 30 42 48 Z" fill="#16A34A"/><path d="M32 14 L32 48" stroke="#FEF08A" stroke-width="2.5"/><path d="M12 52 Q32 44 52 52" fill="none" stroke="#0369A1" stroke-width="3"/></svg>`,
    culture: {
      bullets: [
        { icon: "🌾", title: "名字的意思", text: "Kebalan 就是「住在平原的人」，也是宜蘭舊名由來" },
        { icon: "📜", title: "正名成功（2002）", text: "祖先沿海岸移居花東，經多年努力恢復原住民身分" },
        { icon: "🔮", title: "女巫師文化", text: "部落有女性祭司 Mtiu 負責祈福與治病儀式" }
      ],
      tip: "花蓮新社部落緊鄰太平洋的海景稻田，是他們用心守護的家園！"
    },
    ritual: {
      bullets: [
        { icon: "🌊", title: "海祭（Laligi）", text: "男子到海邊插竹子敬海神，祈求捕魚平安" },
        { icon: "🙏", title: "祈福祭（Kisaiz）", text: "由女巫師主持，為生病或需要的族人祈安" },
        { icon: "🌾", title: "豐年祭（Palilin）", text: "年終感謝祖靈並把米食分享給親友" }
      ]
    },
    legend: {
      title: "海神的女兒與海上冒險",
      steps: [
        { icon: "⛵", label: "起因", text: "一位勇敢勇士出海遇風浪，漂流到海神國度" },
        { icon: "👸", label: "經過", text: "他娶了海神女兒，並學到許多航海與捕魚技巧" },
        { icon: "🌊", label: "啟示", text: "無論搬到哪裡，只要勇敢善良就能開創新生活" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🍌", title: "香蕉絲織布（Lala）", text: "刮取香蕉樹幹纖維織成透氣涼爽的淡米色布料" },
        { icon: "🎨", title: "三色幾何刺繡", text: "在香蕉絲布上搭配紅、黑、白條紋與梯田紋" },
        { icon: "👑", title: "自然質感", text: "全臺獨一無二的植物纖維編織美學" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#FEF3C7"/><rect x="0" y="16" width="80" height="8" fill="#1E293B"/><rect x="0" y="56" width="80" height="8" fill="#1E293B"/><path d="M12 40 L26 28 L40 40 L54 28 L68 40 L54 52 L40 40 L26 52 Z" fill="#DC2626"/></svg>`
    },
    tools: [
      { icon: "🧵", name: "香蕉絲刮刀與織機", desc: "將香蕉莖刮出細絲、接線織布的國家級工藝工具" },
      { icon: "🦀", name: "浪花蟹手網", desc: "在海浪沙灘邊捕捉浪花蟹的小巧手網" },
      { icon: "👒", name: "林投葉編織", desc: "用海邊植物編出遮陽帽與置物盒" }
    ],
    food: [
      { icon: "🦀", name: "酥炸浪花蟹", desc: "海岸邊的特產，香酥可口超特別" },
      { icon: "🍚", name: "海稻米與石蚵", desc: "配海風長大的稻米與海邊鮮甜海菜" },
      { icon: "🍡", name: "糯米杜侖", desc: "年節不可少的傳統麻糬點心" }
    ],
    industry: [
      { icon: "🌊", name: "傳統生計", desc: "水稻耕作與沿岸捕魚採集" },
      { icon: "👜", name: "現代新產業", desc: "香蕉絲文創包包與帽子、新社海景梯田稻米與生態導覽" }
    ]
  },
  {
    id: "truku",
    order: 12,
    name: "太魯閣族",
    nativeName: "Truku",
    region: "east",
    regionLabel: "東部海岸",
    location: "花蓮秀林、萬榮、卓溪及南投仁愛",
    mapPos: { x: 212, y: 168 },
    color: "#059669",
    isNew2026: false,
    greeting: { phrase: "Embiyax su, mtgsa!", phonetic: "恩比亞．蘇，母特格撒！（老師好）", meaning: "如山谷回音般響亮的招呼（太魯閣語真人發音）", audioFile: "audio/truku.mp3" },
    summary: "守望壯麗大理石峽谷、身穿純白織衣的勇士",
    quickIcons: ["⛰️ 太魯閣峽谷", "🎹 傳統木琴", "🍌 香蕉飯"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#D1FAE5"/><polygon points="8,50 24,18 36,50" fill="#065F46"/><polygon points="28,50 42,14 56,50" fill="#059669"/><path d="M22 36 L32 26 L42 36 L32 46 Z" fill="#FFFFFF"/></svg>`,
    culture: {
      bullets: [
        { icon: "🏞️", title: "翻越中央山脈", text: "約三百年前從南投東遷，定居花蓮立霧溪峽谷" },
        { icon: "📜", title: "遵守 Gaya", text: "重視祖先訓示、家族長老意見、誠實與分享" },
        { icon: "🌟", title: "正名第 12 族（2004）", text: "著名的太魯閣國家公園就是以他們命名的喔！" }
      ],
      tip: "白石山上的神石是太魯閣族非常神聖的起源地標！"
    },
    ritual: {
      bullets: [
        { icon: "🙏", title: "感恩祭（Mgay Bari）", text: "每年秋季感謝祖靈保佑收成與部落平安" },
        { icon: "🏹", title: "傳統技藝競賽", text: "祭典中展示織布、射箭與鋸木頭等生活好本領" },
        { icon: "🎹", title: "木琴合奏", text: "敲打四根天然木條演奏清脆動聽的山林樂章" }
      ]
    },
    legend: {
      title: "白石山巨石裂開的起源",
      steps: [
        { icon: "🪨", label: "起因", text: "中央山脈白石山上有一顆巨大無比的神石" },
        { icon: "✨", label: "經過", text: "神石裂開走出一對男女祖先，祈禱後開始耕作織布" },
        { icon: "🏔️", label: "啟示", text: "人來自大地山林，要永遠感謝土地母親的養育" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🤍", title: "純白主色調", text: "像峽谷雲霧一樣純潔乾淨的白色苧麻布" },
        { icon: "👁️", title: "紅黑綠菱形紋", text: "白色衣袖與背心上織有代表祖靈眼睛的菱紋" },
        { icon: "👒", title: "白色珠帽", text: "男女搭配白色珠飾或藤帽，俐落有精神" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><rect x="0" y="10" width="80" height="8" fill="#0F172A"/><rect x="0" y="62" width="80" height="8" fill="#0F172A"/><polygon points="24,40 36,26 48,40 36,54" fill="#DC2626"/><polygon points="44,40 56,26 68,40 56,54" fill="#059669"/></svg>`
    },
    tools: [
      { icon: "🎹", name: "傳統木琴（Tatang）", desc: "四根不同音高木條放在腿上敲打的樂器" },
      { icon: "🪈", name: "獵首笛（Pgagu）", desc: "現今用來吹奏優美思念曲調的竹笛" },
      { icon: "🧥", name: "山棕簑衣", desc: "用天然棕櫚葉編成的防雨斗篷" }
    ],
    food: [
      { icon: "🍌", name: "香蕉飯", desc: "糯米混合香蕉包月桃葉蒸熟，香甜軟Ｑ" },
      { icon: "🎋", name: "小米竹筒飯", desc: "帶著竹香的高山傳統主食" },
      { icon: "🥬", name: "山蘇野菜湯", desc: "清脆爽口的花蓮山林美味" }
    ],
    industry: [
      { icon: "🏔️", name: "傳統生計", desc: "山田燒墾與山林狩獵" },
      { icon: "🧭", name: "現代新產業", desc: "太魯閣峽谷生態旅遊、剝皮辣椒與山蘇農產、織布工坊" }
    ]
  },
  {
    id: "sakizaya",
    order: 13,
    name: "撒奇萊雅族",
    nativeName: "Sakizaya",
    region: "east",
    regionLabel: "東部海岸",
    location: "花蓮奇萊平原（花蓮市、吉安、壽豐等）",
    mapPos: { x: 236, y: 194 },
    color: "#9F1239",
    isNew2026: false,
    greeting: { phrase: "Mahica kiso, saydan?", phonetic: "馬希札．奇索，賽丹？（你好嗎，老師）", meaning: "奇萊平原的熱情問候（撒奇萊雅語真人發音）", audioFile: "audio/sakizaya.mp3" },
    summary: "隱姓埋名百年後重生、舉行「火神祭」的勇士",
    quickIcons: ["🔥 火神祭", "🎋 刺竹圍牆", "💛 土金色服"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FFE4E6"/><path d="M32 10 C22 24 18 36 24 46 C28 52 36 52 40 46 C46 36 42 24 32 10 Z" fill="#E11D48"/><path d="M32 22 C27 30 26 38 32 45 C38 38 37 30 32 22 Z" fill="#FBBF24"/></svg>`,
    culture: {
      bullets: [
        { icon: "🛡️", title: "奇萊名字來源", text: "花蓮「奇萊平原」就是來自撒奇萊雅族的發音" },
        { icon: "⏳", title: "百年等待（2007正名）", text: "戰役後為保護族人躲進阿美族裡，百年後勇敢正名" },
        { icon: "🎋", title: "刺竹防禦", text: "過去會在部落四周種滿帶刺竹子保護家園" }
      ],
      tip: "在火神祭中，有五位代表紅綠藍白黑的神使傳遞希望喔！"
    },
    ritual: {
      bullets: [
        { icon: "🔥", title: "火神祭（10月）", text: "夜晚在圓錐祭屋點燃神聖大火，祈求光明與重生" },
        { icon: "🌈", title: "五色神使", text: "紅綠藍白黑五位使者分別代表不同自然祝福力量" },
        { icon: "🌾", title: "豐年祭", text: "夏天也會團聚歌舞慶祝稻米收成" }
      ]
    },
    legend: {
      title: "巴拉瑪火神與刺竹圍牆",
      steps: [
        { icon: "🎋", label: "起因", text: "祖先種滿刺竹當城堡，團結保護奇萊平原家園" },
        { icon: "🔥", label: "經過", text: "經歷戰火後像小種子般散開，在心中守住名字" },
        { icon: "🌱", label: "啟示", text: "只要不放棄記憶與希望，就能像火鳳凰浴火重生！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "💛", title: "土金色與暗紅色", text: "土金色代表奇萊大地，暗紅象徵勇敢歷史記憶" },
        { icon: "🔥", title: "火苗與眼淚珠飾", text: "三角形刺繡像跳動的火苗，珠飾提醒珍惜和平" },
        { icon: "🎋", title: "綠色竹紋", text: "代表保護部落的刺竹圍牆" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#9F1239"/><rect x="0" y="28" width="80" height="24" fill="#D97706"/><polygon points="20,40 30,22 40,40" fill="#FDE047"/><polygon points="40,40 50,22 60,40" fill="#FDE047"/><circle cx="40" cy="64" r="4" fill="#10B981"/></svg>`
    },
    tools: [
      { icon: "🎋", name: "刺竹生活器具", desc: "搭圍牆與製作堅固的竹編魚筌、籃子" },
      { icon: "🌿", name: "九芎木枝", desc: "火神祭時用來灑聖水祈福的神聖植物" },
      { icon: "🕸️", name: "八卦魚網", desc: "在花蓮溪流捕魚的傳統漁具" }
    ],
    food: [
      { icon: "🍡", name: "糯米杜侖", desc: "花蓮好米搗出的香Ｑ麻糬" },
      { icon: "🥬", name: "山苦瓜與野菜湯", desc: "清熱健康的平原野菜料理" },
      { icon: "🐟", name: "竹筒鮮魚湯", desc: "用傳統方式煮出魚肉原汁鮮甜" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "奇萊平原水稻耕作、捕魚與採集" },
      { icon: "🎉", name: "現代新產業", desc: "花蓮優質好米推廣、文化園區導覽與火神祭文化觀光" }
    ]
  },
  {
    id: "seediq",
    order: 14,
    name: "賽德克族",
    nativeName: "Seediq",
    region: "central",
    regionLabel: "中部山湖",
    location: "南投仁愛鄉、花蓮卓溪與秀林鄉",
    mapPos: { x: 178, y: 188 },
    color: "#B45309",
    isNew2026: false,
    greeting: { phrase: "Sndamac su!", phonetic: "森達馬茲．蘇！（你好／好久不見）", meaning: "對朋友或師長說的親切問候（德固達雅賽德克語真人發音）", audioFile: "audio/seediq.mp3" },
    summary: "「真正的人」！遵守祖靈規範就能跨越彩虹橋",
    quickIcons: ["🌈 彩虹橋", "🧶 苧麻織布", "☕ 清流咖啡"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FEF3C7"/><path d="M12 44 A20 20 0 0 1 52 44" fill="none" stroke="#DC2626" stroke-width="4"/><path d="M17 44 A15 15 0 0 1 47 44" fill="none" stroke="#F59E0B" stroke-width="4"/><path d="M22 44 A10 10 0 0 1 42 44" fill="none" stroke="#0284C7" stroke-width="4"/></svg>`,
    culture: {
      bullets: [
        { icon: "🧑", title: "賽德克．巴萊", text: "Seediq 是「人」，Balay 是「真正」——真正的人！" },
        { icon: "🌈", title: "彩虹橋信仰", text: "相信遵守 Gaya、勇敢誠實的人，將來能走過彩虹橋" },
        { icon: "🌟", title: "三大語群（2008正名）", text: "包含德克達雅、都達、德路固三大語群" }
      ],
      tip: "男子勇敢負責、女子學會織布，是成為「真正的人」的重要條件！"
    },
    ritual: {
      bullets: [
        { icon: "🌱", title: "播種祭", text: "長老帶領祈求陽光雨露剛好，種子順利發芽" },
        { icon: "🌾", title: "收穫祭與祖靈祭", text: "感謝祖先庇佑，把新收成的小米與地瓜分送親友" },
        { icon: "🤝", title: "分享文化", text: "慶典中最常看到族人互相分享獵物與織布" }
      ]
    },
    legend: {
      title: "神木巨石與彩虹橋約定",
      steps: [
        { icon: "🌳", label: "起因", text: "深山有一棵一半木頭、一半石頭的神奇大樹（Pusu Qhuni）" },
        { icon: "👫", label: "經過", text: "男女祖先從大樹誕生，約定要做光明正大的人" },
        { icon: "🌈", label: "啟示", text: "誠實勇敢、對自己負責，才能走過美麗的彩虹橋！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🟥", title: "鮮明紅白對比", text: "白底配紅色條紋，展現山林勇士熱情精神" },
        { icon: "🧶", title: "純手工苧麻布", text: "從剝麻、紡線到織布，全程手工堅固耐用" },
        { icon: "🧣", title: "長衣披肩與綁腿", text: "男女都有整齊美觀的織紋披肩與護腳綁腿" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/><rect x="0" y="14" width="80" height="14" fill="#DC2626"/><rect x="0" y="52" width="80" height="14" fill="#DC2626"/><polygon points="16,40 28,30 40,40 28,50" fill="#1E293B"/><polygon points="40,40 52,30 64,40 52,50" fill="#1E293B"/></svg>`
    },
    tools: [
      { icon: "🧵", name: "傳統織布機", desc: "保留完整古法剝麻紡紗編織技術" },
      { icon: "🎵", name: "多簧片口簧琴", desc: "有時是多片竹銅簧片的高難度演奏版！" },
      { icon: "🔪", name: "山刀與木臼", desc: "山林開路、搗小米不可或缺的工具" }
    ],
    food: [
      { icon: "🍌", name: "香蕉飯", desc: "熟香蕉泥揉進糯米包葉蒸熟，甜美香軟" },
      { icon: "🍖", name: "烤山豬肉", desc: "配山當歸葉燉湯，暖身又美味" },
      { icon: "🍠", name: "地瓜與芋頭", desc: "高山日常最常吃的天然主食" }
    ],
    industry: [
      { icon: "⛰️", name: "傳統生計", desc: "高山農耕與山林狩獵" },
      { icon: "☕", name: "現代新產業", desc: "清流部落賽德克咖啡、高山茶、傳統織布體驗與山林旅遊" }
    ]
  },
  {
    id: "hlaalua",
    order: 15,
    name: "拉阿魯哇族",
    nativeName: "Hla'alua",
    region: "south",
    regionLabel: "南部山區",
    location: "高雄市桃源區、那瑪夏區（第 15 族）",
    mapPos: { x: 150, y: 312 },
    color: "#0E7490",
    isNew2026: false,
    greeting: { phrase: "Mavacangi u i, pakiaturua?", phonetic: "馬瓦章伊．烏．伊，巴奇阿圖魯阿？（老師你好嗎）", meaning: "高雄桃源山谷的親切問候（拉阿魯哇語真人發音）", audioFile: "audio/hlaalua.mp3" },
    summary: "住在高雄山區，卻將 12 顆「聖貝」視為神明",
    quickIcons: ["🐚 聖貝祭", "🪶 羽毛頭飾", "🍈 高山愛玉"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#CFFAFE"/><path d="M16 42 C16 24 24 16 32 16 C40 16 48 24 48 42 Z" fill="#FFFFFF" stroke="#0E7490" stroke-width="2.5"/><path d="M32 16 L32 42 M24 20 L28 42 M40 20 L36 42" stroke="#0E7490" stroke-width="2"/><ellipse cx="32" cy="44" rx="16" ry="4" fill="#F59E0B"/></svg>`,
    culture: {
      bullets: [
        { icon: "🐚", title: "以貝為神", text: "全臺唯一把十二顆「聖貝（Takiaru）」當神明祭拜的族群" },
        { icon: "🌟", title: "2014 年正名", text: "原本被歸為鄒族，努力找回身分成為第 15 族" },
        { icon: "👴", title: "長老與主祭核心", text: "重視世襲主祭家系與嚴謹的祭儀規範" }
      ],
      tip: "十二顆聖貝分別代表勇猛、狩獵、健康、豐收等不同守護神靈！"
    },
    ritual: {
      bullets: [
        { icon: "🐚", title: "聖貝祭（Miatungusu）", text: "主祭從陶甕取出聖貝，放入竹筒酒液中「薦酒」" },
        { icon: "🔴", title: "神蹟變紅", text: "如果白貝殼慢慢變紅，代表祖靈歡喜降臨賜福！" },
        { icon: "🙌", title: "拋貝奪福", text: "儀式尾聲還會拋貝讓大家接住祝福" }
      ]
    },
    legend: {
      title: "小矮人贈送的護身聖貝",
      steps: [
        { icon: "🤝", label: "起因", text: "祖先曾與友善的小矮人（Kavurua）當鄰居" },
        { icon: "🐚", label: "經過", text: "搬家離別時，小矮人把珍貴聖貝裝甕送給族人" },
        { icon: "💖", label: "啟示", text: "好朋友送的紀念物與承諾，不管多久都要好好珍惜！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🪶", title: "兩側羽毛頭飾", text: "女子頭戴白羽毛飾品，紀念公雞去跟太陽談判的故事" },
        { icon: "🔵", title: "紅白藍黑配色", text: "藍黑底服飾搭配紅白背心與手工編織腰帶" },
        { icon: "🐚", title: "貝殼串珠飾品", text: "胸前佩戴貝殼項鍊，充滿山林神祕感" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#0E7490"/><path d="M26 52 Q20 28 32 16 Q34 32 34 52 Z" fill="#FFFFFF"/><path d="M54 52 Q60 28 48 16 Q46 32 46 52 Z" fill="#FFFFFF"/><rect x="14" y="54" width="52" height="10" rx="4" fill="#DC2626"/></svg>`
    },
    tools: [
      { icon: "🏺", name: "封存聖貝的陶甕", desc: "平日妥善收藏神聖貝殼的專用古甕" },
      { icon: "🎋", name: "薦酒竹筒", desc: "聖貝祭中盛裝酒液進行儀式的竹筒" },
      { icon: "🏹", name: "獵具與織帶機", desc: "傳統打獵弓箭與編織腰帶工具" }
    ],
    food: [
      { icon: "🌾", name: "小米與旱稻", desc: "山區農耕收成的重要主食" },
      { icon: "🐟", name: "鮮甜溪魚溪蝦", desc: "在清澈山溪裡捕獲的天然美味" },
      { icon: "🥬", name: "山林野菜湯", desc: "節慶肉湯搭配當季新鮮野菜" }
    ],
    industry: [
      { icon: "🏹", name: "傳統生計", desc: "山區燒墾農耕、狩獵與溪流漁撈" },
      { icon: "🍈", name: "現代新產業", desc: "高雄桃源高山愛玉、梅子、金煌芒果、山茶與聖貝祭文化觀光" }
    ]
  },
  {
    id: "kanakanavu",
    order: 16,
    name: "卡那卡那富族",
    nativeName: "Kanakanavu",
    region: "south",
    regionLabel: "南部山區",
    location: "高雄市那瑪夏區（第 16 族）",
    mapPos: { x: 126, y: 300 },
    color: "#15803D",
    isNew2026: false,
    greeting: { phrase: "Takiturua, mamanung kara kasu?", phonetic: "達奇圖魯阿，馬馬嫩．嘎拉．嘎蘇？（老師你好嗎）", meaning: "那瑪夏溪谷傳來的親切問候（卡那卡那富語真人發音）", audioFile: "audio/kanakanavu.mp3" },
    summary: "紀念少年英雄「那瑪夏」，吃飯前先分享給祖靈",
    quickIcons: ["🌾 米貢祭", "🌊 河祭護溪", "✨ 螢火蟲鄉"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#DCFCE7"/><path d="M20 46 Q24 20 32 14 Q40 20 44 46" fill="none" stroke="#15803D" stroke-width="4" stroke-linecap="round"/><circle cx="32" cy="24" r="5" fill="#F59E0B"/><path d="M12 50 Q22 44 32 50 T52 50" fill="none" stroke="#0284C7" stroke-width="3"/></svg>`,
    culture: {
      bullets: [
        { icon: "🎋", title: "住在麻竹林的人", text: "世居高雄那瑪夏區，2014 年正式成為第 16 族" },
        { icon: "🥣", title: "先分享給靈界", text: "吃飯前會向外彈一點食物（maritamu），請祖靈一起吃" },
        { icon: "🦸", title: "紀念少年英雄", text: "地名「那瑪夏」就是紀念救全村的英雄 Masia" }
      ],
      tip: "吃飯前先跟看不見的祖靈朋友分享，是不是很有禮貌呢！"
    },
    ritual: {
      bullets: [
        { icon: "🌾", title: "米貢祭（Mikongu）", text: "感恩小米收成，長老用苧麻繩為族人祈福驅邪" },
        { icon: "🔥", title: "圍繞塘火歌舞", text: "回男子集會所（cakʉrʉ）報戰功並歡慶豐收" },
        { icon: "🌊", title: "河祭（Pasikarai）", text: "帶小米糕到溪邊感謝魚蝦與河神，提醒絕不汙染河川" }
      ]
    },
    legend: {
      title: "少年英雄 Masia 疏通洪水",
      steps: [
        { icon: "🌊", label: "起因", text: "巨大鰻魚堵住溪水造成大洪水，淹沒部落" },
        { icon: "🔱", label: "經過", text: "勇敢少年 Masia 潛入深水奮戰，終於疏通河道" },
        { icon: "❤️", label: "啟示", text: "把地名取為「那瑪夏」，永遠記住守護家鄉的勇氣" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🧵", title: "考證復振族服", text: "風災後對照老照片與文物，重新織回美麗族服" },
        { icon: "🖤", title: "黑紅白三色", text: "沉穩黑底搭配鮮紅與白條紋，象徵河川與大地" },
        { icon: "👒", title: "皮帽與織布頭帶", text: "男戴皮帽、女戴細緻織紋頭帶，高雅大方" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#14532D"/><rect x="0" y="18" width="80" height="10" fill="#FFFFFF"/><rect x="0" y="34" width="80" height="12" fill="#DC2626"/><rect x="0" y="52" width="80" height="10" fill="#FFFFFF"/><circle cx="40" cy="40" r="4" fill="#FDE047"/></svg>`
    },
    tools: [
      { icon: "🏛️", name: "男子集會所", desc: "部落開會、舉辦米貢祭與訓練的中心（cakʉrʉ）" },
      { icon: "🔥", name: "塘火與火把", desc: "米貢祭點燃希望與驅邪的重要象徵" },
      { icon: "🪢", name: "祈福苧麻繩", desc: "長老為族人加持平安的傳統天然繩" }
    ],
    food: [
      { icon: "🍡", name: "Pepe（小米糕）", desc: "小米搗成黏Ｑ狀，黏在柱子祈福並分送大家吃" },
      { icon: "🌾", name: "小米與旱稻", desc: "搭配玉米、地瓜與芋頭的營養主食" },
      { icon: "🎋", name: "冬筍與龍鬚菜", desc: "那瑪夏山林清甜脆嫩的招牌蔬菜" }
    ],
    industry: [
      { icon: "🎣", name: "傳統生計", desc: "山地農耕、狩獵與溪流捕魚" },
      { icon: "✨", name: "現代新產業", desc: "春天賞螢火蟲生態季、水蜜桃、脆梅、冬筍與愛玉" }
    ]
  },
  {
    id: "siraya",
    order: 17,
    name: "西拉雅族",
    nativeName: "Siraya",
    region: "south",
    regionLabel: "南部平原",
    location: "臺南、高雄平原與淺山（★ 2026 最新第 17 族！）",
    mapPos: { x: 96, y: 328 },
    color: "#D97706",
    isNew2026: true,
    greeting: { phrase: "Tabe! Mariyang wagi!", phonetic: "搭背！馬里揚・瓦吉！（你好！日安）", meaning: "西拉雅族最親切的見面問候語，歡迎認識臺灣第 17 族！", audioFile: null, externalAudioUrl: "https://ierct.tn.edu.tw/%e8%87%ba%e5%8d%97%e5%b8%82%e8%a5%bf%e6%8b%89%e9%9b%85%e8%aa%9e%e5%b8%82%e6%9c%ac%e6%95%99%e6%9d%90-%e7%ac%ac1%e9%9a%8e/" },
    summary: "2026 年正名第 17 族！崇拜「祀壺」與夜祭「牽曲」",
    quickIcons: ["⭐ 2026第17族", "🏺 祀壺信仰", "🌙 夜祭牽曲"],
    emblemSvg: `<svg viewBox="0 0 64 64" width="48" height="48"><circle cx="32" cy="32" r="28" fill="#FEF3C7"/><path d="M24 22 L40 22 L38 28 C44 33 44 46 32 48 C20 46 20 33 26 28 Z" fill="#B45309"/><rect x="26" y="18" width="12" height="4" rx="2" fill="#92400E"/><path d="M25 36 Q32 32 39 36" fill="none" stroke="#FEF08A" stroke-width="2.5"/><circle cx="32" cy="12" r="3.5" fill="#EC4899"/></svg>`,
    culture: {
      bullets: [
        { icon: "⭐", title: "2026 年第 17 族", text: "2026 年 7 月 30 日正式核定為第 17 個法定原住民族！" },
        { icon: "🏺", title: "祀壺信仰（不設神像）", text: "把裝有聖水（向水）的陶壺當作祖靈「阿立祖」象徵" },
        { icon: "📜", title: "母系社會與新港文書", text: "女性祭司「尪姨」領祭；四百年前就會用羅馬字拼寫族語！" }
      ],
      tip: "昔日臺南四大社（新港、蕭壠、目加溜灣、麻豆）就是西拉雅族的家園！"
    },
    ritual: {
      bullets: [
        { icon: "🌙", title: "夜祭（農曆9月）", text: "在寧靜夜晚於公廨舉辦感恩祭，酬謝阿立祖庇佑" },
        { icon: "🎶", title: "赤腳唱牽曲", text: "女子赤腳交叉牽手圍圓圈，二進一退吟唱古語牽曲" },
        { icon: "🌸", title: "配戴花環", text: "參與祭典時頭戴澤蘭、圓仔花編成的花環向祖靈致敬" }
      ]
    },
    legend: {
      title: "阿立祖與向水的約定",
      steps: [
        { icon: "🌾", label: "起因", text: "阿立祖帶領祖先開墾嘉南平原，學會種田生活" },
        { icon: "💧", label: "經過", text: "祂把祝福化為清澈「向水」，住在公廨的陶壺裡" },
        { icon: "🙏", label: "啟示", text: "飲水思源、記住祖先走過的路，文化就能永遠傳承！" }
      ]
    },
    clothing: {
      bullets: [
        { icon: "🤍", title: "樸素典雅黑白", text: "早期以白與黑色為底，近年考究古文物重新縫製復振" },
        { icon: "🐦", title: "平原動植物刺繡", text: "十字繡與平針繡出環頸雉、狗、酢醬草與八瓣花" },
        { icon: "🌺", title: "自然花環配飾", text: "搭配鮮花頭環，展現平原母親的溫柔" }
      ],
      patternSvg: `<svg viewBox="0 0 80 80" width="72" height="72"><rect width="80" height="80" rx="10" fill="#FAF7F2" stroke="#D97706" stroke-width="2"/><rect x="0" y="10" width="80" height="8" fill="#1E293B"/><rect x="0" y="62" width="80" height="8" fill="#1E293B"/><circle cx="40" cy="40" r="10" fill="none" stroke="#C84B31" stroke-width="3"/><path d="M40 24 L40 56 M24 40 L56 40 M29 29 L51 51 M51 29 L29 51" stroke="#D97706" stroke-width="2.5"/></svg>`
    },
    tools: [
      { icon: "🏺", name: "祀壺與向缸", desc: "公廨裡裝著聖水、代表阿立祖的神聖陶壺" },
      { icon: "🎋", name: "竹筒裝水", desc: "傳統生活與儀式中盛水用的環保竹筒" },
      { icon: "👜", name: "刺繡斜背袋", desc: "繡滿八瓣花與幾何紋的隨身攜物袋" }
    ],
    food: [
      { icon: "🍙", name: "米買（Mai）與粽子", desc: "祭拜阿立祖必備的傳統古早味糯米糰與竹葉粽" },
      { icon: "🍚", name: "平原稻米與糯米", desc: "物產豐富的嘉南平原帶來香噴噴米食" },
      { icon: "🐟", name: "古早味鹽醃魚", desc: "早年沿海族人喜愛的鹽醃發酵海產料理" }
    ],
    industry: [
      { icon: "🌾", name: "傳統生計", desc: "稻作農業、漁撈與鹿皮貿易" },
      { icon: "🥭", name: "現代新產業", desc: "西拉雅風景區文化生態旅遊、十字繡與陶壺文創、東山咖啡與玉井芒果" }
    ]
  }
];
