var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });

// scripts/node_modules/mingyu-core/dist/divination/hexagram-data.js
var trigramsByBinary = {
  "111": { name: "乾", symbol: "☰", nature: "天", element: "金", lines: [1, 1, 1] },
  "110": { name: "兑", symbol: "☱", nature: "泽", element: "金", lines: [1, 1, 0] },
  "101": { name: "离", symbol: "☲", nature: "火", element: "火", lines: [1, 0, 1] },
  "001": { name: "震", symbol: "☳", nature: "雷", element: "木", lines: [0, 0, 1] },
  "011": { name: "巽", symbol: "☴", nature: "风", element: "木", lines: [0, 1, 1] },
  "010": { name: "坎", symbol: "☵", nature: "水", element: "水", lines: [0, 1, 0] },
  "100": { name: "艮", symbol: "☶", nature: "山", element: "土", lines: [1, 0, 0] },
  "000": { name: "坤", symbol: "☷", nature: "地", element: "土", lines: [0, 0, 0] }
};
var trigramsByIndex = {
  1: trigramsByBinary["111"],
  // 乾
  2: trigramsByBinary["110"],
  // 兑
  3: trigramsByBinary["101"],
  // 离
  4: trigramsByBinary["001"],
  // 震
  5: trigramsByBinary["011"],
  // 巽
  6: trigramsByBinary["010"],
  // 坎
  7: trigramsByBinary["100"],
  // 艮
  8: trigramsByBinary["000"]
  // 坤
};
var rawHexagramsData = [
  /* 乾宫 */
  {
    id: 1,
    name: "乾为天",
    symbol: "☰☰",
    binarySymbol: "111111",
    upper: "乾",
    lower: "乾",
    palace: "乾",
    description: "元亨利贞",
    yaoCi: [
      "潜龙勿用",
      "见龙在田，利见大人",
      "君子终日乾乾，夕惕若厉，无咎",
      "或跃在渊，无咎",
      "飞龙在天，利见大人",
      "亢龙有悔"
    ],
    yongCi: "见群龙无首，吉"
  },
  {
    id: 44,
    name: "天风姤",
    symbol: "☰☴",
    binarySymbol: "111011",
    upper: "乾",
    lower: "巽",
    palace: "乾",
    description: "女壮，勿用取女",
    yaoCi: [
      "系于金柅，贞吉",
      "包有鱼，无咎",
      "臀无肤，其行次且",
      "包无鱼，起凶",
      "以杞包瓜",
      "姤其角，吝"
    ]
  },
  {
    id: 33,
    name: "天山遁",
    symbol: "☰☶",
    binarySymbol: "111100",
    upper: "乾",
    lower: "艮",
    palace: "乾",
    description: "亨，小利贞",
    yaoCi: [
      "遁尾，厉",
      "执之用黄牛之革",
      "系遁，有疾厉",
      "好遁，君子吉",
      "嘉遁，贞吉",
      "肥遁，无不利"
    ]
  },
  {
    id: 12,
    name: "天地否",
    symbol: "☰☷",
    binarySymbol: "111000",
    upper: "乾",
    lower: "坤",
    palace: "乾",
    description: "否之匪人，不利君子贞",
    yaoCi: [
      "拔茅茹以其汇，贞吉亨",
      "包承，小人吉，大人否亨",
      "包羞",
      "有命无咎，畴离祉",
      "休否，大人吉",
      "倾否，先否后喜"
    ]
  },
  {
    id: 20,
    name: "风地观",
    symbol: "☴☷",
    binarySymbol: "011000",
    upper: "巽",
    lower: "坤",
    palace: "乾",
    description: "盥而不荐，有孚颙若",
    yaoCi: [
      "童观，小人无咎",
      "窥观，利女贞",
      "观我生，进退",
      "观国之光，利用宾于王",
      "观我生，君子无咎",
      "观其生，君子无咎"
    ]
  },
  {
    id: 23,
    name: "山地剥",
    symbol: "☶☷",
    binarySymbol: "100000",
    upper: "艮",
    lower: "坤",
    palace: "乾",
    description: "不利有攸往",
    yaoCi: [
      "剥床以足，蔑贞凶",
      "剥床以辨，蔑贞凶",
      "剥之，无咎",
      "剥床以肤，凶",
      "贯鱼，以宫人宠",
      "硕果不食，君子得舆"
    ]
  },
  {
    id: 35,
    name: "火地晋",
    symbol: "☲☷",
    binarySymbol: "101000",
    upper: "离",
    lower: "坤",
    palace: "乾",
    description: "康侯用锡马蕃庶",
    yaoCi: [
      "晋如摧如，贞吉",
      "晋如愁如，贞吉",
      "众允，悔亡",
      "晋如鼫鼠，贞厉",
      "悔亡，失得勿恤",
      "晋其角，维用伐邑"
    ]
  },
  {
    id: 14,
    name: "火天大有",
    symbol: "☲☰",
    binarySymbol: "101111",
    upper: "离",
    lower: "乾",
    palace: "乾",
    description: "元亨",
    yaoCi: [
      "无交害，匪咎，艰则无咎",
      "大车以载，有攸往，无咎",
      "公用亨于天子",
      "匪其彭，无咎",
      "厥孚交如威如，吉",
      "自天祐之，吉无不利"
    ]
  },
  /* 坎宫 */
  {
    id: 29,
    name: "坎为水",
    symbol: "☵☵",
    binarySymbol: "010010",
    upper: "坎",
    lower: "坎",
    palace: "坎",
    description: "习坎，有孚，维心亨",
    yaoCi: [
      "习坎，入于坎窞，凶",
      "坎有险，求小得",
      "来之坎坎，险且枕，入于坎窞，勿用",
      "樽酒簋贰，用缶，纳约自牖，终无咎",
      "坎不盈，祗既平，无咎",
      "系用徽纆，寘于丛棘，三岁不得，凶"
    ]
  },
  {
    id: 60,
    name: "水泽节",
    symbol: "☵☱",
    binarySymbol: "010110",
    upper: "坎",
    lower: "兑",
    palace: "坎",
    description: "亨，苦节不可贞",
    yaoCi: [
      "不出户庭，无咎",
      "不出门庭，凶",
      "不节若，则嗟若",
      "安节，亨",
      "甘节，吉",
      "苦节，贞凶"
    ]
  },
  {
    id: 3,
    name: "水雷屯",
    symbol: "☵☳",
    binarySymbol: "010001",
    upper: "坎",
    lower: "震",
    palace: "坎",
    description: "元亨利贞，勿用有攸往",
    yaoCi: [
      "磐桓，利居贞",
      "屯如邅如，乘马班如",
      "即鹿无虞",
      "乘马班如，求婚媾",
      "屯其膏，小贞吉",
      "乘马班如，泣血涟如"
    ]
  },
  {
    id: 63,
    name: "水火既济",
    symbol: "☵☲",
    binarySymbol: "010101",
    upper: "坎",
    lower: "离",
    palace: "坎",
    description: "亨小，利贞",
    yaoCi: [
      "曳其轮，濡其尾，无咎",
      "妇丧其茀，勿逐，七日得",
      "高宗伐鬼方，三年克之",
      "繻有衣袽，终日戒",
      "东邻杀牛，不如西邻之禴祭，实受其福",
      "濡其首，厉"
    ]
  },
  {
    id: 49,
    name: "泽火革",
    symbol: "☱☲",
    binarySymbol: "110101",
    upper: "兑",
    lower: "离",
    palace: "坎",
    description: "己日乃孚，元亨利贞",
    yaoCi: [
      "巩用黄牛之革",
      "己日乃革之，征吉",
      "征凶，贞厉",
      "悔亡，有孚改命",
      "大人虎变，未占有孚",
      "君子豹变，小人革面"
    ]
  },
  {
    id: 55,
    name: "雷火丰",
    symbol: "☳☲",
    binarySymbol: "001101",
    upper: "震",
    lower: "离",
    palace: "坎",
    description: "亨，王假之",
    yaoCi: [
      "遇其配主，虽旬无咎",
      "丰其蔀，日中见斗",
      "丰其沛，日中见沬",
      "丰其蔀，日中见斗，遇其夷主",
      "来章，有庆誉",
      "丰其屋，蔀其家"
    ]
  },
  {
    id: 36,
    name: "地火明夷",
    symbol: "☷☲",
    binarySymbol: "000101",
    upper: "坤",
    lower: "离",
    palace: "坎",
    description: "利艰贞",
    yaoCi: [
      "明夷于飞，垂其翼",
      "明夷，夷于左股",
      "明夷于南狩",
      "入于左腹，获明夷之心",
      "箕子之明夷，利贞",
      "不明晦，初登于天"
    ]
  },
  {
    id: 7,
    name: "地水师",
    symbol: "☷☵",
    binarySymbol: "000010",
    upper: "坤",
    lower: "坎",
    palace: "坎",
    description: "贞，丈人吉，无咎",
    yaoCi: [
      "师出以律，否臧凶",
      "在师中吉，无咎",
      "师或舆尸，凶",
      "师左次，无咎",
      "田有禽，利执言",
      "大君有命，开国承家"
    ]
  },
  /* 艮宫 */
  {
    id: 52,
    name: "艮为山",
    symbol: "☶☶",
    binarySymbol: "100100",
    upper: "艮",
    lower: "艮",
    palace: "艮",
    description: "艮其背，不获其身",
    yaoCi: [
      "艮其趾，无咎，利永贞",
      "艮其腓，不拯其随，其心不快",
      "艮其限，列其夤，厉薰心",
      "艮其身，无咎",
      "艮其辅，言有序，悔亡",
      "敦艮，吉"
    ]
  },
  {
    id: 22,
    name: "山火贲",
    symbol: "☶☲",
    binarySymbol: "100101",
    upper: "艮",
    lower: "离",
    palace: "艮",
    description: "亨，小利有攸往",
    yaoCi: [
      "贲其趾，舍车而徒",
      "贲其须",
      "贲如濡如，永贞吉",
      "贲如皤如，白马翰如",
      "贲于丘园，束帛戋戋",
      "白贲，无咎"
    ]
  },
  {
    id: 26,
    name: "山天大畜",
    symbol: "☶☰",
    binarySymbol: "100111",
    upper: "艮",
    lower: "乾",
    palace: "艮",
    description: "利贞，不家食吉",
    yaoCi: [
      "有厉，利已",
      "舆说辐",
      "良马逐，利艰贞",
      "童牛之牿，元吉",
      "豶豕之牙，吉",
      "何天之衢，亨"
    ]
  },
  {
    id: 41,
    name: "山泽损",
    symbol: "☶☱",
    binarySymbol: "100110",
    upper: "艮",
    lower: "兑",
    palace: "艮",
    description: "有孚，元吉，无咎",
    yaoCi: [
      "已事遄往，无咎",
      "利贞，征凶",
      "三人行，则损一人",
      "损其疾，使遄有喜",
      "或益之十朋之龟",
      "弗损益之，无咎"
    ]
  },
  {
    id: 38,
    name: "火泽睽",
    symbol: "☲☱",
    binarySymbol: "101110",
    upper: "离",
    lower: "兑",
    palace: "艮",
    description: "小事吉",
    yaoCi: [
      "悔亡，丧马勿逐",
      "遇主于巷，无咎",
      "见舆曳，其牛掣",
      "睽孤，遇元夫",
      "悔亡，厥宗噬肤",
      "睽孤，见豕负涂"
    ]
  },
  {
    id: 10,
    name: "天泽履",
    symbol: "☰☱",
    binarySymbol: "111110",
    upper: "乾",
    lower: "兑",
    palace: "艮",
    description: "履虎尾，不咥人，亨",
    yaoCi: [
      "素履，往无咎",
      "履道坦坦，幽人贞吉",
      "眇能视，跛能履",
      "履虎尾，愬愬终吉",
      "夬履，贞厉",
      "视履考祥，其旋元吉"
    ]
  },
  {
    id: 61,
    name: "风泽中孚",
    symbol: "☴☱",
    binarySymbol: "011110",
    upper: "巽",
    lower: "兑",
    palace: "艮",
    description: "豚鱼吉，利涉大川",
    yaoCi: [
      "虞吉，有它不燕",
      "鸣鹤在阴，其子和之",
      "得敌，或鼓或罢",
      "月几望，马匹亡",
      "有孚挛如，无咎",
      "翰音登于天，贞凶"
    ]
  },
  {
    id: 53,
    name: "风山渐",
    symbol: "☴☶",
    binarySymbol: "011100",
    upper: "巽",
    lower: "艮",
    palace: "艮",
    description: "女归吉，利贞",
    yaoCi: [
      "鸿渐于干，小子厉",
      "鸿渐于磐，饮食衎衎",
      "鸿渐于陆，夫征不复",
      "鸿渐于木，或得其桷",
      "鸿渐于陵，妇三岁不孕",
      "鸿渐于陆，其羽可用为仪"
    ]
  },
  /* 震宫 */
  {
    id: 51,
    name: "震为雷",
    symbol: "☳☳",
    binarySymbol: "001001",
    upper: "震",
    lower: "震",
    palace: "震",
    description: "亨，震来虩虩",
    yaoCi: [
      "震来虩虩，后笑言哑哑，吉",
      "震来厉，亿丧贝，跻于九陵，勿逐，七日得",
      "震苏苏，震行无眚",
      "震遂泥",
      "震往来厉，亿无丧，有事",
      "震索索，视矍矍，征凶"
    ]
  },
  {
    id: 16,
    name: "雷地豫",
    symbol: "☳☷",
    binarySymbol: "001000",
    upper: "震",
    lower: "坤",
    palace: "震",
    description: "利建侯行师",
    yaoCi: [
      "鸣豫，凶",
      "介于石，不终日，贞吉",
      "盱豫，悔，迟有悔",
      "由豫，大有得",
      "贞疾，恒不死",
      "冥豫，成有渝"
    ]
  },
  {
    id: 40,
    name: "雷水解",
    symbol: "☳☵",
    binarySymbol: "001010",
    upper: "震",
    lower: "坎",
    palace: "震",
    description: "利西南，无所往",
    yaoCi: [
      "无咎",
      "田获三狐，得黄矢",
      "负且乘，致寇至",
      "解而拇，朋至斯孚",
      "君子维有解，吉",
      "公用射隼于高墉之上"
    ]
  },
  {
    id: 32,
    name: "雷风恒",
    symbol: "☳☴",
    binarySymbol: "001011",
    upper: "震",
    lower: "巽",
    palace: "震",
    description: "亨，无咎，利贞",
    yaoCi: ["浚恒，贞凶", "悔亡", "不恒其德，或承之羞", "田无禽", "恒其德，贞，妇人吉", "振恒，凶"]
  },
  {
    id: 46,
    name: "地风升",
    symbol: "☷☴",
    binarySymbol: "000011",
    upper: "坤",
    lower: "巽",
    palace: "震",
    description: "元亨，用见大人，勿恤",
    yaoCi: [
      "允升，大吉",
      "孚乃利用禴",
      "升虚邑",
      "王用亨于岐山",
      "贞吉，升阶",
      "冥升，利于不息之贞"
    ]
  },
  {
    id: 48,
    name: "水风井",
    symbol: "☵☴",
    binarySymbol: "010011",
    upper: "坎",
    lower: "巽",
    palace: "震",
    description: "改邑不改井",
    yaoCi: [
      "井泥不食",
      "井谷射鲋，瓮敝漏",
      "井渫不食，为我心恻",
      "井甃，无咎",
      "井冽寒泉食",
      "井收勿幕，有孚元吉"
    ]
  },
  {
    id: 28,
    name: "泽风大过",
    symbol: "☱☴",
    binarySymbol: "110011",
    upper: "兑",
    lower: "巽",
    palace: "震",
    description: "栋桡，利有攸往",
    yaoCi: [
      "藉用白茅，无咎",
      "枯杨生稊，老夫得其女妻",
      "栋桡，凶",
      "栋隆，吉",
      "枯杨生华，老妇得其士夫",
      "过涉灭顶，凶"
    ]
  },
  {
    id: 17,
    name: "泽雷随",
    symbol: "☱☳",
    binarySymbol: "110001",
    upper: "兑",
    lower: "震",
    palace: "震",
    description: "元亨利贞，无咎",
    yaoCi: [
      "官有渝，贞吉",
      "系小子，失丈夫",
      "系丈夫，失小子",
      "随有获，贞凶",
      "孚于嘉，吉",
      "拘系之，乃从维之"
    ]
  },
  /* 巽宫 */
  {
    id: 57,
    name: "巽为风",
    symbol: "☴☴",
    binarySymbol: "011011",
    upper: "巽",
    lower: "巽",
    palace: "巽",
    description: "小亨，利有攸往",
    yaoCi: [
      "进退，利武人之贞",
      "巽在床下，用史巫纷若，吉，无咎",
      "频巽，吝",
      "悔亡，田获三品",
      "贞吉悔亡，无不利，无初有终",
      "巽在床下，丧其资斧，贞凶"
    ]
  },
  {
    id: 9,
    name: "风天小畜",
    symbol: "☴☰",
    binarySymbol: "011111",
    upper: "巽",
    lower: "乾",
    palace: "巽",
    description: "亨，密云不雨",
    yaoCi: [
      "复自道，何其咎，吉",
      "牵复，吉",
      "舆说辐，夫妻反目",
      "有孚，血去惕出，无咎",
      "有孚挛如，富以其邻",
      "既雨既处，尚德载"
    ]
  },
  {
    id: 37,
    name: "风火家人",
    symbol: "☴☲",
    binarySymbol: "011101",
    upper: "巽",
    lower: "离",
    palace: "巽",
    description: "利女贞",
    yaoCi: [
      "闲有家，悔亡",
      "无攸遂，在中馈",
      "家人嗃嗃，悔厉吉",
      "富家，大吉",
      "王假有家，勿恤",
      "有孚威如，终吉"
    ]
  },
  {
    id: 42,
    name: "风雷益",
    symbol: "☴☳",
    binarySymbol: "011001",
    upper: "巽",
    lower: "震",
    palace: "巽",
    description: "利有攸往，利涉大川",
    yaoCi: [
      "利用为大作，元吉",
      "或益之十朋之龟",
      "益之用凶事，无咎",
      "中行告公从",
      "有孚惠心，勿问元吉",
      "莫益之，或击之"
    ]
  },
  {
    id: 25,
    name: "天雷无妄",
    symbol: "☰☳",
    binarySymbol: "111001",
    upper: "乾",
    lower: "震",
    palace: "巽",
    description: "元亨利贞",
    yaoCi: [
      "无妄，往吉",
      "不耕获，不菑畬",
      "无妄之灾",
      "可贞，无咎",
      "无妄之疾，勿药有喜",
      "无妄，行有眚"
    ]
  },
  {
    id: 21,
    name: "火雷噬嗑",
    symbol: "☲☳",
    binarySymbol: "101001",
    upper: "离",
    lower: "震",
    palace: "巽",
    description: "亨，利用狱",
    yaoCi: [
      "屦校灭趾，无咎",
      "噬肤灭鼻，无咎",
      "噬腊肉，遇毒",
      "噬干胏，得金矢",
      "噬干肉，得黄金",
      "何校灭耳，凶"
    ]
  },
  {
    id: 27,
    name: "山雷颐",
    symbol: "☶☳",
    binarySymbol: "100001",
    upper: "艮",
    lower: "震",
    palace: "巽",
    description: "贞吉，观颐",
    yaoCi: [
      "舍尔灵龟，观我朵颐",
      "颠颐，拂经",
      "拂颐，贞凶",
      "颠颐，吉",
      "拂经，居贞吉",
      "由颐，厉吉"
    ]
  },
  {
    id: 18,
    name: "山风蛊",
    symbol: "☶☴",
    binarySymbol: "100011",
    upper: "艮",
    lower: "巽",
    palace: "巽",
    description: "元亨，利涉大川",
    yaoCi: [
      "干父之蛊，有子",
      "干母之蛊，不可贞",
      "干父之蛊，小有悔",
      "裕父之蛊，往见吝",
      "干父之蛊，用誉",
      "不事王侯，高尚其事"
    ]
  },
  /* 离宫 */
  {
    id: 30,
    name: "离为火",
    symbol: "☲☲",
    binarySymbol: "101101",
    upper: "离",
    lower: "离",
    palace: "离",
    description: "利贞，亨，畜牝牛吉",
    yaoCi: [
      "履错然，敬之无咎",
      "黄离，元吉",
      "日昃之离，不鼓缶而歌，则大耋之嗟，凶",
      "突如其来如，焚如，死如，弃如",
      "出涕沱若，戚嗟若，吉",
      "王用出征，有嘉折首，获匪其丑，无咎"
    ]
  },
  {
    id: 56,
    name: "火山旅",
    symbol: "☲☶",
    binarySymbol: "101100",
    upper: "离",
    lower: "艮",
    palace: "离",
    description: "小亨，旅贞吉",
    yaoCi: [
      "旅琐琐，斯其所取灾",
      "旅即次，怀其资",
      "旅焚其次，丧其童仆",
      "旅于处，得其资斧",
      "射雉一矢亡",
      "鸟焚其巢，旅人先笑后号咷"
    ]
  },
  {
    id: 50,
    name: "火风鼎",
    symbol: "☲☴",
    binarySymbol: "101011",
    upper: "离",
    lower: "巽",
    palace: "离",
    description: "元吉，亨",
    yaoCi: [
      "鼎颠趾，利出否",
      "鼎有实，我仇有疾",
      "鼎耳革，其行塞",
      "鼎折足，覆公餗",
      "鼎黄耳金铉",
      "鼎玉铉，大吉无不利"
    ]
  },
  {
    id: 64,
    name: "火水未济",
    symbol: "☲☵",
    binarySymbol: "101010",
    upper: "离",
    lower: "坎",
    palace: "离",
    description: "亨，小狐汔济，濡其尾",
    yaoCi: [
      "濡其尾，吝",
      "曳其轮，贞吉",
      "未济，征凶，利涉大川",
      "贞吉，悔亡，震用伐鬼方，三年有赏于大国",
      "贞吉，无悔，君子之光，有孚吉",
      "有孚于饮酒，无咎，濡其首，有孚失是"
    ]
  },
  {
    id: 4,
    name: "山水蒙",
    symbol: "☶☵",
    binarySymbol: "100010",
    upper: "艮",
    lower: "坎",
    palace: "离",
    description: "亨，匪我求童蒙",
    yaoCi: [
      "发蒙，利用刑人",
      "包蒙吉，纳妇吉",
      "勿用取女，见金夫",
      "困蒙，吝",
      "童蒙，吉",
      "击蒙，不利为寇"
    ]
  },
  {
    id: 59,
    name: "风水涣",
    symbol: "☴☵",
    binarySymbol: "011010",
    upper: "巽",
    lower: "坎",
    palace: "离",
    description: "亨，王假有庙",
    yaoCi: [
      "用拯马壮，吉",
      "涣奔其机，悔亡",
      "涣其躬，无悔",
      "涣其群，元吉",
      "涣汗其大号",
      "涣其血去逖出"
    ]
  },
  {
    id: 6,
    name: "天水讼",
    symbol: "☰☵",
    binarySymbol: "111010",
    upper: "乾",
    lower: "坎",
    palace: "离",
    description: "有孚，窒惕，中吉",
    yaoCi: [
      "不永所事，小有言，终吉",
      "不克讼，归而逋",
      "食旧德，贞厉，终吉",
      "不克讼，复即命渝",
      "讼，元吉",
      "或锡之鞶带，终朝三褫之"
    ]
  },
  {
    id: 13,
    name: "天火同人",
    symbol: "☰☲",
    binarySymbol: "111101",
    upper: "乾",
    lower: "离",
    palace: "离",
    description: "同人于野，亨",
    yaoCi: [
      "同人于门，无咎",
      "同人于宗，吝",
      "伏戎于莽，升其高陵",
      "乘其墉，弗克攻，吉",
      "同人先号咷而后笑",
      "同人于郊，无悔"
    ]
  },
  /* 坤宫 */
  {
    id: 2,
    name: "坤为地",
    symbol: "☷☷",
    binarySymbol: "000000",
    upper: "坤",
    lower: "坤",
    palace: "坤",
    description: "元亨，利牝马之贞",
    yaoCi: [
      "履霜，坚冰至",
      "直方大，不习无不利",
      "含章可贞，或从王事，无成有终",
      "括囊，无咎无誉",
      "黄裳，元吉",
      "龙战于野，其血玄黄"
    ],
    yongCi: "利永贞"
  },
  {
    id: 24,
    name: "地雷复",
    symbol: "☷☳",
    binarySymbol: "000001",
    upper: "坤",
    lower: "震",
    palace: "坤",
    description: "亨，出入无疾",
    yaoCi: ["不远复，无祗悔", "休复，吉", "频复，厉，无咎", "中行独复", "敦复，无悔", "迷复，凶"]
  },
  {
    id: 19,
    name: "地泽临",
    symbol: "☷☱",
    binarySymbol: "000110",
    upper: "坤",
    lower: "兑",
    palace: "坤",
    description: "元亨利贞，至于八月有凶",
    yaoCi: [
      "咸临，贞吉",
      "咸临，吉，无不利",
      "甘临，无攸利",
      "至临，无咎",
      "知临，大君之宜，吉",
      "敦临，吉，无咎"
    ]
  },
  {
    id: 11,
    name: "地天泰",
    symbol: "☷☰",
    binarySymbol: "000111",
    upper: "坤",
    lower: "乾",
    palace: "坤",
    description: "小往大来，吉亨",
    yaoCi: [
      "拔茅茹以其汇，征吉",
      "包荒，用冯河，不遐遗，朋亡，得尚于中行",
      "无平不陂，无往不复，艰贞无咎",
      "翩翩，不富以其邻，不戒以孚",
      "帝乙归妹，以祉元吉",
      "城复于隍，勿用师"
    ]
  },
  {
    id: 34,
    name: "雷天大壮",
    symbol: "☳☰",
    binarySymbol: "001111",
    upper: "震",
    lower: "乾",
    palace: "坤",
    description: "利贞",
    yaoCi: [
      "壮于趾，征凶",
      "贞吉",
      "小人用壮，君子用罔",
      "贞吉悔亡，藩决不羸",
      "丧羊于易，无悔",
      "羝羊触藩，不能退"
    ]
  },
  {
    id: 43,
    name: "泽天夬",
    symbol: "☱☰",
    binarySymbol: "110111",
    upper: "兑",
    lower: "乾",
    palace: "坤",
    description: "扬于王庭，孚号有厉",
    yaoCi: [
      "壮于前趾，往不胜",
      "惕号，莫夜有戎",
      "壮于頄，有凶",
      "臀无肤，其行次且",
      "苋陆夬夬，中行无咎",
      "无号，终有凶"
    ]
  },
  {
    id: 5,
    name: "水天需",
    symbol: "☵☰",
    binarySymbol: "010111",
    upper: "坎",
    lower: "乾",
    palace: "坤",
    description: "有孚，光亨，贞吉",
    yaoCi: [
      "需于郊，利用恒，无咎",
      "需于沙，小有言，终吉",
      "需于泥，致寇至",
      "需于血，出自穴",
      "需于酒食，贞吉",
      "入于穴，有不速之客三人来"
    ]
  },
  {
    id: 8,
    name: "水地比",
    symbol: "☵☷",
    binarySymbol: "010000",
    upper: "坎",
    lower: "坤",
    palace: "坤",
    description: "吉，原筮，元永贞，无咎",
    yaoCi: [
      "有孚比之，无咎",
      "比之自内，贞吉",
      "比之匪人",
      "外比之，贞吉",
      "显比，王用三驱",
      "比之无首，凶"
    ]
  },
  /* 兑宫 */
  {
    id: 58,
    name: "兑为泽",
    symbol: "☱☱",
    binarySymbol: "110110",
    upper: "兑",
    lower: "兑",
    palace: "兑",
    description: "亨，利贞",
    yaoCi: [
      "和兑，吉",
      "孚兑，吉，悔亡",
      "来兑，凶",
      "商兑，未宁，介疾有喜",
      "孚于剥，有厉",
      "引兑"
    ]
  },
  {
    id: 47,
    name: "泽水困",
    symbol: "☱☵",
    binarySymbol: "110010",
    upper: "兑",
    lower: "坎",
    palace: "兑",
    description: "亨，贞，大人吉",
    yaoCi: [
      "臀困于株木，入于幽谷",
      "困于酒食，朱绂方来",
      "困于石，据于蒺藜",
      "来徐徐，困于金车",
      "劓刖，困于赤绂",
      "困于葛藟，于臲卼"
    ]
  },
  {
    id: 45,
    name: "泽地萃",
    symbol: "☱☷",
    binarySymbol: "110000",
    upper: "兑",
    lower: "坤",
    palace: "兑",
    description: "亨，王假有庙",
    yaoCi: [
      "有孚不终，乃乱乃萃",
      "引吉无咎",
      "萃如嗟如，无攸利",
      "大吉，无咎",
      "萃有位，无咎",
      "赍咨涕洟，无咎"
    ]
  },
  {
    id: 31,
    name: "泽山咸",
    symbol: "☱☶",
    binarySymbol: "110100",
    upper: "兑",
    lower: "艮",
    palace: "兑",
    description: "亨，利贞，取女吉",
    yaoCi: [
      "咸其拇",
      "咸其腓，凶，居吉",
      "咸其股，执其随",
      "贞吉悔亡，憧憧往来",
      "咸其脢，无悔",
      "咸其辅颊舌"
    ]
  },
  {
    id: 39,
    name: "水山蹇",
    symbol: "☵☶",
    binarySymbol: "010100",
    upper: "坎",
    lower: "艮",
    palace: "兑",
    description: "利西南，不利东北",
    yaoCi: [
      "往蹇，来誉",
      "王臣蹇蹇，匪躬之故",
      "往蹇，来反",
      "往蹇，来连",
      "大蹇，朋来",
      "往蹇，来硕，吉"
    ]
  },
  {
    id: 15,
    name: "地山谦",
    symbol: "☷☶",
    binarySymbol: "000100",
    upper: "坤",
    lower: "艮",
    palace: "兑",
    description: "亨，君子有终",
    yaoCi: [
      "谦谦君子，用涉大川，吉",
      "鸣谦，贞吉",
      "劳谦，君子有终，吉",
      "无不利，撝谦",
      "不富以其邻，利用侵伐",
      "鸣谦，利用行师"
    ]
  },
  {
    id: 62,
    name: "雷山小过",
    symbol: "☳☶",
    binarySymbol: "001100",
    upper: "震",
    lower: "艮",
    palace: "兑",
    description: "亨，利贞，可小事",
    yaoCi: [
      "飞鸟以凶",
      "过其祖，遇其妣",
      "弗过防之",
      "无咎，弗过遇之",
      "密云不雨，自我西郊",
      "弗遇过之，飞鸟离之"
    ]
  },
  {
    id: 54,
    name: "雷泽归妹",
    symbol: "☳☱",
    binarySymbol: "001110",
    upper: "震",
    lower: "兑",
    palace: "兑",
    description: "征凶，无攸利",
    yaoCi: ["归妹以娣", "眇能视，利幽人之贞", "归妹以须", "归妹愆期", "帝乙归妹", "女承筐无实"]
  }
];
var hexagramsData = rawHexagramsData;

// scripts/node_modules/tyme4ts/dist/lib/index.mjs
var AbstractCulture = class {
  static {
    __name(this, "AbstractCulture");
  }
  toString() {
    return this.getName();
  }
  equals(o) {
    return o && o.toString() === this.toString();
  }
  indexOf(index, size) {
    let i = index % size;
    if (i < 0) {
      i += size;
    }
    return i;
  }
  static numeric(n, name) {
    const d = typeof n === "number" ? n : Number(n);
    if (isNaN(d)) {
      throw new Error(`illegal ${name}: ${n}`);
    }
    return d;
  }
  static validateRange(value, min, max, field) {
    if (value < min || value > max) {
      throw new Error(`illegal ${field}: ${value}`);
    }
  }
};
var AbstractTyme = class extends AbstractCulture {
  static {
    __name(this, "AbstractTyme");
  }
};
var YearUnit = class extends AbstractTyme {
  static {
    __name(this, "YearUnit");
  }
  year;
  constructor(year) {
    super();
    this.year = year;
  }
  getYear() {
    return this.year;
  }
  getCompareIndex() {
    return this.year * 1e4;
  }
};
var MonthUnit = class extends YearUnit {
  static {
    __name(this, "MonthUnit");
  }
  month;
  constructor(year, month) {
    super(year);
    this.month = month;
  }
  getMonth() {
    return this.month;
  }
  getCompareIndex() {
    return super.getCompareIndex() + (this.month > 0 ? this.month * 2 : -this.month * 2 + 1) * 100;
  }
};
var DayUnit = class extends MonthUnit {
  static {
    __name(this, "DayUnit");
  }
  day;
  constructor(year, month, day) {
    super(year, month);
    this.day = day;
  }
  getDay() {
    return this.day;
  }
  getCompareIndex() {
    return super.getCompareIndex() + this.day;
  }
};
var WeekUnit = class _WeekUnit extends MonthUnit {
  static {
    __name(this, "WeekUnit");
  }
  static NAMES = ["第一周", "第二周", "第三周", "第四周", "第五周", "第六周"];
  index;
  start;
  constructor(year, month, index, start) {
    super(year, month);
    this.index = index;
    this.start = start;
  }
  getIndex() {
    return this.index;
  }
  getStart() {
    return this.start;
  }
  static validate(_year, _month, index, start) {
    _WeekUnit.validateRange(index, 0, 5, "week index");
    _WeekUnit.validateRange(start, 0, 6, "week start");
  }
};
var SecondUnit = class _SecondUnit extends DayUnit {
  static {
    __name(this, "SecondUnit");
  }
  hour;
  minute;
  second;
  constructor(year, month, day, hour, minute, second) {
    super(year, month, day);
    this.hour = hour;
    this.minute = minute;
    this.second = second;
  }
  getHour() {
    return this.hour;
  }
  getMinute() {
    return this.minute;
  }
  getSecond() {
    return this.second;
  }
  getSecondsInDay() {
    return this.hour * 3600 + this.minute * 60 + this.second;
  }
  getCompareIndex() {
    return super.getCompareIndex() * 86400 + this.getSecondsInDay();
  }
  static validate(_year, _month, _day, hour, minute, second) {
    _SecondUnit.validateRange(hour, 0, 23, "hour");
    _SecondUnit.validateRange(minute, 0, 59, "minute");
    _SecondUnit.validateRange(second, 0, 59, "second");
  }
};
var AbstractCultureDay = class extends AbstractCulture {
  static {
    __name(this, "AbstractCultureDay");
  }
  culture;
  dayIndex;
  constructor(culture, dayIndex) {
    super();
    this.culture = culture;
    this.dayIndex = dayIndex;
  }
  getDayIndex() {
    return this.dayIndex;
  }
  getCulture() {
    return this.culture;
  }
  getName() {
    return this.culture.getName();
  }
  toString() {
    return `${this.culture}第${this.getDayIndex() + 1}天`;
  }
};
var LoopTyme = class extends AbstractTyme {
  static {
    __name(this, "LoopTyme");
  }
  names;
  index;
  constructor(names, indexOrName) {
    super();
    this.names = names;
    this.index = this.indexOfBy(indexOrName);
  }
  indexOfBy(indexOrName) {
    if (typeof indexOrName === "number") {
      return this.indexOf(indexOrName, this.getSize());
    } else {
      for (let i = 0, j = this.getSize(); i < j; i++) {
        if (this.names[i] === indexOrName) {
          return i;
        }
      }
      throw new Error(`illegal name ${indexOrName}`);
    }
  }
  getName() {
    return this.names[this.index];
  }
  getIndex() {
    return this.index;
  }
  getSize() {
    return this.names.length;
  }
  nextIndex(n) {
    return this.indexOfBy(this.index + n);
  }
  stepsTo(targetIndex) {
    return this.indexOfBy(targetIndex - this.index);
  }
  stepsBackTo(targetIndex) {
    const n = this.getSize();
    return -((this.index - targetIndex + n) % n);
  }
  stepsCloseTo(targetIndex) {
    const d1 = this.stepsTo(targetIndex);
    const d2 = this.stepsBackTo(targetIndex);
    return d1 <= Math.abs(d2) ? d1 : d2;
  }
};
var Animal = class _Animal extends LoopTyme {
  static {
    __name(this, "Animal");
  }
  static NAMES = ["蛟", "龙", "貉", "兔", "狐", "虎", "豹", "獬", "牛", "蝠", "鼠", "燕", "猪", "獝", "狼", "狗", "彘", "鸡", "乌", "猴", "猿", "犴", "羊", "獐", "马", "鹿", "蛇", "蚓"];
  constructor(indexOrName) {
    super(_Animal.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Animal(_Animal.numeric(index, "animal index"));
  }
  static fromName(name) {
    return new _Animal(name);
  }
  next(n) {
    return _Animal.fromIndex(this.nextIndex(n));
  }
  getTwentyEightStar() {
    return TwentyEightStar.fromIndex(this.index);
  }
};
var TwentyEightStar = class _TwentyEightStar extends LoopTyme {
  static {
    __name(this, "TwentyEightStar");
  }
  static NAMES = ["角", "亢", "氐", "房", "心", "尾", "箕", "斗", "牛", "女", "虚", "危", "室", "壁", "奎", "娄", "胃", "昴", "毕", "觜", "参", "井", "鬼", "柳", "星", "张", "翼", "轸"];
  constructor(indexOrName) {
    super(_TwentyEightStar.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _TwentyEightStar(_TwentyEightStar.numeric(index, "twenty eight star index"));
  }
  static fromName(name) {
    return new _TwentyEightStar(name);
  }
  next(n) {
    return _TwentyEightStar.fromIndex(this.nextIndex(n));
  }
  getSevenStar() {
    return SevenStar.fromIndex(this.index % 7 + 4);
  }
  getLand() {
    return Land.fromIndex([4, 4, 4, 2, 2, 2, 7, 7, 7, 0, 0, 0, 0, 5, 5, 5, 6, 6, 6, 1, 1, 1, 8, 8, 8, 3, 3, 3][this.index]);
  }
  getZone() {
    return Zone.fromIndex(~~(this.index / 7));
  }
  getAnimal() {
    return Animal.fromIndex(this.index);
  }
  getLuck() {
    return Luck.fromIndex([0, 1, 1, 0, 1, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1, 0][this.index]);
  }
};
var SevenStar = class _SevenStar extends LoopTyme {
  static {
    __name(this, "SevenStar");
  }
  static NAMES = ["日", "月", "火", "水", "木", "金", "土"];
  constructor(indexOrName) {
    super(_SevenStar.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _SevenStar(_SevenStar.numeric(index, "seven star index"));
  }
  static fromName(name) {
    return new _SevenStar(name);
  }
  next(n) {
    return _SevenStar.fromIndex(this.nextIndex(n));
  }
  getWeek() {
    return Week.fromIndex(this.index);
  }
};
var Week = class _Week extends LoopTyme {
  static {
    __name(this, "Week");
  }
  static NAMES = ["日", "一", "二", "三", "四", "五", "六"];
  constructor(indexOrName) {
    super(_Week.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Week(_Week.numeric(index, "week index"));
  }
  static fromName(name) {
    return new _Week(name);
  }
  next(n) {
    return _Week.fromIndex(this.nextIndex(n));
  }
  getSevenStar() {
    return SevenStar.fromIndex(this.index);
  }
};
var Land = class _Land extends LoopTyme {
  static {
    __name(this, "Land");
  }
  static NAMES = ["玄天", "朱天", "苍天", "阳天", "钧天", "幽天", "颢天", "变天", "炎天"];
  constructor(indexOrName) {
    super(_Land.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Land(_Land.numeric(index, "land index"));
  }
  static fromName(name) {
    return new _Land(name);
  }
  next(n) {
    return _Land.fromIndex(this.nextIndex(n));
  }
  getDirection() {
    return Direction.fromIndex(this.index);
  }
};
var Direction = class _Direction extends LoopTyme {
  static {
    __name(this, "Direction");
  }
  static NAMES = ["北", "西南", "东", "东南", "中", "西北", "西", "东北", "南"];
  constructor(indexOrName) {
    super(_Direction.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Direction(_Direction.numeric(index, "direction index"));
  }
  static fromName(name) {
    return new _Direction(name);
  }
  next(n) {
    return _Direction.fromIndex(this.nextIndex(n));
  }
  getLand() {
    return Land.fromIndex(this.index);
  }
  getElement() {
    return Element.fromIndex([4, 2, 0, 0, 2, 3, 3, 2, 1][this.index]);
  }
};
var Zone = class _Zone extends LoopTyme {
  static {
    __name(this, "Zone");
  }
  static NAMES = ["东", "北", "西", "南"];
  constructor(indexOrName) {
    super(_Zone.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Zone(_Zone.numeric(index, "zone index"));
  }
  static fromName(name) {
    return new _Zone(name);
  }
  next(n) {
    return _Zone.fromIndex(this.nextIndex(n));
  }
  getDirection() {
    return Direction.fromName(this.getName());
  }
  getBeast() {
    return Beast.fromIndex(this.getIndex());
  }
};
var Beast = class _Beast extends LoopTyme {
  static {
    __name(this, "Beast");
  }
  static NAMES = ["青龙", "玄武", "白虎", "朱雀"];
  constructor(indexOrName) {
    super(_Beast.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Beast(_Beast.numeric(index, "beast index"));
  }
  static fromName(name) {
    return new _Beast(name);
  }
  next(n) {
    return _Beast.fromIndex(this.nextIndex(n));
  }
  getZone() {
    return Zone.fromIndex(this.index);
  }
};
var Luck = class _Luck extends LoopTyme {
  static {
    __name(this, "Luck");
  }
  static NAMES = ["吉", "凶"];
  constructor(indexOrName) {
    super(_Luck.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Luck(_Luck.numeric(index, "luck index"));
  }
  static fromName(name) {
    return new _Luck(name);
  }
  next(n) {
    return _Luck.fromIndex(this.nextIndex(n));
  }
};
var Constellation = class _Constellation extends LoopTyme {
  static {
    __name(this, "Constellation");
  }
  static NAMES = ["白羊", "金牛", "双子", "巨蟹", "狮子", "处女", "天秤", "天蝎", "射手", "摩羯", "水瓶", "双鱼"];
  constructor(indexOrName) {
    super(_Constellation.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Constellation(_Constellation.numeric(index, "constellation index"));
  }
  static fromName(name) {
    return new _Constellation(name);
  }
  next(n) {
    return _Constellation.fromIndex(this.nextIndex(n));
  }
};
var Duty = class _Duty extends LoopTyme {
  static {
    __name(this, "Duty");
  }
  static NAMES = ["建", "除", "满", "平", "定", "执", "破", "危", "成", "收", "开", "闭"];
  constructor(indexOrName) {
    super(_Duty.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Duty(_Duty.numeric(index, "duty index"));
  }
  static fromName(name) {
    return new _Duty(name);
  }
  next(n) {
    return _Duty.fromIndex(this.nextIndex(n));
  }
};
var Element = class _Element extends LoopTyme {
  static {
    __name(this, "Element");
  }
  static NAMES = ["木", "火", "土", "金", "水"];
  constructor(names, indexOrName) {
    super(names === null ? _Element.NAMES : names, indexOrName);
  }
  static fromIndex(index) {
    return new _Element(null, _Element.numeric(index, "element index"));
  }
  static fromName(name) {
    return new _Element(null, name);
  }
  next(n) {
    return _Element.fromIndex(this.nextIndex(n));
  }
  getReinforce() {
    return this.next(1);
  }
  getRestrain() {
    return this.next(2);
  }
  getReinforced() {
    return this.next(-1);
  }
  getRestrained() {
    return this.next(-2);
  }
  getDirection() {
    return Direction.fromIndex([2, 8, 4, 6, 0][this.index]);
  }
};
var God = class _God extends LoopTyme {
  static {
    __name(this, "God");
  }
  static NAMES = ["天恩", "鸣吠", "母仓", "不将", "四相", "鸣吠对", "五合", "三合", "除神", "月德", "月空", "月德合", "月恩", "时阴", "五富", "生气", "金匮", "相日", "阴德", "六合", "益后", "青龙", "续世", "明堂", "王日", "要安", "官日", "吉期", "福德", "六仪", "金堂", "宝光", "民日", "临日", "天马", "敬安", "普护", "驿马", "天后", "阳德", "天喜", "天医", "司命", "圣心", "玉宇", "守日", "时德", "解神", "时阳", "天仓", "天巫", "玉堂", "福生", "天德", "天德合", "天愿", "天赦", "天符", "阴神", "解除", "五虚", "五离", "重日", "复日", "血支", "天贼", "土符", "游祸", "白虎", "小耗", "致死", "河魁", "劫煞", "月煞", "月建", "往亡", "大时", "大败", "咸池", "厌对", "招摇", "九坎", "九焦", "天罡", "死神", "月害", "死气", "月破", "大耗", "天牢", "元武", "月厌", "月虚", "归忌", "小时", "天刑", "朱雀", "九空", "天吏", "地火", "四击", "大煞", "勾陈", "八专", "灾煞", "天火", "血忌", "土府", "月刑", "触水龙", "地囊", "八风", "四废", "四忌", "四穷", "五墓", "阴错", "四耗", "阳错", "孤辰", "小会", "大会", "八龙", "七鸟", "九虎", "六蛇", "天狗", "行狠", "了戾", "岁薄", "逐阵", "三丧", "三阴", "阴道冲阳", "阴位", "阴阳交破", "阴阳俱错", "阴阳击冲", "鬼哭", "单阴", "绝阴", "纯阳", "阳错阴冲", "七符", "成日", "孤阳", "绝阳", "纯阴", "大退", "四离", "阳破阴冲"];
  static dayGods = [
    ";000002300F14156869717A3F;01001617495C40413C425D6A;0209000C041831031906054A5E6B4B5F;033500041A1B032C06054C4D4E60;04002D321C1D1E104F50615152;05111F53546C55433C3E;062E200721220D01566E44;070B2333242F45;08360A2526242F080157583D59;091234080162463C3D5A;0A270728292A5B6364653F79;0B0237130E2B4748727A3E66;0C09020C04300F0314150568696D;0D3504031617495C40413C6F425D6A;0E38183119064A5E6B4B5F;0F001A1B032C064C4D4E60;10002D321C1D1E104F50615152;110B00111F53546C55433C3E;12360A002E200721220D015644;13002333456D;142526242F080157583F3D59;15001234080162463C3D5A;16090004270728292A5B636465;17350204130E032B47483E66;1802300F14156869;19031617495C40413C425D6A;1A1831031906054A5E6B4B5F;1B0B1A1B032C06054C4D4E;1C360A2D321C1D1E104F50615152;1D111F53546C55433C3E;1E2E200721220D01563F44;1F23334573;20090C042526242F080157583D;2135041234080162463C3D5A;22270728292A5B636465;2302130E032B47483E66;2402300F0314150568696E;250B031617495C40413C425D6A;26360A18311906054A5E6B4B5F;271A1B2C06054C4D4E60;282D321C1D1E104F506151523F;29111F53546C55433C3E;2A090C042E200721220D015644;2B350423334567;2C2526242F0857583D59;2D001234080162463C3D5A;2E00270728292A5B63646574;2F0B0002130E032B47483E66;30360A0002300F141505686975;31001617495C40413C425D6A676D;3218311906054A5E6B4B3F675F76;331A1B2C06054C4D4E60;34090C042D321C1D1E104F50615152;353504111F53546C55433C6F3E;362E200721220D5644;3723334567;382526242F08015758703D6759;390B123408016246703C3D5A84;3A360A270728292A5B636465;3B02130E2B47483E66;",
    ";00090002272A536C4C4D4E41717A;0100300F3103233C6151523F66;020004180E032406150543405D;03000C041A1D340617054A5E6B4F50;04002D1B555F;050B112526321C2B3C42654B3E60;060A2E2014100547546246;0712070D161F566A;0822192F0148453D44;092C083301575868695B633C3D;0A0937131E495C6459;0B020721282903727A3F3E5A;0C020427032A05536C4C4D4E416D;0D0C04300F03233C6F61515266;0E38180E24061543405D;0F0B001A1D3406174A5E6B4F5078;100A002D1B555F;1100112526321C2B3C42654B3E60;12002E2014100147546246;130012070D161F566A6D;140922192F080148453D44;152C083301575868695B633C3F3D44;160413031E495C6459;17020C0407212829033E5A;1802272A536C4C4D4E41;190B300F3103233C61515266;1A0A180E032406150543405D;1B1A1D340617014A5E6B4F50;1C2D1B555F;1D112526321C2B3C42654B3E60;1E092E2014100147546246;1F12070D161F56736E6A3F;200422192F080148453D44;210C042C083301575868695B633C3D;22131E495C6459;230B0207212829033E5A;240A0227032A05536C4C4D4E41;25300F31233C61515266;26180E2406150543405D;271A1D340617054A5E6B4F50;28092D1B555F;29112526321C2B3C42654B3F3E60;2A042E2014100147546246;2B0C0412070D161F566A67;2C22192F0848453D44;2D0B002C083301575868695B633C3D85;2E0A0013031E495C6459;2F0002072128293E5A;300002272A05536C4C4D4E4175;3100300F31233C6151526E676D66;3209180E2406150543405D;331A1D340617054A5E6B4F503F76;34042D1B555F;350C04112526321C2B3C6F42654B3E60;362E20141047546246;370B12070D161F566A67;380A22192F08014845703D6744;392C083301575868695B63703C3D74;3A131E495C6459;3B02072128293E5A;",
    ";00000207282931032B717A6E5D59;01000314473C5A;020A000427182526300F1D16062A054F506A;03360B00041A1906055562464066;04002D2C154A5E6B6C733F788B;0512111B0E1E17483C3E;060C2E20321C016869655F;0753544960;08350907210D230810015B63564B3D77;091324081F014C4D4E453C423D;0A2203342F57586461515244;0B02032C4341727A3E;0C0A020407282931032B055D6D59;0D360B040314473C6F5A;0E3827182526300F1D16062A4F506A3F;0F001A19065562464066;10000C2D2C154A5E6B6C86;110012111B0E1E17483C3E;123509002E20321C0168696E655F;13005354495C6D60;1407210D230810015B63564B3D7F;1537130324081F014C4D4E453C423D;160A042203342F57586461515244;17360B0204033343413E;1802072829312B5D3F59;190314473C5A;1A0C27182526300F1D16062A054F506A;1B1A1906055562464066;1C35092D2C154A5E6B6C;1D12111B0E1E17483C3E;1E2E20321C016869655F;1F5354495C60;200A0407210D230810015B63564B3D80;21360B04130324081F014C4D4E453C423D;2222342F5758646151523F44;2302033343413E;24020C072829312B055D59;2514473C5A;26120927182526300F1D16062A054F506A;271A1906055562464066;282D2C154A5E6B6C76;2912111B0E1E17483C3E;2A0A042E20321C016869655F;2B360B045354495C6760;2C07210D2308105B63564B3F3D77;2D00130324081F014C4D4E453C423D;2E000C22342F57586461515244;2F00023343413E;3035090002072829312B05755D59;310014473C676D5A;3227182526300F1D16062A054F506A67;331A1906055562464066;340A042D2C154A5E6B6C;35360B0412111B0E1E17483C6F3E;362E20321C6869653F5F;375354495C6760;380C07210D230810015B6356704B3D677774;391324081F014C4D4E45703C423D;3A350922342F57586461515244;3B023343413E;",
    ";000A00220362463C44;010B00072128291D334F50645D;02360002230605534855423F59;03000212300F24060568695A;0400042E27342A495C403C8C;050C04184A5E6B3E66788D76;06091A1B2B15014C4D4E;07352D321C14175B636151526577;0811130E16080147546C433C6A3D5F;0920070D190801563D60;0A0A032C2F104541;0B0B252631031E1F57584B3E;0C362203056246717B3C3F6D44;0D072128291D334F50645D;0E020423065348554259;0F00020C0412300F240668696E5A;1009002E12342A495C403C;113500184A5E6B3E66;12001A1B2B15014C4D4E;13002D321C14175B63615152656D77;140A11130E0316080147546C433C6F6A3D5F;150B20070D03190801563D60;1636032C2F104541733F;17252631031E1F5758727B4B3E;1804220362463C44;190C04072128291D334F50645D;1A09022306055348554259;1B3502120D0F24060568695A;1C2E27342A495C403C;1D184A5E6B3E66;1E0A381A1B2B15014C4D4E;1F0B2D321C14175B63615152657F;20363711130E0316080147546C433C6A3F3D5F;2120070D03190801563D60;2204032C2F104541;230C042526311E1F57584B3E;2409220562463C44;2535072128291D334F50645D;26022306055348554259;270212300F24060568695A;280A2E27342A495C403C6F;290B184A5E6B3E66;2A361A1B2B15014C4D4E3F81;2B2D321C14175B6361515265678074;2C0411130E03160847546C433C6A3D5F;2D000C0420070D190801566E3D60;2E09002C2F104541;2F35002526311E1F57584B3E;300022056246703C44;3100072128291D334F50645D676D;320A02230605534855426759;330B02120D0F2406056869755A;34362E27342A495C403C3F;35184A5E6B3E6676;36041A1B2B154C4D4E81;370C042D321C14175B6361515265677774;380911130E16080147546C433C6A3D675F;393520070D190801563D60;3A2C2F104541;3B2526311E1F5758704B3E87;",
    ";00001D2F10575868694F503C;0100122B1F495C5564;0209000207222829140605655D44;03000216063305474C4D4E51526A4B3F;04000C042E300F193C6159;0504182C43403E5A;06271A1E2A014A5E6B6C5B6342;070B2D1B1366;080A112526321C0815013C3D;0920032308170153546246413D;0A07210D310324565F;0B0E033448453E60;0C091D2F1005575868694F50717B3C6D;0D122B1F495C553F;0E020C04072228291406655D44;0F000204160633474C4D4E51526A4B;10002E300F193C6159;110B00182C43403E5A;120A00271A1E2A014A5E6B6C5B6342;13002D1B13036D66;14112526321C030815013C6F3D;1520032308170153546246413D;160907210D31032456735F;170E344845727B3F3E60;180C041D2F10575868694F503C;1904122B1F495C5564;1A0207222829140605655D44;1B0B0216063305474C4D4E51526A4B;1C0A2E300F193C6159;1D182C43403E5A;1E38271A1E2A014A5E6B6C5B6342;1F2D1B130366;2009112526321C030815013C3D;21202308170153546246413F3D;220C0407210D3103565F;23040E3448453E60;241D2F1005575868694F503C;250B122B1F495C5564;260A0207222829140605655D44;270216063305474C4D4E51526A4B;282E300F193C6F616E59;29182C43403E5A;2A09271A1E2A014A5E6B6C5B63427988;2B372D1B133F6766;2C0C04112526321C0308153C3D;2D0004202308170153546246413D;2E0007210D3124565F;2F0B000E3448453E60;300A001D2F1005575868694F50703C89;3100122B1F495C5564676D;320207222829140605655D6744;330216063305474C4D4E7551526A4B;34092E300F193C6159;35182C43403F3E5A;360904271A1E2A4A5E6B6C5B634278;37042D1B136766;38112526321C0815013C3D67;390B202308170153546246413D;3A0A07210D3124566E5F;3B0E03344845703E60;",
    ";003509001E2F554C4D4E453C51525D5F;010057586C646160;0200020E06100543;0300020721282923061F0565;0400042E2224533C7344;05360B04182526300F34335B633F3E74;060A1A13016246404B59;070C2D2B4A5E6B5A;0827111B0314082A0148413C3D;0920321C310316080148413C3D;0A35090319154754495C42;0B12070D1D2C174F50563E;0C1E2F05554C4D4E45717B3C51525D6D5F;0D57586C646160;0E02040E061043;0F360B0002040721282923061F653F;100A002E2224533C44;11000C182526300F34335B633E;12001A1303016246404B59;13002D032B4A5E6B6D5A;14350927111B0314082A0148413C6F3D;1520321C310316080168696A3D66;1619154754495C426E;1712070D1D2C174F5056727B3E;18041E2F554C4D4E453C51525D5F;19360B0457586C64613F60;1A0A020E06100543;1B020C0721282923061F0565;1C2E2224533C44;1D182526300F34335B633E;1E3509381A1303016246404B59;1F2D032B4A5E6B5A;2027111B14082A0148413C3D;2120321C3116080168696A3D66;22040319154754495C42;23360B0412070D1D2C174F50563F3E;240A1E2F05554C4D4E453C51525D5F;250C57586C646160;26020E06100543;27020721282923061F0565;2835092E2224533C6F44;29182526300F34335B633E;2A1A13016246404B5982;2B2D2B4A5E6B675A76;2C0427111B0314082A48413C3D;2D360B000420321C3116080168696A3F3D66;2E0A0019154754495C42;2F000C12070D1D2C174F50563E;30001E2F05554C4D4E45703C51525D5F;310057586C6461676D608E;323509020E0610054367;33020721282923061F057565;342E2224533C6E44;35182526300F34335B633E7974;3637041A13036246404B5982;37360B042D2B4A5E6B3F675A76;380A27111B14082A0148413C3D67;390C20321C3116080168696A3D66;3A0319154754495C42;3B12070D1D2C174F5056703E;",
    ";0000302007210D341556;01000217455D;020A0025262B2F060557586C5F;030B001406056246603C8F;0436000207282916105B6364656A;0537130E191F47483E;0622300F2C0168693F44;07021E33495C40413C;08090C04184A5E423D59;093504121A1B0308014C4D4E51524B3D5A;0A02272D321C1D232A4F507E61;0B1124535455433E66;0C0A2E2007210D341505566D;0D0B0217455D;0E3625262B2F0657586C;0F00140662463C4260;10000207282916105B6364656A3F79;1100130E191F47483E;1209350C0422300F032C01686944;1335000204031E33495C40413C6D;1418310308014A5E6B3D59;15121A1B0308014C4D4E51524B3D5A;160A02272D321C1D232A4F507E61;170B1124535455433C6F6E3E66;18362E2007210D341556;190217455D;1A25262B060557586C3F5F;1B14060562463C4260;1C09020C0407282916105B6364656A;1D3504130E03191F47483E;1E22300F032C01686944;1F02031E495C40413C;200A183108014A5E6B3D59;210B121A1B08014C4D4E51524B3D5A;223602272D321C1D232A4F507E61;231124535455433C3E66;242E2007210D34150556717C3F;25021745735D;26090C0425262B2F060557586C5F;27350414060562463C4260;280207282916105B6364656A74;29130E03191F47483E;2A0A22300F2C01686944;2B0B021E33495C40413C6F67;2C36381831034A5E6B3D59;2D00121A1B08014C4D4E51524B3D5A;2E0002272D321C1D232A4F507E613F;2F00112453545543727C3C3E66;3009000C042E2007210D34150556;313500020417455D676D;3225262B2F060557586C70675F;331406056246703C426084;340A0207282916105B6364656A;350B130E191F47486E3E;363622300F032C7544;37021E33495C40413C67;38183108014A5E6B3F3D675976;39121A1B08014C4D4E51524B3D5A;3A09020C04272D321C1D232A4F507E61;3B35041124535455433C3E66;",
    ";000A002E27202C2A475462464B;010B0002070D1E5666;02002F06150548456E5D;0300061705575868695B633C;040002130323495C645F;0507212829249060;0609341001534C4D4E415152;070212300F31031F3C61423F;080418220E032B080143403D44;090C041A1D14080833014A5E6B6C4F503D;0A0A022D1B16556A59;0B0B112526321C193C653E5A;0C2E27202C2A05475462464B6D;0D02070D1E5666;0E2F061548455D;0F000617575868695B633C85;10090002371323495C645F;11000721282903243F3E60;12000403341001534C4D4E415152;1300020C0412300F31031F3C61426D;140A18220E032B080143403D44;150B1A1D140833014A5E6B6C4F503D;16022D1B16556A59;17112526321C193C6F653E5A;182E27202C2A475462464B;1902070D1E5666;1A092F06150548455D;1B061705575868695B633C3F79;1C0204130323495C645F;1D0C040721282903243E60;1E0A03341001534C4D4E415152;1F0B0227300F311F3C6142;2018220E2B080143406E3D44;211A1D140833014A5E6B6C4F503D;22022D1B16556A59;23112526321C193C653E5A;24092E27202C2A0547546246717C4B;2502070D1E56733F66;26042F06150548455D;270C04061705575868695B633C;280A02130323495C645F;290B07212829243E60;2A341001534C4D4E415152;2B0212300F311F3C6F614267;2C3818220E032B0843403D44;2D001A1D140833014A5E6B5B4F503D78;2E0900022D1B16556A59;2F00112526321C19727C3C653F3E5A;3000042E27202C2A05475462464B;3100020C04070D1E56676D66;320A2F0615054845705D67;330B061705575868695B63703C74;34021323495C645F;3507212829243E60;36033410534C4D4E41755152;370212300F311F3C614267;380918220E2B080143403D6744;391A1D140833014A5E6B6C4F503F3D76;3A02042D1B16556A59;3B0C04112526321C193C653E5A;",
    ";00002E20391C246869655D59;010002345354495C5A;023509002707210D062A055B6356515277;0300132B06054C4D4E453C66;04000203142F1557586473614B3F;0512161743416A3E;060C072829310319015F;07360B02032C476C3C6E60;080A04182526300F1D1E0810014F503D;09041A081F01556246403D;0A022D224A5E6B4486;0B111B0E2333483C423E;0C35092E20321C24056869655D6D59;0D02345354495C5A;0E2707210D062A5B635651523F77;0F00132B064C4D4E453C66;1000020C03142F15575864614B;11360B001203161743416A3E;120A0004072829310319015F;13000204032C476C3C6D60;14182526300F1D1E0810014F503D;151A081F01556246403D;163509022D224A5E6B44;17111B0E2333483C6F423E;182E20321C246869655D3F59;1902345354495C5A;1A0C2707210D062A055B635651527F;1B360B3713032B06054C4D4E453C66;1C0A020403142F15575864614B;1D041203161743416A3E;1E0728293119015F;1F022C476C3C60;203509182526300F1D1E08104F503D;211A081F01556246403D;22022D224A5E6B3F447891;23111B0E2333483C423E;240C2E20321C24056869717C655D59;25360B021C5354495C6E5A;260A042707210D062A055B6356515280;270413032B06054C4D4E453C66;2802142F15575864614B;2912161743416A3E;2A35090728293119015F;2B022C476C3C6F6760;2C38182526300F1D1E08104F503F3D;2D001A081F01556246403D;2E0002092D224A5E6B4476;2F360B00111B0E233348727C3C423E;300A00042E20321C24056869655D59;31000204345354495C676D5A;322707210D062A055B6356705152677774;33132B06054C4D4E45703C66;34350902142F15575864614B;3512161743416A3E;36072829310319753F5F;37022C476C3C6760;380C182526300F1D1E0810014F503D67;39360B1A081F01556246403D;3A0A02042D224A5E6B44;3B04111B0E2333483C423E;",
    ";00090038041A221B194C4D4E44;0135000C042D321C2C335B6361655D77;02002E11130E1E06054754433C59;03001220070D0605565A;0400272F2A454142;050B252631032357583E66;06360A0324150162463C;07072128291D34174F50644B;080208015348553F3D5F;0902300F2B080168693D60;0A09041410495C403C6F;0B35090418161F4A5E6B6C5152403E;0C1A221B19054C4D4E6D44;0D2D321C2C335B6361655D77;0E2E11130E1E064754433C6E59;0F0B351220070D0306565A;10360A0027032F2A454142;1100252631032357583E66;12000324150162463C3F;1300072128291D34174F50644B6D;1409020408015348553D5F;1535020C04300F2B080168693D60;161410495C403C;1718161F4A5E6B6C51526A3E;181A221B194C4D4E4481;190B0A2E11130E031E06054754433C59;1A360A2E11130E031E06054754433C59;1B1220070D030605565A;1C27032F2A454173423F;1D252631032357583E66;1E090424150162463C;1F350C04072128291D34174F50644B;200208015348553D5F;2102300F2B080168693D60;221410495C403C92;230B18161F4A5E6B6C51526A3E7893;24360A1A221B19054C4D4E44;252D321C2C335B6361655D7F;26372E11130E031E06054754433C3F59;271220070D030605565A;280904272F2A454142;29350C042526312357583E66;2A2415016246703C;2B072128291D34174F50644B67;2C02085348556E3D5F;2D090002300F2B080168693D60;2E360A001410495C403C;2F0018161F4A5E6B6C51526A3E;30001A221B19054C4D4E717D3F4481;31002D321C2C335B6361655D676D8074;3209042E11130E1E06054754433C6F6759;33350C042720070D0605565A;34272F2A454142;35252631235758703E6687;36241562463C;370B072128291D34174F50644B67;38360A023A015348553D675F;3902300F2B08016869753D60;3A1410495C403C3F;3B18161F4A5E6B6C727D51526A3E76;",
    ";0000380C041A23104A5E6B5B63;010004122D1B13241F838A;020A002E11252622321C3406053C5D44;030B00200306330553544641;040007210D312B5659;050E031448453E5A;060E1D162F2A01575868694F503C6A;0719495C556466;0809020728292C081501515242653D;09021E081701474C4D4E3F3D;0A0C04300F3C6F614B5F;0B041843403E60;0C0A1A2310054A5E6B5B636D;0D0B122D1B1303241F838A94;0E2E11252622321C34063C5D44;0F002003063353546C624641;100007210D31032B5659;11000E031448453E5A;120900271D162F2A01575868694F503C6A;130019495C55643F6D66;14020C040728292C081501515242653D;1502041E081701474C4D4E3D;160A300F3C614B5F;170B1843403E60;181A23104A456B5B6378;19122D1B1303241F9583;1A2E11252622321C033406053C5D44;1B200306330553546C6246416E;1C0907210D31032B567359;1D0E1448453F3E5A;1E0C04271D163B2A01575868694F503C6A;1F0419495C556466;200A020728292C081501515242653D;210B021E081701474C4D4E3D;22300F3C614B5F;231843403E60;241A2310054A5E425B63;25122D1B1303241F;26092E11252622321C033406053C5D44;272006330553546C6246413F;280C0407210D312B5659;29040E1448453E5A;2A0A271D162F2A01575868694F50703C6A89;2B0B19495C55646766;2C020728292C0815515242653D;2D00021E081701474C4D4E3D;2E00300F3C614B5F;2F001843403E60;3009001A2310054A5E6B5B63717D7988;310037122D1B13241F3F676D;320C042E11252622321C3406053C6F5D6744;33042006330553546C624641;340A07210D312B5659;350B0E03144845703E5A;36271D162F2A575868694F503C6A;3719495C55646766;38020728292C081501515242653D67;39021E081701474C4D4E756E3D;3A09300F3C614B5F;3B184340727D3F3E60;",
    ";000A003837041A1316624640425D6A5F;01360B00042D194A5E6B4B60;020009111B032C06100548413C;030020321C310310061F056869;0400224754495C7344;05070D1D334F505651523F3E;063509232F01554C4D4E453C59;070C24575864615A;0802270E34082A01433D;09020721282908016E653D66;0A0A042B15536C3C6F;0B360B0412182526300F14175B633E;0C1A13031605624640425D6A6D5F;0D2D03194A5E6B4B60;0E2E111B33061048413C;0F0020321C31031E061F68693F;1035090022034754495C44;11000C070D1D334F505651523E;1200232F01554C4D4E453C59;130024575864616D5A;140A0204270E0F082A01433D;15360B0204072128290801653D66;162B15536C3C;17121825260D0F14175B633E;181A1316624640425D6A5F82;192D03194A5E6B4B3F60;1A35092E111B032C061048413C;1B0C20321C31031E061F056869;1C224754495C44;1D07121D334F505651523E;1E0A04232F01554C4D4E453C59;1F360B0424575864615A;2002270E34082A01433D;2102072128290801653D66;222B15536C3C;2312182526300F14175B633F3E;2435091A13031605624640425D6A5F;250C2D03194A5E6B4B60;262E111B2C06100548413C;2720321C311E061F056869;280A04224746495C44;29360B04070D1D334F505651523E;2A232F01554C4D4E45703C59;2B2457586461675A96;2C02270E34082A433D;2D0002072128290801653F3D66;2E3509002B15536C3C;2F000C12182526300F14175B633E;30001A1316624640717D425D6A5F82;31002D194A5E6B4B676D6076;320A042E111B2C06100548413C6F67;33360B0420321C311E061F0568696E;3422034754495C44;35070D1D334F50567051523E;36232F554C4D4E453C59;3724575864613F675A;38350902270E34082A01433D67;39020C07212829080175653D66;3A2B15536C3C;3B12182526300F14175B63727D3E7974;"
  ];
  constructor(indexOrName) {
    super(_God.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _God(_God.numeric(index, "god index"));
  }
  static fromName(name) {
    return new _God(name);
  }
  next(n) {
    return _God.fromIndex(this.nextIndex(n));
  }
  getLuck() {
    return Luck.fromIndex(this.index < 60 ? 0 : 1);
  }
  static getDayGods(month, day) {
    const l = [];
    let index = day.getIndex().toString(16).toUpperCase();
    if (index.length < 2) {
      index = "0" + index;
    }
    const matcher = new RegExp(`;${index}(.[^;]*)`, "g").exec(_God.dayGods[month.getEarthBranch().next(-2).getIndex()]);
    if (matcher) {
      const data = matcher[1];
      for (let i = 0, j = data.length; i < j; i += 2) {
        l.push(_God.fromIndex(parseInt(data.substring(i, i + 2), 16)));
      }
    }
    return l;
  }
};
var Phase = class _Phase extends LoopTyme {
  static {
    __name(this, "Phase");
  }
  static NAMES = ["新月", "蛾眉月", "上弦月", "盈凸月", "满月", "亏凸月", "下弦月", "残月"];
  lunarYear;
  lunarMonth;
  constructor(lunarYear, lunarMonth, indexOrName) {
    super(_Phase.NAMES, indexOrName);
    if (typeof indexOrName === "number") {
      const m = LunarMonth.fromYm(lunarYear, lunarMonth).next(~~(indexOrName / this.getSize()));
      this.lunarYear = m.getYear();
      this.lunarMonth = m.getMonthWithLeap();
    } else {
      this.lunarYear = _Phase.numeric(lunarYear, "lunar year");
      this.lunarMonth = _Phase.numeric(lunarMonth, "lunar month");
    }
  }
  static fromIndex(lunarYear, lunarMonth, index) {
    return new _Phase(lunarYear, lunarMonth, _Phase.numeric(index, "phase index"));
  }
  static fromName(lunarYear, lunarMonth, name) {
    return new _Phase(lunarYear, lunarMonth, name);
  }
  next(n) {
    const size = this.getSize();
    let i = this.getIndex() + n;
    if (i < 0) {
      i -= size;
    }
    i = ~~(i / size);
    let m = LunarMonth.fromYm(this.lunarYear, this.lunarMonth);
    if (i != 0) {
      m = m.next(i);
    }
    return _Phase.fromIndex(m.getYear(), m.getMonthWithLeap(), this.nextIndex(n));
  }
  getStartSolarTime() {
    const n = Math.floor((this.lunarYear - 2e3) * 365.2422 / 29.53058886);
    let i = 0;
    const jd = JulianDay.J2000 + ShouXingUtil.ONE_THIRD;
    const d = LunarDay.fromYmd(this.lunarYear, this.lunarMonth, 1).getSolarDay();
    while (true) {
      const t2 = ShouXingUtil.msaLonT((n + i) * ShouXingUtil.PI_2) * 36525;
      if (!JulianDay.fromJulianDay(jd + t2 - ShouXingUtil.dtT(t2)).getSolarDay().isBefore(d)) {
        break;
      }
      i++;
    }
    const r = [0, 90, 180, 270];
    const t = ShouXingUtil.msaLonT((n + i + r[~~(this.getIndex() / 2)] / 360) * ShouXingUtil.PI_2) * 36525;
    return JulianDay.fromJulianDay(jd + t - ShouXingUtil.dtT(t)).getSolarTime();
  }
  getSolarTime() {
    const t = this.getStartSolarTime();
    return this.getIndex() % 2 === 1 ? t.next(1) : t;
  }
  getSolarDay() {
    const d = this.getStartSolarTime().getSolarDay();
    return this.getIndex() % 2 === 1 ? d.next(1) : d;
  }
};
var PhaseDay = class extends AbstractCultureDay {
  static {
    __name(this, "PhaseDay");
  }
  constructor(phase, dayIndex) {
    super(phase, dayIndex);
  }
  getPhase() {
    return this.culture;
  }
};
var Sixty = class _Sixty extends LoopTyme {
  static {
    __name(this, "Sixty");
  }
  static NAMES = ["上元", "中元", "下元"];
  constructor(indexOrName) {
    super(_Sixty.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Sixty(_Sixty.numeric(index, "sixty index"));
  }
  static fromName(name) {
    return new _Sixty(name);
  }
  next(n) {
    return _Sixty.fromIndex(this.nextIndex(n));
  }
};
var Sound = class _Sound extends LoopTyme {
  static {
    __name(this, "Sound");
  }
  static NAMES = ["海中金", "炉中火", "大林木", "路旁土", "剑锋金", "山头火", "涧下水", "城头土", "白蜡金", "杨柳木", "泉中水", "屋上土", "霹雳火", "松柏木", "长流水", "沙中金", "山下火", "平地木", "壁上土", "金箔金", "覆灯火", "天河水", "大驿土", "钗钏金", "桑柘木", "大溪水", "沙中土", "天上火", "石榴木", "大海水"];
  constructor(indexOrName) {
    super(_Sound.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Sound(_Sound.numeric(index, "sound index"));
  }
  static fromName(name) {
    return new _Sound(name);
  }
  next(n) {
    return _Sound.fromIndex(this.nextIndex(n));
  }
};
var Taboo = class _Taboo extends LoopTyme {
  static {
    __name(this, "Taboo");
  }
  static NAMES = ["祭祀", "祈福", "求嗣", "开光", "塑绘", "齐醮", "斋醮", "沐浴", "酬神", "造庙", "祀灶", "焚香", "谢土", "出火", "雕刻", "嫁娶", "订婚", "纳采", "问名", "纳婿", "归宁", "安床", "合帐", "冠笄", "订盟", "进人口", "裁衣", "挽面", "开容", "修坟", "启钻", "破土", "安葬", "立碑", "成服", "除服", "开生坟", "合寿木", "入殓", "移柩", "普渡", "入宅", "安香", "安门", "修造", "起基", "动土", "上梁", "竖柱", "开井开池", "作陂放水", "拆卸", "破屋", "坏垣", "补垣", "伐木做梁", "作灶", "解除", "开柱眼", "穿屏扇架", "盖屋合脊", "开厕", "造仓", "塞穴", "平治道涂", "造桥", "作厕", "筑堤", "开池", "伐木", "开渠", "掘井", "扫舍", "放水", "造屋", "合脊", "造畜稠", "修门", "定磉", "作梁", "修饰垣墙", "架马", "开市", "挂匾", "纳财", "求财", "开仓", "买车", "置产", "雇佣", "出货财", "安机械", "造车器", "经络", "酝酿", "作染", "鼓铸", "造船", "割蜜", "栽种", "取渔", "结网", "牧养", "安碓磑", "习艺", "入学", "理发", "探病", "见贵", "乘船", "渡水", "针灸", "出行", "移徙", "分居", "剃头", "整手足甲", "纳畜", "捕捉", "畋猎", "教牛马", "会亲友", "赴任", "求医", "治病", "词讼", "起基动土", "破屋坏垣", "盖屋", "造仓库", "交易", "立券", "安机", "会友", "求医疗病", "诸事不宜", "馀事勿取", "行丧", "断蚁", "归岫"];
  static dayTaboo = [
    "8219000776262322200C1E1D,06292C2E1F;0F11185C0001092A0D7014692982837B7C2C2E302F802D2B,06454F2089;111852828370795B302F404533802D152B39201E23221D212726,0F2E1F010D29;004023222088,0F29111847;11180001032A0D70795B2C2E302F802D4E152B33714161201F26,52095847;0F17000102061979454F3A15477677,241F8920;34357C88,7129;1551000403706A454F3A3D771F262322271E1D21,382B415220;0F000102037039297175261F1D21,454F2E156341;00076A54196348767765,792029711552890D382B;11180001020439332C2E302F2B5844477515634C1F2721,0F520D19267A29717020;297170192C2E2D2F2B3E363F4C,0F52156320010347;4C78,297172380D2A2E0F474841;18115C0001702A2C2E2F5282837129795B6375802D154C,1F208924;1811795B032C2E302F802D4163754C27261E1D2120,010D0F29521F;00401D232288,71290F4720;0F170001020E032A70692C2E302F802D2B0D7129474C201F2322,5211183809615D;0F1811000102062A0D2C2D804B2B672E2F7129,70471F8920;0007343588,0F71296B7080;175447440D15828377656A49,2B2E1F892022;11187129705B79000106032A0D397B6F7C802D2C2B61756627261E0C1D21,0F2E154147;0007385476771548,52061F20;0106111839513A2C2E2D2F8B804B4723221F63,71522920;1118000717161A2C2E3371292B56433D6375363F,0F0103472089;161A7888,292E1F0F3861;11180F00012A0D70795D7B7C39332D2C2E4E4863664C,064F478920;5452828379195D00012A0D7B7C2C2E3348156366242526201E,0F7129;00262788,292C2E1F2B2F;040318111A17332C15290D200C7A,47450638;0004031A170F11332C2E302F1571292A657677451949,70201D52;007B343588,87;00010670175B71292A152322271E,03637C2B38;04067033392C7161262322271E1D210C,;000715547776,521F;181100012C2E2F1F,0F38;70076A363F,2920;7888,292E1F;0F707B7C00012F75,5220;528303395B2F1E20,0F01;4088,87;02060418110D332C2E415B637566262322271F20,520F;0F181100012C2E7129,5220;7C343588,87;0001020603691817452C2E2D498244,412B6A096338;393588,87;076A48,45752F29384C0F204F612B;000301394F2E154763751F27,0F707A802629710D1920;4F2C2E2B383F443D433663,0F0147892015;201E27262322,88;0F000102700D335282835329711563,3804897D4520;6A0339332C20528283531563,29713801000F0C47806B;005088,87;291503000D332E53261F2075,0F5238584F45;003988,87;3435000788,87;150001021745512E443D65262322,2B63387C;394888,87;00036A7415384878,45751F20240F522E824F;00010203332C2E2F1558631F,0F1920707A29712646;0717363F1A2C4F3A67433D8A,71290F010347;",
    "0007010618111A332D302F15262322271E530270164C,560F7129;003988,87;073918111A17332C2E71292322271F1E20481D45548283,38002F70;700F181126151E20001A7919,;5040262788,0F712903;7911192C2E302F00030401060F1571292A75,707C2052;0079701811072C2E01060F33152627200C7A1A302F4576631F2B,80523829;39343588,87;040370181123220F1326271E2021,2915;262322271E202188,1F45;0001060403232226380F767754,56802015;0070071A010618110F5B52836775,632620;00010607155B5C26271E2021165D82,38470F29;3948007888,;528283530339454F0D297115332E2F637520,0F007058;5282835444360F11756415,2C2F29016B472E2B2038;0039504088,;0F0001022E792D3E75663D19,472063703852292B;0F000102032971152C2E19,4720637038522B;343588,87;0F52828303700D332C29712E1F27201E2322,15450175;00261F23221E201D2188,;003988,87;52828354754C2971150301022E,0F63206A0938268941;151A82832627202322,580F7003632E1F297C;00394C786F88,0F2E4420;0704031118528283542D2E4E49201F1E1D2127,292B000C;0F706A151E201D528283544466,47010C2E292F2C38;394088,71294709636F7C44;0F0003450D3329712C2E2F1575,528963705A20587D7C;0F111829711500010370390D332E750C201F,4552822F382B80;0034353988,522E1F;0F1118032A0D545282831A802D2C2E2B71296366774744201F26232221,010900150C;0006261F1E201D212322,0F29381118;0006547677,0F5229151F20;111800010206071979697C67474475664C,0F16298920;000102071282542627201D210C4C78,29580F2E6352031F;00784C793988,0F29702E1F2089;0F03390D332C1929711563261D2E2322,382000521118750C706B;702D155482830F63262720,53292F017D4F38442B2E1F47;4088,030F565A61206B;0F181179005B712980152D4E2A0D533358,52702089;0776776A742623221F200C211D1E,11180F2F5206802B;00343588,060F52;07565A5282835463756677261F20,010F152961;0007363F8A3988,09292C20890F;0F11181200171A7919547638,5215201D;181179000607040D03302F5282834F3A45512B1533664C47,090F702E2089;828354151A4C200C1E23221D212726,030F522E1F;0039787988,1F2E20;111871545282832979397B7C69152B2A0D33485324251F1D1E26,6B00702F800C20;0F18110001027939706954528283685D15565A75201E1D26,29032E;00170F79191A6540,712909387C20;00676588,0F20;0F00071A706A717677492923221E202726,80522E1F;343588,0F5220;111800020D041A796933483E5347446563751F1D212026,010F09150C;262322271E201D21,52450F4F;0038262388,5215;040307177938494C,0F262070;",
    "0F00030102705282832E544779,2920454F754C38;00010275261E0C2322,6303706F0F292E1F;033945302F828375262720,297071000F2E1F38;000102030F7039453319152E2D2F63751F0C1E20,71290D3847;7917155B0001025D,0F522E3820;38394088,0001202B;0F00175058,5D6B80382E;110F0001702C2E7129201F,5206;0007396A48343588,0F20;111800012A0D2C705271292E201F,15386179;3F656477,0F2B712920;11000170792C2E7129,0F52201F;110F00017052792E1F1E,71290D2B20;0001020626232227201E,0F2E03801F;1179302F832627201E,0071292E1F;0001067052832E71291F20,030F384775;79026A17657603,522E201F;004088,0F014720;010206110F452C2E7129095B5226232227201F0C,58804B036B2B38;69687011180F791966762627201E,0352292E80;00077B7C4834353988,295220;00170F332C2E2D2F802952443F26232227201F,15637C38;006526232227201F,88;0403010218111A17332C2E2D2B15713E6575,4538206429;0007030401021811171A0F2E2322271F1E706749528382,202F2938;000102081A158382262322270C1E,700F292E;1A162623227954,0001710F29;00061A161718110F292A0C26271F21797001022F49,47;1516291211020056,063820;3840,0001202B88;0403080618111A16332E2F152A09537919702C5445490D75072B,80632038;0001081811171A160F1571292A26271E20396476452B0D,632E5238;7B34,87;010206040318110F2E292A27200C70072C302F541F392B49,3815;64262322271F2021,0F2F2938;0002070818111A16175B153E445D5452838265647576,2038454F;000701020618111A1752838254230C7027,26203829;000102261E2027,03476F700F2971382E;15391A302F82835475662627201E,0F702E46290047;0F150370002E0D3979528283532971331F1E20,477D;0F0302791566046F,29710D722A38528283202E45;383940,6370018975202B454F66;3907,87;0F000170390D332E2971152F63751F1E20,52836A38;00397C343548,88;000102030D70332C2E29712F534426201F1E,0F3815;6526232227201F,87;7100030170391959152E2D2F2B,0F201F4F75668938;0F030102392E15634447001F1E,293845200D7075;00161A5D454F153826201E27,7D0D29;1A454F548283,87;0F00010203700D332E2F1929711552828353261F201E2322,;0F171170792F5B1566770001032C2B802D,29387C2071;50400088,87;5C11180001027170520D2983822B15200C,03802E3863;2E260F27201F,523815292F1A;7B7C343588,520F;00060724232227261F2025,520F157929382F;003F651F0C2027232288,0F29;00076A386563,0F7D892066454F52754C;",
    "00077663,0F29713820;000304080618110F1A2E2D0D3371292A2C302F7566010239454E802B,6320;181117332C2E1526232227201F1E3E,38030F5229;0103040818111A155283262322271E20217A79708230,38472E63;00483F,6338200F;03041A174533302F56795B3E808239528354,700F2920;17262322274050,80387C6B;000F01111A1615292A2627200C2C670279538283543E49,6345;00010618111A16332C2E2F2D27200C07483A450D,15528338;34357B7C,87;002E2F18110F5B3315292A26271F20210C7A70710102393E19,035A;000304111A33152D2E302F71292A5283530770022B,0F634520;1A16170F13152654,3852204F;0018112C2E01040607332D292A09270C2322696870302F47023945,38205280;18111A16175B3315262322271F1E201D215D828354433E363F754551,00030F29;00700F1715262720,472E3863;3F87,2B38200F;030402111A16175B4F3A2B153E0079015D54528382696A51,7006200F;000F1320,63803829;0079181A165B332F2B262322271E2021030469702D4E49712930835D,454F;00030401061A16170F332E71292627200C02696A45514F0D2C2D4E497A,2B;007C343588,87;0F00701783821952712C2E1526271F,03380620;52838253000103297115332E2F19,0F89514F6A66207545;6A170F19,5845754C201F4F3824;0F000301020D297115332E1F0C,16522026;1545332C2E2F83826375662620,0F0003700D71292B;000102060F17705282797823221E2027,2E7129;3F74397677658887,0F384720;5452838203152F802C2D,2E1F20897A700F29710C7D;00010F17505840,565A803852828363;0F00030102700D19297115332C2B535448,2E452089;0F03000102700D29713963451F0C20,528238542F158061;34357B7C88,030F;118283155B20272E1F21,0F0338;0001020607036A5D397C2163664744,0F4E252089;5482836376656419786A,29803020;0F18110001702C2E71291F0D2B152F2127,52821620;1783822C2E5B26201F,0F010D29;00797083821754,0F2E472D4E1F;000739483F66,0F20892B;54528283036F796A153E65,712963;0F17795B54828358,52807C38;0F5C111800015B712952831F20,756A25;01067071292C2E1F20,1103150F52;343588,0F715229;0F170070792C2E261F,0403412322;03027011170D332D2C2E2F716152828354,010F201F;6A170F1963766F,5452201F;030102703945802D2C512B7129092322270C7566,112E5282;1A5D453A332C2E2F4B25262322271F201E1D21,000F7047;007983821A160F1719,632E20471D6B;483F88,87;040318111A16175B795452838215302F6563395D,38702920;000F1323222627,2E38290315;010203040618110F3315292A271D200C6339171A712C2E30491E21,7A;0039262322271E201D210C0748766465776A,150F3829;3435,87;007018111A1617192E15382627201F656477,4F09;00030418111617332E2D2F292A52835407020D302B,090F4520;",
    "528283530003010215392C20,1112180F29560D2E1F7545;004D64547588,0F29;2A0D11180F52838253037039156358332C2E,38200026;00702C2E164C157126271F1E202425363F,29386A032B;005088,032C2E1F;0F00010206030D7129302F79802D7C2B5C4744,11701D20528338;000403110F527079156523221E2027,0129802E1F6B;00384088,15296763;000102060775261F20,71290F7015;1100010206702D804E2B2620,0F52540D;0007397B7C343588,01065220;0776776564,000F293820;00010206111803302F565A802D4E2B871F261E0C,0D0F52;00763988,0F20;110F70528375660D7129,012E1F2026;0001020617385482,030F47202B6B;0039787088,2E1F89034F206B;0706397B7C794C636A48,520F71294720;02703918110F7919155282756626232227201E,012C2E1F0C;00384088,0F202E157C;5C0001020652825B0E03804B2D4E2B752024210C,292E565A;000103020611187B7C2D4E616439201E0C26,522E4744;000734357B7C3988,0F52822920;87,;0004031811171A5B332C2E155D52,0D292045;0088,090F15;18110F197982832E230C271F1E7A70525463,26202915;00011A1615262322271F1E200C214C,472B0F11;00190F153917701A48,472E1F2003;11037B7C2E2F7129,0F5220;007952151E20,0F2E1F;00384740,0F20;0006522E261F20,0F7129;0F11000170717B,522E1F;007B7C3988,87;076564,0F2920;,87;393588,87;0F03700D33195283825329711563,01260038206B;0F70161715232238828326271F20,7D0352;70504C7888,87;0001030239450D297115332C2E4C,0F54207052833863;110F03706A795215636626271E,0C012F38062C292B;0040395088,87;000103392E54827548,19700F58157A2038;00010203390D3329152C2B751E20,2E1F544753524582;0039343588,87;3F4888,87;000102033911170D3319152E2F0947442627201F,;393488,87;0F0102037039330D5283822971152E1F0C,0026206B;001A1715828344363F261F1E200C2322,0F476B520363;0070784888,0345201F;000102031118396375664819,1D413870208029;0370823F0F6A5215,010D582E1F202C2F29;00387765504088,0F157C;070039201F0C2788,06030F292F;003926271E20747677642322480C06,2E1F;00073934357B7C88,0F52;073F7765644888,0120;",
    "0F110001702E2F71291F20,06;110001527B7C2E75,0F20;0F11707129,2E1F20;1811002E1F8283,0F20;0F1A0070153871291F20,7A76;3F6588,87;0F1811700001062E2F1F20,7129;18117915384C,5220;07404826271F1E2088,87;0F00010203700D332E2F192971152B52828353631F20,;00037039041A26271F1E202322,0F2F2C335129452E0D3A;0039343588,87;0F0001020370332E2F0D19297115637566302B2C3979,;528283000103451915332C2E631F2720,29716A0D0F70;653988,87;0F00010203528283157033,752971206B452F2B262E;0F000102700D332C2E297115383F631F20,034756;394888,87;528283530370331929272E2B2F631F1D20,0F156B38;1979,3F2F2E45207D;074048261F202322,0F71454F15000180;0F000102030D70332E3919528283532971152B2F201F0C,;0001020339161745514F2C190F1A152E2D2F304979,;3435073988,87;11180F5C000102030D332C2E195329711563261F202322,5283;5282830001032E1570637566302F391F,0F47297120;39701117302F713819297566,004551152C2E201D1F;0001020370528283631575712D2E4E3E581F1E1D,292C2B45262080;0F82833D363F776424,15462F2C52032971;3F8A657788,0F2029702E7D;11180F0001020339700D29716375662E1F2620,38155680;03111A171538193E3F,0F632C2E70454F200C;110F1A6A702C2E1952828353712F6375,4520150001;5282835300010670802D2C2E4E155B201F1E232221,380F71296A;0F1118000102030D70332E2C192971153953631F0C262720,52836125;000739343588,0320;18110F3900010203700D3329711563752E1F0C201D,38525D;000102031811392E2D19528283543E4463751F20,152F1A290F;00657688,6B0F52;0001020311180F702E1F7952828368332D6749443E46630C1E1D21,292B20;0F1700707129385C363F3D1F1E232226,80412B202F;00398A7988,0F20;0F111800017C5C2C2E7129,5270153820;0F1118795B65170002195D,52382E8920;0007711F204840,010F291538;000106025B75712904032D302F382B2A0D801E20,2E1F0F;0F1118060300017B7C792E39767566261F20,71298051;000739343588,8920;074888,06520F38;5282835B79037B7C802D2C2E4E302F2B38493D4463664C1F2021,0F0D7129;63767788,522E0006206B;0F00010206181139702E1F686F6A792D2C304E153375664923221D21,52296B0D80;88,;3F8A6588,1F20;0370110F45510D3371290941614C522623222720,;1966583F6588,87;03700F,79192C2E2D715275262322271F201D21;0F11700001522E71291F20,2B;0F117B7C2C2E71291F20,5203;00343588,87;",
    "00343588,7129565A;00060403702C2E4C154947443D651F,0D29;528283530339332E152C2F58631F20,380D000F29;006588,29704720;0F1118175C000301027039450D29332C2E2F15631F,895820;0F161A17452F0D33712C2E2B5443633F,150170208903;70786288,06802E1F;0F0001020370390D332C1929712E157563548283534C,202489;5B000102073911522C302F3A678B363F33490D482425200C1E2322,0F15382E1F61;00076A74504088,5229702C7D;0F110001708371292E1F20,0338805156;111817000106702C2E71292A0D33802D302F4E2B44,0F522520;0007343588,290F71;0F5B8270000102060403161A494447,386A418920;11177B7C52832C2E5B1F20,060071292F0F;003888,52201F1D47;000102062A397129797B7C2E1F2425,162F5D2026;0F172C2E387129363F7566512D4E4461,0103475220;008254,06462F2E1F;0F181117795B5C007054292A0D690403332D2C2E66632B3D,89454F38;030270170F45513A2C71295282832A0D532D24252623222720,155A382E1F;00076A0F3874485040,06707C25;5B71297000010611182A0D39792C2E332D4E80151F202621,52454F38;00077665776488,52820F2089;34357B7C7788,0F29;0F705B0004037C5D15653F1F26,522B4738;181179190E332C2E2D52637566262322271F20,;0076645088,87;0F1100017B7C702E7129,522B;1A38712975,0F20;0026271E20,2F2E1F;18117001061579,712920;0F11707B7C5271291E20,2E1F;0F00074850,8920;0F1811705200012E71291F20,38;18117000012C2E7129,5220;87,;0F18110001261F20,0352;037B7C2E2F261F20,0F;006388,87;0F030001027039452971150D332C2F6327,20528283;020F11161A17454F2C2E2D302F2B38434C,20700163;003988,87;0F00010D0302703352828353297115632E,2089454F;03027039450D332C2F2D2971528283636626202322,5815;006A5040077448,702B2C0F2F29;0F00030102700D332E2C192971155382836375261F1E20,;0001020370450D332C2E2D152971,0F528289201D;343588,87;52828354443D65002C2E15495D1F,0F417D712B3863;528283546315332C2E2F26201F2322,0F0D45002971756B;003888,87;393588,87;2C2E2D2B156343364C,0F4729710D708920036A19;00788A88,0671292E;11180F000152548371702C2E2D4E303348492A156144474C63,89201F384506;0F0300017039712952542D2C302F80380D2A363F3349483E616320,1118150C1F2E;0F006A385040740717,1F7063;0F1118000102030D70332C2E192971158283535426201E2322,471F;77766564000788,0F52201E89;",
    "110001392E1F20,0F7129;00343588,87;0F1152702E2F71291F20,0001;0F1152702E2F71291F20,7A;00385476,521F;0F528300012E7129,0920;363F6526232227201E88,87;0F11700001397129,2E20;0F0001067C1F20,5229;0F705215261E20,012E1F;0F001A651707,565A58202E1F4763;297115030102195282830D332C2E,0F1F5863201D89;0039077426271F1E20,0F29713852822B63;343588,87;0F03706A4F0D332C528283532E29711563,450075;0F0370010239332E2C19528283532971156375262720,;003854637519,205D1D1F52151E21;0001020352666A,0F7020262938172F;00261F2322271E200C88,;007082624C,0F38202E7D4F45471F71;0F000102030D332C2E195282835329716375261E2322,;0F033915666A52261E272048,382E2F6329712C01;003988,87;00010203450D3329152C2E2F5375,0F63896A1D38;39006A26201F,0F520D38580629712B;343588,87;528283542E03700F111869565A7566631F1E2021,297138000C;0F1118000102030D70332C2E195282835329711563261F0C20,47457525;00173882546365756619,466115201F701D475224;0F18000102111A1703154F2C2E382D2F807566,716370891F207D;5D0007363F232227261E21,037C0F471F20;0F00701A17820E544C5C78,7129632E1F382089452F;2C2E5B000739337C38802D44484C2425201F1E272621,52297015;0F11185C0370332D152322528283636626271E,2F292C2E1F000106;000F7765,2E1F7C46;111879690001020370396A2E2D528283543E637566,0F380D582920;00013974150726271F1E200C,0F06520D297170382B45;34353988,0F20;0F528371295B795D2B155333565A446375661F201E272621,00016B0C41;0F181100010603797B7C802D302F2B6743441F202322,2952477D25;11180F71297000010604032A0D793969302F33802D636675,201F52565A1E;11180F000704030D7C684580302F153867534775,702041;00262322271F1E203F8A65,52290F0380;002C7080305C784C62,2E1F4720;000704036939487C4466,0F70112938;54528283700001020339482D301571565A363F637566,06292B201F89;005040,522E1F0F2C20;18110001032A0D835B7129302F791533536678,0F20891F1D;076A7626271F1E20,0D0F29382F2E;7B7C343588,0F70;11180F71297052828354792A0D33802D153853201F1E212627,012F564766;0001067011185B0D332C2E2D712909262322271F200C,0F526325;00195475667688,5229152E20;0004037B7C0F79494766754667,802938692089;003F657788,7152290F032B;525400045B17791A565D754C7866,2E1F207C;71297C790001062A0F802D,5215705D;0470170F191A134C8283662426232227201E,;00170F7665776488,;074888,87;",
    "0F0001020D700339332C192A82832971152E1F0C20262322,0652563861;1F2027260076232288,0F295282;34357C88,0111180F2920;0F030001022A0D3945297115528283637020,476A382E1F44;5B11180001020328700D332C2E195282837115632F751F2720,290F4766;0F0001021A175D2C19152E302F7182836379,8920704F754541;0F11180300706A2E1549466319,292F26806B382B207545;00704F0D332C2E2D15363F261F20274C,0F2906036F47;0F11180001027039302971542F7526201E,63472E151F58;390001022C2E302F1575804B2D261F20,0D0F0319707D5229717A;076A79040363660F5D363F,52292E1F20382F155601;006A38075040,0F630141202B454F;0F1118000106287129705B032C2E302F802D4E2B201F,5283583841;002876396577261F20,5282290F;07343588,0652;181100012A0D52832953411E20,2E1F0F4715;0F0001062871292E7C528283032C5C2A15767765,11185D89206B;0F181138171A7975665B52835415,47701F8920;0F181100062839707952542C2E302F03565A7566441F1E,0D29802B20;0F280001363F8A4326232220,2E1F47032F7D;0F17000728705448757A,522E1F15562F;00076A74173926271F1E20,0F7029522B;04170F79195D1A637566363F76,01522E8920;700718111A302F717566,0F2B2E20;11180F000128032A0D7129302C2E2F2D802B09411F1E20,52835438;0076777566262322271F201E,0F11185229;34357C88,8920;010670170F0E3A294152828354262322271F201E,2E181544;01023918112E2D493E52756624262322271F20,;04033918110F0D2C2E7129332D2B72528283547566,;017018110F1A2E15495247828363462322271F,;0F000106387129,2E1F;0F707500261E20,382E1F;181100012C2E2F1F20,0F52;181170792C2F7129,5220;07504088,0F01;0F0001062E7129,5220;7665261F20,0F29;077C343588,87;0F18117052000171291E20,2E1F;0F181100017B7C2E71291F20,036F;181100015B3875,2E20;0F000102702E15471F1E,294F2B452C2F2680;0F000102700D332C712E15261F201E,80036A614738;0001020370392F80712B546675201E26,1F58472E15;0039076A7426271F2048,0F79197029717A38;04031975363F6366,0F5401202C5282832E2F;3807504088,87;00020370454F0D3933192C2E2D156375261F202322,0F71;003F261F202788,87;343588,87;002627651E20232288,87;0F0D33000103452E528283297115752620,63386F70;0003391982835475,2E1F0F6A702971722A0D;0F00010203703915632719792322,8026204529715875;002E4344793F26271F20,03702C2F292B381A;001A2B5448701938754C,152E202425;0039332C2E2D2F152B4644261F1E,0F7019382971637A;11180370392A0D3329712C2F156375795B5D,450C8900382E1F2001;5040000738,0F7D7C584F012063452B;",
    "000150402627,0F292F2B;0079110F0304062A528323222627207A19701A2C2E2F5D82,2945;001779332D2322271E2007760304,38290F;0007343588,71297063;0004037039180F332D152952262322271F0C533A82,41178047;0079192E2F030417332D1552837A5D,4E20;001A170F1379232227761926,712938;87,26205282;001A170F5B332E2D7129261E203E5D,15035282;007022230726,2E17712952302F;00077A7088,87;87,;07262723221F40,0F712952;0F000102070D70332C2E19528283297115637526201E2322,;03392D2E332F211D201F1E27,0F7015380029710D1958;343588,87;0F0102700D332C2E2F0319528283531529716345261F2322,;5282835300031929150D332C2E63,0F21704520897175;006A79190F6F2627,6B4620453829;00211D1E232288,;0F7045332C2E71201F1D21,47011552295303;00704888,87;0F00040370396A742E15444948,4589384F20;5282835303702971150D2F,38896A6D0F20;0007504088,87;0F00010203700D332C2E1929711552828353637526202322,;393588,87;007C343588,87;0F11180003706A4F0D332C2E192971155363751F20262322,5247464161;528283545363000103332E15,0F1F197029710D757D20;0F006A1938271779,565A4575522F801F1E63;001D23221E2788,52290F2E1F20;0F175B3975660745514F2B4825201E211D,010352292E;007007482088,2E1F5847;0F110039702C2E522F1574487B7C2D4E804B,098920453861;111852828353546319297115030D332B2C,060F892E38201F;0007504088,0F291570;030102062C2E543E3D636679,380D1946297100;0339332C2E302B66201D1F27,0D2971010015520F6B;34357B7C88,7129;0F111800010203700D332C2E192971152F4B49471F270C2322,52562B20;0F111800010203391929710D1552828353,2075708945630941;00177688,0F52804F25;00396577647969271E2322,52012E1F262061;1707702C2E71291F20,0F52000106111D;0070,0F292C2E791F;0F18110001702C2E7129,6F454F098920;705282835B0D2F71,0F202E41;0007504088,060F71702F29;0F5C5B0001032A0D7052832C2E71291F20,1118517D46;07762623221F1E20,000F1552296B2F;88,6B;181100012A0D2C2E2F2B2D304E447129831F,0F0941613820;03020E0F18110D332C2E2D2F4971293E615244756653,892025;000F76,032E1F522C292B;0028397976771E232227,0F522E474420;7039170F45513A2C2E7129242526271F201D,0001035215;0001027007824878,2E3889201D;703911170E2C2E2D2F4B15712952633D,092B8920;03047039171A533852443D363F,;",
    "111879076A1A171523221E272024,5229700F1D012E2B0C2F;390050404C88,0F5282296920;261F1E20232288,52290058363F;0F0001020370332C2E2F1575261F,2971476A45825238;0007343588,0F292F7020;00021719792B155D5466774962,010611180F2920;0F1118528283530001035C702971152B332C2E63201F1E23222621,6B75452D4F80;00177179546A76,0F52443D1F;0001020603700F7B7C2E1F692D48302F565A586366240C21,2B151A2920;0F1A1716007015713F261F2720,5263587D2B4703;005C702C2F802B154C78,5A562E1F2089454663;00037039454F0D332971152C4C48,090F476341382E;11185282837975661271393D692D15565A201E262322,292F060D0C;004088,0F52;767788,5282002920;0F111800010206032A0D097170292D302F1575761320,521F4725;000739343588,520F;181179828354637566,0F52290120;5C0F1811790070528371291F20,2F03805125;003854767788,2E1F5220;0F18110001707B7C0D7129,52565A152B20;170007386A7448363F261F1E,030F79636F20;11180F000102587B7C5282837971302F804B2B497675,09612E1F20;705C4C39171A4F0E7971295B5248,0F2E1F1D;076A171552837982546578,712970010F;004C504088,0F521547;7665262322271F201E21,0F00298071;00010206090D5B7952828354685D7B7C443D77656366201F1E,030F47454F;343588,87;790F181113332C2E2D302F1554,70012038;00040301067018111A0F332C15292A261E200C7A7919712F5D52828354,5617454F;003826232277,632E2052;000106073018110F3329271E0C7A0D75,38262015;0F005B261F20,2E2F;384C,8920;076A696819,0F29;036F791E20,522E1F;00654C88,;262322271F1E20,7129;0F18117000012E71291F20,527A;0039343588,;1811795B5466,0120;0F1811705200012E71291F20,062B;003F88,87;000102035270392E2D5863,0F381D2B29212015;00391A6A15384C4943363F7448,0F0379472B63;00701A17794C0F302F715475,2E454F892024;000102037039714515750D33,201D381F092E0F11;5282835479036A2627201E,0F380D70297115012F;4C4088,87;261F201E232288,;002627241F1E20232288,;0039343588,87;0F0211195465756679,2F384570202B6A;0F0052037029710D332C15,7545584F89201D21;0F003854,20521D21;0F0001020370390D1952828353542971631F0C,1520;0F0001022E154826271F1E203874362322,0363;0001020370392F2971152B54754C,45891F0F2046;000370396A450D332F4B154C,0F20897D41381F2E;",
    "00790F072C2E0103047018111A262322271E7A302F5448637545,29381556;6A79363F65,0F292B71;000118111A332C2E2D1571292A23222627200C7A791970302F5D5282835456,387C454F;000118111A332C2E2D1571292A2627200C7A1979,387C;00040318110F1519262322271E2021,52821F38;0039343588,87;00390103040618111A17332C2E262322271E157A7071302F45631F2075,807C;000118111A16175B154C26271E200C232279302F5D528283547543,0F297C7A;074888,87;87,;010670181126271F202165,2938;000770171988,0F2E2038;000106040318111A170F33292A26276A201D0C7A71077C1F1E74694F,52;87,;5282835354037029711575262720,631F58000F2E3801;0F0001020370390D3319297115632E2C752620212322,;0339332C2E1575201E26,0F520D631F29712A724738;343588,87;0F00030D70332C2E3952828353542971156375,6B20;00010203396A79637566201D211E,29387D71707A;00076527262322,1552825A201D0F38;3988,;1500443626271F1E,29710F47380D195203;000788,;0F0370390D332C192E2971637547202322,5815;031A2B7915656A,0F177001204529710D632E2F;0F03700D332C2E2971152F52828363,01004547380C;0F000102030D7033528283534529711520,634758;006A6F391974,0F2E614447702C292F71201F3852;34357B7C88,0F20;11180F00010E715229702E79692C2D2B15093954444C66,2F565A8061;000102033945332C6375201D21,0F1929710D70;07487677393F88,0F2952151F1D;0F17000102060370392E52828353331F,452F2C266A79292B2038;161A0F1526271F4C,5861034738;3950177088,522E1F0F20;11180F0001020370391952835329712B632E7B7C792D2C8020,385D15;00046A7966444C7765,010C202F38520F70292E;70545282832E71291A7933192A5D5A5040,090C384F4520891D6B;0F11180006032A0D70332E011954828371152C202322,58477D63;0F111800037039450D2971332C632026,1F2E2B385282;003934357B7C88,0F20;00481F2023221E27262188,0F292C2E;18117900012C2E5B1F20,0F710D5229;000776776548,0F1118152E1F20;5254700001020612692D4E584647336375662E1F1E,71290D2620;006A583F232227261F20,0F29154703;00077088,522E1F8920;0F5C707971292C2E0E032A0D6A804B2D8B2B3348634C,521109154620;04795B3F651A5D,0F52010620;117154528283292C2E302D4E092A0D50407970443D,56804100;18115452830001712970802D2C2E302F2B2A0D78791F,0F20475861;0F1811000104037115454F7677657B7C392023222726210C,52092E1F;34350088,0F20;0F111800171A454F514E3A3871157765443D23221E262720,80612E1F;111800010206037939695482835D2D2E4E446375661F262120,0F52290D71;767779392623222788,152B1F1D20;000102060717706A33392D2E4E674447482322271E210C,71292B4F20;0F171511793F76584C,0347200C1D;000788,87;"
  ];
  static hourTaboo = [
    "0F520120,6D61;0F7082520115000255,80262F;707A000855,0102;0100380806,707A2E2C;0F8252150255,70717A7D01002C0306;0F707A0120002C0855,87;,87;0F71822952202C,7A7D0102;0F70825201150255,2E2C;0F295220380255,707A01000306;0F82295201200255,70717A7D2C;0F707A0120002C0855,80262F;707A000855,0102;0F708252150255,2E01002C0806;0F522055,707A01000306;0F700120002C380855,;0F825201150255,70717A7D802C262F;0F70718229527A202C55,0102;,87;0F702952200255,7A7D01000306;0F7082527A01150255,;0F70012000380255,80262F;000855,70717A7D012C02;0F7071527A2055,2E2C;0F522055,707A01000306;0F7001200255,;0F7071297A0115202C55,80262F;0F71822952002C380806,707A0102;0F70825201150255,7A2E2C;0F200255,707A01000306;,87;0F700120002C0855,7A7D80262F;0F7082527A1555,0102;0100380806,2E2C;0F20190255,70717A7D01002C0306;0F707A0120002C0855,87;0F520120,707A6D80262F61;0F7082521555,0102;0F7071297A0115200255,2E2C;0F2952200255,707A01000306;0F825201150255,70717A7D2C;0F7001200255,80262F;,87;,7A2E7D2C;0F712915202C55,707A01000306;0F7029018020002C38,;0F825201150255,70717A7D802C262F;0F70718229527A202C55,0102;0F71822952012002,2E6D2C61;0F7029527A200255,01000806;0F71290115202C,707A55;01002C380806,707A80262F;0F8252150055,70717A7D012C02;0F715220,707A2E2C55;,87;0F7001200255,7A7D;0F825201150255,707A80262F;0F7182295220002C380806,707A010255;0F718229522002,707A2E2C55;0F2952200255,707A01000306",
    "0F700120000255,;0F70290120000855,6D61;0F707129527A15802C381955,01000806;0F7101200019020655,707A2C;0F200855,707A2E01002C0306;0F7182520115802C0255,707A;0F700120000255,;,87;0F70297A01202C380955,;0F8252150255,707A01002C0306;0F0120000855,707A2E2C;0F7071297A01158020002C0855,;0F7082520115000255,;0F70717A01201955,6D61;0F7071295215802C3855,01000806;0F0120000206,707A2C;0F290120000855,707A2E2C;0F7082527A0115202C0255,;0100380806,2E2C;,87;0F707129527A011580202C380255,;0F7082520115000255,;0F71202C1955,707A;0F707129527A1556802C1955,;0F202C4B,707A01000306;0F71201955,707A6D61;0F70202C55,01000806;0F0120000206,707A2C;0F7101201955,707A2E2C;0F7129521556802C0255,707A01000306;01002C380806,;,87;0F7129527A0115802C380255,;0F82520115000255,707A2C;0F202C0855,707A01000306;0F7129521556802C1955,707A;0F700120002C0855,;202C,6D61;0F71295215802C3802,01000806;0F2002,707A01002C0306;0F29012002,707A2E2C;0F708229527A0115202C0255,;01002C380806,;,87;0F71295215802C380855,707A01000306;0F82520115000255,707A;0F0120000855,707A2E2C;0F707129527A1556802C1955,;0F7082520115000255,;,707A01000306;0F707129527A15802C3855,01000806;0F290120000855,707A2C;0F71201955,707A2E2C;0F7182520115802C02,707A55;0F202C0855,707A01000306;,87;0F0120002C086C,707A55;0F82520115000255,707A2C;0F2901202C3809,707A55;0F7129521556802C196C,707A0100030655",
    "0F70297A0120000855,80262F;0F822952202C,0102;0F71822952012002,7A2E7D2C;0F712915202C55,707A01000306;0F718229520120002C380802066C,707A;707A01000855,80262F;0F7082527A1555,0102;0F7001200255,2E2C;,87;0F7071297A15202C55,01000806;0F7082527A0115000255,80262F;0F82521555,70717A7D012C02;0F70718229527A200255,2E01002C0806;0F52,0120002C080306;0F7182295201202C02,7A7D;0F708252150255,01800026082F06;0F7071297A20002C38080655,0102;0F0120000855,707A2E2C;0F708252150255,0120002C080306;0F822952202C02,01000806;,87;0F7071297A15202C55,0102;0F708252011500380255,2E2C;0F202C4B,01000806;0F71822952202C0255,707A;0F7082527A01150255,80262F;0F71822952202C,7A7D016D02;0F712915202C,01800026082F06;0F71292055,707A01000306;,707A01000806;0F7082527A0115000255,80262F;0F71822952202C,0102;,87;0F712915202C,707A01000306;0F825201150255,707A;0F70825201150255,80262F;0F70717A201955,0102;0F7001200255,2E2C;,707A01000306;0F7071297A15202C55,01000806;0F70297A012000380855,80262F;0F2920,70717A7D016D2C02;0F708252150255,2E01002C0806;,707A01000306;,87;0F7082527A01150255,2E2C;0F8252150038,707A010255;0F82520115000255,70717A7D2C;,707A01000306;0F5220,01000806;0F70297A0120000855,80262F;0F712915202C,016D000806;0F70718229527A01200038080206,2E2C;0F822952202C02,707A01000306;0F825201150255,707A;0F7082527A01150255,80262F;,87;0F7071297A011520002C55,;0F708252150255,01000806;0F8252150255,70717A7D01002C0806",
    "0F71822952202C02,707A;0F7029527A0120000255,;0F7071527A202C55,87;0F71295215802C3802,707A01000306;55,707A01000806;0F292055,707A2E2C;0F708229527A202C0255,01000806;0F708252150255,01000806;0F202C0855,707A01000306;,87;0F8229520115200255,707A2C;0F7082527A01150255,;0F7129521556802C1955,707A;2C3808,707A01000306;70297A0120002C0855,87;29202C,6D61;0F708229527A202C0255,01000806;0F71522055,707A2E01002C0806;0F7129521556802C0855,707A01000306;0F7082520115000255,;0F71290120002C080206,87;,87;0F0120004B,707A2C;0F8252150255,707A2E01002C0306;71295201155680002C0855,707A;0F70290120002C06,;0F822952202C0255,01000806;71295215802C38,01000806;0F7071822952202C0255,01000806;0F70718229520120002C080255,;0F70718229527A202C0255,;0F7082527A01150255,;0F70717A01200008190655,87;,87;0F8229520115200255,707A2C;0F708229527A0115202C0255,;0F707129527A011556802C026C,;2C38,01000806;0F202C0855,707A01000306;0F70712952011580202C380255,;0F718229522002,707A01002C0806;0F295201200255,707A2E2C;0F707129527A011556802C026C,;0F8252150255,707A01000306;0F70297A01202C0255,87;,87;0F8252150255,707A01002C0806;0F8252150255,707A2E01002C0806;0F712952155680202C0255,707A01000306;0F7029012000080255,;0F70718229527A202C0255,87;0F707129527A0180202C0255,;,707A01000806;0F822952202C02,707A01000306;707129527A01155680002C0855,;0F70822952011520002C0255,;0F822952202C02,01000806;,87;0F8252150255,707A01002C0306;0F82520115000255,707A2E2C",
    "0F82521555,70717A7D016D2C02;,2E2C;0F5220,707A01000306;0F0120000206,707A;0F825201150255,707A80262F;0F70717A202C381955,01000806;0F0120000206,70717A7D2C;0F7129202C1955,707A01000306;0F7082527A0115000255,;0F7082520115000255,80262F;,87;0F70717A0120003808190655,2E2C;0F8252150255,707A01000306;,2E2C;0F7082527A01150255,80262F;0F70200006,7A7D016D02;0F7071297A01152055,2E6D2C41;2C38,01000806;0F290120000855,70717A7D2C;0F70825201150255,80262F;0F702920002C,0102;0F0120004B,2E2C;,87;0F70717A0120002C3808190655,;0F7082520115000255,80262F;,0102;0F7071527A01200655,2E2C;0F702002,7A7D01000306;0F7129011520002C,6D41;0F70825215380255,01800026082F06;0F200006,70717A7D016D2C02;,2E2C;0F82521502,707A0100030655;0F7082520115000255,7A7D;,87;0F70717A20002C3808190655,016D02;0F825201150255,70717A7D2C;0F7129202C1955,707A01000306;0F520120006C,707A55;0F7082520115000255,7A7D80262F;0F712915202C,707A016D02;0F70717A20381955,2E01002C0806;0F29202C02,707A01000306;0F82295201202C02,707A;0F70825201150255,80262F;0F7082521555,7A7D016D02;,87;0F71202C38081955,707A01000306;0F82520115000255,70717A7D2C;0F70825201150255,80262F;0F70527A2055,016D02;0F0120000206,707A2E2C;0F712915202C,707A016D00034106;2C38,707A01000806;0F82520115000255,70717A7D802C262F;0F822952202C,0102;0F7082527A01150255,2E2C;0F708252150255,7A7D01000306;,87;01002C380806,80262F",
    "0F8229520102,707A202C03;0F7182520115802C0255,707A;0F29522055,707A01000306;0F70718229527A01202C0255,87;0F707129527A15803855,202C03;0F71822952200255,707A2C03;0F71822952012002,707A2E2C;0F7129521556802C0855,707A01000306;0F700120000255,;0F70010255,202C03;0F707129520115800038,202C03;,87;0F29522055,707A2E01002C0306;0F707182527A0115802C0255,;0F70297A55,202C03;0F7071297A0255,202C03;0F718229520120002C080206,;0F29200855,707A01000306;55,707A2E01002C0806;0F7071295201155680000855,202C03;0F01004B,202C03;0F825201150255,707A;0F7129521580202C3855,707A01000306;,87;0F70297A55,202C03;0F707182520115800255,202C03;0F7182295201002C38080206,;0F29200855,707A01000306;0F70297A202C02,01000806;0F70297A01000855,202C03;0F712920,707A2E01002C080306;0F7129521556802C55,707A;0F8252150255,707A01000306;0F8252011502,707A55;0F29526C,707A202C0355;,87;0F718229522002,707A2E2C;0F71825215802C0255,707A01000306;0F70202C55,01000806;0F707A01000855,202C03;0F707129520115800038,202C03;0F290180202C380955,707A6D61;0F7029527A2055,01000806;0F707129527A1556802C0255,;0F71520106,707A202C03;0F70825201150255,202C03;0F718229520120002C080206,;,87;0F200255,707A2E01002C0806;0F70718252011580000255,202C03;0F715201066C,707A202C03;0F290180202C380955,707A;0F71295215802C3855,707A01000306;0F70717A20190255,016D00086106;0F712952,0120002C080306;0F70718229527A0255,202C03;0F7182295201002C38080206,707A;0F8252150255,707A01000306;0F70202C55,01000806;,87",
    ",87;0F822952200255,70717A7D01002C0306;0F70825201150255,87;0F7082527A01150255,2E2C;0F70202C55,7A7D0102;0F7029527A012055,2E2C;0F2920380855,707A01000306;0F82520115000255,70717A7D2C;0F7082527A01150255,80262F;0F52202C,016D02;0F70825201150255,7A2E7D2C;0F71822952202C0255,707A01000306;,87;0F825201150255,70717A7D802C262F;0F712952202C,0102;0F70527A012055,2E2C;700855,7A7D01000306;0F7071297A011520002C55,;0F8252011500380255,707A80262F;0F7082521555,010002;0F71290120,707A2E2C;0F71822952202C02,707A0100030655;0F7082527A01150255,;0F7001200255,2E2C;,87;0F707A01200255,2E2C;0F82521502,707A0100030655;0F0120002C086C,707A55;0F7082527A01150255,80262F;0F712915202C,016D02;0F2901203809,707A2E2C;0F708252150255,01000806;0F7182295201202C02,87;0F7082527A01150255,80262F;0F7082527A1555,0102;0F7071297A01152055,2E2C;,87;0F707A01200255,;0F70825201150255,80262F;0F52202C,016D02;0F71522055,707A2E2C;0F712915202C02,707A01000306;0F718229520120002C3802,6D41;0F7082527A150255,01800026082F06;0F71822952202C,0102;0F70527A012055,2E2C;0855,707A01000306;707A01000855,;,87;0F522055,70717A7D012C02;0F825201150255,707A2E2C;0F71822952202C02,707A01000306;0F707182295201202C0255,7A7D;0F7082527A01150255,80262F;0F71822952002C380806,016D0241;0F70200255,2E01002C0806;0855,707A01000306;0F700120002C0855,;0F70825201150255,7A7D80262F;0F712915202C,016D02",
    "0F290120002C0855,707A;,87;0F7071295201155680002C0206,;0F70822952011520002C0255,;0F70297A01202C0255,87;0F70712901158020002C380855,;0F8252150255,707A01000306;0F71201955,707A2E6D2C61;0F70297A0120002C0206,;0F710120002C3808190655,707A;0F290120002C0855,707A;0F71825215802C380255,707A01000306;,707A2E2C;,87;0F7071295201155680002C0855,;0F7082520115000255,;0F7120081955,707A01000306;0F7071295201158020002C380206,;0F0120004B,707A2C;0F71201955,707A;0F707129521556802C55,01000806;2C3808,707A0100030655;0F71201955,707A;0F70822952011520002C0255,;0F01200255,707A2C;,87;0F7129521556802C0855,707A01000306;0F70290120002C,;0F2901202C,87;0F71295201158020002C380206,707A;0F01200255,707A2C;0F71201955,707A2E016D002C036106;0F7129521556802C02,01000806;0F8229520120002C02,;0F70297A01202C0255,87;0F7082520115000255,;0F202C0855,707A01000306;,87;0F7071297A0120002C19020655,;0F82520115000255,707A;0F70297A01202C0255,87;0F71295215802C3802,707A01000306;0F825201150255,707A2C;0F71201955,707A2E2C;0F70712952155680202C0255,01000806;0F70290120000855,;0F202C0855,707A01000306;0F70718252011580002C380255,;0F7129202C1955,707A;,87;0F707129520115568020002C0255,;0F8252150255,707A01000306;0F70717A201955,2E2C;0F70290120002C0206,;0F01200255,707A2C;0F290120000855,707A2E6D2C61;0F707129521556802C55,01000806;01002C380806,;0F71201955,707A;0F718252011580002C380255,707A",
    "0F708252150255,01000806;0F707A010255,202C03;,87;2920002C0806,0102;0F7082527A01150255,2E2C;0F200255,707A01000306;0F7029527A0155,202C03;0F7082527A011500380255,80262F;0F82295220,70717A7D016D2C02;0F70717A201955,2E01002C0806;0F70527A2055,01000806;707A55,0120002C080306;0F70825201150255,80262F;002C380806,707A010255;,87;0F2002,707A0100030655;0F7029527A010255,202C03;0F0120002C4B02,80262F;0F7071297A15202C55,0102;0F70717A0120003808190655,2E2C;0F8229522002,70717A7D01002C0806;707A55,0120002C080306;0F7082527A01150255,80262F;29202C,7A7D016D02;0F7082520115000255,2E2C;0F71202C38081955,707A01000306;,87;0F70825201150255,80262F;0F7082521555,0102;0F7082527A01150255,2E2C;0F7071297A15202C55,01000806;0F700255,0120002C080306;0F825201150255,70717A7D6D802C262F61;,016D0002;0F70297A0120000855,2E2C;0F70200255,7A7D01000306;0F708229527A01150255,202C03;0F7082527A011500380255,80262F;,87;0F70717A201955,2E2C;0F708252150255,01000806;0F708252150255,0120002C080306;0F7082527A01150255,80262F;0F70717A2000381955,0102;0F290120000855,70717A7D2C;0F70202C55,01000806;0F70527A0155,202C03;0F70825201150255,7A7D80262F;0F7082521555,0102;0F70717A0120003808190655,2E2C;,87;0F7055,0120002C080306;0F70825201150255,80262F;0F7082521555,7A7D016D02;0F70297A0120000855,2E2C;0F71202C38081955,707A01000306;0F29522055,70717A7D2C03;0F708252150255,01800026082F06;0F522055,707A0102;0F71201955,707A2E2C",
    "71295215802C380855,707A01000306;0F825201150255,707A2C;0F822952011520000255,707A2E2C;,87;0F708252150255,01000806;0F8252150255,707A01000306;0F70718229527A202C0255,;0F292055,707A2C;0F82295201200255,707A2E2C;0F707129527A011556802C55,6D41;707A55,01000806;,707A55;0F70297A0120002C0855,;0F7082520115000255,;,707A2E01002C0806;,87;0F718229520120002C080206,;0F825201150255,707A;0F82295201202C02,707A55;,707A55;0855,707A2E01002C0306;0F707129527A1556802C55,6D41;0F7029202C55,01000806;0F700120002C0855,87;0F707129527A15802C3855,01000806;0F708252150255,01000806;0F71822952012002,707A2E2C;,87;0F7082520115000255,;0F825201150255,707A;71295215802C380855,707A01000306;,707A2C;0F0120000855,707A2E2C;0F7029012000080255,6D41;0F707152202C,01000806;0F71822952202C02,01000806;0F70718229527A01202C0255,;0F708229527A0115202C0255,;0F8229520120000255,707A2E2C;,87;0F8252150255,707A01000306;0F70825201150255,87;0F707A0120002C0855,;0F700120002C080255,;,707A2E01002C0806;0F71822952202C02,01000806;0F718229522C3802,01000806;0F2952202C55,707A;0F707129527A0115802C380255,;0F2901802000,707A2C;0855,707A2E01002C0306;,87;0F70822952011520002C0255,;0F7082520115000255,;0F707129527A15802C380255,01000806;0F718229522002,707A01002C0806;0F7182295201200002,707A2E2C;0F702901202C0255,6D41;2C38,01000806;0F7071297A2055,87",
    "0F7071201955,7A7D;0F71290115202C,707A80262F;0F70825215003855,016D02;0F825201150255,70717A7D2C;,87;0F520120,707A55;0F825201150255,707A80262F;0F71291520002C,016D02;0100380806,707A2E2C55;0F71201955,707A01000306;0F71295201202C,6D61;0F5220,01800026082F06;0F7071201955,7A7D016D02;0F7129011520,707A2E2C;2C3808,707A01000306;0F0120004B,70717A7D2C;,87;0F5220,016D02;0F70825201150255,7A2E7D2C;0F712915202C,707A01000306;0F70717A0120002C3808190655,;0F7082527A01150255,80262F;0F70200006,016D0261;0F5220,2E01002C0806;0F71201955,707A01000306;0F7129011520002C,707A;0F708252011500380255,80262F;0F82521555,70717A7D016D2C02;,87;0F5220,707A01000306;0F70825201150255,7A7D;0F825201150255,707A80262F;002C380806,016D02;0F201955,70717A7D2C;0F2002,707A016D00036106;0F5220,01000806;0F825201150255,707A80262F;0F71291520002C,016D02;0F708252011500380255,2E2C;0F8252150255,70717A7D01002C0306;,87;0F7082527A01150255,80262F;0F7082527A1555,016D02;0F7129011520,707A2E2C;2C3808,707A01000306;0F71201955,707A;0F7082520115000255,80262F;0F5220,016D0002;0F7071201955,7A2E7D2C;0F712915202C,707A01000306;0F7082527A011500380255,;0F825201150255,70717A7D802C262F;,87;0F7071520120002C06,;0F29202C55,707A01000306;0F7129011520002C,707A;0F8252011500380255,707A80262F;0F71201955,707A0102;0F700120000206,6D61;0F5220,01000806",
    "0F7182295201202C02,707A55;0F7029527A0120002C0255,;0F82520115000255,707A2C03;0F82520115000255,707A2E2C;0F7129521556802C1955,707A01000306;,87;0F7129202C196C,707A55;0F7182520115803802,707A202C0355;0F29522055,707A2C;0F71822952200255,707A2E01002C0306;0F718229520120002C080206,;0F290120000855,707A;0F700255,0120002C080306;707129527A011580002C380855,;0F204B,707A01002C0306;0F825201150255,707A;0F7071297A202C1955,;,87;0F707A01200255,87;0F71825215802C380255,707A01000306;0F7182295201202C02,;0F290120000855,707A2E2C;0F7071295201155680000855,202C03;01000855,707A;0F70717A201955,01000806;0F7129520115802C3855,707A;0F8229520115200255,707A2C;0F825201150255,707A2E2C03;0F707129527A1580202C55,;,87;0F70718229527A202C0255,87;0F70718252011580002C380255,;0F01200255,707A2C03;01000855,707A2E2C;0F7129521556802C1955,707A01000306;01002C380806,707A6D41;0F7071297A202C1955,01000806;0F707129527A15803855,202C03;0F01200255,707A2C;0F8252150255,707A01000306;0F71822952202C02,;,87;0F707A010255,202C03;707129527A011580002C380855,;0F29202C3809,707A01000306;0F71201955,707A;0F7071297A202C1955,;0100380806,6D202C0341;0F7029527A2055,01000806;0F71295215802C3855,707A01000306;0F825201150255,707A2C;0F822952011520000255,707A2E2C;0F7071295201155680000855,202C03;,87;0F29202C380955,707A01000306;0F7182520115802C380255,707A;29202C,707A;0F71292055,707A2E2C03;0F707129527A1556802C55,;0F71822952202C02,707A016D00034106"
  ];
  constructor(indexOrName) {
    super(_Taboo.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Taboo(_Taboo.numeric(index, "taboo index"));
  }
  static fromName(name) {
    return new _Taboo(name);
  }
  next(n) {
    return _Taboo.fromIndex(this.nextIndex(n));
  }
  static _getTaboos(data, supIndex, subIndex, index) {
    const l = [];
    const d = data[supIndex].split(";", -1)[subIndex].split(",", -1)[index];
    for (let i = 0, j = d.length; i < j; i += 2) {
      l.push(_Taboo.fromIndex(parseInt(d.substring(i, i + 2), 16)));
    }
    return l;
  }
  static getDayRecommends(month, day) {
    return _Taboo._getTaboos(_Taboo.dayTaboo, month.getEarthBranch().getIndex(), day.getIndex(), 0);
  }
  static getDayAvoids(month, day) {
    return _Taboo._getTaboos(_Taboo.dayTaboo, month.getEarthBranch().getIndex(), day.getIndex(), 1);
  }
  static getHourRecommends(day, hour) {
    return _Taboo._getTaboos(_Taboo.hourTaboo, hour.getEarthBranch().getIndex(), day.getIndex(), 0);
  }
  static getHourAvoids(day, hour) {
    return _Taboo._getTaboos(_Taboo.hourTaboo, hour.getEarthBranch().getIndex(), day.getIndex(), 1);
  }
};
var Ten = class _Ten extends LoopTyme {
  static {
    __name(this, "Ten");
  }
  static NAMES = ["甲子", "甲戌", "甲申", "甲午", "甲辰", "甲寅"];
  constructor(indexOrName) {
    super(_Ten.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Ten(_Ten.numeric(index, "ten index"));
  }
  static fromName(name) {
    return new _Ten(name);
  }
  next(n) {
    return _Ten.fromIndex(this.nextIndex(n));
  }
};
var Terrain = class _Terrain extends LoopTyme {
  static {
    __name(this, "Terrain");
  }
  static NAMES = ["长生", "沐浴", "冠带", "临官", "帝旺", "衰", "病", "死", "墓", "绝", "胎", "养"];
  constructor(indexOrName) {
    super(_Terrain.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Terrain(_Terrain.numeric(index, "terrain index"));
  }
  static fromName(name) {
    return new _Terrain(name);
  }
  next(n) {
    return _Terrain.fromIndex(this.nextIndex(n));
  }
};
var Twenty = class _Twenty extends LoopTyme {
  static {
    __name(this, "Twenty");
  }
  static NAMES = ["一运", "二运", "三运", "四运", "五运", "六运", "七运", "八运", "九运"];
  constructor(indexOrName) {
    super(_Twenty.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Twenty(_Twenty.numeric(index, "twenty index"));
  }
  static fromName(name) {
    return new _Twenty(name);
  }
  next(n) {
    return _Twenty.fromIndex(this.nextIndex(n));
  }
  getSixty() {
    return Sixty.fromIndex(~~(this.index / 3));
  }
};
var Zodiac = class _Zodiac extends LoopTyme {
  static {
    __name(this, "Zodiac");
  }
  static NAMES = ["鼠", "牛", "虎", "兔", "龙", "蛇", "马", "羊", "猴", "鸡", "狗", "猪"];
  constructor(indexOrName) {
    super(_Zodiac.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Zodiac(_Zodiac.numeric(index, "zodiac index"));
  }
  static fromName(name) {
    return new _Zodiac(name);
  }
  next(n) {
    return _Zodiac.fromIndex(this.nextIndex(n));
  }
  getEarthBranch() {
    return EarthBranch.fromIndex(this.index);
  }
};
var EarthBranch = class _EarthBranch extends LoopTyme {
  static {
    __name(this, "EarthBranch");
  }
  static NAMES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
  constructor(indexOrName) {
    super(_EarthBranch.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _EarthBranch(_EarthBranch.numeric(index, "earth branch index"));
  }
  static fromName(name) {
    return new _EarthBranch(name);
  }
  next(n) {
    return _EarthBranch.fromIndex(this.nextIndex(n));
  }
  getElement() {
    return Element.fromIndex([4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4][this.index]);
  }
  getYinYang() {
    return this.index % 2 === 0 ? 1 : 0;
  }
  getHideHeavenStemMain() {
    return HeavenStem.fromIndex([9, 5, 0, 1, 4, 2, 3, 5, 6, 7, 4, 8][this.index]);
  }
  getHideHeavenStemMiddle() {
    const n = [-1, 9, 2, -1, 1, 6, 5, 3, 8, -1, 7, 0][this.index];
    return n === -1 ? null : HeavenStem.fromIndex(n);
  }
  getHideHeavenStemResidual() {
    const n = [-1, 7, 4, -1, 9, 4, -1, 1, 4, -1, 3, -1][this.index];
    return n === -1 ? null : HeavenStem.fromIndex(n);
  }
  getHideHeavenStems() {
    const l = [];
    l.push(new HideHeavenStem(
      this.getHideHeavenStemMain(),
      2
      /* MAIN */
    ));
    let o = this.getHideHeavenStemMiddle();
    if (o) {
      l.push(new HideHeavenStem(
        o,
        1
        /* MIDDLE */
      ));
    }
    o = this.getHideHeavenStemResidual();
    if (o) {
      l.push(new HideHeavenStem(
        o,
        0
        /* RESIDUAL */
      ));
    }
    return l;
  }
  getZodiac() {
    return Zodiac.fromIndex(this.index);
  }
  getDirection() {
    return Direction.fromIndex([0, 4, 2, 2, 4, 8, 8, 4, 6, 6, 4, 0][this.index]);
  }
  getOpposite() {
    return this.next(6);
  }
  getOminous() {
    return Direction.fromIndex([8, 2, 0, 6][this.index % 4]);
  }
  getPengZuEarthBranch() {
    return PengZuEarthBranch.fromIndex(this.index);
  }
  getCombine() {
    return _EarthBranch.fromIndex(1 - this.index);
  }
  getHarm() {
    return _EarthBranch.fromIndex(19 - this.index);
  }
  combine(target) {
    return this.getCombine().equals(target) ? Element.fromIndex([2, 2, 0, 1, 3, 4, 2, 2, 4, 3, 1, 0][this.index]) : null;
  }
};
var HeavenStem = class _HeavenStem extends LoopTyme {
  static {
    __name(this, "HeavenStem");
  }
  static NAMES = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
  constructor(indexOrName) {
    super(_HeavenStem.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _HeavenStem(_HeavenStem.numeric(index, "heaven stem index"));
  }
  static fromName(name) {
    return new _HeavenStem(name);
  }
  next(n) {
    return _HeavenStem.fromIndex(this.nextIndex(n));
  }
  getElement() {
    return Element.fromIndex(~~(this.index / 2));
  }
  getYinYang() {
    return this.index % 2 === 0 ? 1 : 0;
  }
  getTenStar(target) {
    const targetIndex = target.getIndex();
    let offset = targetIndex - this.index;
    if (this.index % 2 !== 0 && targetIndex % 2 === 0) {
      offset += 2;
    }
    return TenStar.fromIndex(offset);
  }
  getDirection() {
    return this.getElement().getDirection();
  }
  getJoyDirection() {
    return Direction.fromIndex([7, 5, 1, 8, 3][this.index % 5]);
  }
  getYangDirection() {
    return Direction.fromIndex([1, 1, 6, 5, 7, 0, 8, 7, 2, 3][this.index]);
  }
  getYinDirection() {
    return Direction.fromIndex([7, 0, 5, 6, 1, 1, 7, 8, 3, 2][this.index]);
  }
  getWealthDirection() {
    return Direction.fromIndex([7, 1, 0, 2, 8][~~(this.index / 2)]);
  }
  getMascotDirection() {
    return Direction.fromIndex([3, 3, 2, 2, 0, 8, 1, 1, 5, 6][this.index]);
  }
  getPengZuHeavenStem() {
    return PengZuHeavenStem.fromIndex(this.index);
  }
  getTerrain(earthBranch) {
    const earthBranchIndex = earthBranch.getIndex();
    return Terrain.fromIndex([1, 6, 10, 9, 10, 9, 7, 0, 4, 3][this.index] + (1 === this.getYinYang() ? earthBranchIndex : -earthBranchIndex));
  }
  getCombine() {
    return this.next(5);
  }
  combine(target) {
    return this.getCombine().equals(target) ? Element.fromIndex(this.index + 2) : null;
  }
};
var HideHeavenStem = class extends AbstractCulture {
  static {
    __name(this, "HideHeavenStem");
  }
  heavenStem;
  type;
  constructor(heavenStem, type) {
    super();
    if (typeof heavenStem === "number") {
      this.heavenStem = HeavenStem.fromIndex(heavenStem);
    } else if (typeof heavenStem === "string") {
      this.heavenStem = HeavenStem.fromName(heavenStem);
    } else {
      this.heavenStem = heavenStem;
    }
    this.type = type;
  }
  getName() {
    return this.heavenStem.getName();
  }
  getHeavenStem() {
    return this.heavenStem;
  }
  getType() {
    return this.type;
  }
};
var HideHeavenStemDay = class extends AbstractCultureDay {
  static {
    __name(this, "HideHeavenStemDay");
  }
  constructor(hideHeavenStem, dayIndex) {
    super(hideHeavenStem, dayIndex);
  }
  getHideHeavenStem() {
    return this.culture;
  }
  getName() {
    const heavenStem = this.getHideHeavenStem().getHeavenStem();
    return heavenStem.getName() + heavenStem.getElement().getName();
  }
  toString() {
    return `${this.getName()}第${this.getDayIndex() + 1}天`;
  }
};
var PengZuHeavenStem = class _PengZuHeavenStem extends LoopTyme {
  static {
    __name(this, "PengZuHeavenStem");
  }
  static NAMES = ["甲不开仓财物耗散", "乙不栽植千株不长", "丙不修灶必见灾殃", "丁不剃头头必生疮", "戊不受田田主不祥", "己不破券二比并亡", "庚不经络织机虚张", "辛不合酱主人不尝", "壬不泱水更难提防", "癸不词讼理弱敌强"];
  constructor(indexOrName) {
    super(_PengZuHeavenStem.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _PengZuHeavenStem(_PengZuHeavenStem.numeric(index, "peng zu heaven stem index"));
  }
  static fromName(name) {
    return new _PengZuHeavenStem(name);
  }
  next(n) {
    return _PengZuHeavenStem.fromIndex(this.nextIndex(n));
  }
};
var PengZuEarthBranch = class _PengZuEarthBranch extends LoopTyme {
  static {
    __name(this, "PengZuEarthBranch");
  }
  static NAMES = ["子不问卜自惹祸殃", "丑不冠带主不还乡", "寅不祭祀神鬼不尝", "卯不穿井水泉不香", "辰不哭泣必主重丧", "巳不远行财物伏藏", "午不苫盖屋主更张", "未不服药毒气入肠", "申不安床鬼祟入房", "酉不会客醉坐颠狂", "戌不吃犬作怪上床", "亥不嫁娶不利新郎"];
  constructor(indexOrName) {
    super(_PengZuEarthBranch.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _PengZuEarthBranch(_PengZuEarthBranch.numeric(index, "peng zu earth branch index"));
  }
  static fromName(name) {
    return new _PengZuEarthBranch(name);
  }
  next(n) {
    return _PengZuEarthBranch.fromIndex(this.nextIndex(n));
  }
};
var PengZu = class _PengZu extends AbstractCulture {
  static {
    __name(this, "PengZu");
  }
  pengZuHeavenStem;
  pengZuEarthBranch;
  constructor(sixtyCycle) {
    super();
    this.pengZuHeavenStem = PengZuHeavenStem.fromIndex(sixtyCycle.getHeavenStem().getIndex());
    this.pengZuEarthBranch = PengZuEarthBranch.fromIndex(sixtyCycle.getEarthBranch().getIndex());
  }
  static fromSixtyCycle(sixtyCycle) {
    return new _PengZu(sixtyCycle);
  }
  getName() {
    return `${this.pengZuHeavenStem.getName()} ${this.pengZuEarthBranch.getName()}`;
  }
  getPengZuHeavenStem() {
    return this.pengZuHeavenStem;
  }
  getPengZuEarthBranch() {
    return this.pengZuEarthBranch;
  }
};
var TenStar = class _TenStar extends LoopTyme {
  static {
    __name(this, "TenStar");
  }
  static NAMES = ["比肩", "劫财", "食神", "伤官", "偏财", "正财", "七杀", "正官", "偏印", "正印"];
  constructor(indexOrName) {
    super(_TenStar.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _TenStar(_TenStar.numeric(index, "ten star index"));
  }
  static fromName(name) {
    return new _TenStar(name);
  }
  next(n) {
    return _TenStar.fromIndex(this.nextIndex(n));
  }
};
var SixStar = class _SixStar extends LoopTyme {
  static {
    __name(this, "SixStar");
  }
  static NAMES = ["先胜", "友引", "先负", "佛灭", "大安", "赤口"];
  constructor(indexOrName) {
    super(_SixStar.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _SixStar(_SixStar.numeric(index, "six star index"));
  }
  static fromName(name) {
    return new _SixStar(name);
  }
  next(n) {
    return _SixStar.fromIndex(this.nextIndex(n));
  }
};
var MinorRen = class _MinorRen extends LoopTyme {
  static {
    __name(this, "MinorRen");
  }
  static NAMES = ["大安", "留连", "速喜", "赤口", "小吉", "空亡"];
  constructor(indexOrName) {
    super(_MinorRen.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _MinorRen(_MinorRen.numeric(index, "minor ren index"));
  }
  static fromName(name) {
    return new _MinorRen(name);
  }
  next(n) {
    return _MinorRen.fromIndex(this.nextIndex(n));
  }
  getLuck() {
    return Luck.fromIndex(this.index % 2);
  }
  getElement() {
    return Element.fromIndex([0, 4, 1, 3, 0, 2][this.index]);
  }
};
var SixtyCycle = class _SixtyCycle extends LoopTyme {
  static {
    __name(this, "SixtyCycle");
  }
  static NAMES = ["甲子", "乙丑", "丙寅", "丁卯", "戊辰", "己巳", "庚午", "辛未", "壬申", "癸酉", "甲戌", "乙亥", "丙子", "丁丑", "戊寅", "己卯", "庚辰", "辛巳", "壬午", "癸未", "甲申", "乙酉", "丙戌", "丁亥", "戊子", "己丑", "庚寅", "辛卯", "壬辰", "癸巳", "甲午", "乙未", "丙申", "丁酉", "戊戌", "己亥", "庚子", "辛丑", "壬寅", "癸卯", "甲辰", "乙巳", "丙午", "丁未", "戊申", "己酉", "庚戌", "辛亥", "壬子", "癸丑", "甲寅", "乙卯", "丙辰", "丁巳", "戊午", "己未", "庚申", "辛酉", "壬戌", "癸亥"];
  constructor(indexOrName) {
    super(_SixtyCycle.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _SixtyCycle(_SixtyCycle.numeric(index, "sixty cycle index"));
  }
  static fromName(name) {
    return new _SixtyCycle(name);
  }
  next(n) {
    return _SixtyCycle.fromIndex(this.nextIndex(n));
  }
  getHeavenStem() {
    return HeavenStem.fromIndex(this.index % HeavenStem.NAMES.length);
  }
  getEarthBranch() {
    return EarthBranch.fromIndex(this.index % EarthBranch.NAMES.length);
  }
  getSound() {
    return Sound.fromIndex(~~(this.index / 2));
  }
  getPengZu() {
    return PengZu.fromSixtyCycle(this);
  }
  getTen() {
    return Ten.fromIndex(~~((this.getHeavenStem().getIndex() - this.getEarthBranch().getIndex()) / 2));
  }
  getExtraEarthBranches() {
    const l = [];
    l[0] = EarthBranch.fromIndex(10 + this.getEarthBranch().getIndex() - this.getHeavenStem().getIndex());
    l[1] = l[0].next(1);
    return l;
  }
};
var Dog = class _Dog extends LoopTyme {
  static {
    __name(this, "Dog");
  }
  static NAMES = ["初伏", "中伏", "末伏"];
  constructor(indexOrName) {
    super(_Dog.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Dog(_Dog.numeric(index, "dog index"));
  }
  static fromName(name) {
    return new _Dog(name);
  }
  next(n) {
    return _Dog.fromIndex(this.nextIndex(n));
  }
};
var DogDay = class extends AbstractCultureDay {
  static {
    __name(this, "DogDay");
  }
  constructor(dog, dayIndex) {
    super(dog, dayIndex);
  }
  getDog() {
    return this.culture;
  }
};
var PlumRain = class _PlumRain extends LoopTyme {
  static {
    __name(this, "PlumRain");
  }
  static NAMES = ["入梅", "出梅"];
  constructor(indexOrName) {
    super(_PlumRain.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _PlumRain(_PlumRain.numeric(index, "plum rain index"));
  }
  static fromName(name) {
    return new _PlumRain(name);
  }
  next(n) {
    return _PlumRain.fromIndex(this.nextIndex(n));
  }
};
var PlumRainDay = class extends AbstractCultureDay {
  static {
    __name(this, "PlumRainDay");
  }
  constructor(plumRain, dayIndex) {
    super(plumRain, dayIndex);
  }
  getPlumRain() {
    return this.culture;
  }
  toString() {
    return this.getPlumRain().getIndex() === 0 ? super.toString() : this.culture.getName();
  }
};
var FetusHeavenStem = class _FetusHeavenStem extends LoopTyme {
  static {
    __name(this, "FetusHeavenStem");
  }
  static NAMES = ["门", "碓磨", "厨灶", "仓库", "房床"];
  constructor(index) {
    super(_FetusHeavenStem.NAMES, index);
  }
  next(n) {
    return new _FetusHeavenStem(this.nextIndex(n));
  }
};
var FetusEarthBranch = class _FetusEarthBranch extends LoopTyme {
  static {
    __name(this, "FetusEarthBranch");
  }
  static NAMES = ["碓", "厕", "炉", "门", "栖", "床"];
  constructor(index) {
    super(_FetusEarthBranch.NAMES, index);
  }
  next(n) {
    return new _FetusEarthBranch(this.nextIndex(n));
  }
};
var FetusDay = class _FetusDay extends AbstractCulture {
  static {
    __name(this, "FetusDay");
  }
  fetusHeavenStem;
  fetusEarthBranch;
  side;
  direction;
  constructor(sixtyCycle) {
    super();
    this.fetusHeavenStem = new FetusHeavenStem(sixtyCycle.getHeavenStem().getIndex() % 5);
    this.fetusEarthBranch = new FetusEarthBranch(sixtyCycle.getEarthBranch().getIndex() % 6);
    const index = [3, 3, 8, 8, 8, 8, 8, 1, 1, 1, 1, 1, 1, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 0, 0, 0, 0, 0, -9, -9, -9, -9, -9, -5, -5, -1, -1, -1, -3, -7, -7, -7, -7, -5, 7, 7, 7, 7, 7, 7, 2, 2, 2, 2, 2, 3, 3, 3, 3][sixtyCycle.getIndex()];
    this.side = index < 0 ? 0 : 1;
    this.direction = Direction.fromIndex(index);
  }
  static fromLunarDay(lunarDay) {
    return new _FetusDay(lunarDay.getSixtyCycle());
  }
  static fromSixtyCycleDay(sixtyCycleDay) {
    return new _FetusDay(sixtyCycleDay.getSixtyCycle());
  }
  getName() {
    let s = this.fetusHeavenStem.getName() + this.fetusEarthBranch.getName();
    if ("门门" === s) {
      s = "占大门";
    } else if ("碓磨碓" === s) {
      s = "占碓磨";
    } else if ("房床床" === s) {
      s = "占房床";
    } else if (s.indexOf("门") === 0) {
      s = "占" + s;
    }
    s += " ";
    if (0 === this.side) {
      s += "房内";
    } else {
      s += "外";
    }
    const directionName = this.direction.getName();
    if (1 === this.side && "北南西东".indexOf(directionName) > -1) {
      s += "正";
    }
    s += directionName;
    return s;
  }
  getSide() {
    return this.side;
  }
  getDirection() {
    return this.direction;
  }
  getFetusHeavenStem() {
    return this.fetusHeavenStem;
  }
  getFetusEarthBranch() {
    return this.fetusEarthBranch;
  }
};
var Nine = class _Nine extends LoopTyme {
  static {
    __name(this, "Nine");
  }
  static NAMES = ["一九", "二九", "三九", "四九", "五九", "六九", "七九", "八九", "九九"];
  constructor(indexOrName) {
    super(_Nine.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Nine(_Nine.numeric(index, "nine index"));
  }
  static fromName(name) {
    return new _Nine(name);
  }
  next(n) {
    return _Nine.fromIndex(this.nextIndex(n));
  }
};
var NineDay = class extends AbstractCultureDay {
  static {
    __name(this, "NineDay");
  }
  constructor(nine, dayIndex) {
    super(nine, dayIndex);
  }
  getNine() {
    return this.culture;
  }
};
var Phenology = class _Phenology extends LoopTyme {
  static {
    __name(this, "Phenology");
  }
  static NAMES = ["蚯蚓结", "麋角解", "水泉动", "雁北乡", "鹊始巢", "雉始雊", "鸡始乳", "征鸟厉疾", "水泽腹坚", "东风解冻", "蛰虫始振", "鱼陟负冰", "獭祭鱼", "候雁北", "草木萌动", "桃始华", "仓庚鸣", "鹰化为鸠", "玄鸟至", "雷乃发声", "始电", "桐始华", "田鼠化为鴽", "虹始见", "萍始生", "鸣鸠拂其羽", "戴胜降于桑", "蝼蝈鸣", "蚯蚓出", "王瓜生", "苦菜秀", "靡草死", "麦秋至", "螳螂生", "鵙始鸣", "反舌无声", "鹿角解", "蜩始鸣", "半夏生", "温风至", "蟋蟀居壁", "鹰始挚", "腐草为萤", "土润溽暑", "大雨行时", "凉风至", "白露降", "寒蝉鸣", "鹰乃祭鸟", "天地始肃", "禾乃登", "鸿雁来", "玄鸟归", "群鸟养羞", "雷始收声", "蛰虫坯户", "水始涸", "鸿雁来宾", "雀入大水为蛤", "菊有黄花", "豺乃祭兽", "草木黄落", "蛰虫咸俯", "水始冰", "地始冻", "雉入大水为蜃", "虹藏不见", "天气上升地气下降", "闭塞而成冬", "鹖鴠不鸣", "虎始交", "荔挺出"];
  year;
  constructor(year, indexOrName) {
    super(_Phenology.NAMES, indexOrName);
    const y = _Phenology.numeric(year, "phenology year");
    if (typeof indexOrName === "number") {
      const size = this.getSize();
      this.year = ~~((y * size + indexOrName) / size);
    } else {
      this.year = y;
    }
  }
  static fromIndex(year, index) {
    return new _Phenology(year, _Phenology.numeric(index, "phenology index"));
  }
  static fromName(year, name) {
    return new _Phenology(year, name);
  }
  next(n) {
    const size = this.getSize();
    const i = this.getIndex() + n;
    return _Phenology.fromIndex(~~((this.year * size + i) / size), this.indexOf(i, size));
  }
  getYear() {
    return this.year;
  }
  getThreePhenology() {
    return ThreePhenology.fromIndex(this.index % 3);
  }
  getJulianDay() {
    const t = ShouXingUtil.saLonT((this.year - 2e3 + (this.getIndex() - 18) * 5 / 360 + 1) * 2 * Math.PI);
    return JulianDay.fromJulianDay(t * 36525 + JulianDay.J2000 + 8 / 24 - ShouXingUtil.dtT(t * 36525));
  }
};
var ThreePhenology = class _ThreePhenology extends LoopTyme {
  static {
    __name(this, "ThreePhenology");
  }
  static NAMES = ["初候", "二候", "三候"];
  constructor(indexOrName) {
    super(_ThreePhenology.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _ThreePhenology(_ThreePhenology.numeric(index, "three phenology index"));
  }
  static fromName(name) {
    return new _ThreePhenology(name);
  }
  next(n) {
    return _ThreePhenology.fromIndex(this.nextIndex(n));
  }
  getThreePhenology() {
    return _ThreePhenology.fromIndex(this.index % 3);
  }
};
var Dipper = class _Dipper extends LoopTyme {
  static {
    __name(this, "Dipper");
  }
  static NAMES = ["天枢", "天璇", "天玑", "天权", "玉衡", "开阳", "摇光", "洞明", "隐元"];
  constructor(indexOrName) {
    super(_Dipper.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Dipper(_Dipper.numeric(index, "dipper index"));
  }
  static fromName(name) {
    return new _Dipper(name);
  }
  next(n) {
    return _Dipper.fromIndex(this.nextIndex(n));
  }
};
var PhenologyDay = class extends AbstractCultureDay {
  static {
    __name(this, "PhenologyDay");
  }
  constructor(phenology, dayIndex) {
    super(phenology, dayIndex);
  }
  getPhenology() {
    return this.culture;
  }
};
var NineStar = class _NineStar2 extends LoopTyme {
  static {
    __name(this, "NineStar");
  }
  static NAMES = ["一", "二", "三", "四", "五", "六", "七", "八", "九"];
  static COLORS = ["白", "黑", "碧", "绿", "黄", "白", "赤", "白", "紫"];
  constructor(indexOrName) {
    super(_NineStar2.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _NineStar2(_NineStar2.numeric(index, "nine star index"));
  }
  static fromName(name) {
    return new _NineStar2(name);
  }
  next(n) {
    return _NineStar2.fromIndex(this.nextIndex(n));
  }
  getColor() {
    return _NineStar2.COLORS[this.index];
  }
  getElement() {
    return this.getDirection().getElement();
  }
  getDipper() {
    return Dipper.fromIndex(this.index);
  }
  getDirection() {
    return Direction.fromIndex(this.index);
  }
  toString() {
    return this.getName() + this.getColor() + this.getElement();
  }
};
var TwelveStar = class _TwelveStar extends LoopTyme {
  static {
    __name(this, "TwelveStar");
  }
  static NAMES = ["青龙", "明堂", "天刑", "朱雀", "金匮", "天德", "白虎", "玉堂", "天牢", "玄武", "司命", "勾陈"];
  constructor(indexOrName) {
    super(_TwelveStar.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _TwelveStar(_TwelveStar.numeric(index, "twelve star index"));
  }
  static fromName(name) {
    return new _TwelveStar(name);
  }
  next(n) {
    return _TwelveStar.fromIndex(this.nextIndex(n));
  }
  getEcliptic() {
    return Ecliptic.fromIndex([0, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1][this.index]);
  }
};
var Ecliptic = class _Ecliptic extends LoopTyme {
  static {
    __name(this, "Ecliptic");
  }
  static NAMES = ["黄道", "黑道"];
  constructor(indexOrName) {
    super(_Ecliptic.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _Ecliptic(_Ecliptic.numeric(index, "ecliptic index"));
  }
  static fromName(name) {
    return new _Ecliptic(name);
  }
  next(n) {
    return _Ecliptic.fromIndex(this.nextIndex(n));
  }
  getLuck() {
    return Luck.fromIndex(this.index);
  }
};
var LunarYear = class _LunarYear2 extends YearUnit {
  static {
    __name(this, "LunarYear");
  }
  static isInit = false;
  static LEAP = [];
  static init() {
    if (_LunarYear2.isInit) {
      return;
    }
    const chars = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ_@";
    const months = [
      "080b0r0j0j0j0C0j0j0C0j0j0j0C0j0C0j0C0F0j0V0V0V0u0j0j0C0j0j0j0j0V0C0j1v0u0C0V1v0C0b080u110u0C0j0C1v9K1v2z0j1vmZbl1veN3s1v0V0C2S1v0V0C2S2o0C0j1Z1c2S1v0j1c0j2z1v0j1c0j392H0b2_2S0C0V0j1c0j2z0C0C0j0j1c0j0N250j0C0j0b081n080b0C0C0C1c0j0N",
      "0r1v1c1v0V0V0F0V0j0C0j0C0j0V0j0u1O0j0C0V0j0j0j0V0b080u0r0u080b0j0j0C0V0C0V0j0b080V0u080b0j0j0u0j1v0u080b1c0j080b0j0V0j0j0V0C0N1v0j1c0j0j1v2g1v420j1c0j2z1v0j1v5Q9z1v4l0j1vfn1v420j9z4l1v1v2S1c0j1v2S3s1v0V0C2S1v1v2S1c0j1v2S2_0b0j2_2z0j1c0j",
      "0z0j0j0j0C0j0j0C0j0j0j0C0j0C0j0j0j0j0m0j0C0j0j0C0j0j0j0j0b0V0j0j0C0j0j0j0j0V0j0j0j0V0b0V0V0C0V0C0j0j0b080u110u0V0C0j0N0j0b080b080b0j0r0b0r0b0j0j0j0j0C0j0b0r0C0j0b0j0C0C0j0j0j0j0j0j0j0j0j0b110j0b0j0j0j0C0j0C0j0j0j0j0b080b080b0V080b080b0j0j0j0j0j0j0V0j0j0u1v0j0j0j0C0j0j0j0V0C0N1c0j0C0C0j0j0j1n080b0j0V0C0j0C0C2g0j1c0j0j1v2g1v0j0j1v7N0j1c0j3L0j0j1v5Q1Z5Q1v4lfn1v420j1v5Q1Z5Q1v4l1v2z1v",
      "0H140r0N0r140r0u0r0V171c11140C0j0u110j0u0j1v0j0C0j0j0j0b080V0u080b0C1v0j0j0j0C0j0b080V0j0j0b080b0j0j0j0j0b080b0C080j0b080b0j0j0j0j0j0j0b080j0b080C0b080b080b080b0j0j0j0j080b0j0C0j0j0j0b0j0j080C0b0j0j0j0j0j0j0b08080b0j0C0j0j0j0b0j0j0K0b0j0C0j0j0j0b080b080j0C0b0j080b080b0j0j0j0j080b0j0b0r0j0j0j0b0j0C0r0b0j0j0j0j0j0j0j0b080j0b0r0C0j0b0j0j0j0r0b0j0C0j0j0j0u0r0b0C0j080b0j0j0j0j0j0j0j1c0j0b0j0j0j0C0j0j0j0j0j0j0j0b080j1c0u0j0j0j0C0j1c0j0u0j1c0j0j0j0j0j0j0j0j1c0j0u1v0j0j0V0j0j2g0j0j0j0C1v0C1G0j0j0V0C1Z1O0j0V0j0j2g1v0j0j0V0C2g5x1v4l1v421O7N0V0C4l1v2S1c0j1v2S2_",
      "050b080C0j0j0j0C0j0j0C0j0j0j0C0j0C0j0C030j0j0j0j0j0j0j0j0j0C0j0b080u0V080b0j0j0V0j0j0j0j0j0j0j0j0j0V0N0j0C0C0j0j0j0j0j0j0j0j1c0j0u0j1v0j0j0j0j0j0b080b080j0j0j0b080b080b080b080b0j0j0j080b0j0b080j0j0j0j0b080b0j0j0r0b080b0b080j0j0j0j0b080b080j0b080j0b080b080b080b080b0j0j0r0b0j0b080j0j0j0j0b080b0j0j0C080b0b080j0j0j0j0j0j0j0b080u080j0j0b0j0j0j0C0j0b080j0j0j0j0b080b080b080b0C080b080b080b0j0j0j0j0j0j0b0C080j0j0b0j0j0j0C0j0b080j0j0C0b080b080j0b0j0j0C080b0j0j0j0j0j0j0b0j0j080C0b0j080b0j0j0j0j0j0j0j0C0j0j0j0b0j0j0C080b0j0j0j0j0j0j0b080b080b0K0b080b080b0j0j0j0j0j0j0j0C0j0j0u0j0j0V0j080b0j0C0j0j0j0b0j0r0C0b0j0j0j0j0j0j0j0j0j0C0j0b080b080b0j0C0C0j0C0j0j0j0u110u0j0j0j0j0j0j0j0j0C0j0j0u0j1c0j0j0j0j0j0j0j0j0V0C0u0j0C0C0V0C1Z0j0j0j0C0j0j0j1v0u0j1c0j0j0j0C0j0j2g0j1c1v0C1Z0V0j4l0j0V0j0j2g0j1v0j1v2S1c7N1v",
      "0w0j1c0j0V0j0j0V0V0V0j0m0V0j0C1c140j0j0j0C0V0C0j1v0j0N0j0C0j0j0j0V0j0j1v0N0j0j0V0j0j0j0j0j0j080b0j0j0j0j0j0j0j080b0j0C0j0j0j0b0j0j080u080b0j0j0j0j0j0j0b080b080b080C0b0j080b080b0j0j0j0j080b0j0C0j0j0j0b0j0j080u080b0j0j0j0j0j0j0b080b080b080b0r0b0j080b080b0j0j0j0j080b0j0b0r0j0j0b080b0j0j080b0j080b0j080b080b0j0j0j0j0j0b080b0r0C0b080b0j0j0j0j080b0b080b080j0j0j0b080b080b080b0j0j0j0j080b0j0b080j0j0j0j0b080b0j0j0r0b080b0j0j0j0j0j0b080b080j0b0r0b080j0b080b0j0j0j0j080b0j0b080j0j0j0j0b080b0j080b0r0b0j080b080b0j0j0j0j0j0b080b0r0C0b080b0j0j0j0j0j0j0b080j0j0j0b080b080b080b0j0j0j0r0b0j0b080j0j0j0j0b080b0r0b0r0b0j080b080b0j0j0j0j0j0j0b0r0j0j0j0b0j0j0j0j080b0j0b080j0j0j0j0b080b080b0j0r0b0j080b0j0j0j0j0j0j0j0b0r0C0b0j0j0j0j0j0j0j080b0j0C0j0j0j0b0j0C0r0b0j0j0j0j0j0j0b080b080u0r0b0j080b0j0j0j0j0j0j0j0b0r0C0u0j0j0j0C0j080b0j0C0j0j0j0u110b0j0j0j0j0j0j0j0j0j0C0j0b080b0j0j0C0C0j0C0j0j0j0b0j1c0j080b0j0j0j0j0j0j0V0j0j0u0j1c0j0j0j0C0j0j2g0j0j0j0C0j0j0V0j0b080b1c0C0V0j0j2g0j0j0V0j0j1c0j1Z0j0j0C0C0j1v",
      "160j0j0V0j1c0j0C0j0C0j1f0j0V0C0j0j0C0j0j0j1G080b080u0V080b0j0j0V0j1v0j0u0j1c0j0j0j0C0j0j0j0C0C0j1D0b0j080b0j0j0j0j0C0j0b0r0C0j0b0j0C0C0j0j0j0j0j0j0j0j0j0b0r0b0r0j0b0j0j0j0C0j0b0r0j0j0j0b080b080j0b0C0j080b080b0j0j0j0j0j0j0b0C080j0j0b0j0j0j0C0j0b080j0j0j0j0b080b080j0b0C0r0j0b0j0j0j0j0j0j0b0C080j0j0b0j0j0j0C0j0j0j0j0C0j0j0b080b0j0j0C080b0j0j0j0j0j0j0b080b080b080C0b080b080b080b0j0j0j0j0j0b080C0j0j0b080b0j0j0C080b0j0j0j0j0j0j0b080j0b0C080j0j0b0j0j0j0j0j0j0b080j0b080C0b080b080b080b0j0j0j0j080b0j0C0j0j0b080b0j0j0C080b0j0j0j0j0j0j0b080j0b080u080j0j0b0j0j0j0j0j0j0b080C0j0j0b080b0j0j0C0j0j080b0j0j0j0j0j0b080b0C0r0b080b0j0j0j0j0j0j0b080j0b080u080b080b080b0j0j0j0C0j0b080j0j0j0j0b0j0j0j0C0j0j080b0j0j0j0j0j0b080b0C0r0b080b0j0j0j0j0j0j0b080j0b0r0b080b080b080b0j0j0j0r0b0j0b0r0j0j0j0b0j0j0j0r0b0j080b0j0j0j0j0j0j0j0b0r0C0b0j0j0j0j0j0j0j0b080j0C0u080b080b0j0j0j0r0b0j0C0C0j0b0j110b0j080b0j0j0j0j0j0j0u0r0C0b0j0j0j0j0j0j0j0j0j0C0j0j0j0b0j1c0j0C0j0j0j0b0j0814080b080b0j0j0j0j0j0j1c0j0u0j0j0V0j0j0j0j0j0j0j0u110u0j0j0j",
      "020b0r0C0j0j0j0C0j0j0V0j0j0j0j0j0C0j1f0j0C0j0V1G0j0j0j0j0V0C0j0C1v0u0j0j0j0V0j0j0C0j0j0j1v0N0C0V0j0j0j0K0C250b0C0V0j0j0V0j0j2g0C0V0j0j0C0j0j0b081v0N0j0j0V0V0j0j0u0j1c0j080b0j0j0j0j0j0j0V0j0j0u0j0j0V0j0j0j0C0j0b080b080V0b0j080b0j0j0j0j0j0j0j0b0r0C0j0b0j0j0j0C0j080b0j0j0j0j0j0j0u0r0C0u0j0j0j0j0j0j0b080j0C0j0b080b080b0j0C0j080b0j0j0j0j0j0j0b080b110b0j0j0j0j0j0j0j0j0j0b0r0j0j0j0b0j0j0j0r0b0j0b080j0j0j0j0b080b080b080b0r0b0j080b080b0j0j0j0j0j0j0b0r0C0b080b0j0j0j0j080b0j0b080j0j0j0j0b080b080b0j0j0j0r0b0j0j0j0j0j0j0b080b0j080C0b0j080b080b0j0j0j0j080b0j0b0r0C0b080b0j0j0j0j080b0j0j0j0j0j0b080b080b080b0j0j080b0r0b0j0j0j0j0j0j0b0j0j080C0b0j080b080b0j0j0j0j0j0b080C0j0j0b080b0j0j0C0j0b080j0j0j0j0b080b080b080b0C0C080b0j0j0j0j0j0j0b0C0C080b080b080b0j0j0j0j0j0j0b0C080j0j0b0j0j0j0C0j0b080j0b080j0j0b080b080b080b0C0r0b0j0j0j0j0j0j0b080b0r0b0r0b0j080b080b0j0j0j0j0j0j0b0r0C0j0b0j0j0j0j0j0j0b080j0C0j0b080j0b0j0j0K0b0j0C0j0j0j0b080b0j0K0b0j080b0j0j0j0j0j0j0V0j0j0b0j0j0j0C0j0j0j0j",
      "0l0C0K0N0r0N0j0r1G0V0m0j0V1c0C0j0j0j0j1O0N110u0j0j0j0C0j0j0V0C0j0u110u0j0j0j0C0j0j0j0C0C0j250j1c2S1v1v0j5x2g0j1c0j0j1c2z0j1c0j0j1c0j0N1v0V0C1v0C0b0C0V0j0j0C0j0C1v0u0j0C0C0j0j0j0C0j0j0j0u110u0j0j0j0C0j0C0C0C0b080b0j0C0j080b0j0C0j0j0j0u110u0j0j0j0C0j0j0j0C0j0j0j0u0C0r0u0j0j0j0j0j0j0b0r0b0V080b080b0j0C0j0j0j0V0j0j0b0j0j0j0C0j0j0j0j0j0j0j0b080j0b0C0r0j0b0j0j0j0C0j0b0r0b0r0j0b080b080b0j0C0j0j0j0j0j0j0j0j0b0j0C0r0b0j0j0j0j0j0j0b080b080j0b0r0b0r0j0b0j0j0j0j080b0j0b0r0j0j0j0b080b080b0j0j0j0j080b0j0j0j0j0j0j0b0j0j0j0r0b0j0j0j0j0j0j0b080b080b080b0r0C0b080b0j0j0j0j0j0b080b0r0C0b080b080b080b0j0j0j0j080b0j0C0j0j0j0b0j0j0C080b0j0j0j0j0j0j0b080j0b0C080j0j0b0j0j0j0j0j0j0b0r0b080j0j0b080b080b0j0j0j0j0j0j0b080j0j0j0j0b0j0j0j0r0b0j0b080j0j0j0j0j0b080b080b0C0r0b0j0j0j0j0j0j0b080b080j0C0b0j080b080b0j0j0j0j0j0j",
      "0a0j0j0j0j0C0j0j0C0j0C0C0j0j0j0j0j0j0j0m0C0j0j0j0j0u080j0j0j1n0j0j0j0j0C0j0j0j0V0j0j0j1c0u0j0C0V0j0j0V0j0j1v0N0C0V2o1v1O2S2o141v0j1v4l0j1c0j1v2S2o0C0u1v0j0C0C2S1v0j1c0j0j1v0N251c0j1v0b1c1v1n1v0j0j0V0j0j1v0N1v0C0V0j0j1v0b0C0j0j0V1c0j0u0j1c0j0j0j0j0j0j0j0j1c0j0u0j0j0V0j0j0j0j0j0j0b080u110u0j0j0j0j0j0j1c0j0b0j080b0j0C0j0j0j0V0j0j0u0C0V0j0j0j0C0j0b080j1c0j0b0j0j0j0C0j0C0j0j0j0b080b080b0j0C0j080b0j0j0j0j0j0j0j0b0C0r0u0j0j0j0j0j0j0b080j0b0r0C0j0b0j0j0j0r0b0j0b0r0j0j0j0b080b080b0j0r0b0j080b0j0j0j0j0j0j0b0j0r0C0b0j0j0j0j0j0j0b080j0j0C0j0j0b080b0j0j0j0j0j0j0j0j0j0j0b080b080b080b0C0j0j080b0j0j0j0j0j0j0b0j0j0C080b0j0j0j0j0j0j0j0j0b0C080j0j0b0j0j0j0j0j",
      "0n0Q0j1c14010q0V1c171k0u0r140V0j0j1c0C0N1O0j0V0j0j0j1c0j0u110u0C0j0C0V0C0j0j0b671v0j1v5Q1O2S2o2S1v4l1v0j1v2S2o0C1Z0j0C0C1O141v0j1c0j2z1O0j0V0j0j1v0b2H390j1c0j0V0C2z0j1c0j1v2g0C0V0j1O0b0j0j0V0C1c0j0u0j1c0j0j0j0j0j0j0j0j1c0N0j0j0V0j0j0C0j0j0b081v0u0j0j0j0C0j1c0N0j0j0C0j0j0j0C0j0j0j0u0C0r0u0j0j0j0C0j0b080j1c0j0b0j0C0C0j0C0C0j0b080b080u0C0j080b0j0C0j0j0j0u110u0j0j0j0j0j0j0j0j0C0C0j0b0j0j0j0C0j0C0C0j0b080b080b0j0C0j080b0j0C0j0j0j0b0j110b0j0j0j0j0j",
      "0B0j0V0j0j0C0j0j0j0C0j0C0j0j0C0j0m0j0j0j0j0C0j0C0j0j0u0j1c0j0j0C0C0j0j0j0j0j0j0j0j0u110N0j0j0V0C0V0j0b081n080b0CrU1O5e2SbX2_1Z0V2o141v0j0C0C0j2z1v0j1c0j7N1O420j1c0j1v2S1c0j1v2S2_0b0j0V0j0j1v0N1v0j0j1c0j1v140j0V0j0j0C0C0b080u1v0C0V0u110u0j0j0j0C0j0j0j0C0C0N0C0V0j0j0C0j0j0b080u110u0C0j0C0u0r0C0u080b0j0j0C0j0j0j"
    ];
    for (let i = 0; i < 12; i++) {
      let n = 0;
      const m = months[i];
      const size = ~~(m.length / 2);
      const l = [];
      for (let y = 0; y < size; y++) {
        const z = y * 2;
        let t = 0;
        let c = 1;
        for (let x = 1; x > -1; x--) {
          t += c * chars.indexOf(m.charAt(z + x));
          c *= 64;
        }
        n += t;
        l.push(n);
      }
      _LunarYear2.LEAP.push(l);
    }
    _LunarYear2.isInit = true;
  }
  constructor(year) {
    _LunarYear2.init();
    const y = _LunarYear2.numeric(year, "lunar year");
    _LunarYear2.validate(y);
    super(y);
  }
  static validate(year) {
    _LunarYear2.validateRange(year, -1, 9999, "lunar year");
  }
  static fromYear(year) {
    return new _LunarYear2(year);
  }
  getDayCount() {
    let n = 0;
    const months = this.getMonths();
    for (let i = 0, j = months.length; i < j; i++) {
      n += months[i].getDayCount();
    }
    return n;
  }
  getMonthCount() {
    return this.getLeapMonth() < 1 ? 12 : 13;
  }
  getName() {
    return `农历${this.getSixtyCycle().getName()}年`;
  }
  next(n) {
    return _LunarYear2.fromYear(this.year + n);
  }
  getLeapMonth() {
    if (this.year === -1) {
      return 11;
    }
    for (let i = 0, j = _LunarYear2.LEAP.length; i < j; i++) {
      if (_LunarYear2.LEAP[i].indexOf(this.year) > -1) {
        return i + 1;
      }
    }
    return 0;
  }
  getSixtyCycle() {
    return SixtyCycle.fromIndex(this.year - 4);
  }
  getTwenty() {
    return Twenty.fromIndex(Math.floor((this.year - 1864) / 20));
  }
  getNineStar() {
    return NineStar.fromIndex(63 + this.getTwenty().getSixty().getIndex() * 3 - this.getSixtyCycle().getIndex());
  }
  getJupiterDirection() {
    return Direction.fromIndex([0, 7, 7, 2, 3, 3, 8, 1, 1, 6, 0, 0][this.getSixtyCycle().getEarthBranch().getIndex()]);
  }
  getFirstMonth() {
    return LunarMonth.fromYm(this.year, 1);
  }
  getMonths() {
    const l = [];
    const leapMonth = this.getLeapMonth();
    for (let i = 1; i < 13; i++) {
      l.push(LunarMonth.fromYm(this.year, i));
      if (i === leapMonth) {
        l.push(LunarMonth.fromYm(this.year, -i));
      }
    }
    return l;
  }
  getKitchenGodSteed() {
    return KitchenGodSteed.fromLunarYear(this.year);
  }
};
var LunarSeason = class _LunarSeason extends LoopTyme {
  static {
    __name(this, "LunarSeason");
  }
  static NAMES = ["孟春", "仲春", "季春", "孟夏", "仲夏", "季夏", "孟秋", "仲秋", "季秋", "孟冬", "仲冬", "季冬"];
  constructor(indexOrName) {
    super(_LunarSeason.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _LunarSeason(_LunarSeason.numeric(index, "lunar season index"));
  }
  static fromName(name) {
    return new _LunarSeason(name);
  }
  next(n) {
    return _LunarSeason.fromIndex(this.nextIndex(n));
  }
};
var FetusMonth = class _FetusMonth extends LoopTyme {
  static {
    __name(this, "FetusMonth");
  }
  static NAMES = ["占房床", "占户窗", "占门堂", "占厨灶", "占房床", "占床仓", "占碓磨", "占厕户", "占门房", "占房床", "占灶炉", "占房床"];
  constructor(indexOrName) {
    super(_FetusMonth.NAMES, indexOrName);
  }
  static fromLunarMonth(lunarMonth) {
    return lunarMonth.isLeap() ? null : new _FetusMonth(lunarMonth.getMonth() - 1);
  }
  next(n) {
    return new _FetusMonth(this.nextIndex(n));
  }
};
var LunarMonth = class _LunarMonth extends MonthUnit {
  static {
    __name(this, "LunarMonth");
  }
  static NAMES = ["正月", "二月", "三月", "四月", "五月", "六月", "七月", "八月", "九月", "十月", "十一月", "十二月"];
  leap;
  constructor(year, month) {
    const y = _LunarMonth.numeric(year, "lunar year");
    const m = _LunarMonth.numeric(month, "lunar month");
    _LunarMonth.validate(y, m);
    super(y, Math.abs(m));
    this.leap = m < 0;
  }
  static validate(year, month) {
    if (month === 0 || month > 12 || month < -12) {
      throw new Error(`illegal lunar month: ${month}`);
    }
    if (month < 0 && -month != LunarYear.fromYear(year).getLeapMonth()) {
      throw new Error(`illegal leap month ${-month} in lunar year ${year}`);
    }
  }
  static fromYm(year, month) {
    return new _LunarMonth(year, month);
  }
  getNewMoon() {
    const y = this.year;
    const dongZhiJd = SolarTerm.fromIndex(y, 0).getCursoryJulianDay();
    let w = ShouXingUtil.calcShuo(dongZhiJd);
    if (w > dongZhiJd) {
      w -= 29.53;
    }
    let offset = 2;
    if (y > 8 && y < 24) {
      offset = 1;
    } else if (LunarYear.fromYear(y - 1).getLeapMonth() > 10 && y != 239 && y != 240) {
      offset = 3;
    }
    return w + 29.5306 * (offset + this.getIndexInYear());
  }
  getLunarYear() {
    return LunarYear.fromYear(this.year);
  }
  getMonthWithLeap() {
    const m = this.getMonth();
    return this.leap ? -m : m;
  }
  getDayCount() {
    const w = this.getNewMoon();
    return ~~(ShouXingUtil.calcShuo(w + 29.5306) - ShouXingUtil.calcShuo(w));
  }
  getIndexInYear() {
    const m = this.getMonth();
    let index = m - 1;
    if (this.leap) {
      index += 1;
    } else {
      const leapMonth = this.getLunarYear().getLeapMonth();
      if (leapMonth > 0 && m > leapMonth) {
        index += 1;
      }
    }
    return index;
  }
  getSeason() {
    return LunarSeason.fromIndex(this.getMonth() - 1);
  }
  getFirstJulianDay() {
    return JulianDay.fromJulianDay(JulianDay.J2000 + ShouXingUtil.calcShuo(this.getNewMoon()));
  }
  isLeap() {
    return this.leap;
  }
  getWeekCount(start) {
    return Math.ceil((this.indexOf(this.getFirstJulianDay().getWeek().getIndex() - start, 7) + this.getDayCount()) / 7);
  }
  getName() {
    return (this.leap ? "闰" : "") + _LunarMonth.NAMES[this.getMonth() - 1];
  }
  toString() {
    return this.getLunarYear().toString() + this.getName();
  }
  next(n) {
    if (n === 0) {
      return _LunarMonth.fromYm(this.year, this.getMonthWithLeap());
    }
    let m = this.getIndexInYear() + 1 + n;
    let y = this.getLunarYear();
    if (n > 0) {
      let monthCount = y.getMonthCount();
      while (m > monthCount) {
        m -= monthCount;
        y = y.next(1);
        monthCount = y.getMonthCount();
      }
    } else {
      while (m <= 0) {
        y = y.next(-1);
        m += y.getMonthCount();
      }
    }
    let leap = false;
    const leapMonth = y.getLeapMonth();
    if (leapMonth > 0) {
      if (m === leapMonth + 1) {
        leap = true;
      }
      if (m > leapMonth) {
        m--;
      }
    }
    return _LunarMonth.fromYm(y.getYear(), leap ? -m : m);
  }
  getDays() {
    const m = this.getMonthWithLeap();
    const l = [];
    for (let i = 1, j = this.getDayCount(); i <= j; i++) {
      l.push(LunarDay.fromYmd(this.year, m, i));
    }
    return l;
  }
  getFirstDay() {
    return LunarDay.fromYmd(this.year, this.getMonthWithLeap(), 1);
  }
  getWeeks(start) {
    const m = this.getMonthWithLeap();
    const l = [];
    for (let i = 0, j = this.getWeekCount(start); i < j; i++) {
      l.push(LunarWeek.fromYm(this.year, m, i, start));
    }
    return l;
  }
  getSixtyCycle() {
    return SixtyCycle.fromIndex(this.year * 12 + this.month - 47);
  }
  getNineStar() {
    let index = this.getSixtyCycle().getEarthBranch().getIndex();
    if (index < 2) {
      index += 3;
    }
    return NineStar.fromIndex(27 - this.getLunarYear().getSixtyCycle().getEarthBranch().getIndex() % 3 * 3 - index);
  }
  getJupiterDirection() {
    const sixtyCycle = this.getSixtyCycle();
    const n = [7, -1, 1, 3][sixtyCycle.getEarthBranch().next(-2).getIndex() % 4];
    return n !== -1 ? Direction.fromIndex(n) : sixtyCycle.getHeavenStem().getDirection();
  }
  getFetus() {
    return FetusMonth.fromLunarMonth(this);
  }
  getMinorRen() {
    return MinorRen.fromIndex((this.getMonth() - 1) % 6);
  }
};
var LunarWeek = class _LunarWeek extends WeekUnit {
  static {
    __name(this, "LunarWeek");
  }
  constructor(year, month, index, start) {
    const y = SolarWeek.numeric(year, "lunar year");
    const m = SolarWeek.numeric(month, "lunar month");
    const i = SolarWeek.numeric(index, "lunar week index");
    const s = SolarWeek.numeric(start, "week index");
    _LunarWeek.validate(y, m, i, s);
    super(y, m, i, s);
  }
  static validate(year, month, index, start) {
    WeekUnit.validate(year, month, index, start);
    const m = LunarMonth.fromYm(year, month);
    if (index >= m.getWeekCount(start)) {
      throw new Error(`illegal lunar week index: ${index} in month: ${m}`);
    }
  }
  static fromYm(year, month, index, start) {
    return new _LunarWeek(year, month, index, start);
  }
  getLunarMonth() {
    return LunarMonth.fromYm(this.year, this.month);
  }
  getName() {
    return WeekUnit.NAMES[this.index];
  }
  toString() {
    return this.getLunarMonth().toString() + this.getName();
  }
  next(n) {
    let d = this.index + n;
    let m = this.getLunarMonth();
    if (n > 0) {
      let weekCount = m.getWeekCount(this.start);
      while (d >= weekCount) {
        d -= weekCount;
        m = m.next(1);
        if (m.getFirstDay().getWeek().getIndex() !== this.start) {
          d += 1;
        }
        weekCount = m.getWeekCount(this.start);
      }
    } else {
      while (d < 0) {
        if (m.getFirstDay().getWeek().getIndex() !== this.start) {
          d -= 1;
        }
        m = m.next(-1);
        d += m.getWeekCount(this.start);
      }
    }
    return _LunarWeek.fromYm(m.getYear(), m.getMonthWithLeap(), d, this.start);
  }
  getFirstDay() {
    const firstDay = LunarDay.fromYmd(this.year, this.month, 1);
    return firstDay.next(this.index * 7 - this.indexOf(firstDay.getWeek().getIndex() - this.start, 7));
  }
  getDays() {
    const l = [];
    const d = this.getFirstDay();
    l.push(d);
    for (let i = 1; i < 7; i++) {
      l.push(d.next(i));
    }
    return l;
  }
  equals(o) {
    return o && o.getFirstDay().equals(this.getFirstDay());
  }
};
var LunarDay = class _LunarDay extends DayUnit {
  static {
    __name(this, "LunarDay");
  }
  static NAMES = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
  constructor(year, month, day) {
    const y = _LunarDay.numeric(year, "lunar year");
    const m = _LunarDay.numeric(month, "lunar month");
    const d = _LunarDay.numeric(day, "lunar day");
    _LunarDay.validate(y, m, d);
    super(y, m, d);
  }
  static validate(year, month, day) {
    if (day < 1) {
      throw new Error(`illegal day ${day}`);
    }
    const m = LunarMonth.fromYm(year, month);
    if (day > m.getDayCount()) {
      throw new Error(`illegal day ${day} in ${m}`);
    }
  }
  static fromYmd(year, month, day) {
    return new _LunarDay(year, month, day);
  }
  getLunarMonth() {
    return LunarMonth.fromYm(this.year, this.month);
  }
  getName() {
    return _LunarDay.NAMES[this.day - 1];
  }
  toString() {
    return this.getLunarMonth().toString() + this.getName();
  }
  next(n) {
    return this.getSolarDay().next(n).getLunarDay();
  }
  isBefore(target) {
    return this.getCompareIndex() < target.getCompareIndex();
  }
  isAfter(target) {
    return this.getCompareIndex() > target.getCompareIndex();
  }
  getWeek() {
    return this.getSolarDay().getWeek();
  }
  /**
   * @deprecated
   */
  getYearSixtyCycle() {
    return this.getSixtyCycleDay().getYear();
  }
  /**
   * @deprecated
   */
  getMonthSixtyCycle() {
    return this.getSixtyCycleDay().getMonth();
  }
  getSixtyCycle() {
    return SixtyCycle.fromIndex(~~this.getLunarMonth().getFirstJulianDay().next(this.day - 12).getDay());
  }
  getDuty() {
    return this.getSixtyCycleDay().getDuty();
  }
  getTwelveStar() {
    return this.getSixtyCycleDay().getTwelveStar();
  }
  getNineStar() {
    return this.getSolarDay().getNineStar();
  }
  getJupiterDirection() {
    const index = this.getSixtyCycle().getIndex();
    return index % 12 < 6 ? Element.fromIndex(~~(index / 12)).getDirection() : this.getLunarMonth().getLunarYear().getJupiterDirection();
  }
  getFetusDay() {
    return FetusDay.fromLunarDay(this);
  }
  getPhaseDay() {
    const today = this.getSolarDay();
    const m = this.getLunarMonth().next(1);
    let p = Phase.fromIndex(m.getYear(), m.getMonthWithLeap(), 0);
    let d = p.getSolarDay();
    while (d.isAfter(today)) {
      p = p.next(-1);
      d = p.getSolarDay();
    }
    return new PhaseDay(p, today.subtract(d));
  }
  getPhase() {
    return this.getPhaseDay().getPhase();
  }
  getSolarDay() {
    return this.getLunarMonth().getFirstJulianDay().next(this.day - 1).getSolarDay();
  }
  getSixtyCycleDay() {
    return this.getSolarDay().getSixtyCycleDay();
  }
  getTwentyEightStar() {
    return TwentyEightStar.fromIndex([10, 18, 26, 6, 14, 22, 2][this.getSolarDay().getWeek().getIndex()]).next(-7 * this.getSixtyCycle().getEarthBranch().getIndex());
  }
  getFestival() {
    return LunarFestival.fromYmd(this.year, this.month, this.day);
  }
  getSixStar() {
    return SixStar.fromIndex((Math.abs(this.month) + this.day - 2) % 6);
  }
  getGods() {
    return this.getSixtyCycleDay().getGods();
  }
  getRecommends() {
    return this.getSixtyCycleDay().getRecommends();
  }
  getAvoids() {
    return this.getSixtyCycleDay().getAvoids();
  }
  getHours() {
    const l = [];
    l.push(LunarHour.fromYmdHms(this.year, this.month, this.day, 0, 0, 0));
    for (let i = 0; i < 24; i += 2) {
      l.push(LunarHour.fromYmdHms(this.year, this.month, this.day, i + 1, 0, 0));
    }
    return l;
  }
  getMinorRen() {
    return this.getLunarMonth().getMinorRen().next(this.day - 1);
  }
  getThreePillars() {
    return this.getSixtyCycleDay().getThreePillars();
  }
};
var SixtyCycleYear = class _SixtyCycleYear extends AbstractTyme {
  static {
    __name(this, "SixtyCycleYear");
  }
  year;
  constructor(year) {
    super();
    const y = _SixtyCycleYear.numeric(year, "sixty cycle year");
    _SixtyCycleYear.validateRange(y, -1, 9999, "sixty cycle year");
    this.year = y;
  }
  static fromYear(year) {
    return new _SixtyCycleYear(year);
  }
  getYear() {
    return this.year;
  }
  getName() {
    return `${this.getSixtyCycle().getName()}年`;
  }
  next(n) {
    return _SixtyCycleYear.fromYear(this.year + n);
  }
  getSixtyCycle() {
    return SixtyCycle.fromIndex(this.year - 4);
  }
  getTwenty() {
    return Twenty.fromIndex(Math.floor((this.year - 1864) / 20));
  }
  getNineStar() {
    return NineStar.fromIndex(63 + this.getTwenty().getSixty().getIndex() * 3 - this.getSixtyCycle().getIndex());
  }
  getJupiterDirection() {
    return Direction.fromIndex([0, 7, 7, 2, 3, 3, 8, 1, 1, 6, 0, 0][this.getSixtyCycle().getEarthBranch().getIndex()]);
  }
  getFirstMonth() {
    return new SixtyCycleMonth(this, SixtyCycle.fromIndex(this.year * 12 - 46));
  }
  getMonths() {
    const l = [];
    const m = this.getFirstMonth();
    l.push(m);
    for (let i = 1; i < 12; i++) {
      l.push(m.next(i));
    }
    return l;
  }
};
var SixtyCycleMonth = class _SixtyCycleMonth extends AbstractTyme {
  static {
    __name(this, "SixtyCycleMonth");
  }
  year;
  month;
  constructor(year, month) {
    super();
    this.year = year;
    this.month = month;
  }
  static fromIndex(year, index) {
    return SixtyCycleYear.fromYear(year).getFirstMonth().next(_SixtyCycleMonth.numeric(index, "index"));
  }
  getSixtyCycleYear() {
    return this.year;
  }
  getYear() {
    return this.year.getSixtyCycle();
  }
  getIndexInYear() {
    return this.month.getEarthBranch().next(-2).getIndex();
  }
  getName() {
    return this.month.getName() + "月";
  }
  toString() {
    return this.year.toString() + this.getName();
  }
  next(n) {
    return new _SixtyCycleMonth(SixtyCycleYear.fromYear(Math.floor((this.year.getYear() * 12 + this.getIndexInYear() + n) / 12)), this.month.next(n));
  }
  getFirstDay() {
    return SixtyCycleDay.fromSolarDay(SolarTerm.fromIndex(this.year.getYear(), 3 + this.getIndexInYear() * 2).getSolarDay());
  }
  getDays() {
    const l = [];
    let d = this.getFirstDay();
    while (d.getSixtyCycleMonth().equals(this)) {
      l.push(d);
      d = d.next(1);
    }
    return l;
  }
  getSixtyCycle() {
    return this.month;
  }
  getNineStar() {
    let index = this.getSixtyCycle().getEarthBranch().getIndex();
    if (index < 2) {
      index += 3;
    }
    return NineStar.fromIndex(27 - this.year.getSixtyCycle().getEarthBranch().getIndex() % 3 * 3 - index);
  }
  getJupiterDirection() {
    const sixtyCycle = this.getSixtyCycle();
    const n = [7, -1, 1, 3][sixtyCycle.getEarthBranch().next(-2).getIndex() % 4];
    return n === -1 ? sixtyCycle.getHeavenStem().getDirection() : Direction.fromIndex(n);
  }
};
var SixtyCycleDay = class _SixtyCycleDay extends AbstractTyme {
  static {
    __name(this, "SixtyCycleDay");
  }
  solarDay;
  month;
  day;
  constructor(solarDay, month, day) {
    super();
    this.solarDay = solarDay;
    this.month = month;
    this.day = day;
  }
  static fromSolarDay(solarDay) {
    const term = solarDay.getTerm();
    const index = term.getIndex();
    const offset = index < 3 ? index === 0 ? -2 : -1 : Math.floor((index - 3) / 2);
    const month = SixtyCycleYear.fromYear(term.getYear()).getFirstMonth().next(offset);
    return new _SixtyCycleDay(solarDay, month, SixtyCycle.fromIndex(solarDay.subtract(SolarDay.fromYmd(2e3, 1, 7))));
  }
  getSolarDay() {
    return this.solarDay;
  }
  getSixtyCycleMonth() {
    return this.month;
  }
  getYear() {
    return this.month.getYear();
  }
  getMonth() {
    return this.month.getSixtyCycle();
  }
  getSixtyCycle() {
    return this.day;
  }
  getName() {
    return this.day.getName() + "日";
  }
  toString() {
    return this.month.toString() + this.getName();
  }
  next(n) {
    return _SixtyCycleDay.fromSolarDay(this.solarDay.next(n));
  }
  getDuty() {
    return Duty.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() - this.getMonth().getEarthBranch().getIndex());
  }
  getTwelveStar() {
    return TwelveStar.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() + (8 - this.getMonth().getEarthBranch().getIndex() % 6) * 2);
  }
  getNineStar() {
    return this.solarDay.getNineStar();
  }
  getJupiterDirection() {
    const index = this.getSixtyCycle().getIndex();
    return index % 12 < 6 ? Element.fromIndex(~~(index / 12)).getDirection() : this.month.getSixtyCycleYear().getJupiterDirection();
  }
  getFetusDay() {
    return FetusDay.fromSixtyCycleDay(this);
  }
  getTwentyEightStar() {
    return TwentyEightStar.fromIndex([10, 18, 26, 6, 14, 22, 2][this.solarDay.getWeek().getIndex()]).next(-7 * this.day.getEarthBranch().getIndex());
  }
  getGods() {
    return God.getDayGods(this.getMonth(), this.day);
  }
  getRecommends() {
    return Taboo.getDayRecommends(this.getMonth(), this.day);
  }
  getAvoids() {
    return Taboo.getDayAvoids(this.getMonth(), this.day);
  }
  getHours() {
    const l = [];
    const d = this.solarDay.next(-1);
    let h = SixtyCycleHour.fromSolarTime(SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), 23, 0, 0));
    l.push(h);
    for (let i = 0; i < 11; i++) {
      h = h.next(7200);
      l.push(h);
    }
    return l;
  }
  getThreePillars() {
    return new ThreePillars(this.getYear(), this.getMonth(), this.getSixtyCycle());
  }
};
var SixtyCycleHour = class _SixtyCycleHour extends AbstractTyme {
  static {
    __name(this, "SixtyCycleHour");
  }
  solarTime;
  day;
  hour;
  constructor(solarTime) {
    super();
    const solarYear = solarTime.getYear();
    const springSolarTime = SolarTerm.fromIndex(solarYear, 3).getJulianDay().getSolarTime();
    const lunarHour = solarTime.getLunarHour();
    const lunarDay = lunarHour.getLunarDay();
    let lunarYear = lunarDay.getLunarMonth().getLunarYear();
    if (lunarYear.getYear() === solarYear) {
      if (solarTime.isBefore(springSolarTime)) {
        lunarYear = lunarYear.next(-1);
      }
    } else if (lunarYear.getYear() < solarYear) {
      if (!solarTime.isBefore(springSolarTime)) {
        lunarYear = lunarYear.next(1);
      }
    }
    const term = solarTime.getTerm();
    let index = term.getIndex() - 3;
    if (index < 0 && term.getJulianDay().getSolarTime().isAfter(SolarTerm.fromIndex(solarYear, 3).getJulianDay().getSolarTime())) {
      index += 24;
    }
    const d = lunarDay.getSixtyCycle();
    this.solarTime = solarTime;
    this.day = new SixtyCycleDay(solarTime.getSolarDay(), new SixtyCycleMonth(SixtyCycleYear.fromYear(lunarYear.getYear()), LunarMonth.fromYm(solarYear, 1).getSixtyCycle().next(~~Math.floor(index * 0.5))), solarTime.getHour() < 23 ? d : d.next(1));
    this.hour = lunarHour.getSixtyCycle();
  }
  static fromSolarTime(solarTime) {
    return new _SixtyCycleHour(solarTime);
  }
  getYear() {
    return this.day.getYear();
  }
  getMonth() {
    return this.day.getMonth();
  }
  getDay() {
    return this.day.getSixtyCycle();
  }
  getSixtyCycle() {
    return this.hour;
  }
  getSixtyCycleDay() {
    return this.day;
  }
  getSolarTime() {
    return this.solarTime;
  }
  getName() {
    return this.hour.getName() + "时";
  }
  toString() {
    return `${this.day}${this.getName()}`;
  }
  getIndexInDay() {
    const h = this.solarTime.getHour();
    return h === 23 ? 0 : ~~((h + 1) / 2);
  }
  next(n) {
    return _SixtyCycleHour.fromSolarTime(this.solarTime.next(n));
  }
  getTwelveStar() {
    return TwelveStar.fromIndex(this.hour.getEarthBranch().getIndex() + (8 - this.getDay().getEarthBranch().getIndex() % 6) * 2);
  }
  getNineStar() {
    const solar = this.solarTime.getSolarDay();
    const dongZhi = SolarTerm.fromIndex(solar.getYear(), 0);
    const earthBranchIndex = this.getIndexInDay() % 12;
    let index = [8, 5, 2][this.getDay().getEarthBranch().getIndex() % 3];
    if (!solar.isBefore(dongZhi.getJulianDay().getSolarDay()) && solar.isBefore(dongZhi.next(12).getJulianDay().getSolarDay())) {
      index = 8 + earthBranchIndex - index;
    } else {
      index -= earthBranchIndex;
    }
    return NineStar.fromIndex(index);
  }
  getEightChar() {
    return new EightChar(this.getYear(), this.getMonth(), this.getDay(), this.hour);
  }
  getRecommends() {
    return Taboo.getHourRecommends(this.getDay(), this.hour);
  }
  getAvoids() {
    return Taboo.getHourAvoids(this.getDay(), this.hour);
  }
};
var ThreePillars = class extends AbstractCulture {
  static {
    __name(this, "ThreePillars");
  }
  year;
  month;
  day;
  constructor(year, month, day) {
    super();
    this.year = year instanceof SixtyCycle ? year : SixtyCycle.fromName(year);
    this.month = month instanceof SixtyCycle ? month : SixtyCycle.fromName(month);
    this.day = day instanceof SixtyCycle ? day : SixtyCycle.fromName(day);
  }
  getYear() {
    return this.year;
  }
  getMonth() {
    return this.month;
  }
  getDay() {
    return this.day;
  }
  getName() {
    return `${this.year} ${this.month} ${this.day}`;
  }
  getSolarDays(startYear, endYear) {
    const l = [];
    let m = this.month.getEarthBranch().next(-2).getIndex();
    if (!HeavenStem.fromIndex((this.year.getHeavenStem().getIndex() + 1) * 2 + m).equals(this.month.getHeavenStem())) {
      return l;
    }
    let y = this.year.next(-57).getIndex() + 1;
    m *= 2;
    const baseYear = startYear - 1;
    if (baseYear > y) {
      y += 60 * ~~Math.ceil((baseYear - y) / 60);
    }
    while (y <= endYear) {
      let term = SolarTerm.fromIndex(y, 3);
      if (m > 0) {
        term = term.next(m);
      }
      let solarDay = term.getSolarDay();
      if (solarDay.getYear() >= startYear) {
        const d = this.day.next(-solarDay.getLunarDay().getSixtyCycle().getIndex()).getIndex();
        if (d > 0) {
          solarDay = solarDay.next(d);
        }
        if (solarDay.getSixtyCycleDay().getThreePillars().equals(this)) {
          l.push(solarDay);
        }
      }
      y += 60;
    }
    return l;
  }
};
var DefaultEightCharProvider = class {
  static {
    __name(this, "DefaultEightCharProvider");
  }
  getEightChar(hour) {
    return hour.getSixtyCycleHour().getEightChar();
  }
};
var LunarHour = class _LunarHour extends SecondUnit {
  static {
    __name(this, "LunarHour");
  }
  static provider = new DefaultEightCharProvider();
  constructor(year, month, day, hour, minute, second) {
    const y = _LunarHour.numeric(year, "lunar year");
    const m = _LunarHour.numeric(month, "lunar month");
    const d = _LunarHour.numeric(day, "lunar day");
    const h = _LunarHour.numeric(hour, "hour");
    const n = _LunarHour.numeric(minute, "minute");
    const s = _LunarHour.numeric(second, "second");
    _LunarHour.validate(y, m, d, h, n, s);
    super(y, m, d, h, n, s);
  }
  static validate(year, month, day, hour, minute, second) {
    SecondUnit.validate(year, month, day, hour, minute, second);
    LunarDay.validate(year, month, day);
  }
  static fromYmdHms(year, month, day, hour, minute, second) {
    return new _LunarHour(year, month, day, hour, minute, second);
  }
  getLunarDay() {
    return LunarDay.fromYmd(this.year, this.month, this.day);
  }
  getName() {
    return EarthBranch.fromIndex(this.getIndexInDay()).getName() + "时";
  }
  toString() {
    return `${this.getLunarDay()}${this.getSixtyCycle().getName()}时`;
  }
  getIndexInDay() {
    return ~~((this.hour + 1) / 2);
  }
  next(n) {
    if (n === 0) {
      return _LunarHour.fromYmdHms(this.year, this.month, this.day, this.hour, this.minute, this.second);
    }
    const h = this.hour + n * 2;
    const d = this.getLunarDay().next(Math.floor(h / 24));
    return _LunarHour.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), this.indexOf(h, 24), this.minute, this.second);
  }
  isBefore(target) {
    return this.getCompareIndex() < target.getCompareIndex();
  }
  isAfter(target) {
    return this.getCompareIndex() > target.getCompareIndex();
  }
  /**
   * @deprecated
   */
  getYearSixtyCycle() {
    return this.getSixtyCycleHour().getYear();
  }
  /**
   * @deprecated
   */
  getMonthSixtyCycle() {
    return this.getSixtyCycleHour().getMonth();
  }
  /**
   * @deprecated
   */
  getDaySixtyCycle() {
    return this.getSixtyCycleHour().getDay();
  }
  getSixtyCycle() {
    let e = this.getIndexInDay();
    let h = this.getLunarDay().getSixtyCycle().getHeavenStem();
    if (this.hour >= 23) {
      h = h.next(1);
      e = 0;
    }
    return SixtyCycle.fromIndex(h.getIndex() * 12 + e);
  }
  getTwelveStar() {
    return TwelveStar.fromIndex(this.getSixtyCycle().getEarthBranch().getIndex() + (8 - this.getSixtyCycleHour().getDay().getEarthBranch().getIndex() % 6) * 2);
  }
  getNineStar() {
    const d = this.getLunarDay();
    const solar = d.getSolarDay();
    const dongZhi = SolarTerm.fromIndex(solar.getYear(), 0);
    const earthBranchIndex = this.getIndexInDay() % 12;
    let index = [8, 5, 2][d.getSixtyCycle().getEarthBranch().getIndex() % 3];
    if (!solar.isBefore(dongZhi.getJulianDay().getSolarDay()) && solar.isBefore(dongZhi.next(12).getJulianDay().getSolarDay())) {
      index = 8 + earthBranchIndex - index;
    } else {
      index -= earthBranchIndex;
    }
    return NineStar.fromIndex(index);
  }
  getSolarTime() {
    const d = this.getLunarDay().getSolarDay();
    return SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), this.hour, this.minute, this.second);
  }
  getSixtyCycleHour() {
    return this.getSolarTime().getSixtyCycleHour();
  }
  getEightChar() {
    return _LunarHour.provider.getEightChar(this);
  }
  getRecommends() {
    return Taboo.getHourRecommends(this.getSixtyCycleHour().getDay(), this.getSixtyCycle());
  }
  getAvoids() {
    return Taboo.getHourAvoids(this.getSixtyCycleHour().getDay(), this.getSixtyCycle());
  }
  getMinorRen() {
    return this.getLunarDay().getMinorRen().next(this.getIndexInDay());
  }
};
var JulianDay = class _JulianDay extends AbstractTyme {
  static {
    __name(this, "JulianDay");
  }
  static J2000 = 2451545;
  day;
  constructor(day) {
    super();
    this.day = _JulianDay.numeric(day, "julian day");
  }
  static fromJulianDay(day) {
    return new _JulianDay(day);
  }
  static fromYmdHms(year, month, day, hour, minute, second) {
    let y = _JulianDay.numeric(year, "year");
    let m = _JulianDay.numeric(month, "month");
    const h = _JulianDay.numeric(hour, "hour");
    const i = _JulianDay.numeric(minute, "minute");
    const s = _JulianDay.numeric(second, "second");
    const d = _JulianDay.numeric(day, "day") + ((s / 60 + i) / 60 + h) / 24;
    let n = 0;
    const g = y * 372 + m * 31 + ~~d >= 588829;
    if (m <= 2) {
      m += 12;
      y--;
    }
    if (g) {
      n = ~~(y * 0.01);
      n = 2 - n + ~~(n * 0.25);
    }
    return _JulianDay.fromJulianDay(~~(365.25 * (y + 4716)) + ~~(30.6001 * (m + 1)) + d + n - 1524.5);
  }
  getDay() {
    return this.day;
  }
  getName() {
    return `${this.day}`;
  }
  next(n) {
    return _JulianDay.fromJulianDay(this.day + n);
  }
  getSolarDay() {
    return this.getSolarTime().getSolarDay();
  }
  getSolarTime() {
    let d = ~~(this.day + 0.5);
    let f = this.day + 0.5 - d;
    if (d >= 2299161) {
      const c = ~~((d - 186721625e-2) / 36524.25);
      d += 1 + c - ~~(c * 0.25);
    }
    d += 1524;
    let y = ~~((d - 122.1) / 365.25);
    d -= ~~(365.25 * y);
    let m = ~~(d / 30.601);
    d -= ~~(30.601 * m);
    if (m > 13) {
      m -= 12;
    } else {
      y -= 1;
    }
    m -= 1;
    y -= 4715;
    f *= 24;
    const hour = ~~f;
    f -= hour;
    f *= 60;
    const minute = ~~f;
    f -= minute;
    f *= 60;
    const second = Math.round(f);
    return second < 60 ? SolarTime.fromYmdHms(y, m, d, hour, minute, second) : SolarTime.fromYmdHms(y, m, d, hour, minute, second - 60).next(60);
  }
  getWeek() {
    return Week.fromIndex(~~(this.day + 0.5) + 7000001);
  }
  subtract(target) {
    return this.day - target.getDay();
  }
};
var ShouXingUtil = class _ShouXingUtil2 {
  static {
    __name(this, "ShouXingUtil");
  }
  static PI_2 = 2 * Math.PI;
  static ONE_THIRD = 1 / 3;
  static SECOND_PER_DAY = 86400;
  static SECOND_PER_RAD = 648e3 / Math.PI;
  static NUT_B = [
    2.1824,
    -33.75705,
    36e-6,
    -1720,
    920,
    3.5069,
    1256.66393,
    11e-6,
    -132,
    57,
    1.3375,
    16799.4182,
    -51e-6,
    -23,
    10,
    4.3649,
    -67.5141,
    72e-6,
    21,
    -9,
    0.04,
    -628.302,
    0,
    -14,
    0,
    2.36,
    8328.691,
    0,
    7,
    0,
    3.46,
    1884.966,
    0,
    -5,
    2,
    5.44,
    16833.175,
    0,
    -4,
    2,
    3.69,
    25128.11,
    0,
    -3,
    0,
    3.55,
    628.362,
    0,
    2,
    0
  ];
  static DT_AT = [
    -4e3,
    108371.7,
    -13036.8,
    392,
    0,
    -500,
    17201,
    -627.82,
    16.17,
    -0.3413,
    -150,
    12200.6,
    -346.41,
    5.403,
    -0.1593,
    150,
    9113.8,
    -328.13,
    -1.647,
    0.0377,
    500,
    5707.5,
    -391.41,
    0.915,
    0.3145,
    900,
    2203.4,
    -283.45,
    13.034,
    -0.1778,
    1300,
    490.1,
    -57.35,
    2.085,
    -72e-4,
    1600,
    120,
    -9.81,
    -1.532,
    0.1403,
    1700,
    10.2,
    -0.91,
    0.51,
    -0.037,
    1800,
    13.4,
    -0.72,
    0.202,
    -0.0193,
    1830,
    7.8,
    -1.81,
    0.416,
    -0.0247,
    1860,
    8.3,
    -0.13,
    -0.406,
    0.0292,
    1880,
    -5.4,
    0.32,
    -0.183,
    0.0173,
    1900,
    -2.3,
    2.06,
    0.169,
    -0.0135,
    1920,
    21.2,
    1.69,
    -0.304,
    0.0167,
    1940,
    24.2,
    1.22,
    -0.064,
    31e-4,
    1960,
    33.2,
    0.51,
    0.231,
    -0.0109,
    1980,
    51,
    1.29,
    -0.026,
    32e-4,
    2e3,
    63.87,
    0.1,
    0,
    0,
    2005,
    64.7,
    0.21,
    0,
    0,
    2012,
    66.8,
    0.22,
    0,
    0,
    // 2018, 69.0, 0.36, 0, 0,
    // 使用skyfeild的DE440s△T预测数据拟合
    2016,
    68.1024,
    0.5456,
    -0.0542,
    -1172e-6,
    2020,
    69.3612,
    0.0422,
    -0.0502,
    6216e-6,
    2024,
    69.1752,
    -0.0335,
    -48e-4,
    811e-6,
    2028,
    69.0206,
    -0.0275,
    55e-4,
    -14e-6,
    2032,
    68.9981,
    0.0163,
    54e-4,
    6e-6,
    2036,
    69.1498,
    0.0599,
    53e-4,
    26e-6,
    2040,
    69.4751,
    0.1035,
    51e-4,
    46e-6,
    2044,
    69.9737,
    0.1469,
    5e-3,
    66e-6,
    2048,
    70.6451,
    0.1903,
    49e-4,
    85e-6,
    2050,
    71.0457
  ];
  static XL0 = [
    1e10,
    20,
    578,
    920,
    1100,
    1124,
    1136,
    1148,
    1217,
    1226,
    1229,
    1229,
    1229,
    1229,
    1937,
    2363,
    2618,
    2633,
    2660,
    2666,
    17534704567,
    0,
    0,
    334165646,
    4.669256804,
    6283.075849991,
    3489428,
    4.6261024,
    12566.1517,
    349706,
    2.744118,
    5753.384885,
    341757,
    2.828866,
    3.523118,
    313590,
    3.62767,
    77713.771468,
    267622,
    4.418084,
    7860.419392,
    234269,
    6.135162,
    3930.209696,
    132429,
    0.742464,
    11506.76977,
    127317,
    2.037097,
    529.690965,
    119917,
    1.109629,
    1577.343542,
    99025,
    5.23268,
    5884.92685,
    90186,
    2.04505,
    26.29832,
    85722,
    3.50849,
    398.149,
    77979,
    1.17883,
    5223.69392,
    75314,
    2.53339,
    5507.55324,
    50526,
    4.58293,
    18849.22755,
    49238,
    4.20507,
    775.52261,
    35666,
    2.91954,
    0.06731,
    31709,
    5.84902,
    11790.62909,
    28413,
    1.89869,
    796.29801,
    27104,
    0.31489,
    10977.0788,
    24281,
    0.34481,
    5486.77784,
    20616,
    4.80647,
    2544.31442,
    20539,
    1.86948,
    5573.1428,
    20226,
    2.45768,
    6069.77675,
    15552,
    0.83306,
    213.2991,
    13221,
    3.41118,
    2942.46342,
    12618,
    1.08303,
    20.7754,
    11513,
    0.64545,
    0.98032,
    10285,
    0.636,
    4694.00295,
    10190,
    0.97569,
    15720.83878,
    10172,
    4.2668,
    7.11355,
    9921,
    6.2099,
    2146.1654,
    9761,
    0.681,
    155.4204,
    8580,
    5.9832,
    161000.6857,
    8513,
    1.2987,
    6275.9623,
    8471,
    3.6708,
    71430.6956,
    7964,
    1.8079,
    17260.1547,
    7876,
    3.037,
    12036.4607,
    7465,
    1.7551,
    5088.6288,
    7387,
    3.5032,
    3154.6871,
    7355,
    4.6793,
    801.8209,
    6963,
    0.833,
    9437.7629,
    6245,
    3.9776,
    8827.3903,
    6115,
    1.8184,
    7084.8968,
    5696,
    2.7843,
    6286.599,
    5612,
    4.3869,
    14143.4952,
    5558,
    3.4701,
    6279.5527,
    5199,
    0.1891,
    12139.5535,
    5161,
    1.3328,
    1748.0164,
    5115,
    0.2831,
    5856.4777,
    4900,
    0.4874,
    1194.447,
    4104,
    5.3682,
    8429.2413,
    4094,
    2.3985,
    19651.0485,
    3920,
    6.1683,
    10447.3878,
    3677,
    6.0413,
    10213.2855,
    3660,
    2.5696,
    1059.3819,
    3595,
    1.7088,
    2352.8662,
    3557,
    1.776,
    6812.7668,
    3329,
    0.5931,
    17789.8456,
    3041,
    0.4429,
    83996.8473,
    3005,
    2.7398,
    1349.8674,
    2535,
    3.1647,
    4690.4798,
    2474,
    0.2148,
    3.5904,
    2366,
    0.4847,
    8031.0923,
    2357,
    2.0653,
    3340.6124,
    2282,
    5.222,
    4705.7323,
    2189,
    5.5559,
    553.5694,
    2142,
    1.4256,
    16730.4637,
    2109,
    4.1483,
    951.7184,
    2030,
    0.3713,
    283.8593,
    1992,
    5.2221,
    12168.0027,
    1986,
    5.7747,
    6309.3742,
    1912,
    3.8222,
    23581.2582,
    1889,
    5.3863,
    149854.4001,
    1790,
    2.2149,
    13367.9726,
    1748,
    4.5605,
    135.0651,
    1622,
    5.9884,
    11769.8537,
    1508,
    4.1957,
    6256.7775,
    1442,
    4.1932,
    242.7286,
    1435,
    3.7236,
    38.0277,
    1397,
    4.4014,
    6681.2249,
    1362,
    1.8893,
    7632.9433,
    1250,
    1.1305,
    5.5229,
    1205,
    2.6223,
    955.5997,
    1200,
    1.0035,
    632.7837,
    1129,
    0.1774,
    4164.312,
    1083,
    0.3273,
    103.0928,
    1052,
    0.9387,
    11926.2544,
    1050,
    5.3591,
    1592.596,
    1033,
    6.1998,
    6438.4962,
    1001,
    6.0291,
    5746.2713,
    980,
    0.999,
    11371.705,
    980,
    5.244,
    27511.468,
    938,
    2.624,
    5760.498,
    923,
    0.483,
    522.577,
    922,
    4.571,
    4292.331,
    905,
    5.337,
    6386.169,
    862,
    4.165,
    7058.598,
    841,
    3.299,
    7234.794,
    836,
    4.539,
    25132.303,
    813,
    6.112,
    4732.031,
    812,
    6.271,
    426.598,
    801,
    5.821,
    28.449,
    787,
    0.996,
    5643.179,
    776,
    2.957,
    23013.54,
    769,
    3.121,
    7238.676,
    758,
    3.974,
    11499.656,
    735,
    4.386,
    316.392,
    731,
    0.607,
    11513.883,
    719,
    3.998,
    74.782,
    706,
    0.323,
    263.084,
    676,
    5.911,
    90955.552,
    663,
    3.665,
    17298.182,
    653,
    5.791,
    18073.705,
    630,
    4.717,
    6836.645,
    615,
    1.458,
    233141.314,
    612,
    1.075,
    19804.827,
    596,
    3.321,
    6283.009,
    596,
    2.876,
    6283.143,
    555,
    2.452,
    12352.853,
    541,
    5.392,
    419.485,
    531,
    0.382,
    31441.678,
    519,
    4.065,
    6208.294,
    513,
    2.361,
    10973.556,
    494,
    5.737,
    9917.697,
    450,
    3.272,
    11015.106,
    449,
    3.653,
    206.186,
    447,
    2.064,
    7079.374,
    435,
    4.423,
    5216.58,
    421,
    1.906,
    245.832,
    413,
    0.921,
    3738.761,
    402,
    0.84,
    20.355,
    387,
    1.826,
    11856.219,
    379,
    2.344,
    3.881,
    374,
    2.954,
    3128.389,
    370,
    5.031,
    536.805,
    365,
    1.018,
    16200.773,
    365,
    1.083,
    88860.057,
    352,
    5.978,
    3894.182,
    352,
    2.056,
    244287.6,
    351,
    3.713,
    6290.189,
    340,
    1.106,
    14712.317,
    339,
    0.978,
    8635.942,
    339,
    3.202,
    5120.601,
    333,
    0.837,
    6496.375,
    325,
    3.479,
    6133.513,
    316,
    5.089,
    21228.392,
    316,
    1.328,
    10873.986,
    309,
    3.646,
    10.637,
    303,
    1.802,
    35371.887,
    296,
    3.397,
    9225.539,
    288,
    6.026,
    154717.61,
    281,
    2.585,
    14314.168,
    262,
    3.856,
    266.607,
    262,
    2.579,
    22483.849,
    257,
    1.561,
    23543.231,
    255,
    3.949,
    1990.745,
    251,
    3.744,
    10575.407,
    240,
    1.161,
    10984.192,
    238,
    0.106,
    7.046,
    236,
    4.272,
    6040.347,
    234,
    3.577,
    10969.965,
    211,
    3.714,
    65147.62,
    210,
    0.754,
    13521.751,
    207,
    4.228,
    5650.292,
    202,
    0.814,
    170.673,
    201,
    4.629,
    6037.244,
    200,
    0.381,
    6172.87,
    199,
    3.933,
    6206.81,
    199,
    5.197,
    6262.3,
    197,
    1.046,
    18209.33,
    195,
    1.07,
    5230.807,
    195,
    4.869,
    36.028,
    194,
    4.313,
    6244.943,
    192,
    1.229,
    709.933,
    192,
    5.595,
    6282.096,
    192,
    0.602,
    6284.056,
    189,
    3.744,
    23.878,
    188,
    1.904,
    15.252,
    188,
    0.867,
    22003.915,
    182,
    3.681,
    15110.466,
    181,
    0.491,
    1.484,
    179,
    3.222,
    39302.097,
    179,
    1.259,
    12559.038,
    62833196674749,
    0,
    0,
    20605886,
    2.67823456,
    6283.07584999,
    430343,
    2.635127,
    12566.1517,
    42526,
    1.59047,
    3.52312,
    11926,
    5.79557,
    26.29832,
    10898,
    2.96618,
    1577.34354,
    9348,
    2.5921,
    18849.2275,
    7212,
    1.1385,
    529.691,
    6777,
    1.8747,
    398.149,
    6733,
    4.4092,
    5507.5532,
    5903,
    2.888,
    5223.6939,
    5598,
    2.1747,
    155.4204,
    4541,
    0.398,
    796.298,
    3637,
    0.4662,
    775.5226,
    2896,
    2.6471,
    7.1135,
    2084,
    5.3414,
    0.9803,
    1910,
    1.8463,
    5486.7778,
    1851,
    4.9686,
    213.2991,
    1729,
    2.9912,
    6275.9623,
    1623,
    0.0322,
    2544.3144,
    1583,
    1.4305,
    2146.1654,
    1462,
    1.2053,
    10977.0788,
    1246,
    2.8343,
    1748.0164,
    1188,
    3.258,
    5088.6288,
    1181,
    5.2738,
    1194.447,
    1151,
    2.075,
    4694.003,
    1064,
    0.7661,
    553.5694,
    997,
    1.303,
    6286.599,
    972,
    4.239,
    1349.867,
    945,
    2.7,
    242.729,
    858,
    5.645,
    951.718,
    758,
    5.301,
    2352.866,
    639,
    2.65,
    9437.763,
    610,
    4.666,
    4690.48,
    583,
    1.766,
    1059.382,
    531,
    0.909,
    3154.687,
    522,
    5.661,
    71430.696,
    520,
    1.854,
    801.821,
    504,
    1.425,
    6438.496,
    433,
    0.241,
    6812.767,
    426,
    0.774,
    10447.388,
    413,
    5.24,
    7084.897,
    374,
    2.001,
    8031.092,
    356,
    2.429,
    14143.495,
    350,
    4.8,
    6279.553,
    337,
    0.888,
    12036.461,
    337,
    3.862,
    1592.596,
    325,
    3.4,
    7632.943,
    322,
    0.616,
    8429.241,
    318,
    3.188,
    4705.732,
    297,
    6.07,
    4292.331,
    295,
    1.431,
    5746.271,
    290,
    2.325,
    20.355,
    275,
    0.935,
    5760.498,
    270,
    4.804,
    7234.794,
    253,
    6.223,
    6836.645,
    228,
    5.003,
    17789.846,
    225,
    5.672,
    11499.656,
    215,
    5.202,
    11513.883,
    208,
    3.955,
    10213.286,
    208,
    2.268,
    522.577,
    206,
    2.224,
    5856.478,
    206,
    2.55,
    25132.303,
    203,
    0.91,
    6256.778,
    189,
    0.532,
    3340.612,
    188,
    4.735,
    83996.847,
    179,
    1.474,
    4164.312,
    178,
    3.025,
    5.523,
    177,
    3.026,
    5753.385,
    159,
    4.637,
    3.286,
    157,
    6.124,
    5216.58,
    155,
    3.077,
    6681.225,
    154,
    4.2,
    13367.973,
    143,
    1.191,
    3894.182,
    138,
    3.093,
    135.065,
    136,
    4.245,
    426.598,
    134,
    5.765,
    6040.347,
    128,
    3.085,
    5643.179,
    127,
    2.092,
    6290.189,
    125,
    3.077,
    11926.254,
    125,
    3.445,
    536.805,
    114,
    3.244,
    12168.003,
    112,
    2.318,
    16730.464,
    111,
    3.901,
    11506.77,
    111,
    5.32,
    23.878,
    105,
    3.75,
    7860.419,
    103,
    2.447,
    1990.745,
    96,
    0.82,
    3.88,
    96,
    4.08,
    6127.66,
    91,
    5.42,
    206.19,
    91,
    0.42,
    7079.37,
    88,
    5.17,
    11790.63,
    81,
    0.34,
    9917.7,
    80,
    3.89,
    10973.56,
    78,
    2.4,
    1589.07,
    78,
    2.58,
    11371.7,
    77,
    3.98,
    955.6,
    77,
    3.36,
    36.03,
    76,
    1.3,
    103.09,
    75,
    5.18,
    10969.97,
    75,
    4.96,
    6496.37,
    73,
    5.21,
    38.03,
    72,
    2.65,
    6309.37,
    70,
    5.61,
    3738.76,
    69,
    2.6,
    3496.03,
    69,
    0.39,
    15.25,
    69,
    2.78,
    20.78,
    65,
    1.13,
    7058.6,
    64,
    4.28,
    28.45,
    61,
    5.63,
    10984.19,
    60,
    0.73,
    419.48,
    60,
    5.28,
    10575.41,
    58,
    5.55,
    17298.18,
    58,
    3.19,
    4732.03,
    5291887,
    0,
    0,
    871984,
    1.072097,
    6283.07585,
    30913,
    0.86729,
    12566.1517,
    2734,
    0.053,
    3.5231,
    1633,
    5.1883,
    26.2983,
    1575,
    3.6846,
    155.4204,
    954,
    0.757,
    18849.228,
    894,
    2.057,
    77713.771,
    695,
    0.827,
    775.523,
    506,
    4.663,
    1577.344,
    406,
    1.031,
    7.114,
    381,
    3.441,
    5573.143,
    346,
    5.141,
    796.298,
    317,
    6.053,
    5507.553,
    302,
    1.192,
    242.729,
    289,
    6.117,
    529.691,
    271,
    0.306,
    398.149,
    254,
    2.28,
    553.569,
    237,
    4.381,
    5223.694,
    208,
    3.754,
    0.98,
    168,
    0.902,
    951.718,
    153,
    5.759,
    1349.867,
    145,
    4.364,
    1748.016,
    134,
    3.721,
    1194.447,
    125,
    2.948,
    6438.496,
    122,
    2.973,
    2146.165,
    110,
    1.271,
    161000.686,
    104,
    0.604,
    3154.687,
    100,
    5.986,
    6286.599,
    92,
    4.8,
    5088.63,
    89,
    5.23,
    7084.9,
    83,
    3.31,
    213.3,
    76,
    3.42,
    5486.78,
    71,
    6.19,
    4690.48,
    68,
    3.43,
    4694,
    65,
    1.6,
    2544.31,
    64,
    1.98,
    801.82,
    61,
    2.48,
    10977.08,
    50,
    1.44,
    6836.65,
    49,
    2.34,
    1592.6,
    46,
    1.31,
    4292.33,
    46,
    3.81,
    149854.4,
    43,
    0.04,
    7234.79,
    40,
    4.94,
    7632.94,
    39,
    1.57,
    71430.7,
    38,
    3.17,
    6309.37,
    35,
    0.99,
    6040.35,
    35,
    0.67,
    1059.38,
    31,
    3.18,
    2352.87,
    31,
    3.55,
    8031.09,
    30,
    1.92,
    10447.39,
    30,
    2.52,
    6127.66,
    28,
    4.42,
    9437.76,
    28,
    2.71,
    3894.18,
    27,
    0.67,
    25132.3,
    26,
    5.27,
    6812.77,
    25,
    0.55,
    6279.55,
    23,
    1.38,
    4705.73,
    22,
    0.64,
    6256.78,
    20,
    6.07,
    640.88,
    28923,
    5.84384,
    6283.07585,
    3496,
    0,
    0,
    1682,
    5.4877,
    12566.1517,
    296,
    5.196,
    155.42,
    129,
    4.722,
    3.523,
    71,
    5.3,
    18849.23,
    64,
    5.97,
    242.73,
    40,
    3.79,
    553.57,
    11408,
    3.14159,
    0,
    772,
    4.134,
    6283.076,
    77,
    3.84,
    12566.15,
    42,
    0.42,
    155.42,
    88,
    3.14,
    0,
    17,
    2.77,
    6283.08,
    5,
    2.01,
    155.42,
    3,
    2.21,
    12566.15,
    27962,
    3.1987,
    84334.66158,
    10164,
    5.42249,
    5507.55324,
    8045,
    3.8801,
    5223.6939,
    4381,
    3.7044,
    2352.8662,
    3193,
    4.0003,
    1577.3435,
    2272,
    3.9847,
    1047.7473,
    1814,
    4.9837,
    6283.0758,
    1639,
    3.5646,
    5856.4777,
    1444,
    3.7028,
    9437.7629,
    1430,
    3.4112,
    10213.2855,
    1125,
    4.8282,
    14143.4952,
    1090,
    2.0857,
    6812.7668,
    1037,
    4.0566,
    71092.8814,
    971,
    3.473,
    4694.003,
    915,
    1.142,
    6620.89,
    878,
    4.44,
    5753.385,
    837,
    4.993,
    7084.897,
    770,
    5.554,
    167621.576,
    719,
    3.602,
    529.691,
    692,
    4.326,
    6275.962,
    558,
    4.41,
    7860.419,
    529,
    2.484,
    4705.732,
    521,
    6.25,
    18073.705,
    903,
    3.897,
    5507.553,
    618,
    1.73,
    5223.694,
    380,
    5.244,
    2352.866,
    166,
    1.627,
    84334.662,
    10001398880,
    0,
    0,
    167069963,
    3.098463508,
    6283.075849991,
    1395602,
    3.0552461,
    12566.1517,
    308372,
    5.198467,
    77713.771468,
    162846,
    1.173877,
    5753.384885,
    157557,
    2.846852,
    7860.419392,
    92480,
    5.45292,
    11506.76977,
    54244,
    4.56409,
    3930.2097,
    47211,
    3.661,
    5884.92685,
    34598,
    0.96369,
    5507.55324,
    32878,
    5.89984,
    5223.69392,
    30678,
    0.29867,
    5573.1428,
    24319,
    4.2735,
    11790.62909,
    21183,
    5.84715,
    1577.34354,
    18575,
    5.02194,
    10977.0788,
    17484,
    3.01194,
    18849.22755,
    10984,
    5.05511,
    5486.77784,
    9832,
    0.8868,
    6069.7768,
    8650,
    5.6896,
    15720.8388,
    8583,
    1.2708,
    161000.6857,
    6490,
    0.2725,
    17260.1547,
    6292,
    0.9218,
    529.691,
    5706,
    2.0137,
    83996.8473,
    5574,
    5.2416,
    71430.6956,
    4938,
    3.245,
    2544.3144,
    4696,
    2.5781,
    775.5226,
    4466,
    5.5372,
    9437.7629,
    4252,
    6.0111,
    6275.9623,
    3897,
    5.3607,
    4694.003,
    3825,
    2.3926,
    8827.3903,
    3749,
    0.8295,
    19651.0485,
    3696,
    4.9011,
    12139.5535,
    3566,
    1.6747,
    12036.4607,
    3454,
    1.8427,
    2942.4634,
    3319,
    0.2437,
    7084.8968,
    3192,
    0.1837,
    5088.6288,
    3185,
    1.7778,
    398.149,
    2846,
    1.2134,
    6286.599,
    2779,
    1.8993,
    6279.5527,
    2628,
    4.589,
    10447.3878,
    2460,
    3.7866,
    8429.2413,
    2393,
    4.996,
    5856.4777,
    2359,
    0.2687,
    796.298,
    2329,
    2.8078,
    14143.4952,
    2210,
    1.95,
    3154.6871,
    2035,
    4.6527,
    2146.1654,
    1951,
    5.3823,
    2352.8662,
    1883,
    0.6731,
    149854.4001,
    1833,
    2.2535,
    23581.2582,
    1796,
    0.1987,
    6812.7668,
    1731,
    6.152,
    16730.4637,
    1717,
    4.4332,
    10213.2855,
    1619,
    5.2316,
    17789.8456,
    1381,
    5.1896,
    8031.0923,
    1364,
    3.6852,
    4705.7323,
    1314,
    0.6529,
    13367.9726,
    1041,
    4.3329,
    11769.8537,
    1017,
    1.5939,
    4690.4798,
    998,
    4.201,
    6309.374,
    966,
    3.676,
    27511.468,
    874,
    6.064,
    1748.016,
    779,
    3.674,
    12168.003,
    771,
    0.312,
    7632.943,
    756,
    2.626,
    6256.778,
    746,
    5.648,
    11926.254,
    693,
    2.924,
    6681.225,
    680,
    1.423,
    23013.54,
    674,
    0.563,
    3340.612,
    663,
    5.661,
    11371.705,
    659,
    3.136,
    801.821,
    648,
    2.65,
    19804.827,
    615,
    3.029,
    233141.314,
    612,
    5.134,
    1194.447,
    563,
    4.341,
    90955.552,
    552,
    2.091,
    17298.182,
    534,
    5.1,
    31441.678,
    531,
    2.407,
    11499.656,
    523,
    4.624,
    6438.496,
    513,
    5.324,
    11513.883,
    477,
    0.256,
    11856.219,
    461,
    1.722,
    7234.794,
    458,
    3.766,
    6386.169,
    458,
    4.466,
    5746.271,
    423,
    1.055,
    5760.498,
    422,
    1.557,
    7238.676,
    415,
    2.599,
    7058.598,
    401,
    3.03,
    1059.382,
    397,
    1.201,
    1349.867,
    379,
    4.907,
    4164.312,
    360,
    5.707,
    5643.179,
    352,
    3.626,
    244287.6,
    348,
    0.761,
    10973.556,
    342,
    3.001,
    4292.331,
    336,
    4.546,
    4732.031,
    334,
    3.138,
    6836.645,
    324,
    4.164,
    9917.697,
    316,
    1.691,
    11015.106,
    307,
    0.238,
    35371.887,
    298,
    1.306,
    6283.143,
    298,
    1.75,
    6283.009,
    293,
    5.738,
    16200.773,
    286,
    5.928,
    14712.317,
    281,
    3.515,
    21228.392,
    280,
    5.663,
    8635.942,
    277,
    0.513,
    26.298,
    268,
    4.207,
    18073.705,
    266,
    0.9,
    12352.853,
    260,
    2.962,
    25132.303,
    255,
    2.477,
    6208.294,
    242,
    2.8,
    709.933,
    231,
    1.054,
    22483.849,
    229,
    1.07,
    14314.168,
    216,
    1.314,
    154717.61,
    215,
    6.038,
    10873.986,
    200,
    0.561,
    7079.374,
    198,
    2.614,
    951.718,
    197,
    4.369,
    167283.762,
    186,
    2.861,
    5216.58,
    183,
    1.66,
    39302.097,
    183,
    5.912,
    3738.761,
    175,
    2.145,
    6290.189,
    173,
    2.168,
    10575.407,
    171,
    3.702,
    1592.596,
    171,
    1.343,
    3128.389,
    164,
    5.55,
    6496.375,
    164,
    5.856,
    10984.192,
    161,
    1.998,
    10969.965,
    161,
    1.909,
    6133.513,
    157,
    4.955,
    25158.602,
    154,
    6.216,
    23543.231,
    153,
    5.357,
    13521.751,
    150,
    5.77,
    18209.33,
    150,
    5.439,
    155.42,
    139,
    1.778,
    9225.539,
    139,
    1.626,
    5120.601,
    128,
    2.46,
    13916.019,
    123,
    0.717,
    143571.324,
    122,
    2.654,
    88860.057,
    121,
    4.414,
    3894.182,
    121,
    1.192,
    3.523,
    120,
    4.03,
    553.569,
    119,
    1.513,
    17654.781,
    117,
    3.117,
    14945.316,
    113,
    2.698,
    6040.347,
    110,
    3.085,
    43232.307,
    109,
    0.998,
    955.6,
    108,
    2.939,
    17256.632,
    107,
    5.285,
    65147.62,
    103,
    0.139,
    11712.955,
    103,
    5.85,
    213.299,
    102,
    3.046,
    6037.244,
    101,
    2.842,
    8662.24,
    100,
    3.626,
    6262.3,
    98,
    2.36,
    6206.81,
    98,
    5.11,
    6172.87,
    98,
    2,
    15110.47,
    97,
    2.67,
    5650.29,
    97,
    2.75,
    6244.94,
    96,
    4.02,
    6282.1,
    96,
    5.31,
    6284.06,
    92,
    0.1,
    29088.81,
    85,
    3.26,
    20426.57,
    84,
    2.6,
    28766.92,
    81,
    3.58,
    10177.26,
    80,
    5.81,
    5230.81,
    78,
    2.53,
    16496.36,
    77,
    4.06,
    6127.66,
    73,
    0.04,
    5481.25,
    72,
    5.96,
    12559.04,
    72,
    5.92,
    4136.91,
    71,
    5.49,
    22003.91,
    70,
    3.41,
    7.11,
    69,
    0.62,
    11403.68,
    69,
    3.9,
    1589.07,
    69,
    1.96,
    12416.59,
    69,
    4.51,
    426.6,
    67,
    1.61,
    11087.29,
    66,
    4.5,
    47162.52,
    66,
    5.08,
    283.86,
    66,
    4.32,
    16858.48,
    65,
    1.04,
    6062.66,
    64,
    1.59,
    18319.54,
    63,
    5.7,
    45892.73,
    63,
    4.6,
    66567.49,
    63,
    3.82,
    13517.87,
    62,
    2.62,
    11190.38,
    61,
    1.54,
    33019.02,
    60,
    5.58,
    10344.3,
    60,
    5.38,
    316428.23,
    60,
    5.78,
    632.78,
    59,
    6.12,
    9623.69,
    57,
    0.16,
    17267.27,
    57,
    3.86,
    6076.89,
    57,
    1.98,
    7668.64,
    56,
    4.78,
    20199.09,
    55,
    4.56,
    18875.53,
    55,
    3.51,
    17253.04,
    54,
    3.07,
    226858.24,
    54,
    4.83,
    18422.63,
    53,
    5.02,
    12132.44,
    52,
    3.63,
    5333.9,
    52,
    0.97,
    155427.54,
    51,
    3.36,
    20597.24,
    50,
    0.99,
    11609.86,
    50,
    2.21,
    1990.75,
    48,
    1.62,
    12146.67,
    48,
    1.17,
    12569.67,
    47,
    4.62,
    5436.99,
    47,
    1.81,
    12562.63,
    47,
    0.59,
    21954.16,
    47,
    0.76,
    7342.46,
    46,
    0.27,
    4590.91,
    46,
    3.77,
    156137.48,
    45,
    5.66,
    10454.5,
    44,
    5.84,
    3496.03,
    43,
    0.24,
    17996.03,
    41,
    5.93,
    51092.73,
    41,
    4.21,
    12592.45,
    40,
    5.14,
    1551.05,
    40,
    5.28,
    15671.08,
    39,
    3.69,
    18052.93,
    39,
    4.94,
    24356.78,
    38,
    2.72,
    11933.37,
    38,
    5.23,
    7477.52,
    38,
    4.99,
    9779.11,
    37,
    3.7,
    9388.01,
    37,
    4.44,
    4535.06,
    36,
    2.16,
    28237.23,
    36,
    2.54,
    242.73,
    36,
    0.22,
    5429.88,
    35,
    6.15,
    19800.95,
    35,
    2.92,
    36949.23,
    34,
    5.63,
    2379.16,
    34,
    5.73,
    16460.33,
    34,
    5.11,
    5849.36,
    33,
    6.19,
    6268.85,
    10301861,
    1.1074897,
    6283.07584999,
    172124,
    1.064423,
    12566.1517,
    70222,
    3.14159,
    0,
    3235,
    1.0217,
    18849.2275,
    3080,
    2.8435,
    5507.5532,
    2497,
    1.3191,
    5223.6939,
    1849,
    1.4243,
    1577.3435,
    1008,
    5.9138,
    10977.0788,
    865,
    1.42,
    6275.962,
    863,
    0.271,
    5486.778,
    507,
    1.686,
    5088.629,
    499,
    6.014,
    6286.599,
    467,
    5.987,
    529.691,
    440,
    0.518,
    4694.003,
    410,
    1.084,
    9437.763,
    387,
    4.75,
    2544.314,
    375,
    5.071,
    796.298,
    352,
    0.023,
    83996.847,
    344,
    0.949,
    71430.696,
    341,
    5.412,
    775.523,
    322,
    6.156,
    2146.165,
    286,
    5.484,
    10447.388,
    284,
    3.42,
    2352.866,
    255,
    6.132,
    6438.496,
    252,
    0.243,
    398.149,
    243,
    3.092,
    4690.48,
    225,
    3.689,
    7084.897,
    220,
    4.952,
    6812.767,
    219,
    0.42,
    8031.092,
    209,
    1.282,
    1748.016,
    193,
    5.314,
    8429.241,
    185,
    1.82,
    7632.943,
    175,
    3.229,
    6279.553,
    173,
    1.537,
    4705.732,
    158,
    4.097,
    11499.656,
    158,
    5.539,
    3154.687,
    150,
    3.633,
    11513.883,
    148,
    3.222,
    7234.794,
    147,
    3.653,
    1194.447,
    144,
    0.817,
    14143.495,
    135,
    6.151,
    5746.271,
    134,
    4.644,
    6836.645,
    128,
    2.693,
    1349.867,
    123,
    5.65,
    5760.498,
    118,
    2.577,
    13367.973,
    113,
    3.357,
    17789.846,
    110,
    4.497,
    4292.331,
    108,
    5.828,
    12036.461,
    102,
    5.621,
    6256.778,
    99,
    1.14,
    1059.38,
    98,
    0.66,
    5856.48,
    93,
    2.32,
    10213.29,
    92,
    0.77,
    16730.46,
    88,
    1.5,
    11926.25,
    86,
    1.42,
    5753.38,
    85,
    0.66,
    155.42,
    81,
    1.64,
    6681.22,
    80,
    4.11,
    951.72,
    66,
    4.55,
    5216.58,
    65,
    0.98,
    25132.3,
    64,
    4.19,
    6040.35,
    64,
    0.52,
    6290.19,
    63,
    1.51,
    5643.18,
    59,
    6.18,
    4164.31,
    57,
    2.3,
    10973.56,
    55,
    2.32,
    11506.77,
    55,
    2.2,
    1592.6,
    55,
    5.27,
    3340.61,
    54,
    5.54,
    553.57,
    53,
    5.04,
    9917.7,
    53,
    0.92,
    11371.7,
    52,
    3.98,
    17298.18,
    52,
    3.6,
    10969.97,
    49,
    5.91,
    3894.18,
    49,
    2.51,
    6127.66,
    48,
    1.67,
    12168,
    46,
    0.31,
    801.82,
    42,
    3.7,
    10575.41,
    42,
    4.05,
    10984.19,
    40,
    2.17,
    7860.42,
    40,
    4.17,
    26.3,
    38,
    5.82,
    7058.6,
    37,
    3.39,
    6496.37,
    36,
    1.08,
    6309.37,
    36,
    5.34,
    7079.37,
    34,
    3.62,
    11790.63,
    32,
    0.32,
    16200.77,
    31,
    4.24,
    3738.76,
    29,
    4.55,
    11856.22,
    29,
    1.26,
    8635.94,
    27,
    3.45,
    5884.93,
    26,
    5.08,
    10177.26,
    26,
    5.38,
    21228.39,
    24,
    2.26,
    11712.96,
    24,
    1.05,
    242.73,
    24,
    5.59,
    6069.78,
    23,
    3.63,
    6284.06,
    23,
    1.64,
    4732.03,
    22,
    3.46,
    213.3,
    21,
    1.05,
    3496.03,
    21,
    3.92,
    13916.02,
    21,
    4.01,
    5230.81,
    20,
    5.16,
    12352.85,
    20,
    0.69,
    1990.75,
    19,
    2.73,
    6062.66,
    19,
    5.01,
    11015.11,
    18,
    6.04,
    6283.01,
    18,
    2.85,
    7238.68,
    18,
    5.6,
    6283.14,
    18,
    5.16,
    17253.04,
    18,
    2.54,
    14314.17,
    17,
    1.58,
    7.11,
    17,
    0.98,
    3930.21,
    17,
    4.75,
    17267.27,
    16,
    2.19,
    6076.89,
    16,
    2.19,
    18073.7,
    16,
    6.12,
    3.52,
    16,
    4.61,
    9623.69,
    16,
    3.4,
    16496.36,
    15,
    0.19,
    9779.11,
    15,
    5.3,
    13517.87,
    15,
    4.26,
    3128.39,
    15,
    0.81,
    709.93,
    14,
    0.5,
    25158.6,
    14,
    4.38,
    4136.91,
    13,
    0.98,
    65147.62,
    13,
    3.31,
    154717.61,
    13,
    2.11,
    1589.07,
    13,
    1.92,
    22483.85,
    12,
    6.03,
    9225.54,
    12,
    1.53,
    12559.04,
    12,
    5.82,
    6282.1,
    12,
    5.61,
    5642.2,
    12,
    2.38,
    167283.76,
    12,
    0.39,
    12132.44,
    12,
    3.98,
    4686.89,
    12,
    5.81,
    12569.67,
    12,
    0.56,
    5849.36,
    11,
    0.45,
    6172.87,
    11,
    5.8,
    16858.48,
    11,
    6.22,
    12146.67,
    11,
    2.27,
    5429.88,
    435939,
    5.784551,
    6283.07585,
    12363,
    5.57935,
    12566.1517,
    1234,
    3.1416,
    0,
    879,
    3.628,
    77713.771,
    569,
    1.87,
    5573.143,
    330,
    5.47,
    18849.228,
    147,
    4.48,
    5507.553,
    110,
    2.842,
    161000.686,
    101,
    2.815,
    5223.694,
    85,
    3.11,
    1577.34,
    65,
    5.47,
    775.52,
    61,
    1.38,
    6438.5,
    50,
    4.42,
    6286.6,
    47,
    3.66,
    7084.9,
    46,
    5.39,
    149854.4,
    42,
    0.9,
    10977.08,
    40,
    3.2,
    5088.63,
    35,
    1.81,
    5486.78,
    32,
    5.35,
    3154.69,
    30,
    3.52,
    796.3,
    29,
    4.62,
    4690.48,
    28,
    1.84,
    4694,
    27,
    3.14,
    71430.7,
    27,
    6.17,
    6836.65,
    26,
    1.42,
    2146.17,
    25,
    2.81,
    1748.02,
    24,
    2.18,
    155.42,
    23,
    4.76,
    7234.79,
    21,
    3.38,
    7632.94,
    21,
    0.22,
    4705.73,
    20,
    4.22,
    1349.87,
    20,
    2.01,
    1194.45,
    20,
    4.58,
    529.69,
    19,
    1.59,
    6309.37,
    18,
    5.7,
    6040.35,
    18,
    6.03,
    4292.33,
    17,
    2.9,
    9437.76,
    17,
    2,
    8031.09,
    17,
    5.78,
    83996.85,
    16,
    0.05,
    2544.31,
    15,
    0.95,
    6127.66,
    14,
    0.36,
    10447.39,
    14,
    1.48,
    2352.87,
    13,
    0.77,
    553.57,
    13,
    5.48,
    951.72,
    13,
    5.27,
    6279.55,
    13,
    3.76,
    6812.77,
    11,
    5.41,
    6256.78,
    10,
    0.68,
    1592.6,
    10,
    4.95,
    398.15,
    10,
    1.15,
    3894.18,
    10,
    5.2,
    244287.6,
    10,
    1.94,
    11856.22,
    9,
    5.39,
    25132.3,
    8,
    6.18,
    1059.38,
    8,
    0.69,
    8429.24,
    8,
    5.85,
    242.73,
    7,
    5.26,
    14143.5,
    7,
    0.52,
    801.82,
    6,
    2.24,
    8635.94,
    6,
    4,
    13367.97,
    6,
    2.77,
    90955.55,
    6,
    5.17,
    7058.6,
    5,
    1.46,
    233141.31,
    5,
    4.13,
    7860.42,
    5,
    3.91,
    26.3,
    5,
    3.89,
    12036.46,
    5,
    5.58,
    6290.19,
    5,
    5.54,
    1990.75,
    5,
    0.83,
    11506.77,
    5,
    6.22,
    6681.22,
    4,
    5.26,
    10575.41,
    4,
    1.91,
    7477.52,
    4,
    0.43,
    10213.29,
    4,
    1.09,
    709.93,
    4,
    5.09,
    11015.11,
    4,
    4.22,
    88860.06,
    4,
    3.57,
    7079.37,
    4,
    1.98,
    6284.06,
    4,
    3.93,
    10973.56,
    4,
    6.18,
    9917.7,
    4,
    0.36,
    10177.26,
    4,
    2.75,
    3738.76,
    4,
    3.33,
    5643.18,
    4,
    5.36,
    25158.6,
    14459,
    4.27319,
    6283.07585,
    673,
    3.917,
    12566.152,
    77,
    0,
    0,
    25,
    3.73,
    18849.23,
    4,
    2.8,
    6286.6,
    386,
    2.564,
    6283.076,
    31,
    2.27,
    12566.15,
    5,
    3.44,
    5573.14,
    2,
    2.05,
    18849.23,
    1,
    2.06,
    77713.77,
    1,
    4.41,
    161000.69,
    1,
    3.82,
    149854.4,
    1,
    4.08,
    6127.66,
    1,
    5.26,
    6438.5,
    9,
    1.22,
    6283.08,
    1,
    0.66,
    12566.15
  ];
  static XL1 = [
    [22639.586, 0.78475822, 8328.691424623, 1.5229241, 25.0719, -0.123598, 4586.438, 0.1873974, 7214.06286536, -2.184756, -18.86, 0.0828, 2369.914, 2.542952, 15542.75428998, -0.661832, 6.212, -0.0408, 769.026, 3.140313, 16657.38284925, 3.04585, 50.144, -0.2472, 666.418, 1.527671, 628.30195521, -0.02664, 0.062, -54e-4, 411.596, 4.826607, 16866.932315, -1.28012, -1.07, -59e-4, 211.656, 4.115028, -1114.6285593, -3.70768, -43.93, 0.2064, 205.436, 0.230523, 6585.7609101, -2.15812, -18.92, 0.0882, 191.956, 4.898507, 23871.4457146, 0.86109, 31.28, -0.164, 164.729, 2.586078, 14914.4523348, -0.6352, 6.15, -0.035, 147.321, 5.4553, -7700.3894694, -1.5496, -25.01, 0.118, 124.988, 0.48608, 7771.377145, -0.3309, 3.11, -0.02, 109.38, 3.88323, 8956.9933798, 1.4963, 25.13, -0.129, 55.177, 5.57033, -1324.178025, 0.6183, 7.3, -0.035, 45.1, 0.89898, 25195.62374, 0.2428, 24, -0.129, 39.533, 3.81213, -8538.24089, 2.803, 26.1, -0.118, 38.43, 4.30115, 22756.817155, -2.8466, -12.6, 0.042, 36.124, 5.49587, 24986.074274, 4.5688, 75.2, -0.371, 30.773, 1.94559, 14428.125731, -4.3695, -37.7, 0.166, 28.397, 3.28586, 7842.364821, -2.2114, -18.8, 0.077, 24.358, 5.64142, 16171.056245, -0.6885, 6.3, -0.046, 18.585, 4.41371, -557.31428, -1.8538, -22, 0.1, 17.954, 3.58454, 8399.6791, -0.3576, 3.2, -0.03, 14.53, 4.9416, 23243.143759, 0.888, 31.2, -0.16, 14.38, 0.9709, 32200.137139, 2.384, 56.4, -0.29, 14.251, 5.7641, -2.3012, 1.523, 25.1, -0.12, 13.899, 0.3735, 31085.50858, -1.324, 12.4, -0.08, 13.194, 1.7595, -9443.319984, -5.231, -69, 0.33, 9.679, 3.0997, -16029.080894, -3.072, -50.1, 0.24, 9.366, 0.3016, 24080.99518, -3.465, -19.9, 0.08, 8.606, 4.1582, -1742.930514, -3.681, -44, 0.21, 8.453, 2.8416, 16100.06857, 1.192, 28.2, -0.14, 8.05, 2.6292, 14286.15038, -0.609, 6.1, -0.03, 7.63, 6.2388, 17285.684804, 3.019, 50.2, -0.25, 7.447, 1.4845, 1256.60391, -0.053, 0.1, -0.01, 7.371, 0.2736, 5957.458955, -2.131, -19, 0.09, 7.063, 5.6715, 33.757047, -0.308, -3.6, 0.02, 6.383, 4.7843, 7004.5134, 2.141, 32.4, -0.16, 5.742, 2.6572, 32409.686605, -1.942, 5, -0.05, 4.374, 4.3443, 22128.5152, -2.82, -13, 0.05, 3.998, 3.2545, 33524.31516, 1.766, 49, -0.25, 3.21, 2.2443, 14985.44001, -2.516, -16, 0.06, 2.915, 1.7138, 24499.74767, 0.834, 31, -0.17, 2.732, 1.9887, 13799.82378, -4.343, -38, 0.17, 2.568, 5.4122, -7072.08751, -1.576, -25, 0.11, 2.521, 3.2427, 8470.66678, -2.238, -19, 0.07, 2.489, 4.0719, -486.3266, -3.734, -44, 0.2, 2.146, 5.6135, -1952.47998, 0.645, 7, -0.03, 1.978, 2.7291, 39414.2, 0.199, 37, -0.21, 1.934, 1.5682, 33314.7657, 6.092, 100, -0.5, 1.871, 0.4166, 30457.20662, -1.297, 12, -0.1, 1.753, 2.0582, -8886.0057, -3.38, -47, 0.2, 1.437, 2.386, -695.87607, 0.59, 7, 0, 1.373, 3.026, -209.54947, 4.33, 51, -0.2, 1.262, 5.94, 16728.37052, 1.17, 28, -0.1, 1.224, 6.172, 6656.74859, -4.04, -41, 0.2, 1.187, 5.873, 6099.43431, -5.89, -63, 0.3, 1.177, 1.014, 31571.83518, 2.41, 56, -0.3, 1.162, 3.84, 9585.29534, 1.47, 25, -0.1, 1.143, 5.639, 8364.73984, -2.18, -19, 0.1, 1.078, 1.229, 70.98768, -1.88, -22, 0.1, 1.059, 3.326, 40528.82856, 3.91, 81, -0.4, 0.99, 5.013, 40738.37803, -0.42, 30, -0.2, 0.948, 5.687, -17772.01141, -6.75, -94, 0.5, 0.876, 0.298, -0.35232, 0, 0, 0, 0.822, 2.994, 393.02097, 0, 0, 0, 0.788, 1.836, 8326.39022, 3.05, 50, -0.2, 0.752, 4.985, 22614.8418, 0.91, 31, -0.2, 0.74, 2.875, 8330.99262, 0, 0, 0, 0.669, 0.744, -24357.77232, -4.6, -75, 0.4, 0.644, 1.314, 8393.12577, -2.18, -19, 0.1, 0.639, 5.888, 575.33849, 0, 0, 0, 0.635, 1.116, 23385.11911, -2.87, -13, 0, 0.584, 5.197, 24428.75999, 2.71, 53, -0.3, 0.583, 3.513, -9095.55517, 0.95, 4, 0, 0.572, 6.059, 29970.88002, -5.03, -32, 0.1, 0.565, 2.96, 0.32863, 1.52, 25, -0.1, 0.561, 4.001, -17981.56087, -2.43, -43, 0.2, 0.557, 0.529, 7143.07519, -0.3, 3, 0, 0.546, 2.311, 25614.37623, 4.54, 75, -0.4, 0.536, 4.229, 15752.30376, -4.99, -45, 0.2, 0.493, 3.316, -8294.9344, -1.83, -29, 0.1, 0.491, 1.744, 8362.4485, 1.21, 21, -0.1, 0.478, 1.803, -10071.6219, -5.2, -69, 0.3, 0.454, 0.857, 15333.2048, 3.66, 57, -0.3, 0.445, 2.071, 8311.7707, -2.18, -19, 0.1, 0.426, 0.345, 23452.6932, -3.44, -20, 0.1, 0.42, 4.941, 33733.8646, -2.56, -2, 0, 0.413, 1.642, 17495.2343, -1.31, -1, 0, 0.404, 1.458, 23314.1314, -0.99, 9, -0.1, 0.395, 2.132, 38299.5714, -3.51, -6, 0, 0.382, 2.7, 31781.3846, -1.92, 5, 0, 0.375, 4.827, 6376.2114, 2.17, 32, -0.2, 0.361, 3.867, 16833.1753, -0.97, 3, 0, 0.358, 5.044, 15056.4277, -4.4, -38, 0.2, 0.35, 5.157, -8257.7037, -3.4, -47, 0.2, 0.344, 4.233, 157.7344, 0, 0, 0, 0.34, 2.672, 13657.8484, -0.58, 6, 0, 0.329, 5.61, 41853.0066, 3.29, 74, -0.4, 0.325, 5.895, -39.8149, 0, 0, 0, 0.309, 4.387, 21500.2132, -2.79, -13, 0.1, 0.302, 1.278, 786.0419, 0, 0, 0, 0.302, 5.341, -24567.3218, -0.27, -24, 0.1, 0.301, 1.045, 5889.8848, -1.57, -12, 0, 0.294, 4.201, -2371.2325, -3.65, -44, 0.2, 0.293, 3.704, 21642.1886, -6.55, -57, 0.2, 0.29, 4.069, 32828.4391, 2.36, 56, -0.3, 0.289, 3.472, 31713.8105, -1.35, 12, -0.1, 0.285, 5.407, -33.7814, 0.31, 4, 0, 0.283, 5.998, -16.9207, -3.71, -44, 0.2, 0.283, 2.772, 38785.898, 0.23, 37, -0.2, 0.274, 5.343, 15613.742, -2.54, -16, 0.1, 0.263, 3.997, 25823.9257, 0.22, 24, -0.1, 0.254, 0.6, 24638.3095, -1.61, 2, 0, 0.253, 1.344, 6447.1991, 0.29, 10, -0.1, 0.25, 0.887, 141.9754, -3.76, -44, 0.2, 0.247, 0.317, 5329.157, -2.1, -19, 0.1, 0.245, 0.141, 36.0484, -3.71, -44, 0.2, 0.231, 2.287, 14357.1381, -2.49, -16, 0.1, 0.227, 5.158, 2.6298, 0, 0, 0, 0.219, 5.085, 47742.8914, 1.72, 63, -0.3, 0.211, 2.145, 6638.7244, -2.18, -19, 0.1, 0.201, 4.415, 39623.7495, -4.13, -14, 0, 0.194, 2.091, 588.4927, 0, 0, 0, 0.193, 3.057, -15400.7789, -3.1, -50, 0, 0.186, 5.598, 16799.3582, -0.72, 6, 0, 0.185, 3.886, 1150.677, 0, 0, 0, 0.183, 1.619, 7178.0144, 1.52, 25, 0, 0.181, 2.635, 8328.3391, 1.52, 25, 0, 0.181, 2.077, 8329.0437, 1.52, 25, 0, 0.179, 3.215, -9652.8694, -0.9, -18, 0, 0.176, 1.716, -8815.018, -5.26, -69, 0, 0.175, 5.673, 550.7553, 0, 0, 0, 0.17, 2.06, 31295.058, -5.6, -39, 0, 0.167, 1.239, 7211.7617, -0.7, 6, 0, 0.165, 4.499, 14967.4158, -0.7, 6, 0, 0.164, 3.595, 15540.4531, 0.9, 31, 0, 0.164, 4.237, 522.3694, 0, 0, 0, 0.163, 4.633, 15545.0555, -2.2, -19, 0, 0.161, 0.478, 6428.0209, -2.2, -19, 0, 0.158, 2.03, 13171.5218, -4.3, -38, 0, 0.157, 2.28, 7216.3641, -3.7, -44, 0, 0.154, 5.65, 7935.6705, 1.5, 25, 0, 0.152, 0.46, 29828.9047, -1.3, 12, 0, 0.151, 1.19, -0.7113, 0, 0, 0, 0.15, 1.42, 23942.4334, -1, 9, 0, 0.144, 2.75, 7753.3529, 1.5, 25, 0, 0.137, 2.08, 7213.7105, -2.2, -19, 0, 0.137, 1.44, 7214.4152, -2.2, -19, 0, 0.136, 4.46, -1185.6162, -1.8, -22, 0, 0.136, 3.03, 8000.1048, -2.2, -19, 0, 0.134, 2.83, 14756.7124, -0.7, 6, 0, 0.131, 5.05, 6821.0419, -2.2, -19, 0, 0.128, 5.99, -17214.6971, -4.9, -72, 0, 0.127, 5.35, 8721.7124, 1.5, 25, 0, 0.126, 4.49, 46628.2629, -2, 19, 0, 0.125, 5.94, 7149.6285, 1.5, 25, 0, 0.124, 1.09, 49067.0695, 1.1, 55, 0, 0.121, 2.88, 15471.7666, 1.2, 28, 0, 0.111, 3.92, 41643.4571, 7.6, 125, -1, 0.11, 1.96, 8904.0299, 1.5, 25, 0, 0.106, 3.3, -18.0489, -2.2, -19, 0, 0.105, 2.3, -4.931, 1.5, 25, 0, 0.104, 2.22, -6.559, -1.9, -22, 0, 0.101, 1.44, 1884.9059, -0.1, 0, 0, 0.1, 5.92, 5471.1324, -5.9, -63, 0, 0.099, 1.12, 15149.7333, -0.7, 6, 0, 0.096, 4.73, 15508.9972, -0.4, 10, 0, 0.095, 5.18, 7230.9835, 1.5, 25, 0, 0.093, 3.37, 39900.5266, 3.9, 81, 0, 0.092, 2.01, 25057.0619, 2.7, 53, 0, 0.092, 1.21, -79.6298, 0, 0, 0, 0.092, 1.65, -26310.2523, -4, -68, 0, 0.091, 1.01, 42062.5561, -1, 23, 0, 0.09, 6.1, 29342.5781, -5, -32, 0, 0.09, 4.43, 15542.402, -0.7, 6, 0, 0.09, 3.8, 15543.1066, -0.7, 6, 0, 0.089, 4.15, 6063.3859, -2.2, -19, 0, 0.086, 4.03, 52.9691, 0, 0, 0, 0.085, 0.49, 47952.4409, -2.6, 11, 0, 0.085, 1.6, 7632.8154, 2.1, 32, 0, 0.084, 0.22, 14392.0773, -0.7, 6, 0, 0.083, 6.22, 6028.4466, -4, -41, 0, 0.083, 0.63, -7909.9389, 2.8, 26, 0, 0.083, 5.2, -77.5523, 0, 0, 0, 0.082, 2.74, 8786.1467, -2.2, -19, 0, 0.08, 2.43, 9166.5428, -2.8, -26, 0, 0.08, 3.7, -25405.1732, 4.1, 27, 0, 0.078, 5.68, 48857.52, 5.4, 106, -1, 0.077, 1.85, 8315.5735, -2.2, -19, 0, 0.075, 5.46, -18191.1103, 1.9, 8, 0, 0.075, 1.41, -16238.6304, 1.3, 1, 0, 0.074, 5.06, 40110.0761, -0.4, 30, 0, 0.072, 2.1, 64.4343, -3.7, -44, 0, 0.071, 2.17, 37671.2695, -3.5, -6, 0, 0.069, 1.71, 16693.4313, -0.7, 6, 0, 0.069, 3.33, -26100.7028, -8.3, -119, 1, 0.068, 1.09, 8329.4028, 1.5, 25, 0, 0.068, 3.62, 8327.9801, 1.5, 25, 0, 0.068, 2.41, 16833.1509, -1, 3, 0, 0.067, 3.4, 24709.2971, -3.5, -20, 0, 0.067, 1.65, 8346.7156, -0.3, 3, 0, 0.066, 2.61, 22547.2677, 1.5, 39, 0, 0.066, 3.5, 15576.5113, -1, 3, 0, 0.065, 5.76, 33037.9886, -2, 5, 0, 0.065, 4.58, 8322.1325, -0.3, 3, 0, 0.065, 6.2, 17913.9868, 3, 50, 0, 0.065, 1.5, 22685.8295, -1, 9, 0, 0.065, 2.37, 7180.3058, -1.9, -15, 0, 0.064, 1.06, 30943.5332, 2.4, 56, 0, 0.064, 1.89, 8288.8765, 1.5, 25, 0, 0.064, 4.7, 6.0335, 0.3, 4, 0, 0.063, 2.83, 8368.5063, 1.5, 25, 0, 0.063, 5.66, -2580.7819, 0.7, 7, 0, 0.062, 3.78, 7056.3285, -2.2, -19, 0, 0.061, 1.49, 8294.91, 1.8, 29, 0, 0.061, 0.12, -10281.1714, -0.9, -18, 0, 0.061, 3.06, -8362.4729, -1.2, -21, 0, 0.061, 4.43, 8170.9571, 1.5, 25, 0, 0.059, 5.78, -13.1179, -3.7, -44, 0, 0.059, 5.97, 6625.5702, -2.2, -19, 0, 0.058, 5.01, -0.508, -0.3, 0, 0, 0.058, 2.73, 7161.0938, -2.2, -19, 0, 0.057, 0.19, 7214.0629, -2.2, -19, 0, 0.057, 4, 22199.5029, -4.7, -35, 0, 0.057, 5.38, 8119.142, 5.8, 76, 0, 0.056, 1.07, 7542.6495, 1.5, 25, 0, 0.056, 0.28, 8486.4258, 1.5, 25, 0, 0.054, 4.19, 16655.0816, 4.6, 75, 0, 0.053, 0.72, 7267.032, -2.2, -19, 0, 0.053, 3.12, 12.6192, 0.6, 7, 0, 0.052, 2.99, -32896.013, -1.8, -49, 0, 0.052, 3.46, 1097.708, 0, 0, 0, 0.051, 5.37, -6443.786, -1.6, -25, 0, 0.051, 1.35, 7789.401, -2.2, -19, 0, 0.051, 5.83, 40042.502, 0.2, 38, 0, 0.051, 3.63, 9114.733, 1.5, 25, 0, 0.05, 1.51, 8504.484, -2.5, -22, 0, 0.05, 5.23, 16659.684, 1.5, 25, 0, 0.05, 1.15, 7247.82, -2.5, -23, 0, 0.047, 0.25, -1290.421, 0.3, 0, 0, 0.047, 4.67, -32686.464, -6.1, -100, 0, 0.047, 3.49, 548.678, 0, 0, 0, 0.047, 2.37, 6663.308, -2.2, -19, 0, 0.046, 0.98, 1572.084, 0, 0, 0, 0.046, 2.04, 14954.262, -0.7, 6, 0, 0.046, 3.72, 6691.693, -2.2, -19, 0, 0.045, 6.19, -235.287, 0, 0, 0, 0.044, 2.96, 32967.001, -0.1, 27, 0, 0.044, 3.82, -1671.943, -5.6, -66, 0, 0.043, 5.82, 1179.063, 0, 0, 0, 0.043, 0.07, 34152.617, 1.7, 49, 0, 0.043, 3.71, 6514.773, -0.3, 0, 0, 0.043, 5.62, 15.732, -2.5, -23, 0, 0.043, 5.8, 8351.233, -2.2, -19, 0, 0.042, 0.27, 7740.199, 1.5, 25, 0, 0.042, 6.14, 15385.02, -0.7, 6, 0, 0.042, 6.13, 7285.051, -4.1, -41, 0, 0.041, 1.27, 32757.451, 4.2, 78, 0, 0.041, 4.46, 8275.722, 1.5, 25, 0, 0.04, 0.23, 8381.661, 1.5, 25, 0, 0.04, 5.87, -766.864, 2.5, 29, 0, 0.04, 1.66, 254.431, 0, 0, 0, 0.04, 0.4, 9027.981, -0.4, 0, 0, 0.04, 2.96, 7777.936, 1.5, 25, 0, 0.039, 4.67, 33943.068, 6.1, 100, 0, 0.039, 3.52, 8326.062, 1.5, 25, 0, 0.039, 3.75, 21013.887, -6.5, -57, 0, 0.039, 5.6, 606.978, 0, 0, 0, 0.039, 1.19, 8331.321, 1.5, 25, 0, 0.039, 2.84, 7211.433, -2.2, -19, 0, 0.038, 0.67, 7216.693, -2.2, -19, 0, 0.038, 6.22, 25161.867, 0.6, 28, 0, 0.038, 4.4, 7806.322, 1.5, 25, 0, 0.038, 4.16, 9179.168, -2.2, -19, 0, 0.037, 4.73, 14991.999, -0.7, 6, 0, 0.036, 0.35, 67.514, -0.6, -7, 0, 0.036, 3.7, 25266.611, -1.6, 0, 0, 0.036, 5.39, 16328.796, -0.7, 6, 0, 0.035, 1.44, 7174.248, -2.2, -19, 0, 0.035, 5, 15684.73, -4.4, -38, 0, 0.035, 0.39, -15.419, -2.2, -19, 0, 0.035, 6.07, 15020.385, -0.7, 6, 0, 0.034, 6.01, 7371.797, -2.2, -19, 0, 0.034, 0.96, -16623.626, -3.4, -54, 0, 0.033, 6.24, 9479.368, 1.5, 25, 0, 0.033, 3.21, 23661.896, 5.2, 82, 0, 0.033, 4.06, 8311.418, -2.2, -19, 0, 0.033, 2.4, 1965.105, 0, 0, 0, 0.033, 5.17, 15489.785, -0.7, 6, 0, 0.033, 5.03, 21986.54, 0.9, 31, 0, 0.033, 4.1, 16691.14, 2.7, 46, 0, 0.033, 5.13, 47114.589, 1.7, 63, 0, 0.033, 4.45, 8917.184, 1.5, 25, 0, 0.033, 4.23, 2.078, 0, 0, 0, 0.032, 2.33, 75.251, 1.5, 25, 0, 0.032, 2.1, 7253.878, -2.2, -19, 0, 0.032, 3.11, -0.224, 1.5, 25, 0, 0.032, 4.43, 16640.462, -0.7, 6, 0, 0.032, 5.68, 8328.363, 0, 0, 0, 0.031, 5.32, 8329.02, 3, 50, 0, 0.031, 3.7, 16118.093, -0.7, 6, 0, 0.03, 3.67, 16721.817, -0.7, 6, 0, 0.03, 5.27, -1881.492, -1.2, -15, 0, 0.03, 5.72, 8157.839, -2.2, -19, 0, 0.029, 5.73, -18400.313, -6.7, -94, 0, 0.029, 2.76, 16, -2.2, -19, 0, 0.029, 1.75, 8879.447, 1.5, 25, 0, 0.029, 0.32, 8851.061, 1.5, 25, 0, 0.029, 0.9, 14704.903, 3.7, 57, 0, 0.028, 2.9, 15595.723, -0.7, 6, 0, 0.028, 5.88, 16864.631, 0.2, 24, 0, 0.028, 0.63, 16869.234, -2.8, -26, 0, 0.028, 4.04, -18609.863, -2.4, -43, 0, 0.027, 5.83, 6727.736, -5.9, -63, 0, 0.027, 6.12, 418.752, 4.3, 51, 0, 0.027, 0.14, 41157.131, 3.9, 81, 0, 0.026, 3.8, 15.542, 0, 0, 0, 0.026, 1.68, 50181.698, 4.8, 99, -1, 0.026, 0.32, 315.469, 0, 0, 0, 0.025, 5.67, 19.188, 0.3, 0, 0, 0.025, 3.16, 62.133, -2.2, -19, 0, 0.025, 3.76, 15502.939, -0.7, 6, 0, 0.025, 4.53, 45999.961, -2, 19, 0, 0.024, 3.21, 837.851, -4.4, -51, 0, 0.024, 2.82, 38157.596, 0.3, 37, 0, 0.024, 5.21, 15540.124, -0.7, 6, 0, 0.024, 0.26, 14218.576, 0, 13, 0, 0.024, 3.01, 15545.384, -0.7, 6, 0, 0.024, 1.16, -17424.247, -0.6, -21, 0, 0.023, 2.34, -67.574, 0.6, 7, 0, 0.023, 2.44, 18.024, -1.9, -22, 0, 0.023, 3.7, 469.4, 0, 0, 0, 0.023, 0.72, 7136.511, -2.2, -19, 0, 0.023, 4.5, 15582.569, -0.7, 6, 0, 0.023, 2.8, -16586.395, -4.9, -72, 0, 0.023, 1.51, 80.182, 0, 0, 0, 0.023, 1.09, 5261.583, -1.5, -12, 0, 0.023, 0.56, 54956.954, -0.5, 44, 0, 0.023, 4.01, 8550.86, -2.2, -19, 0, 0.023, 4.46, 38995.448, -4.1, -14, 0, 0.023, 3.82, 2358.126, 0, 0, 0, 0.022, 3.77, 32271.125, 0.5, 34, 0, 0.022, 0.82, 15935.775, -0.7, 6, 0, 0.022, 1.07, 24013.421, -2.9, -13, 0, 0.022, 0.4, 8940.078, -2.2, -19, 0, 0.022, 2.06, 15700.489, -0.7, 6, 0, 0.022, 4.27, 15124.002, -5, -45, 0, 0.021, 1.16, 56071.583, 3.2, 88, 0, 0.021, 5.58, 9572.189, -2.2, -19, 0, 0.02, 1.7, -17.273, -3.7, -44, 0, 0.02, 3.05, 214.617, 0, 0, 0, 0.02, 4.41, 8391.048, -2.2, -19, 0, 0.02, 5.95, 23869.145, 2.4, 56, 0, 0.02, 0.42, 40947.927, -4.7, -21, 0, 0.019, 1.39, 5818.897, 0.3, 10, 0, 0.019, 0.71, 23873.747, -0.7, 6, 0, 0.019, 2.81, 7291.615, -2.2, -19, 0, 0.019, 5.09, 8428.018, -2.2, -19, 0, 0.019, 4.14, 6518.187, -1.6, -12, 0, 0.019, 3.85, 21.33, 0, 0, 0, 0.018, 0.66, 14445.046, -0.7, 6, 0, 0.018, 1.65, 0.966, -4, -48, 0, 0.018, 5.64, -17143.709, -6.8, -94, 0, 0.018, 6.01, 7736.432, -2.2, -19, 0, 0.018, 2.74, 31153.083, -1.9, 5, 0, 0.018, 4.58, 6116.355, -2.2, -19, 0, 0.018, 2.28, 46.401, 0.3, 0, 0, 0.018, 3.8, 10213.597, 1.4, 25, 0, 0.018, 2.84, 56281.132, -1.1, 36, 0, 0.018, 3.53, 8249.062, 1.5, 25, 0, 0.017, 4.43, 20871.911, -3, -13, 0, 0.017, 4.44, 627.596, 0, 0, 0, 0.017, 1.85, 628.308, 0, 0, 0, 0.017, 1.19, 8408.321, 2, 25, 0, 0.017, 1.95, 7214.056, -2, -19, 0, 0.017, 1.57, 7214.07, -2, -19, 0, 0.017, 1.65, 13870.811, -6, -60, 0, 0.017, 0.3, 22.542, -4, -44, 0, 0.017, 2.62, -119.445, 0, 0, 0, 0.016, 4.87, 5747.909, 2, 32, 0, 0.016, 4.45, 14339.108, -1, 6, 0, 0.016, 1.83, 41366.68, 0, 30, 0, 0.016, 4.53, 16309.618, -3, -23, 0, 0.016, 2.54, 15542.754, -1, 6, 0, 0.016, 6.05, 1203.646, 0, 0, 0, 0.015, 5.2, 2751.147, 0, 0, 0, 0.015, 1.8, -10699.924, -5, -69, 0, 0.015, 0.4, 22824.391, -3, -20, 0, 0.015, 2.1, 30666.756, -6, -39, 0, 0.015, 2.1, 6010.417, -2, -19, 0, 0.015, 0.7, -23729.47, -5, -75, 0, 0.015, 1.4, 14363.691, -1, 6, 0, 0.015, 5.8, 16900.689, -2, 0, 0, 0.015, 5.2, 23800.458, 3, 53, 0, 0.015, 5.3, 6035, -2, -19, 0, 0.015, 1.2, 8251.139, 2, 25, 0, 0.015, 3.6, -8.86, 0, 0, 0, 0.015, 0.8, 882.739, 0, 0, 0, 0.015, 3, 1021.329, 0, 0, 0, 0.015, 0.6, 23296.107, 1, 31, 0, 0.014, 5.4, 7227.181, 2, 25, 0, 0.014, 0.1, 7213.352, -2, -19, 0, 0.014, 4, 15506.706, 3, 50, 0, 0.014, 3.4, 7214.774, -2, -19, 0, 0.014, 4.6, 6665.385, -2, -19, 0, 0.014, 0.1, -8.636, -2, -22, 0, 0.014, 3.1, 15465.202, -1, 6, 0, 0.014, 4.9, 508.863, 0, 0, 0, 0.014, 3.5, 8406.244, 2, 25, 0, 0.014, 1.3, 13313.497, -8, -82, 0, 0.014, 2.8, 49276.619, -3, 0, 0, 0.014, 0.1, 30528.194, -3, -10, 0, 0.013, 1.7, 25128.05, 1, 31, 0, 0.013, 2.9, 14128.405, -1, 6, 0, 0.013, 3.4, 57395.761, 3, 80, 0, 0.013, 2.7, 13029.546, -1, 6, 0, 0.013, 3.9, 7802.556, -2, -19, 0, 0.013, 1.6, 8258.802, -2, -19, 0, 0.013, 2.2, 8417.709, -2, -19, 0, 0.013, 0.7, 9965.21, -2, -19, 0, 0.013, 3.4, 50391.247, 0, 48, 0, 0.013, 3, 7134.433, -2, -19, 0, 0.013, 2.9, 30599.182, -5, -31, 0, 0.013, 3.6, -9723.857, 1, 0, 0, 0.013, 4.8, 7607.084, -2, -19, 0, 0.012, 0.8, 23837.689, 1, 35, 0, 0.012, 3.6, 4.409, -4, -44, 0, 0.012, 5, 16657.031, 3, 50, 0, 0.012, 4.4, 16657.735, 3, 50, 0, 0.012, 1.1, 15578.803, -4, -38, 0, 0.012, 6, -11.49, 0, 0, 0, 0.012, 1.9, 8164.398, 0, 0, 0, 0.012, 2.4, 31852.372, -4, -17, 0, 0.012, 2.4, 6607.085, -2, -19, 0, 0.012, 4.2, 8359.87, 0, 0, 0, 0.012, 0.5, 5799.713, -2, -19, 0, 0.012, 2.7, 7220.622, 0, 0, 0, 0.012, 4.3, -139.72, 0, 0, 0, 0.012, 2.3, 13728.836, -2, -16, 0, 0.011, 3.6, 14912.146, 1, 31, 0, 0.011, 4.7, 14916.748, -2, -19, 0],
    [1.6768, 4.66926, 628.301955, -0.0266, 0.1, -5e-3, 0.51642, 3.3721, 6585.76091, -2.158, -18.9, 0.09, 0.41383, 5.7277, 14914.452335, -0.635, 6.2, -0.04, 0.37115, 3.9695, 7700.389469, 1.55, 25, -0.12, 0.2756, 0.7416, 8956.99338, 1.496, 25.1, -0.13, 0.24599, 4.2253, -2.3012, 1.523, 25.1, -0.12, 0.07118, 0.1443, 7842.36482, -2.211, -19, 0.08, 0.06128, 2.4998, 16171.05625, -0.688, 6, 0, 0.04516, 0.443, 8399.6791, -0.36, 3, 0, 0.04048, 5.771, 14286.15038, -0.61, 6, 0, 0.03747, 4.626, 1256.60391, -0.05, 0, 0, 0.03707, 3.415, 5957.45895, -2.13, -19, 0.1, 0.03649, 1.8, 23243.14376, 0.89, 31, -0.2, 0.02438, 0.042, 16029.08089, 3.07, 50, -0.2, 0.02165, 1.017, -1742.93051, -3.68, -44, 0.2, 0.01923, 3.097, 17285.6848, 3.02, 50, -0.3, 0.01692, 1.28, 0.3286, 1.52, 25, -0.1, 0.01361, 0.298, 8326.3902, 3.05, 50, -0.2, 0.01293, 4.013, 7072.0875, 1.58, 25, -0.1, 0.01276, 4.413, 8330.9926, 0, 0, 0, 0.0127, 0.101, 8470.6668, -2.24, -19, 0.1, 0.01097, 1.203, 22128.5152, -2.82, -13, 0, 0.01088, 2.545, 15542.7543, -0.66, 6, 0, 835e-5, 0.19, 7214.0629, -2.18, -19, 0.1, 734e-5, 4.855, 24499.7477, 0.83, 31, -0.2, 686e-5, 5.13, 13799.8238, -4.34, -38, 0.2, 631e-5, 0.93, -486.3266, -3.73, -44, 0, 585e-5, 0.699, 9585.2953, 1.5, 25, 0, 566e-5, 4.073, 8328.3391, 1.5, 25, 0, 566e-5, 0.638, 8329.0437, 1.5, 25, 0, 539e-5, 2.472, -1952.48, 0.6, 7, 0, 509e-5, 2.88, -0.7113, 0, 0, 0, 469e-5, 3.56, 30457.2066, -1.3, 12, 0, 387e-5, 0.78, -0.3523, 0, 0, 0, 378e-5, 1.84, 22614.8418, 0.9, 31, 0, 362e-5, 5.53, -695.8761, 0.6, 7, 0, 317e-5, 2.8, 16728.3705, 1.2, 28, 0, 303e-5, 6.07, 157.7344, 0, 0, 0, 3e-3, 2.53, 33.757, -0.3, -4, 0, 295e-5, 4.16, 31571.8352, 2.4, 56, 0, 289e-5, 5.98, 7211.7617, -0.7, 6, 0, 285e-5, 2.06, 15540.4531, 0.9, 31, 0, 283e-5, 2.65, 2.6298, 0, 0, 0, 282e-5, 6.17, 15545.0555, -2.2, -19, 0, 278e-5, 1.23, -39.8149, 0, 0, 0, 272e-5, 3.82, 7216.3641, -3.7, -44, 0, 27e-4, 4.37, 70.9877, -1.9, -22, 0, 256e-5, 5.81, 13657.8484, -0.6, 6, 0, 244e-5, 5.64, -0.2237, 1.5, 25, 0, 24e-4, 2.96, 8311.7707, -2.2, -19, 0, 239e-5, 0.87, -33.7814, 0.3, 4, 0, 216e-5, 2.31, 15.9995, -2.2, -19, 0, 186e-5, 3.46, 5329.157, -2.1, -19, 0, 169e-5, 2.4, 24357.772, 4.6, 75, 0, 161e-5, 5.8, 8329.403, 1.5, 25, 0, 161e-5, 5.2, 8327.98, 1.5, 25, 0, 16e-4, 4.26, 23385.119, -2.9, -13, 0, 156e-5, 1.26, 550.755, 0, 0, 0, 155e-5, 1.25, 21500.213, -2.8, -13, 0, 152e-5, 0.6, -16.921, -3.7, -44, 0, 15e-4, 2.71, -79.63, 0, 0, 0, 15e-4, 5.29, 15.542, 0, 0, 0, 148e-5, 1.06, -2371.232, -3.7, -44, 0, 141e-5, 0.77, 8328.691, 1.5, 25, 0, 141e-5, 3.67, 7143.075, -0.3, 0, 0, 138e-5, 5.45, 25614.376, 4.5, 75, 0, 129e-5, 4.9, 23871.446, 0.9, 31, 0, 126e-5, 4.03, 141.975, -3.8, -44, 0, 124e-5, 6.01, 522.369, 0, 0, 0, 12e-4, 4.94, -10071.622, -5.2, -69, 0, 118e-5, 5.07, -15.419, -2.2, -19, 0, 107e-5, 3.49, 23452.693, -3.4, -20, 0, 104e-5, 4.78, 17495.234, -1.3, 0, 0, 103e-5, 1.44, -18.049, -2.2, -19, 0, 102e-5, 5.63, 15542.402, -0.7, 6, 0, 102e-5, 2.59, 15543.107, -0.7, 6, 0, 1e-3, 4.11, -6.559, -1.9, -22, 0, 97e-5, 0.08, 15400.779, 3.1, 50, 0, 96e-5, 5.84, 31781.385, -1.9, 5, 0, 94e-5, 1.08, 8328.363, 0, 0, 0, 94e-5, 2.46, 16799.358, -0.7, 6, 0, 94e-5, 1.69, 6376.211, 2.2, 32, 0, 93e-5, 3.64, 8329.02, 3, 50, 0, 93e-5, 2.65, 16655.082, 4.6, 75, 0, 9e-4, 1.9, 15056.428, -4.4, -38, 0, 89e-5, 1.59, 52.969, 0, 0, 0, 88e-5, 2.02, -8257.704, -3.4, -47, 0, 88e-5, 3.02, 7213.711, -2.2, -19, 0, 87e-5, 0.5, 7214.415, -2.2, -19, 0, 87e-5, 0.49, 16659.684, 1.5, 25, 0, 82e-5, 5.64, -4.931, 1.5, 25, 0, 79e-5, 5.17, 13171.522, -4.3, -38, 0, 76e-5, 3.6, 29828.905, -1.3, 12, 0, 76e-5, 4.08, 24567.322, 0.3, 24, 0, 76e-5, 4.58, 1884.906, -0.1, 0, 0, 73e-5, 0.33, 31713.811, -1.4, 12, 0, 73e-5, 0.93, 32828.439, 2.4, 56, 0, 71e-5, 5.91, 38785.898, 0.2, 37, 0, 69e-5, 2.2, 15613.742, -2.5, -16, 0, 66e-5, 3.87, 15.732, -2.5, -23, 0, 66e-5, 0.86, 25823.926, 0.2, 24, 0, 65e-5, 2.52, 8170.957, 1.5, 25, 0, 63e-5, 0.18, 8322.132, -0.3, 0, 0, 6e-4, 5.84, 8326.062, 1.5, 25, 0, 6e-4, 5.15, 8331.321, 1.5, 25, 0, 6e-4, 2.18, 8486.426, 1.5, 25, 0, 58e-5, 2.3, -1.731, -4, -44, 0, 58e-5, 5.43, 14357.138, -2, -16, 0, 57e-5, 3.09, 8294.91, 2, 29, 0, 57e-5, 4.67, -8362.473, -1, -21, 0, 56e-5, 4.15, 16833.151, -1, 0, 0, 54e-5, 1.93, 7056.329, -2, -19, 0, 54e-5, 5.27, 8315.574, -2, -19, 0, 52e-5, 5.6, 8311.418, -2, -19, 0, 52e-5, 2.7, -77.552, 0, 0, 0, 51e-5, 4.3, 7230.984, 2, 25, 0, 5e-4, 0.4, -0.508, 0, 0, 0, 49e-5, 5.4, 7211.433, -2, -19, 0, 49e-5, 4.4, 7216.693, -2, -19, 0, 49e-5, 4.3, 16864.631, 0, 24, 0, 49e-5, 2.2, 16869.234, -3, -26, 0, 47e-5, 6.1, 627.596, 0, 0, 0, 47e-5, 5, 12.619, 1, 7, 0, 45e-5, 4.9, -8815.018, -5, -69, 0, 44e-5, 1.6, 62.133, -2, -19, 0, 42e-5, 2.9, -13.118, -4, -44, 0, 42e-5, 4.1, -119.445, 0, 0, 0, 41e-5, 4.3, 22756.817, -3, -13, 0, 41e-5, 3.6, 8288.877, 2, 25, 0, 4e-4, 0.5, 6663.308, -2, -19, 0, 4e-4, 1.1, 8368.506, 2, 25, 0, 39e-5, 4.1, 6443.786, 2, 25, 0, 39e-5, 3.1, 16657.383, 3, 50, 0, 38e-5, 0.1, 16657.031, 3, 50, 0, 38e-5, 3, 16657.735, 3, 50, 0, 38e-5, 4.6, 23942.433, -1, 9, 0, 37e-5, 4.3, 15385.02, -1, 6, 0, 37e-5, 5, 548.678, 0, 0, 0, 36e-5, 1.8, 7213.352, -2, -19, 0, 36e-5, 1.7, 7214.774, -2, -19, 0, 35e-5, 1.1, 7777.936, 2, 25, 0, 35e-5, 1.6, -8.86, 0, 0, 0, 35e-5, 4.4, 23869.145, 2, 56, 0, 35e-5, 2, 6691.693, -2, -19, 0, 34e-5, 1.3, -1185.616, -2, -22, 0, 34e-5, 2.2, 23873.747, -1, 6, 0, 33e-5, 2, -235.287, 0, 0, 0, 33e-5, 3.1, 17913.987, 3, 50, 0, 33e-5, 1, 8351.233, -2, -19, 0],
    [487e-5, 4.6693, 628.30196, -0.027, 0, -0.01, 228e-5, 2.6746, -2.3012, 1.523, 25, -0.12, 15e-4, 3.372, 6585.76091, -2.16, -19, 0.1, 12e-4, 5.728, 14914.45233, -0.64, 6, 0, 108e-5, 3.969, 7700.38947, 1.55, 25, -0.1, 8e-4, 0.742, 8956.99338, 1.5, 25, -0.1, 254e-6, 6.002, 0.3286, 1.52, 25, -0.1, 21e-5, 0.144, 7842.3648, -2.21, -19, 0, 18e-5, 2.5, 16171.0562, -0.7, 6, 0, 13e-5, 0.44, 8399.6791, -0.4, 3, 0, 126e-6, 5.03, 8326.3902, 3, 50, 0, 12e-5, 5.77, 14286.1504, -0.6, 6, 0, 118e-6, 5.96, 8330.9926, 0, 0, 0, 11e-5, 1.8, 23243.1438, 0.9, 31, 0, 11e-5, 3.42, 5957.459, -2.1, -19, 0, 11e-5, 4.63, 1256.6039, -0.1, 0, 0, 99e-6, 4.7, -0.7113, 0, 0, 0, 7e-5, 0.04, 16029.0809, 3.1, 50, 0, 7e-5, 5.14, 8328.3391, 1.5, 25, 0, 7e-5, 5.85, 8329.0437, 1.5, 25, 0, 6e-5, 1.02, -1742.9305, -3.7, -44, 0, 6e-5, 3.1, 17285.6848, 3, 50, 0, 54e-6, 5.69, -0.352, 0, 0, 0, 43e-6, 0.52, 15.542, 0, 0, 0, 41e-6, 2.03, 2.63, 0, 0, 0, 4e-5, 0.1, 8470.667, -2.2, -19, 0, 4e-5, 4.01, 7072.088, 1.6, 25, 0, 36e-6, 2.93, -8.86, -0.3, 0, 0, 3e-5, 1.2, 22128.515, -2.8, -13, 0, 3e-5, 2.54, 15542.754, -0.7, 6, 0, 27e-6, 4.43, 7211.762, -0.7, 6, 0, 26e-6, 0.51, 15540.453, 0.9, 31, 0, 26e-6, 1.44, 15545.055, -2.2, -19, 0, 25e-6, 5.37, 7216.364, -3.7, -44, 0],
    [12e-6, 1.041, -2.3012, 1.52, 25, -0.1, 17e-7, 0.31, -0.711, 0, 0, 0]
  ];
  static QI_KB = [
    1640650479938e-6,
    15.218425,
    1642476703182e-6,
    15.21874996,
    1683430515601e-6,
    15.218750011,
    1752157640664e-6,
    15.218749978,
    1807675003759e-6,
    15.218620279,
    1883627765182e-6,
    15.218612292,
    19073691281e-4,
    15.218449176,
    1936603140413e-6,
    15.218425,
    193914552418e-5,
    15.218466998,
    19471807983e-4,
    15.218524844,
    1964362041824e-6,
    15.218533526,
    1987372340971e-6,
    15.218513908,
    1999653819126e-6,
    15.218530782,
    2007445469786e-6,
    15.218535181,
    2021324917146e-6,
    15.218526248,
    2047257232342e-6,
    15.218519654,
    2070282898213e-6,
    15.218425,
    207320487285e-5,
    15.218515221,
    2080144500926e-6,
    15.218530782,
    2086703688963e-6,
    15.218523776,
    2110033182763e-6,
    15.218425,
    2111190300888e-6,
    15.218425,
    2113731271005e-6,
    15.218515671,
    2120670840263e-6,
    15.218425,
    2123973309063e-6,
    15.218425,
    2125068997336e-6,
    15.218477932,
    2136026312633e-6,
    15.218472436,
    2156099495538e-6,
    15.218425,
    2159021324663e-6,
    15.218425,
    2162308575254e-6,
    15.218461742,
    2178485706538e-6,
    15.218425,
    2178759662849e-6,
    15.218445786,
    21853340208e-4,
    15.218425,
    2187525481425e-6,
    15.218425,
    2188621191481e-6,
    15.218437494,
    232214776e-2
  ];
  static QB = _ShouXingUtil2.decode("FrcFs22AFsckF2tsDtFqEtF1posFdFgiFseFtmelpsEfhkF2anmelpFlF1ikrotcnEqEq2FfqmcDsrFor22FgFrcgDscFs22FgEeFtE2sfFs22sCoEsaF2tsD1FpeE2eFsssEciFsFnmelpFcFhkF2tcnEqEpFgkrotcnEqrEtFermcDsrE222FgBmcmr22DaEfnaF222sD1FpeForeF2tssEfiFpEoeFssD1iFstEqFppDgFstcnEqEpFg11FscnEqrAoAF2ClAEsDmDtCtBaDlAFbAEpAAAAAD2FgBiBqoBbnBaBoAAAAAAAEgDqAdBqAFrBaBoACdAAf1AACgAAAeBbCamDgEifAE2AABa1C1BgFdiAAACoCeE1ADiEifDaAEqAAFe1AcFbcAAAAAF1iFaAAACpACmFmAAAAAAAACrDaAAADG0");
  static SHUO_KB = [1457698231017e-6, 29.53067166, 1546082512234e-6, 29.53085106, 16406407353e-4, 29.5306, 1642472151543e-6, 29.53085439, 16834305093e-4, 29.53086148, 1752148041079e-6, 29.53085097, 1807665420323e-6, 29.53059851, 18836181141e-4, 29.5306, 19073607047e-4, 29.5306, 19365962249e-4, 29.5306, 19391356753e-4, 29.5306, 1947168];
  static SB = _ShouXingUtil2.decode("EqoFscDcrFpmEsF2DfFideFelFpFfFfFiaipqti1ksttikptikqckstekqttgkqttgkqteksttikptikq2fjstgjqttjkqttgkqtekstfkptikq2tijstgjiFkirFsAeACoFsiDaDiADc1AFbBfgdfikijFifegF1FhaikgFag1E2btaieeibggiffdeigFfqDfaiBkF1kEaikhkigeidhhdiegcFfakF1ggkidbiaedksaFffckekidhhdhdikcikiakicjF1deedFhFccgicdekgiFbiaikcfi1kbFibefgEgFdcFkFeFkdcfkF1kfkcickEiFkDacFiEfbiaejcFfffkhkdgkaiei1ehigikhdFikfckF1dhhdikcfgjikhfjicjicgiehdikcikggcifgiejF1jkieFhegikggcikFegiegkfjebhigikggcikdgkaFkijcfkcikfkcifikiggkaeeigefkcdfcfkhkdgkegieidhijcFfakhfgeidieidiegikhfkfckfcjbdehdikggikgkfkicjicjF1dbidikFiggcifgiejkiegkigcdiegfggcikdbgfgefjF1kfegikggcikdgFkeeijcfkcikfkekcikdgkabhkFikaffcfkhkdgkegbiaekfkiakicjhfgqdq2fkiakgkfkhfkfcjiekgFebicggbedF1jikejbbbiakgbgkacgiejkijjgigfiakggfggcibFifjefjF1kfekdgjcibFeFkijcfkfhkfkeaieigekgbhkfikidfcjeaibgekgdkiffiffkiakF1jhbakgdki1dj1ikfkicjicjieeFkgdkicggkighdF1jfgkgfgbdkicggfggkidFkiekgijkeigfiskiggfaidheigF1jekijcikickiggkidhhdbgcfkFikikhkigeidieFikggikhkffaffijhidhhakgdkhkijF1kiakF1kfheakgdkifiggkigicjiejkieedikgdfcggkigieeiejfgkgkigbgikicggkiaideeijkefjeijikhkiggkiaidheigcikaikffikijgkiahi1hhdikgjfifaakekighie1hiaikggikhkffakicjhiahaikggikhkijF1kfejfeFhidikggiffiggkigicjiekgieeigikggiffiggkidheigkgfjkeigiegikifiggkidhedeijcfkFikikhkiggkidhh1ehigcikaffkhkiggkidhh1hhigikekfiFkFikcidhh1hitcikggikhkfkicjicghiediaikggikhkijbjfejfeFhaikggifikiggkigiejkikgkgieeigikggiffiggkigieeigekijcijikggifikiggkideedeijkefkfckikhkiggkidhh1ehijcikaffkhkiggkidhh1hhigikhkikFikfckcidhh1hiaikgjikhfjicjicgiehdikcikggifikigiejfejkieFhegikggifikiggfghigkfjeijkhigikggifikiggkigieeijcijcikfksikifikiggkidehdeijcfdckikhkiggkhghh1ehijikifffffkhsFngErD1pAfBoDd1BlEtFqA2AqoEpDqElAEsEeB2BmADlDkqBtC1FnEpDqnEmFsFsAFnllBbFmDsDiCtDmAB2BmtCgpEplCpAEiBiEoFqFtEqsDcCnFtADnFlEgdkEgmEtEsCtDmADqFtAFrAtEcCqAE1BoFqC1F1DrFtBmFtAC2ACnFaoCgADcADcCcFfoFtDlAFgmFqBq2bpEoAEmkqnEeCtAE1bAEqgDfFfCrgEcBrACfAAABqAAB1AAClEnFeCtCgAADqDoBmtAAACbFiAAADsEtBqAB2FsDqpFqEmFsCeDtFlCeDtoEpClEqAAFrAFoCgFmFsFqEnAEcCqFeCtFtEnAEeFtAAEkFnErAABbFkADnAAeCtFeAfBoAEpFtAABtFqAApDcCGJ");
  static decode(s) {
    const o = "0000000000";
    const o2 = o + o;
    s = s.replace(/J/g, "00");
    s = s.replace(/I/g, "000");
    s = s.replace(/H/g, "0000");
    s = s.replace(/G/g, "00000");
    s = s.replace(/t/g, "02");
    s = s.replace(/s/g, "002");
    s = s.replace(/r/g, "0002");
    s = s.replace(/q/g, "00002");
    s = s.replace(/p/g, "000002");
    s = s.replace(/o/g, "0000002");
    s = s.replace(/n/g, "00000002");
    s = s.replace(/m/g, "000000002");
    s = s.replace(/l/g, "0000000002");
    s = s.replace(/k/g, "01");
    s = s.replace(/j/g, "0101");
    s = s.replace(/i/g, "001");
    s = s.replace(/h/g, "001001");
    s = s.replace(/g/g, "0001");
    s = s.replace(/f/g, "00001");
    s = s.replace(/e/g, "000001");
    s = s.replace(/d/g, "0000001");
    s = s.replace(/c/g, "00000001");
    s = s.replace(/b/g, "000000001");
    s = s.replace(/a/g, "0000000001");
    s = s.replace(/A/g, o2 + o2 + o2);
    s = s.replace(/B/g, o2 + o2 + o);
    s = s.replace(/C/g, o2 + o2);
    s = s.replace(/D/g, o2 + o);
    s = s.replace(/E/g, o2);
    s = s.replace(/F/g, o);
    return s;
  }
  static nutationLon2(t) {
    let a = -1.742 * t;
    const t2 = t * t;
    let dl = 0;
    for (let i = 0, j = _ShouXingUtil2.NUT_B.length; i < j; i += 5) {
      dl += (_ShouXingUtil2.NUT_B[i + 3] + a) * Math.sin(_ShouXingUtil2.NUT_B[i] + _ShouXingUtil2.NUT_B[i + 1] * t + _ShouXingUtil2.NUT_B[i + 2] * t2);
      a = 0;
    }
    return dl / 100 / _ShouXingUtil2.SECOND_PER_RAD;
  }
  static eLon(t, n) {
    t /= 10;
    let v = 0, tn = 1;
    let n1, n2;
    let m;
    let c;
    let n0;
    const m0 = _ShouXingUtil2.XL0[2] - _ShouXingUtil2.XL0[1];
    for (let i = 0; i < 6; i++, tn *= t) {
      n1 = ~~_ShouXingUtil2.XL0[1 + i];
      n2 = ~~_ShouXingUtil2.XL0[2 + i];
      n0 = n2 - n1;
      if (n0 === 0) {
        continue;
      }
      if (n < 0) {
        m = n2;
      } else {
        m = ~~(3 * n * n0 / m0 + 0.5 + n1);
        if (i != 0) {
          m += 3;
        }
        if (m > n2) {
          m = n2;
        }
      }
      c = 0;
      for (let j = n1; j < m; j += 3) {
        c += _ShouXingUtil2.XL0[j] * Math.cos(_ShouXingUtil2.XL0[j + 1] + t * _ShouXingUtil2.XL0[j + 2]);
      }
      v += c * tn;
    }
    v /= _ShouXingUtil2.XL0[0];
    const t2 = t * t;
    return v + (-0.0728 - 2.7702 * t - 1.1019 * t2 - 0.0996 * t2 * t) / _ShouXingUtil2.SECOND_PER_RAD;
  }
  static mLon(t, n) {
    const obl = _ShouXingUtil2.XL1[0].length;
    let tn = 1;
    let v = 0;
    let j;
    let c;
    let t2 = t * t, t3 = t2 * t, t4 = t3 * t;
    const t5 = t4 * t;
    const tx = t - 10;
    v += (3.81034409 + 8399.684730072 * t - 3319e-8 * t2 + 311e-10 * t3 - 2033e-13 * t4) * _ShouXingUtil2.SECOND_PER_RAD;
    v += 5028.792262 * t + 1.1124406 * t2 + 7699e-8 * t3 - 23479e-9 * t4 - 178e-10 * t5;
    if (tx > 0) {
      v += -0.866 + 1.43 * tx + 0.054 * tx * tx;
    }
    t2 /= 1e4;
    t3 /= 1e8;
    t4 /= 1e8;
    n *= 6;
    if (n < 0) {
      n = obl;
    }
    for (let i = 0, x = _ShouXingUtil2.XL1.length; i < x; i++, tn *= t) {
      const f = _ShouXingUtil2.XL1[i];
      const l = f.length;
      let m = ~~(n * l / obl + 0.5);
      if (i > 0) {
        m += 6;
      }
      if (m >= l) {
        m = l;
      }
      for (j = 0, c = 0; j < m; j += 6) {
        c += f[j] * Math.cos(f[j + 1] + t * f[j + 2] + t2 * f[j + 3] + t3 * f[j + 4] + t4 * f[j + 5]);
      }
      v += c * tn;
    }
    return v / _ShouXingUtil2.SECOND_PER_RAD;
  }
  static gxcSunLon(t) {
    const t2 = t * t;
    return -20.49552 * (1 + (0.016708634 - 42037e-9 * t - 1267e-10 * t2) * Math.cos(-0.043126 + 628.301955 * t - 2732e-9 * t2)) / _ShouXingUtil2.SECOND_PER_RAD;
  }
  static ev(t) {
    const f = 628.307585 * t;
    return 628.332 + 21 * Math.sin(1.527 + f) + 0.44 * Math.sin(1.48 + f * 2) + 0.129 * Math.sin(5.82 + f) * t + 55e-5 * Math.sin(4.21 + f) * t * t;
  }
  static saLon(t, n) {
    return _ShouXingUtil2.eLon(t, n) + _ShouXingUtil2.nutationLon2(t) + _ShouXingUtil2.gxcSunLon(t) + Math.PI;
  }
  static dtExt(y, jsd) {
    const dy = (y - 1820) / 100;
    return -20 + jsd * dy * dy;
  }
  static dtCalc(y) {
    const size = _ShouXingUtil2.DT_AT.length;
    const y0 = _ShouXingUtil2.DT_AT[size - 2];
    const t0 = _ShouXingUtil2.DT_AT[size - 1];
    if (y >= y0) {
      const jsd = 31;
      if (y > y0 + 100) {
        return _ShouXingUtil2.dtExt(y, jsd);
      }
      return _ShouXingUtil2.dtExt(y, jsd) - (_ShouXingUtil2.dtExt(y0, jsd) - t0) * (y0 + 100 - y) / 100;
    }
    let i;
    for (i = 0; i < size; i += 5) {
      if (y < _ShouXingUtil2.DT_AT[i + 5]) {
        break;
      }
    }
    const t1 = (y - _ShouXingUtil2.DT_AT[i]) / (_ShouXingUtil2.DT_AT[i + 5] - _ShouXingUtil2.DT_AT[i]) * 10;
    const t2 = t1 * t1;
    const t3 = t2 * t1;
    return _ShouXingUtil2.DT_AT[i + 1] + _ShouXingUtil2.DT_AT[i + 2] * t1 + _ShouXingUtil2.DT_AT[i + 3] * t2 + _ShouXingUtil2.DT_AT[i + 4] * t3;
  }
  static dtT(t) {
    return _ShouXingUtil2.dtCalc(t / 365.2425 + 2e3) / _ShouXingUtil2.SECOND_PER_DAY;
  }
  static mv(t) {
    const v = 8399.71 - 914 * Math.sin(0.7848 + 8328.691425 * t + 1523e-7 * t * t);
    return v - (179 * Math.sin(2.543 + 15542.7543 * t) + 160 * Math.sin(0.1874 + 7214.0629 * t) + 62 * Math.sin(3.14 + 16657.3828 * t) + 34 * Math.sin(4.827 + 16866.9323 * t) + 22 * Math.sin(4.9 + 23871.4457 * t) + 12 * Math.sin(2.59 + 14914.4523 * t) + 7 * Math.sin(0.23 + 6585.7609 * t) + 5 * Math.sin(0.9 + 25195.624 * t) + 5 * Math.sin(2.32 - 7700.3895 * t) + 5 * Math.sin(3.88 + 8956.9934 * t) + 5 * Math.sin(0.49 + 7771.3771 * t));
  }
  static saLonT(w) {
    let v = 628.3319653318;
    let t = (w - 1.75347 - Math.PI) / v;
    v = _ShouXingUtil2.ev(t);
    t += (w - _ShouXingUtil2.saLon(t, 10)) / v;
    return t + (w - _ShouXingUtil2.saLon(t, -1)) / _ShouXingUtil2.ev(t);
  }
  static msaLon(t, mn, sn) {
    return _ShouXingUtil2.mLon(t, mn) + -34e-7 - (_ShouXingUtil2.eLon(t, sn) + _ShouXingUtil2.gxcSunLon(t) + Math.PI);
  }
  static msaLonT(w) {
    let v = 7771.37714500204;
    let t = (w + 1.08472) / v;
    t += (w - _ShouXingUtil2.msaLon(t, 3, 3)) / v;
    v = _ShouXingUtil2.mv(t) - _ShouXingUtil2.ev(t);
    t += (w - _ShouXingUtil2.msaLon(t, 20, 10)) / v;
    return t + (w - _ShouXingUtil2.msaLon(t, -1, 60)) / v;
  }
  static saLonT2(w) {
    const v = 628.3319653318;
    let t = (w - 1.75347 - Math.PI) / v;
    t -= (5297e-9 * t * t + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 2061e-7 * Math.cos(2.67823 + 628.307585 * t) * t) / v;
    return t + (w - _ShouXingUtil2.eLon(t, 8) - Math.PI + (20.5 + 17.2 * Math.sin(2.1824 - 33.75705 * t)) / _ShouXingUtil2.SECOND_PER_RAD) / v;
  }
  static msaLonT2(w) {
    let t, v = 7771.37714500204;
    t = (w + 1.08472) / v;
    let t2 = t * t;
    t -= (-3309e-8 * t2 + 0.10976 * Math.cos(0.784758 + 8328.6914246 * t + 152292e-9 * t2) + 0.02224 * Math.cos(0.1874 + 7214.0628654 * t - 21848e-8 * t2) - 0.03342 * Math.cos(4.669257 + 628.307585 * t)) / v;
    t2 = t * t;
    const l = _ShouXingUtil2.mLon(t, 20) - (4.8950632 + 628.3319653318 * t + 5297e-9 * t2 + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 2061e-7 * Math.cos(2.67823 + 628.307585 * t) * t + 349e-6 * Math.cos(4.6261 + 1256.61517 * t) - 20.5 / _ShouXingUtil2.SECOND_PER_RAD);
    v = 7771.38 - 914 * Math.sin(0.7848 + 8328.691425 * t + 1523e-7 * t2) - 179 * Math.sin(2.543 + 15542.7543 * t) - 160 * Math.sin(0.1874 + 7214.0629 * t);
    return t + (w - l) / v;
  }
  static qiHigh(w) {
    let t = _ShouXingUtil2.saLonT2(w) * 36525;
    t = t - _ShouXingUtil2.dtT(t) + _ShouXingUtil2.ONE_THIRD;
    const v = (t + 0.5) % 1 * _ShouXingUtil2.SECOND_PER_DAY;
    if (v < 1200 || v > _ShouXingUtil2.SECOND_PER_DAY - 1200) {
      t = _ShouXingUtil2.saLonT(w) * 36525 - _ShouXingUtil2.dtT(t) + _ShouXingUtil2.ONE_THIRD;
    }
    return t;
  }
  static shuoHigh(w) {
    let t = _ShouXingUtil2.msaLonT2(w) * 36525;
    t = t - _ShouXingUtil2.dtT(t) + _ShouXingUtil2.ONE_THIRD;
    const v = (t + 0.5) % 1 * _ShouXingUtil2.SECOND_PER_DAY;
    if (v < 1800 || v > _ShouXingUtil2.SECOND_PER_DAY - 1800) {
      t = _ShouXingUtil2.msaLonT(w) * 36525 - _ShouXingUtil2.dtT(t) + _ShouXingUtil2.ONE_THIRD;
    }
    return t;
  }
  static qiLow(w) {
    const v = 628.3319653318;
    let t = (w - 4.895062166) / v;
    t -= (53 * t * t + 334116 * Math.cos(4.67 + 628.307585 * t) + 2061 * Math.cos(2.678 + 628.3076 * t) * t) / v / 1e7;
    const n = 4895062166e-2 + 6283319653318e-3 * t + 53 * t * t + 334166 * Math.cos(4.669257 + 628.307585 * t) + 3489 * Math.cos(4.6261 + 1256.61517 * t) + 2060.6 * Math.cos(2.67823 + 628.307585 * t) * t - 994 - 834 * Math.sin(2.1824 - 33.75705 * t);
    t -= (n / 1e7 - w) / 628.332 + (32 * (t + 1.8) * (t + 1.8) - 20) / _ShouXingUtil2.SECOND_PER_DAY / 36525;
    return t * 36525 + _ShouXingUtil2.ONE_THIRD;
  }
  static shuoLow(w) {
    const v = 7771.37714500204;
    let t = (w + 1.08472) / v;
    t -= (-331e-7 * t * t + 0.10976 * Math.cos(0.785 + 8328.6914 * t) + 0.02224 * Math.cos(0.187 + 7214.0629 * t) - 0.03342 * Math.cos(4.669 + 628.3076 * t)) / v + (32 * (t + 1.8) * (t + 1.8) - 20) / _ShouXingUtil2.SECOND_PER_DAY / 36525;
    return t * 36525 + _ShouXingUtil2.ONE_THIRD;
  }
  static qiShuo(isQi, isHigh, jd, pc) {
    const w = isQi ? Math.floor((jd + pc - 2451259) / 365.2422 * 24) * Math.PI / 12 : Math.floor((jd + pc - 2451551) / 29.5306) * _ShouXingUtil2.PI_2;
    const d = isQi ? isHigh ? _ShouXingUtil2.qiHigh(w) : _ShouXingUtil2.qiLow(w) : isHigh ? _ShouXingUtil2.shuoHigh(w) : _ShouXingUtil2.shuoLow(w);
    return Math.floor(d + 0.5);
  }
  static calc(isQi, jd, kb, pc, fkb) {
    const size = kb.length;
    let d = 0;
    const j = jd + JulianDay.J2000;
    const f1 = kb[0] - pc;
    const f2 = kb[size - 1] - pc;
    if (j < f1 || j >= 2436935) {
      d = _ShouXingUtil2.qiShuo(isQi, true, j, pc);
    } else if (j >= f1 && j < f2) {
      let i;
      for (i = 0; i < size; i += 2) {
        if (j + pc < kb[i + 2]) {
          break;
        }
      }
      d = Math.floor(kb[i] + kb[i + 1] * Math.floor((j + pc - kb[i]) / kb[i + 1]) + 0.5);
      if (!isQi && d === 1683460) {
        d += 1;
      }
      d -= JulianDay.J2000;
    } else if (j >= f2) {
      d = _ShouXingUtil2.qiShuo(isQi, false, j, pc);
      const n = fkb.charCodeAt(Math.floor(isQi ? (j - f2) / 365.2422 * 24 : (j - f2) / 29.5306));
      if (n === 49) {
        d += 1;
      } else if (n === 50) {
        d -= 1;
      }
    }
    return d;
  }
  static calcShuo(jd) {
    return _ShouXingUtil2.calc(false, jd, _ShouXingUtil2.SHUO_KB, 14, _ShouXingUtil2.SB);
  }
  static calcQi(jd) {
    return _ShouXingUtil2.calc(true, jd, _ShouXingUtil2.QI_KB, 7, _ShouXingUtil2.QB);
  }
  static qiAccurate(w) {
    const t = _ShouXingUtil2.saLonT(w) * 36525;
    return t - _ShouXingUtil2.dtT(t) + _ShouXingUtil2.ONE_THIRD;
  }
  static qiAccurate2(jd) {
    const d = Math.PI / 12;
    const w = Math.floor((jd + 293) / 365.2422 * 24) * d;
    const a = _ShouXingUtil2.qiAccurate(w);
    if (a - jd > 5) {
      return _ShouXingUtil2.qiAccurate(w - d);
    }
    return a - jd < -5 ? _ShouXingUtil2.qiAccurate(w + d) : a;
  }
};
var SolarTerm = class _SolarTerm extends LoopTyme {
  static {
    __name(this, "SolarTerm");
  }
  static NAMES = ["冬至", "小寒", "大寒", "立春", "雨水", "惊蛰", "春分", "清明", "谷雨", "立夏", "小满", "芒种", "夏至", "小暑", "大暑", "立秋", "处暑", "白露", "秋分", "寒露", "霜降", "立冬", "小雪", "大雪"];
  year;
  cursoryJulianDay;
  constructor(year, indexOrName) {
    super(_SolarTerm.NAMES, indexOrName);
    let y = _SolarTerm.numeric(year, "solar term year");
    if (typeof indexOrName === "number") {
      const size = _SolarTerm.NAMES.length;
      y = ~~((y * size + indexOrName) / size);
    }
    const jd = Math.floor((y - 2e3) * 365.2422 + 180);
    let w = Math.floor((jd - 355 + 183) / 365.2422) * 365.2422 + 355;
    if (ShouXingUtil.calcQi(w) > jd) {
      w -= 365.2422;
    }
    this.year = y;
    this.cursoryJulianDay = ShouXingUtil.calcQi(w + 15.2184 * this.index);
  }
  static fromIndex(year, index) {
    return new _SolarTerm(year, _SolarTerm.numeric(index, "solar term index"));
  }
  static fromName(year, name) {
    return new _SolarTerm(year, name);
  }
  next(n) {
    const size = this.getSize();
    const i = this.index + n;
    return _SolarTerm.fromIndex(~~((this.year * size + i) / size), this.indexOfBy(i));
  }
  isJie() {
    return this.index % 2 === 1;
  }
  isQi() {
    return this.index % 2 === 0;
  }
  getJulianDay() {
    return JulianDay.fromJulianDay(ShouXingUtil.qiAccurate2(this.cursoryJulianDay) + JulianDay.J2000);
  }
  getSolarDay() {
    return JulianDay.fromJulianDay(this.cursoryJulianDay + JulianDay.J2000).getSolarDay();
  }
  getYear() {
    return this.year;
  }
  getCursoryJulianDay() {
    return this.cursoryJulianDay;
  }
};
var SolarTermDay = class extends AbstractCultureDay {
  static {
    __name(this, "SolarTermDay");
  }
  constructor(solarTerm, dayIndex) {
    super(solarTerm, dayIndex);
  }
  getSolarTerm() {
    return this.culture;
  }
};
var SolarYear = class _SolarYear extends YearUnit {
  static {
    __name(this, "SolarYear");
  }
  constructor(year) {
    const y = _SolarYear.numeric(year, "solar year");
    _SolarYear.validate(y);
    super(y);
  }
  static validate(year) {
    _SolarYear.validateRange(year, 1, 9999, "solar year");
  }
  static fromYear(year) {
    return new _SolarYear(year);
  }
  getDayCount() {
    if (this.getYear() === 1582) {
      return 355;
    }
    return this.isLeap() ? 366 : 365;
  }
  isLeap() {
    const y = this.getYear();
    if (y < 1600) {
      return y % 4 === 0;
    }
    return y % 4 === 0 && y % 100 !== 0 || y % 400 === 0;
  }
  getName() {
    return `${this.getYear()}年`;
  }
  next(n) {
    return _SolarYear.fromYear(this.getYear() + n);
  }
  getMonths() {
    const l = [];
    const y = this.getYear();
    for (let i = 1; i < 13; i++) {
      l.push(SolarMonth.fromYm(y, i));
    }
    return l;
  }
  getSeasons() {
    const l = [];
    const y = this.getYear();
    for (let i = 0; i < 4; i++) {
      l.push(SolarSeason.fromIndex(y, i));
    }
    return l;
  }
  getHalfYears() {
    const l = [];
    const y = this.getYear();
    for (let i = 0; i < 2; i++) {
      l.push(SolarHalfYear.fromIndex(y, i));
    }
    return l;
  }
  getRabByungYear() {
    return RabByungYear.fromYear(this.getYear());
  }
};
var SolarHalfYear = class _SolarHalfYear extends YearUnit {
  static {
    __name(this, "SolarHalfYear");
  }
  static NAMES = ["上半年", "下半年"];
  index;
  constructor(year, index) {
    const y = _SolarHalfYear.numeric(year, "solar year");
    const i = _SolarHalfYear.numeric(index, "solar half year index");
    _SolarHalfYear.validate(y, i);
    super(y);
    this.index = i;
  }
  static validate(year, index) {
    _SolarHalfYear.validateRange(index, 0, 1, "solar half year index");
    SolarYear.validate(year);
  }
  static fromIndex(year, index) {
    return new _SolarHalfYear(year, index);
  }
  getSolarYear() {
    return SolarYear.fromYear(this.getYear());
  }
  getIndex() {
    return this.index;
  }
  getName() {
    return _SolarHalfYear.NAMES[this.index];
  }
  toString() {
    return this.getSolarYear().toString() + this.getName();
  }
  next(n) {
    const i = this.index + n;
    return _SolarHalfYear.fromIndex(~~((this.getYear() * 2 + i) / 2), this.indexOf(i, 2));
  }
  getMonths() {
    const l = [];
    const y = this.getYear();
    for (let i = 1; i < 7; i++) {
      l.push(SolarMonth.fromYm(y, this.index * 6 + i));
    }
    return l;
  }
  getSeasons() {
    const l = [];
    const y = this.getYear();
    for (let i = 0; i < 2; i++) {
      l.push(SolarSeason.fromIndex(y, this.index * 2 + i));
    }
    return l;
  }
};
var SolarSeason = class _SolarSeason extends YearUnit {
  static {
    __name(this, "SolarSeason");
  }
  static NAMES = ["一季度", "二季度", "三季度", "四季度"];
  index;
  constructor(year, index) {
    const y = _SolarSeason.numeric(year, "solar year");
    const i = _SolarSeason.numeric(index, "solar season index");
    _SolarSeason.validate(y, i);
    super(y);
    this.index = i;
  }
  static validate(year, index) {
    _SolarSeason.validateRange(index, 0, 3, "solar season index");
    SolarYear.validate(year);
  }
  static fromIndex(year, index) {
    return new _SolarSeason(year, index);
  }
  getSolarYear() {
    return SolarYear.fromYear(this.getYear());
  }
  getIndex() {
    return this.index;
  }
  getName() {
    return _SolarSeason.NAMES[this.index];
  }
  toString() {
    return this.getSolarYear().toString() + this.getName();
  }
  next(n) {
    const i = this.index + n;
    return _SolarSeason.fromIndex(~~((this.getYear() * 4 + i) / 4), this.indexOf(i, 4));
  }
  getMonths() {
    const l = [];
    const y = this.getYear();
    for (let i = 1; i < 4; i++) {
      l.push(SolarMonth.fromYm(y, this.index * 3 + i));
    }
    return l;
  }
};
var SolarMonth = class _SolarMonth extends MonthUnit {
  static {
    __name(this, "SolarMonth");
  }
  static NAMES = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
  static DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  constructor(year, month) {
    const y = _SolarMonth.numeric(year, "solar year");
    const m = _SolarMonth.numeric(month, "solar month");
    _SolarMonth.validate(y, m);
    super(y, m);
  }
  static validate(year, month) {
    _SolarMonth.validateRange(month, 1, 12, "solar month");
    SolarYear.validate(year);
  }
  static fromYm(year, month) {
    return new _SolarMonth(year, month);
  }
  getSolarYear() {
    return SolarYear.fromYear(this.getYear());
  }
  getDayCount() {
    const m = this.getMonth();
    if (this.getYear() === 1582 && m === 10) {
      return 21;
    }
    let d = _SolarMonth.DAYS[this.getIndexInYear()];
    if (m === 2 && this.getSolarYear().isLeap()) {
      d++;
    }
    return d;
  }
  getIndexInYear() {
    return this.getMonth() - 1;
  }
  getSeason() {
    return SolarSeason.fromIndex(this.getYear(), ~~(this.getIndexInYear() / 3));
  }
  getWeekCount(start) {
    return Math.ceil((this.indexOf(SolarDay.fromYmd(this.getYear(), this.getMonth(), 1).getWeek().getIndex() - start, 7) + this.getDayCount()) / 7);
  }
  getName() {
    return _SolarMonth.NAMES[this.getIndexInYear()];
  }
  toString() {
    return this.getSolarYear().toString() + this.getName();
  }
  next(n) {
    const i = this.getMonth() - 1 + n;
    return _SolarMonth.fromYm(~~((this.getYear() * 12 + i) / 12), this.indexOf(i, 12) + 1);
  }
  getWeeks(start) {
    const l = [];
    const y = this.getYear();
    const m = this.getMonth();
    for (let i = 0, j = this.getWeekCount(start); i < j; i++) {
      l.push(SolarWeek.fromYm(y, m, i, start));
    }
    return l;
  }
  getDays() {
    const l = [];
    const y = this.getYear();
    const m = this.getMonth();
    for (let i = 1, j = this.getDayCount(); i <= j; i++) {
      l.push(SolarDay.fromYmd(y, m, i));
    }
    return l;
  }
  getFirstDay() {
    return SolarDay.fromYmd(this.getYear(), this.getMonth(), 1);
  }
};
var SolarWeek = class _SolarWeek extends WeekUnit {
  static {
    __name(this, "SolarWeek");
  }
  constructor(year, month, index, start) {
    const y = _SolarWeek.numeric(year, "solar year");
    const m = _SolarWeek.numeric(month, "solar month");
    const i = _SolarWeek.numeric(index, "solar week index");
    const s = _SolarWeek.numeric(start, "week index");
    _SolarWeek.validate(y, m, i, s);
    super(y, m, i, s);
  }
  static validate(year, month, index, start) {
    WeekUnit.validate(year, month, index, start);
    const m = SolarMonth.fromYm(year, month);
    if (index >= m.getWeekCount(start)) {
      throw new Error(`illegal solar week index: ${index} in month: ${m}`);
    }
  }
  static fromYm(year, month, index, start) {
    return new _SolarWeek(year, month, index, start);
  }
  getSolarMonth() {
    return SolarMonth.fromYm(this.year, this.month);
  }
  getIndexInYear() {
    let i = 0;
    const firstDay = this.getFirstDay();
    let w = _SolarWeek.fromYm(this.year, 1, 0, this.start);
    while (!w.getFirstDay().equals(firstDay)) {
      w = w.next(1);
      i++;
    }
    return i;
  }
  getName() {
    return WeekUnit.NAMES[this.index];
  }
  toString() {
    return this.getSolarMonth().toString() + this.getName();
  }
  next(n) {
    let d = this.index + n;
    let m = this.getSolarMonth();
    if (n > 0) {
      let weekCount = m.getWeekCount(this.start);
      while (d >= weekCount) {
        d -= weekCount;
        m = m.next(1);
        if (m.getFirstDay().getWeek().getIndex() !== this.start) {
          d += 1;
        }
        weekCount = m.getWeekCount(this.start);
      }
    } else if (n < 0) {
      while (d < 0) {
        if (m.getFirstDay().getWeek().getIndex() !== this.start) {
          d -= 1;
        }
        m = m.next(-1);
        d += m.getWeekCount(this.start);
      }
    }
    return _SolarWeek.fromYm(m.getYear(), m.getMonth(), d, this.start);
  }
  getFirstDay() {
    const firstDay = SolarDay.fromYmd(this.year, this.month, 1);
    return firstDay.next(this.index * 7 - this.indexOf(firstDay.getWeek().getIndex() - this.start, 7));
  }
  getDays() {
    const l = [];
    const d = this.getFirstDay();
    l.push(d);
    for (let i = 1; i < 7; i++) {
      l.push(d.next(i));
    }
    return l;
  }
  equals(o) {
    return o && o.getFirstDay().equals(this.getFirstDay());
  }
};
var SolarDay = class _SolarDay extends DayUnit {
  static {
    __name(this, "SolarDay");
  }
  static NAMES = ["1日", "2日", "3日", "4日", "5日", "6日", "7日", "8日", "9日", "10日", "11日", "12日", "13日", "14日", "15日", "16日", "17日", "18日", "19日", "20日", "21日", "22日", "23日", "24日", "25日", "26日", "27日", "28日", "29日", "30日", "31日"];
  constructor(year, month, day) {
    const y = _SolarDay.numeric(year, "solar year");
    const m = _SolarDay.numeric(month, "solar month");
    const d = _SolarDay.numeric(day, "solar day");
    _SolarDay.validate(y, m, d);
    super(y, m, d);
  }
  static validate(year, month, day) {
    let illegal = day < 1;
    if (!illegal) {
      if (year === 1582 && month === 10) {
        illegal = day > 4 && day < 15 || day > 31;
      } else {
        illegal = day > SolarMonth.fromYm(year, month).getDayCount();
      }
    }
    if (illegal) {
      throw new Error(`illegal solar day: ${year}-${month}-${day}`);
    }
  }
  static fromYmd(year, month, day) {
    return new _SolarDay(year, month, day);
  }
  getSolarMonth() {
    return SolarMonth.fromYm(this.year, this.month);
  }
  getWeek() {
    return this.getJulianDay().getWeek();
  }
  getConstellation() {
    const m = this.month - 1;
    const offset = this.day > [19, 18, 20, 19, 20, 21, 22, 22, 22, 23, 22, 21][m] ? 1 : 0;
    return Constellation.fromIndex(9 + m + offset);
  }
  getName() {
    return _SolarDay.NAMES[this.day - 1];
  }
  toString() {
    return this.getSolarMonth().toString() + this.getName();
  }
  next(n) {
    return this.getJulianDay().next(n).getSolarDay();
  }
  isBefore(target) {
    return this.getCompareIndex() < target.getCompareIndex();
  }
  isAfter(target) {
    return this.getCompareIndex() > target.getCompareIndex();
  }
  getTerm() {
    return this.getTermDay().getSolarTerm();
  }
  getTermDay() {
    let y = this.year;
    let i = this.month * 2;
    if (i === 24) {
      y += 1;
      i = 0;
    }
    let term = SolarTerm.fromIndex(y, i + 1);
    let day = term.getSolarDay();
    while (this.isBefore(day)) {
      term = term.next(-1);
      day = term.getSolarDay();
    }
    return new SolarTermDay(term, this.subtract(day));
  }
  getSolarWeek(start) {
    return SolarWeek.fromYm(this.year, this.month, Math.ceil((this.getDay() + _SolarDay.fromYmd(this.year, this.month, 1).getWeek().next(-start).getIndex()) / 7) - 1, start);
  }
  getPhenologyDay() {
    const d = this.getTermDay();
    const dayIndex = d.getDayIndex();
    let index = ~~(dayIndex / 5);
    if (index > 2) {
      index = 2;
    }
    const term = d.getSolarTerm();
    return new PhenologyDay(Phenology.fromIndex(term.getYear(), term.getIndex() * 3 + index), dayIndex - index * 5);
  }
  getPhenology() {
    return this.getPhenologyDay().getPhenology();
  }
  getDogDay() {
    const d0 = Event.builder().termHeavenStem(12, 6, 20).build().getSolarDay(this.year);
    const d1 = Event.builder().termHeavenStem(12, 6, 30).build().getSolarDay(this.year);
    const d2 = Event.builder().termHeavenStem(15, 6, 0).build().getSolarDay(this.year);
    if (null === d0 || null === d1 || null === d2) {
      return null;
    }
    if (this.isBefore(d0) || this.isAfter(d2.next(9))) {
      return null;
    }
    if (!this.isBefore(d2)) {
      return new DogDay(Dog.fromIndex(2), this.subtract(d2));
    }
    return this.isBefore(d1) ? new DogDay(Dog.fromIndex(0), this.subtract(d0)) : new DogDay(Dog.fromIndex(1), this.subtract(d1));
  }
  getPlumRainDay() {
    const start = Event.builder().termHeavenStem(11, 2, 0).build().getSolarDay(this.year);
    const end = Event.builder().termEarthBranch(13, 7, 0).build().getSolarDay(this.year);
    if (null === start || null === end) {
      return null;
    }
    if (this.isBefore(start) || this.isAfter(end)) {
      return null;
    }
    return this.equals(end) ? new PlumRainDay(PlumRain.fromIndex(1), 0) : new PlumRainDay(PlumRain.fromIndex(0), this.subtract(start));
  }
  getHideHeavenStemDay() {
    const dayCounts = [3, 5, 7, 9, 10, 30];
    let term = this.getTerm();
    if (term.isQi()) {
      term = term.next(-1);
    }
    let dayIndex = this.subtract(term.getSolarDay());
    const startIndex = (term.getIndex() - 1) * 3;
    const data = "93705542220504xx1513904541632524533533105544806564xx7573304542018584xx95".substring(startIndex, startIndex + 6);
    let days = 0;
    let heavenStemIndex = 0;
    let typeIndex = 0;
    while (typeIndex < 3) {
      const i = typeIndex * 2;
      const d = data.substring(i, i + 1);
      let count = 0;
      if (d != "x") {
        heavenStemIndex = parseInt(d, 10);
        count = dayCounts[parseInt(data.substring(i + 1, i + 2), 10)];
        days += count;
      }
      if (dayIndex <= days) {
        dayIndex -= days - count;
        break;
      }
      typeIndex++;
    }
    let type;
    if (typeIndex === 0) {
      type = 0;
    } else if (typeIndex === 1) {
      type = 1;
    } else {
      type = 2;
    }
    return new HideHeavenStemDay(new HideHeavenStem(heavenStemIndex, type), dayIndex);
  }
  getNineDay() {
    let start = SolarTerm.fromIndex(this.year + 1, 0).getSolarDay();
    if (this.isBefore(start)) {
      start = SolarTerm.fromIndex(this.year, 0).getSolarDay();
    }
    const end = start.next(81);
    if (this.isBefore(start) || !this.isBefore(end)) {
      return null;
    }
    const days = this.subtract(start);
    return new NineDay(Nine.fromIndex(~~(days / 9)), days % 9);
  }
  getIndexInYear() {
    return this.subtract(_SolarDay.fromYmd(this.year, 1, 1));
  }
  subtract(target) {
    return ~~this.getJulianDay().subtract(target.getJulianDay());
  }
  getJulianDay() {
    return JulianDay.fromYmdHms(this.year, this.month, this.day, 0, 0, 0);
  }
  getLunarDay() {
    let m = LunarMonth.fromYm(this.year, this.month);
    let days = this.subtract(m.getFirstJulianDay().getSolarDay());
    while (days < 0) {
      m = m.next(-1);
      days += m.getDayCount();
    }
    return LunarDay.fromYmd(m.getYear(), m.getMonthWithLeap(), days + 1);
  }
  getRabByungDay() {
    return RabByungDay.fromSolarDay(this);
  }
  getSixtyCycleDay() {
    return SixtyCycleDay.fromSolarDay(this);
  }
  getLegalHoliday() {
    return LegalHoliday.fromYmd(this.year, this.month, this.day);
  }
  getFestival() {
    return SolarFestival.fromYmd(this.year, this.month, this.day);
  }
  getPhaseDay() {
    const month = this.getLunarDay().getLunarMonth().next(1);
    let p = Phase.fromIndex(month.getYear(), month.getMonthWithLeap(), 0);
    let d = p.getSolarDay();
    while (d.isAfter(this)) {
      p = p.next(-1);
      d = p.getSolarDay();
    }
    return new PhaseDay(p, this.subtract(d));
  }
  getPhase() {
    return this.getPhaseDay().getPhase();
  }
  getNineStar() {
    const winterSolstice = SolarTerm.fromIndex(this.year, 0).getSolarDay();
    const summerSolstice = SolarTerm.fromIndex(this.year, 12).getSolarDay();
    const nextWinterSolstice = SolarTerm.fromIndex(this.year + 1, 0).getSolarDay();
    const w = winterSolstice.next(winterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
    const s = summerSolstice.next(summerSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
    const n = nextWinterSolstice.next(nextWinterSolstice.getLunarDay().getSixtyCycle().stepsCloseTo(0));
    if (this.isBefore(w)) {
      return NineStar.fromIndex(w.subtract(this) - 1);
    }
    if (this.isBefore(s)) {
      return NineStar.fromIndex(this.subtract(w));
    }
    return NineStar.fromIndex(this.isBefore(n) ? n.subtract(this) - 1 : this.subtract(n));
  }
  getHijriDay() {
    let d = this.subtract(new _SolarDay(622, 7, 16));
    const z = Math.floor(d / 10631);
    d -= z * 10631;
    const y = Math.floor((d + 0.5) / 354.366);
    d -= Math.floor(y * 354.366 + 0.5);
    const m = Math.floor((d + 0.11) / 29.51);
    d -= Math.floor(m * 29.5 + 0.5);
    return HijriDay.fromYmd(z * 30 + y + 1, m + 1, d + 1);
  }
};
var SolarTime = class _SolarTime extends SecondUnit {
  static {
    __name(this, "SolarTime");
  }
  constructor(year, month, day, hour, minute, second) {
    const y = _SolarTime.numeric(year, "solar year");
    const m = _SolarTime.numeric(month, "solar month");
    const d = _SolarTime.numeric(day, "solar day");
    const h = _SolarTime.numeric(hour, "hour");
    const n = _SolarTime.numeric(minute, "minute");
    const s = _SolarTime.numeric(second, "second");
    _SolarTime.validate(y, m, d, h, n, s);
    super(y, m, d, h, n, s);
  }
  static validate(year, month, day, hour, minute, second) {
    SecondUnit.validate(year, month, day, hour, minute, second);
    SolarDay.validate(year, month, day);
  }
  static fromYmdHms(year, month, day, hour, minute, second) {
    return new _SolarTime(year, month, day, hour, minute, second);
  }
  getSolarDay() {
    return SolarDay.fromYmd(this.getYear(), this.getMonth(), this.getDay());
  }
  getName() {
    const h = (this.hour < 10 ? "0" : "") + this.hour;
    const m = (this.minute < 10 ? "0" : "") + this.minute;
    const s = (this.second < 10 ? "0" : "") + this.second;
    return `${h}:${m}:${s}`;
  }
  toString() {
    return `${this.getSolarDay()} ${this.getName()}`;
  }
  next(n) {
    if (n === 0) {
      return _SolarTime.fromYmdHms(this.year, this.month, this.day, this.hour, this.minute, this.second);
    }
    const t = this.getSecondsInDay() + n;
    const s = this.indexOf(t, 86400);
    const d = this.getSolarDay().next(Math.floor(t / 86400));
    return _SolarTime.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), ~~(s / 3600), ~~(s % 3600 / 60), s % 60);
  }
  isBefore(target) {
    return this.getCompareIndex() < target.getCompareIndex();
  }
  isAfter(target) {
    return this.getCompareIndex() > target.getCompareIndex();
  }
  getTerm() {
    let term = this.getSolarDay().getTerm();
    if (this.isBefore(term.getJulianDay().getSolarTime())) {
      term = term.next(-1);
    }
    return term;
  }
  getPhenology() {
    let p = this.getSolarDay().getPhenology();
    if (this.isBefore(p.getJulianDay().getSolarTime())) {
      p = p.next(-1);
    }
    return p;
  }
  getJulianDay() {
    return JulianDay.fromYmdHms(this.year, this.month, this.day, this.hour, this.minute, this.second);
  }
  subtract(target) {
    return this.getSolarDay().subtract(target.getSolarDay()) * 86400 + this.getSecondsInDay() - target.getSecondsInDay();
  }
  getLunarHour() {
    const d = this.getSolarDay().getLunarDay();
    return LunarHour.fromYmdHms(d.getYear(), d.getMonth(), d.getDay(), this.hour, this.minute, this.second);
  }
  getSixtyCycleHour() {
    return SixtyCycleHour.fromSolarTime(this);
  }
  getPhase() {
    const month = this.getLunarHour().getLunarDay().getLunarMonth().next(1);
    let p = Phase.fromIndex(month.getYear(), month.getMonthWithLeap(), 0);
    while (p.getSolarTime().isAfter(this)) {
      p = p.next(-1);
    }
    return p;
  }
};
var LegalHoliday = class _LegalHoliday extends AbstractTyme {
  static {
    __name(this, "LegalHoliday");
  }
  static NAMES = ["元旦", "春节", "清明节", "劳动节", "端午节", "中秋节", "国庆节", "国庆中秋", "抗战胜利日"];
  static DATA = "2001122900+032001123000+022002010110+002002010210-012002010310-022002020901+032002021001+022002021211+002002021311-012002021411-022002021511-032002021611-042002021711-052002021811-062002042703+042002042803+032002050113+002002050213-012002050313-022002050413-032002050513-042002050613-052002050713-062002092806+032002092906+022002100116+002002100216-012002100316-022002100416-032002100516-042002100616-052002100716-062003010110+002003020111+002003020211-012003020311-022003020411-032003020511-042003020611-052003020711-062003020801-072003020901-082003042603+052003042703+042003050113+002003050213-012003050313-022003050413-032003050513-042003050613-052003050713-062003092706+042003092806+032003100116+002003100216-012003100316-022003100416-032003100516-042003100616-052003100716-062004010110+002004011701+052004011801+042004012211+002004012311-012004012411-022004012511-032004012611-042004012711-052004012811-062004050113+002004050213-012004050313-022004050413-032004050513-042004050613-052004050713-062004050803-072004050903-082004100116+002004100216-012004100316-022004100416-032004100516-042004100616-052004100716-062004100906-082004101006-092005010110+002005010210-012005010310-022005020501+042005020601+032005020911+002005021011-012005021111-022005021211-032005021311-042005021411-052005021511-062005043003+012005050113+002005050213-012005050313-022005050413-032005050513-042005050613-052005050713-062005050803-072005100116+002005100216-012005100316-022005100416-032005100516-042005100616-052005100716-062005100806-072005100906-082005123100+012006010110+002006010210-012006010310-022006012801+012006012911+002006013011-012006013111-022006020111-032006020211-042006020311-052006020411-062006020501-072006042903+022006043003+012006050113+002006050213-012006050313-022006050413-032006050513-042006050613-052006050713-062006093006+012006100116+002006100216-012006100316-022006100416-032006100516-042006100616-052006100716-062006100806-072006123000+022006123100+012007010110+002007010210-012007010310-022007021701+012007021811+002007021911-012007022011-022007022111-032007022211-042007022311-052007022411-062007022501-072007042803+032007042903+022007050113+002007050213-012007050313-022007050413-032007050513-042007050613-052007050713-062007092906+022007093006+012007100116+002007100216-012007100316-022007100416-032007100516-042007100616-052007100716-062007122900+032007123010+022007123110+012008010110+002008020201+042008020301+032008020611+002008020711-012008020811-022008020911-032008021011-042008021111-052008021211-062008040412+002008040512-012008040612-022008050113+002008050213-012008050313-022008050403-032008060714+012008060814+002008060914-012008091315+012008091415+002008091515-012008092706+042008092806+032008092916+022008093016+012008100116+002008100216-012008100316-022008100416-032008100516-042009010110+002009010210-012009010310-022009010400-032009012401+012009012511+002009012611-012009012711-022009012811-032009012911-042009013011-052009013111-062009020101-072009040412+002009040512-012009040612-022009050113+002009050213-012009050313-022009052814+002009052914-012009053014-022009053104-032009092706+042009100116+002009100216-012009100316-022009100416-032009100515-022009100615-032009100715-042009100815-052009101005-072010010110+002010010210-012010010310-022010021311+002010021411-012010021511-022010021611-032010021711-042010021811-052010021911-062010022001-072010022101-082010040312+022010040412+012010040512+002010050113+002010050213-012010050313-022010061204+042010061304+032010061414+022010061514+012010061614+002010091905+032010092215+002010092315-012010092415-022010092505-032010092606+052010100116+002010100216-012010100316-022010100416-032010100516-042010100616-052010100716-062010100906-082011010110+002011010210-012011010310-022011013001+042011020211+012011020311+002011020411-012011020511-022011020611-032011020711-042011020811-052011021201-092011040202+032011040312+022011040412+012011040512+002011043013+012011050113+002011050213-012011060414+022011060514+012011060614+002011091015+022011091115+012011091215+002011100116+002011100216-012011100316-022011100416-032011100516-042011100616-052011100716-062011100806-072011100906-082011123100+012012010110+002012010210-012012010310-022012012101+022012012211+012012012311+002012012411-012012012511-022012012611-032012012711-042012012811-052012012901-062012033102+042012040102+032012040212+022012040312+012012040412+002012042803+032012042913+022012043013+012012050113+002012050203-012012062214+012012062314+002012062414-012012092905+012012093015+002012100116+002012100216-012012100316-022012100416-032012100516-042012100616-052012100716-062012100806-072013010110+002013010210-012013010310-022013010500-042013010600-052013020911+012013021011+002013021111-012013021211-022013021311-032013021411-042013021511-052013021601-062013021701-072013040412+002013040512-012013040612-022013042703+042013042803+032013042913+022013043013+012013050113+002013060804+042013060904+032013061014+022013061114+012013061214+002013091915+002013092015-012013092115-022013092205-032013092906+022013100116+002013100216-012013100316-022013100416-032013100516-042013100616-052013100716-062014010110+002014012601+052014013111+002014020111-012014020211-022014020311-032014020411-042014020511-052014020611-062014020801-082014040512+002014040612-012014040712-022014050113+002014050213-012014050313-022014050403-032014053114+022014060114+012014060214+002014090615+022014090715+012014090815+002014092806+032014100116+002014100216-012014100316-022014100416+002014100516-042014100616-052014100716-062014101106-102015010110+002015010210-012015010310-022015010400-032015021501+042015021811+012015021911+002015022011-012015022111-022015022211-032015022311-042015022411-052015022801-092015040412+012015040512+002015040612-012015050113+002015050213-012015050313-022015062014+002015062114-012015062214-022015090318+002015090418-012015090518-022015090608-032015092615+012015092715+002015100116+002015100216-012015100316-022015100416+002015100516-042015100616-052015100716-062015101006-092016010110+002016010210-012016010310-022016020601+022016020711+012016020811+002016020911-012016021011-022016021111-032016021211-042016021311-052016021401-062016040212+022016040312+012016040412+002016043013+012016050113+002016050213-012016060914+002016061014-012016061114-022016061204-032016091515+002016091615-012016091715-022016091805-032016100116+002016100216-012016100316-022016100416-032016100516-042016100616-052016100716-062016100806-072016100906-082016123110+012017010110+002017010210-012017012201+062017012711+012017012811+002017012911-012017013011-022017013111-032017020111-042017020211-052017020401-072017040102+032017040212+022017040312+012017040412+002017042913+022017043013+012017050113+002017052704+032017052814+022017052914+012017053014+002017093006+012017100116+002017100216-012017100316-022017100415+002017100516-042017100616-052017100716-062017100816-072017123010+022017123110+012018010110+002018021101+052018021511+012018021611+002018021711-012018021811-022018021911-032018022011-042018022111-052018022401-082018040512+002018040612-012018040712-022018040802-032018042803+032018042913+022018043013+012018050113+002018061614+022018061714+012018061814+002018092215+022018092315+012018092415+002018092906+022018093006+012018100116+002018100216-012018100316-022018100416-032018100516-042018100616-052018100716-062018122900+032018123010+022018123110+012019010110+002019020201+032019020301+022019020411+012019020511+002019020611-012019020711-022019020811-032019020911-042019021011-052019040512+002019040612-012019040712-022019042803+032019050113+002019050213-012019050313-022019050413-032019050503-042019060714+002019060814-012019060914-022019091315+002019091415-012019091515-022019092906+022019100116+002019100216-012019100316-022019100416-032019100516-042019100616-052019100716-062019101206-112020010110+002020011901+062020012411+012020012511+002020012611-012020012711-022020012811-032020012911-042020013011-052020013111-062020020111-072020020211-082020040412+002020040512-012020040612-022020042603+052020050113+002020050213-012020050313-022020050413-032020050513-042020050903-082020062514+002020062614-012020062714-022020062804-032020092707+042020100117+002020100216-012020100316-022020100416-032020100516-042020100616-052020100716-062020100816-072020101006-092021010110+002021010210-012021010310-022021020701+052021021111+012021021211+002021021311-012021021411-022021021511-032021021611-042021021711-052021022001-082021040312+012021040412+002021040512-012021042503+062021050113+002021050213-012021050313-022021050413-032021050513-042021050803-072021061214+022021061314+012021061414+002021091805+032021091915+022021092015+012021092115+002021092606+052021100116+002021100216-012021100316-022021100416-032021100516-042021100616-052021100716-062021100906-082022010110+002022010210-012022010310-022022012901+032022013001+022022013111+012022020111+002022020211-012022020311-022022020411-032022020511-042022020611-052022040202+032022040312+022022040412+012022040512+002022042403+072022043013+012022050113+002022050213-012022050313-022022050413-032022050703-062022060314+002022060414-012022060514-022022091015+002022091115-012022091215-022022100116+002022100216-012022100316-022022100416-032022100516-042022100616-052022100716-062022100806-072022100906-082022123110+012023010110+002023010210-012023012111+012023012211+002023012311-012023012411-022023012511-032023012611-042023012711-052023012801-062023012901-072023040512+002023042303+082023042913+022023043013+012023050113+002023050213-012023050313-022023050603-052023062214+002023062314-012023062414-022023062504-032023092915+002023093016+012023100116+002023100216-012023100316-022023100416-032023100516-042023100616-052023100706-062023100806-072023123010+022023123110+012024010110+002024020401+062024021011+002024021111-012024021211-022024021311-032024021411-042024021511-052024021611-062024021711-072024021801-082024040412+002024040512-012024040612-022024040702-032024042803+032024050113+002024050213-012024050313-022024050413-032024050513-042024051103-102024060814+022024060914+012024061014+002024091405+032024091515+022024091615+012024091715+002024092906+022024100116+002024100216-012024100316-022024100416-032024100516-042024100616-052024100716-062024101206-112025010110+002025012601+032025012811+012025012911+002025013011-012025013111-022025020111-032025020211-032025020311-042025020411-052025020801-092025040412+002025040512-012025040612-022025042703+042025050113+002025050213-012025050313-022025050413-032025050513-042025053114+002025060114-012025060214-022025092807+032025100117+002025100217-012025100317-022025100417-032025100517-042025100617-052025100717-062025100817-072025101107-102026010110+002026010210-012026010310-022026010400-032026021401+032026021511+022026021611+012026021711+002026021811-012026021911-022026022011-032026022111-042026022211-052026022311-062026022801-112026040412+012026040512+002026040612-012026050113+002026050213-012026050313-022026050413-032026050513-042026050903-082026061914+002026062014-012026062114-022026092006+112026092515+002026092615-012026092715-022026100116+002026100216-012026100316-022026100416-032026100516-042026100616-052026100716-062026101006-09";
  day;
  name;
  work;
  constructor(year, month, day, data) {
    super();
    this.day = SolarDay.fromYmd(year, month, day);
    this.work = data.charCodeAt(8) === 48;
    this.name = _LegalHoliday.NAMES[data.charCodeAt(9) - 48];
  }
  static fromYmd(year, month, day) {
    const y = (Array(4).join("0") + year).slice(-4);
    const m = (month < 10 ? "0" : "") + month;
    const d = (day < 10 ? "0" : "") + day;
    const matcher = new RegExp(`${y}${m}${d}[0-1][0-8][+|-]\\d{2}`, "g").exec(_LegalHoliday.DATA);
    if (!matcher) {
      return null;
    }
    return new _LegalHoliday(year, month, day, matcher[0]);
  }
  getName() {
    return this.name;
  }
  getDay() {
    return this.day;
  }
  isWork() {
    return this.work;
  }
  toString() {
    return `${this.day} ${this.name}(${this.work ? "班" : "休"})`;
  }
  next(n) {
    const year = this.day.getYear();
    const month = this.day.getMonth();
    const day = this.day.getDay();
    if (n === 0) {
      return _LegalHoliday.fromYmd(year, month, day);
    }
    let ys = (Array(4).join("0") + year).slice(-4);
    const ms = (month < 10 ? "0" : "") + month;
    const ds = (day < 10 ? "0" : "") + day;
    const data = [];
    const today = `${ys}${ms}${ds}`;
    let reg = new RegExp(`${ys}\\d{4}[0-1][0-8][+|-]\\d{2}`, "g");
    let matcher;
    while (matcher = reg.exec(_LegalHoliday.DATA)) {
      data.push(matcher[0]);
    }
    let index = -1;
    let size = data.length;
    for (let i = 0; i < size; i++) {
      if (data[i].indexOf(today) === 0) {
        index = i;
        break;
      }
    }
    if (index === -1) {
      return null;
    }
    index += n;
    let y = year;
    if (n > 0) {
      while (index >= size) {
        index -= size;
        y += 1;
        data.length = 0;
        ys = (Array(4).join("0") + y).slice(-4);
        reg = new RegExp(`${ys}\\d{4}[0-1][0-8][+|-]\\d{2}`, "g");
        while (matcher = reg.exec(_LegalHoliday.DATA)) {
          data.push(matcher[0]);
        }
        size = data.length;
        if (size < 1) {
          return null;
        }
      }
    } else {
      while (index < 0) {
        y -= 1;
        data.length = 0;
        ys = (Array(4).join("0") + y).slice(-4);
        reg = new RegExp(`${ys}\\d{4}[0-1][0-8][+|-]\\d{2}`, "g");
        while (matcher = reg.exec(_LegalHoliday.DATA)) {
          data.push(matcher[0]);
        }
        size = data.length;
        if (size < 1) {
          return null;
        }
        index += size;
      }
    }
    const d = data[index];
    return new _LegalHoliday(parseInt(d.substring(0, 4), 10), parseInt(d.substring(4, 6), 10), parseInt(d.substring(6, 8), 10), d);
  }
};
var AbstractFestival = class extends AbstractTyme {
  static {
    __name(this, "AbstractFestival");
  }
  index;
  day;
  event;
  constructor(index, event, day) {
    super();
    this.index = index;
    this.event = event;
    this.day = day;
  }
  getName() {
    return this.event.getName();
  }
  getIndex() {
    return this.index;
  }
  getDay() {
    return this.day;
  }
  toString() {
    return `${this.day} ${this.getName()}`;
  }
};
var SolarFestival = class _SolarFestival extends AbstractFestival {
  static {
    __name(this, "SolarFestival");
  }
  static NAMES = ["元旦", "妇女节", "植树节", "劳动节", "青年节", "儿童节", "建党节", "建军节", "教师节", "国庆节"];
  static DATA = "0VV__0Ux0Xc__0Ux0Xg__0_Q0ZV__0Ux0ZY__0Ux0aV__0Ux0bV__0Uo0cV__0Ug0de__0_V0eV__0Ux";
  constructor(index, event, day) {
    super(index, event, day);
  }
  static fromIndex(year, index) {
    const y = _SolarFestival.numeric(year, "solar festival year");
    const i = _SolarFestival.numeric(index, "solar festival index");
    if (i < 0 || i >= _SolarFestival.NAMES.length) {
      return null;
    }
    const start = i * 8;
    const e = new Event(_SolarFestival.NAMES[i], "@" + _SolarFestival.DATA.substring(start, start + 8));
    if (y < e.getStartYear()) {
      return null;
    }
    return new _SolarFestival(i, e, SolarDay.fromYmd(y, e.getValue(2), e.getValue(3)));
  }
  static fromYmd(year, month, day) {
    const d = SolarDay.fromYmd(year, month, day);
    for (let i = 0, j = _SolarFestival.NAMES.length; i < j; i++) {
      const start = i * 8;
      const e = new Event(_SolarFestival.NAMES[i], "@" + _SolarFestival.DATA.substring(start, start + 8));
      if (d.getYear() >= e.getStartYear() && d.getMonth() === e.getValue(2) && d.getDay() === e.getValue(3)) {
        return new _SolarFestival(i, e, d);
      }
    }
    return null;
  }
  getDay() {
    return super.getDay();
  }
  getStartYear() {
    return this.event.getStartYear();
  }
  next(n) {
    const size = _SolarFestival.NAMES.length;
    const i = this.index + n;
    return _SolarFestival.fromIndex(~~((this.day.getYear() * size + i) / size), this.indexOf(i, size));
  }
};
var LunarFestival = class _LunarFestival extends AbstractFestival {
  static {
    __name(this, "LunarFestival");
  }
  static NAMES = ["春节", "元宵节", "龙头节", "上巳节", "清明节", "端午节", "七夕节", "中元节", "中秋节", "重阳节", "冬至节", "腊八节", "除夕"];
  static DATA = "2VV__0002Vj__0002WW__0002XX__0003b___0002ZZ__0002bb__0002bj__0002cj__0002dd__0003s___0002gc__0002hV_U000";
  constructor(index, event, day) {
    super(index, event, day);
  }
  static fromIndex(year, index) {
    const y = _LunarFestival.numeric(year, "lunar festival year");
    const i = _LunarFestival.numeric(index, "lunar festival index");
    if (i < 0 || i >= _LunarFestival.NAMES.length) {
      return null;
    }
    const start = i * 8;
    const e = new Event(_LunarFestival.NAMES[i], "@" + _LunarFestival.DATA.substring(start, start + 8));
    switch (e.getType()) {
      case 2:
        const m = e.getMonth(y);
        const d = LunarDay.fromYmd(m[0], m[1], e.getValue(3));
        const offset = e.getValue(5);
        return new _LunarFestival(i, e, offset === 0 ? d : d.next(offset));
      case 3:
        return new _LunarFestival(i, e, SolarTerm.fromIndex(y, e.getValue(2)).getSolarDay().getLunarDay());
    }
    return null;
  }
  static fromYmd(year, month, day) {
    const d = LunarDay.fromYmd(year, month, day);
    for (let i = 0, j = _LunarFestival.NAMES.length; i < j; i++) {
      const start = i * 8;
      const e = new Event(_LunarFestival.NAMES[i], "@" + _LunarFestival.DATA.substring(start, start + 8));
      switch (e.getType()) {
        case 2:
          const offset = e.getValue(5);
          if (offset === 0) {
            if (d.getMonth() === e.getValue(2) && d.getDay() === e.getValue(3)) {
              return new _LunarFestival(i, e, d);
            }
          } else {
            const m = e.getMonth(d.getYear());
            const next = d.next(-offset);
            if (next.getYear() === m[0] && next.getMonth() === m[1] && next.getDay() === e.getValue(3)) {
              return new _LunarFestival(i, e, d);
            }
          }
          break;
        case 3:
          const term = d.getSolarDay().getTermDay();
          if (term.getDayIndex() === 0 && term.getSolarTerm().getIndex() === e.getValue(2) % 24) {
            return new _LunarFestival(i, e, d);
          }
      }
    }
    return null;
  }
  getDay() {
    return super.getDay();
  }
  getSolarTerm() {
    const t = this.getDay().getSolarDay().getTermDay();
    return t.getDayIndex() === 0 ? t.getSolarTerm() : null;
  }
  next(n) {
    const size = _LunarFestival.NAMES.length;
    const i = this.index + n;
    return _LunarFestival.fromIndex(~~((this.day.getYear() * size + i) / size), this.indexOf(i, size));
  }
};
var EightChar = class extends AbstractCulture {
  static {
    __name(this, "EightChar");
  }
  threePillars;
  hour;
  constructor(year, month, day, hour) {
    super();
    this.threePillars = new ThreePillars(year, month, day);
    this.hour = hour instanceof SixtyCycle ? hour : SixtyCycle.fromName(hour);
  }
  getYear() {
    return this.threePillars.getYear();
  }
  getMonth() {
    return this.threePillars.getMonth();
  }
  getDay() {
    return this.threePillars.getDay();
  }
  getHour() {
    return this.hour;
  }
  getFetalOrigin() {
    const m = this.getMonth();
    return SixtyCycle.fromIndex(m.getHeavenStem().next(1).getIndex() * 6 - m.getEarthBranch().next(3).getIndex() * 5);
  }
  getFetalBreath() {
    const d = this.getDay();
    return SixtyCycle.fromIndex(d.getHeavenStem().next(5).getIndex() * 6 + d.getEarthBranch().getIndex() * 5 - 65);
  }
  getOwnSign() {
    return SixtyCycle.fromIndex(this.getYear().getHeavenStem().getIndex() * 12 + (27 - this.getMonth().getEarthBranch().getIndex() - this.hour.getEarthBranch().getIndex()) % 12 + 2);
  }
  getBodySign() {
    return SixtyCycle.fromIndex(this.getYear().getHeavenStem().getIndex() * 12 + (11 + this.getMonth().getEarthBranch().getIndex() + this.hour.getEarthBranch().getIndex()) % 12 + 2);
  }
  /**
   * @deprecated
   */
  getDuty() {
    return Duty.fromIndex(this.getDay().getEarthBranch().getIndex() - this.getMonth().getEarthBranch().getIndex());
  }
  getName() {
    return `${this.threePillars} ${this.hour}`;
  }
  getSolarTimes(startYear, endYear) {
    const l = [];
    const year = this.getYear();
    const month = this.getMonth();
    const day = this.getDay();
    let m = month.getEarthBranch().next(-2).getIndex();
    if (!HeavenStem.fromIndex((year.getHeavenStem().getIndex() + 1) * 2 + m).equals(month.getHeavenStem())) {
      return l;
    }
    let y = year.next(-57).getIndex() + 1;
    m *= 2;
    const h = this.hour.getEarthBranch().getIndex() * 2;
    const hours = h === 0 ? [0, 23] : [h];
    const baseYear = startYear - 1;
    if (baseYear > y) {
      y += 60 * ~~Math.ceil((baseYear - y) / 60);
    }
    while (y <= endYear) {
      let term = SolarTerm.fromIndex(y, 3);
      if (m > 0) {
        term = term.next(m);
      }
      const solarTime = term.getJulianDay().getSolarTime();
      if (solarTime.getYear() >= startYear) {
        let solarDay = solarTime.getSolarDay();
        const d = day.next(-solarDay.getLunarDay().getSixtyCycle().getIndex()).getIndex();
        if (d > 0) {
          solarDay = solarDay.next(d);
        }
        for (let i = 0, j = hours.length; i < j; i++) {
          let mi = 0;
          let s = 0;
          const hour = hours[i];
          if (d === 0 && hour === solarTime.getHour()) {
            mi = solarTime.getMinute();
            s = solarTime.getSecond();
          }
          let time = SolarTime.fromYmdHms(solarDay.getYear(), solarDay.getMonth(), solarDay.getDay(), hour, mi, s);
          if (d === 30) {
            time = time.next(-3600);
          }
          if (time.getLunarHour().getEightChar().equals(this)) {
            l.push(time);
          }
        }
      }
      y += 60;
    }
    return l;
  }
};
var ChildLimitInfo = class {
  static {
    __name(this, "ChildLimitInfo");
  }
  startTime;
  endTime;
  yearCount;
  monthCount;
  dayCount;
  hourCount;
  minuteCount;
  constructor(startTime, endTime, yearCount, monthCount, dayCount, hourCount, minuteCount) {
    this.startTime = startTime;
    this.endTime = endTime;
    this.yearCount = yearCount;
    this.monthCount = monthCount;
    this.dayCount = dayCount;
    this.hourCount = hourCount;
    this.minuteCount = minuteCount;
  }
  getStartTime() {
    return this.startTime;
  }
  getEndTime() {
    return this.endTime;
  }
  getYearCount() {
    return this.yearCount;
  }
  getMonthCount() {
    return this.monthCount;
  }
  getDayCount() {
    return this.dayCount;
  }
  getHourCount() {
    return this.hourCount;
  }
  getMinuteCount() {
    return this.minuteCount;
  }
};
var AbstractChildLimitProvider = class {
  static {
    __name(this, "AbstractChildLimitProvider");
  }
  next(birthTime, addYear, addMonth, addDay, addHour, addMinute, addSecond) {
    let d = birthTime.getDay() + addDay;
    let h = birthTime.getHour() + addHour;
    let mi = birthTime.getMinute() + addMinute;
    let s = birthTime.getSecond() + addSecond;
    mi += ~~(s / 60);
    s %= 60;
    h += ~~(mi / 60);
    mi %= 60;
    d += ~~(h / 24);
    h %= 24;
    let sm = SolarMonth.fromYm(birthTime.getYear() + addYear, birthTime.getMonth()).next(addMonth);
    let dc = sm.getDayCount();
    while (d > dc) {
      d -= dc;
      sm = sm.next(1);
      dc = sm.getDayCount();
    }
    return new ChildLimitInfo(birthTime, SolarTime.fromYmdHms(sm.getYear(), sm.getMonth(), d, h, mi, s), addYear, addMonth, addDay, addHour, addMinute);
  }
};
var DefaultChildLimitProvider = class extends AbstractChildLimitProvider {
  static {
    __name(this, "DefaultChildLimitProvider");
  }
  getInfo(birthTime, term) {
    let seconds = Math.abs(term.getJulianDay().getSolarTime().subtract(birthTime));
    const year = ~~(seconds / 259200);
    seconds %= 259200;
    const month = ~~(seconds / 21600);
    seconds %= 21600;
    const day = ~~(seconds / 720);
    seconds %= 720;
    const hour = ~~(seconds / 30);
    seconds %= 30;
    const minute = seconds * 2;
    return this.next(birthTime, year, month, day, hour, minute, 0);
  }
};
var ChildLimit = class _ChildLimit {
  static {
    __name(this, "ChildLimit");
  }
  static provider = new DefaultChildLimitProvider();
  eightChar;
  gender;
  forward;
  info;
  constructor(birthTime, gender) {
    this.gender = gender;
    this.eightChar = birthTime.getLunarHour().getEightChar();
    const yang = 1 === this.eightChar.getYear().getHeavenStem().getYinYang();
    const man = 1 === gender;
    this.forward = yang && man || !yang && !man;
    let term = birthTime.getTerm();
    if (!term.isJie()) {
      term = term.next(-1);
    }
    if (this.forward) {
      term = term.next(2);
    }
    this.info = _ChildLimit.provider.getInfo(birthTime, term);
  }
  static fromSolarTime(birthTime, gender) {
    return new _ChildLimit(birthTime, gender);
  }
  getEightChar() {
    return this.eightChar;
  }
  getGender() {
    return this.gender;
  }
  getYearCount() {
    return this.info.getYearCount();
  }
  getMonthCount() {
    return this.info.getMonthCount();
  }
  getDayCount() {
    return this.info.getDayCount();
  }
  getHourCount() {
    return this.info.getHourCount();
  }
  getMinuteCount() {
    return this.info.getMinuteCount();
  }
  getStartTime() {
    return this.info.getStartTime();
  }
  getEndTime() {
    return this.info.getEndTime();
  }
  isForward() {
    return this.forward;
  }
  getStartDecadeFortune() {
    return DecadeFortune.fromChildLimit(this, 0);
  }
  getDecadeFortune() {
    return DecadeFortune.fromChildLimit(this, -1);
  }
  getStartFortune() {
    return Fortune.fromChildLimit(this, 0);
  }
  /**
   * @deprecated
   */
  getEndLunarYear() {
    return LunarYear.fromYear(this.getStartTime().getLunarHour().getYear() + this.getEndTime().getYear() - this.getStartTime().getYear());
  }
  getStartSixtyCycleYear() {
    return SixtyCycleYear.fromYear(this.getStartTime().getYear());
  }
  getEndSixtyCycleYear() {
    return SixtyCycleYear.fromYear(this.getEndTime().getYear());
  }
  getStartAge() {
    return 1;
  }
  getEndAge() {
    const n = this.getEndSixtyCycleYear().getYear() - this.getStartSixtyCycleYear().getYear();
    return Math.max(n, 1);
  }
};
var DecadeFortune = class _DecadeFortune extends AbstractTyme {
  static {
    __name(this, "DecadeFortune");
  }
  childLimit;
  index;
  constructor(childLimit, index) {
    super();
    this.childLimit = childLimit;
    this.index = index;
  }
  static fromChildLimit(childLimit, index) {
    return new _DecadeFortune(childLimit, index);
  }
  getStartAge() {
    return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index * 10;
  }
  getEndAge() {
    return this.getStartAge() + 9;
  }
  /**
   * @deprecated
   */
  getStartLunarYear() {
    return this.childLimit.getEndLunarYear().next(this.index * 10);
  }
  /**
   * @deprecated
   */
  getEndLunarYear() {
    return this.getStartLunarYear().next(9);
  }
  getStartSixtyCycleYear() {
    return this.childLimit.getEndSixtyCycleYear().next(this.index * 10);
  }
  getEndSixtyCycleYear() {
    return this.getStartSixtyCycleYear().next(9);
  }
  getSixtyCycle() {
    return this.childLimit.getEightChar().getMonth().next(this.childLimit.isForward() ? this.index + 1 : -this.index - 1);
  }
  getName() {
    return this.getSixtyCycle().getName();
  }
  next(n) {
    return _DecadeFortune.fromChildLimit(this.childLimit, this.index + n);
  }
  getStartFortune() {
    return Fortune.fromChildLimit(this.childLimit, this.index * 10);
  }
};
var Fortune = class _Fortune extends AbstractTyme {
  static {
    __name(this, "Fortune");
  }
  childLimit;
  index;
  constructor(childLimit, index) {
    super();
    this.childLimit = childLimit;
    this.index = index;
  }
  static fromChildLimit(childLimit, index) {
    return new _Fortune(childLimit, index);
  }
  getAge() {
    return this.childLimit.getEndSixtyCycleYear().getYear() - this.childLimit.getStartSixtyCycleYear().getYear() + 1 + this.index;
  }
  /**
   * @deprecated
   */
  getLunarYear() {
    return this.childLimit.getEndLunarYear().next(this.index);
  }
  getSixtyCycleYear() {
    return this.childLimit.getEndSixtyCycleYear().next(this.index);
  }
  getSixtyCycle() {
    const n = this.getAge();
    return this.childLimit.getEightChar().getHour().next(this.childLimit.isForward() ? n : -n);
  }
  getName() {
    return this.getSixtyCycle().getName();
  }
  next(n) {
    return _Fortune.fromChildLimit(this.childLimit, this.index + n);
  }
};
var KitchenGodSteed = class _KitchenGodSteed extends AbstractCulture {
  static {
    __name(this, "KitchenGodSteed");
  }
  static NUMBERS = ["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"];
  firstDaySixtyCycle;
  constructor(lunarYear) {
    super();
    this.firstDaySixtyCycle = LunarDay.fromYmd(lunarYear, 1, 1).getSixtyCycle();
  }
  static fromLunarYear(lunarYear) {
    return new _KitchenGodSteed(lunarYear);
  }
  byHeavenStem(n) {
    return _KitchenGodSteed.NUMBERS[this.firstDaySixtyCycle.getHeavenStem().stepsTo(n)];
  }
  byEarthBranch(n) {
    return _KitchenGodSteed.NUMBERS[this.firstDaySixtyCycle.getEarthBranch().stepsTo(n)];
  }
  getMouse() {
    return `${this.byEarthBranch(0)}鼠偷粮`;
  }
  getGrass() {
    return `草子${this.byEarthBranch(0)}分`;
  }
  getCattle() {
    return `${this.byEarthBranch(1)}牛耕田`;
  }
  getFlower() {
    return `花收${this.byEarthBranch(3)}分`;
  }
  getDragon() {
    return `${this.byEarthBranch(4)}龙治水`;
  }
  getHorse() {
    return `${this.byEarthBranch(6)}马驮谷`;
  }
  getChicken() {
    return `${this.byEarthBranch(9)}鸡抢米`;
  }
  getSilkworm() {
    return `${this.byEarthBranch(9)}姑看蚕`;
  }
  getPig() {
    return `${this.byEarthBranch(11)}屠共猪`;
  }
  getField() {
    return `甲田${this.byHeavenStem(0)}分`;
  }
  getCake() {
    return `${this.byHeavenStem(2)}人分饼`;
  }
  getGold() {
    return `${this.byHeavenStem(7)}日得金`;
  }
  getPeopleCakes() {
    return `${this.byEarthBranch(2)}人${this.byHeavenStem(2)}丙`;
  }
  getPeopleHoes() {
    return `${this.byEarthBranch(2)}人${this.byHeavenStem(3)}锄`;
  }
  getName() {
    return "灶马头";
  }
};
var RabByungElement = class _RabByungElement extends Element {
  static {
    __name(this, "RabByungElement");
  }
  static NAMES = ["木", "火", "土", "铁", "水"];
  constructor(indexOrName) {
    super(_RabByungElement.NAMES, indexOrName);
  }
  static fromIndex(index) {
    return new _RabByungElement(_RabByungElement.numeric(index, "rab-byung element index"));
  }
  static fromName(name) {
    return new _RabByungElement(name);
  }
  next(n) {
    return _RabByungElement.fromIndex(this.nextIndex(n));
  }
  getReinforce() {
    return this.next(1);
  }
  getRestrain() {
    return this.next(2);
  }
  getReinforced() {
    return this.next(-1);
  }
  getRestrained() {
    return this.next(-2);
  }
};
var RabByungYear = class _RabByungYear extends AbstractTyme {
  static {
    __name(this, "RabByungYear");
  }
  rabByungIndex;
  elementIndex;
  zodiacIndex;
  constructor(rabByungIndex, elementIndex, zodiacIndex) {
    super();
    const index = _RabByungYear.numeric(rabByungIndex, "rab-byung index");
    if (index < 0 || index > 150) {
      throw new Error(`illegal rab-byung index: ${index}`);
    }
    const element = _RabByungYear.numeric(elementIndex, "element index");
    if (element < 0 || element >= RabByungElement.NAMES.length) {
      throw new Error(`illegal element index: ${element}`);
    }
    const zodiac = _RabByungYear.numeric(zodiacIndex, "zodiac index");
    if (zodiac < 0 || zodiac >= Zodiac.NAMES.length) {
      throw new Error(`illegal zodiac index: ${zodiac}`);
    }
    this.rabByungIndex = index;
    this.elementIndex = element;
    this.zodiacIndex = zodiac;
  }
  static validate(year) {
    _RabByungYear.validateRange(year, 1027, 9999, "rab-byung year");
  }
  static fromYear(year) {
    const y = _RabByungYear.numeric(year, "rab-byung year");
    _RabByungYear.validate(y);
    return _RabByungYear.fromSixtyCycle(Math.floor((y - 1024) / 60), SixtyCycle.fromIndex(y - 4));
  }
  static fromSixtyCycle(rabByungIndex, sixtyCycle) {
    return new _RabByungYear(rabByungIndex, sixtyCycle.getHeavenStem().getElement().getIndex(), sixtyCycle.getEarthBranch().getZodiac().getIndex());
  }
  static fromElementZodiac(rabByungIndex, element, zodiac) {
    return new _RabByungYear(rabByungIndex, element.getIndex(), zodiac.getIndex());
  }
  getRabByungIndex() {
    return this.rabByungIndex;
  }
  getSixtyCycle() {
    return SixtyCycle.fromIndex(6 * (this.elementIndex * 2 + this.zodiacIndex % 2) - 5 * this.zodiacIndex);
  }
  getZodiac() {
    return Zodiac.fromIndex(this.zodiacIndex);
  }
  getElement() {
    return RabByungElement.fromIndex(this.elementIndex);
  }
  getName() {
    const digits = ["零", "一", "二", "三", "四", "五", "六", "七", "八", "九"];
    const units = ["", "十", "百"];
    let n = this.rabByungIndex + 1;
    let s = "";
    let pos = 0;
    while (n > 0) {
      const digit = n % 10;
      if (digit > 0) {
        s = digits[digit] + units[pos] + s;
      } else if (s.length > 0) {
        s = digits[digit] + s;
      }
      n = Math.floor(n / 10);
      pos++;
    }
    if (s.indexOf("一十") === 0) {
      s = s.substring(1);
    }
    return `第${s}饶迥${this.getElement()}${this.getZodiac()}年`;
  }
  next(n) {
    return _RabByungYear.fromYear(this.getYear() + n);
  }
  getYear() {
    return 1024 + this.rabByungIndex * 60 + this.getSixtyCycle().getIndex();
  }
  getLeapMonth() {
    let y = 1;
    let m = 4;
    let t = 1;
    const currentYear = this.getYear();
    while (y < currentYear) {
      const i = m + 31 + t;
      y += 2;
      m = i - 23;
      if (i > 35) {
        y += 1;
        m -= 12;
      }
      t = 1 - t;
    }
    return y === currentYear ? m : 0;
  }
  getSolarYear() {
    return SolarYear.fromYear(this.getYear());
  }
  getFirstMonth() {
    return RabByungMonth.fromYm(this.getYear(), 1);
  }
  getMonthCount() {
    return this.getLeapMonth() < 1 ? 12 : 13;
  }
  getMonths() {
    const l = [];
    const y = this.getYear();
    const leapMonth = this.getLeapMonth();
    for (let i = 1; i < 13; i++) {
      l.push(RabByungMonth.fromYm(y, i));
      if (i === leapMonth) {
        l.push(RabByungMonth.fromYm(y, -i));
      }
    }
    return l;
  }
};
var RabByungMonth = class _RabByungMonth extends MonthUnit {
  static {
    __name(this, "RabByungMonth");
  }
  static DAYS = {};
  static ALIAS = ["神变月", "苦行月", "具香月", "萨嘎月", "作净月", "明净月", "具醉月", "具贤月", "天降月", "持众月", "庄严月", "满意月"];
  static isInit = false;
  leap;
  static init() {
    if (_RabByungMonth.isInit) {
      return;
    }
    let y = 1950;
    let m = 11;
    const years = "2c>,182[>1:2TA4ZI=n1E2Bk1J2Ff3Mk503Oc62g=,172^>1:2XA1>2UE2Bo1I2Fj3Lo62Fb3Mf5,03N^72b=1:2]A1>2ZF1B2VI2Em1K2Fe,2Lh1R3Na603P\\:172Y>1;2UB2=m2Dq1J2Eh,2Kl1Q3Me603Pa:172^>1;2YA2=p1C2UI,2Dk2Jp3QEc3Mi603Pf:3L[72b?1:2]A1<2UB2XH,2Cn1I2Ei1L2Ie1Q3Na703Q\\:2`@1;2XA,4\\H;m1B2TI2Em1L2Ij1Q3Nf603Q`903QW:,2[@1;2TB2XI1E4TMAh2Io3RFe3Mj603Pc803Q[;,2^?1;2WA2>q1E2Bm1I2Fi1M2Hc3Of70,3P^82a>1:2[A1>2WE1B2TI2Fm1L2Hf3Ni6,03Oa703PZ:3`A62V>4]F;q1B4YJ>l2Eq1L2Gi3Ml5,03Nd603Q_9172[>1;2XB2>p1E2VK2Fl,1K2Fc3Mh603Pc9172`>1;2\\B1>2UD2=j2En,1J2Fg3Mm62Ib3Pj;3M_703R[:2`B1=2YB2=n,1C2TI2Fk1L2Ig1P3Nd703Q_:152X<2[A,2<q1B2WI2Ep1L2Il1Q3Ni703Qc9152[:2^@,1;2WB2>o1E2Bk1I2Fh1M2Ib3Pf803R^9,2a?1;2ZA1>2UE2Bp1I2Fl1M2If3Oi80,3Pa803QY:2^A1>2ZE1B4WJ>j2Fp1M2Hi1N2H`,3Od703Q]:162Y>1;2VB2?o1E4VM@h2Gl1M,2Hd3Ng603Qa9172^>1;2ZB1?2UE2@l2Fo1L,2Gg3Mk62H`3Pf:172c?3QY;2_B1>2YD2?o1E,2TK2Fj1M2Ie1P3Mb703R^;172X=2\\C1>,2TD2WJ2Fn1L2Ij1P3Ng703Rb:162[<2_B1=,2VC2>m1E4TMAh2Io3QFe3Nl82Ja3Qf:152_;0,3RU<2ZB1>2TE2Bn1I2Fj1M2Je3Pk:2K^3Ra:,03RY;2]A1>2XE1B2TI2Fo1M2Ii1P2Ka3Qd8,03R]:3bB62W>4]F:q1B2?n1F4VNAh2Il1O2Jd,3Pg803Q`:162\\=1;2XB1?2TF2Bl2Ho1N,2Ig3Nk703Qd9162`>1;2]B1?2XE2Ao1G2TM,2Hj1M2Id1P3M_603R\\;172W>2\\E1@2TE,2?i2Gm1M2Ih1P3Md603Ra;172[=28q1?2WD,2?m2Fq1M2Il1P3Mi72I^3Re:162_<172W=,2ZC2?q1E2Bk1I2Fh1M2Jd1Q3M^52b;16,2Y<2]B1>2VE2Bp1I2Fm1M2Jh1Q2Lb3Re:15,2\\;3aC62U>2[E1B4WJ>k1F4TNBg2Jl1P2Le3Qh9,03R`:172Z=1:2VB2?q1F2Bk2Ip1P2Jg,1P2J_3Qc:162^=1;2[B1?2WF2Bo1H2Bg2Ij,1O2Jc3Qg:3L\\62c>3QY;3aC72V?2[F1A2TG2Bj,2Hm1N2Jg1P3Mb603R_;182Z>1:2T@2WF2Am,2Gp1M2Ik1P3Mg603Rc;172^>192W?2ZE,2@p1F2Bj2Io3QEe1M2Jb1Q3M]72b=182Z>,2]D1?2VE2Bn1I2Fk1M2Jg1Q3Ma62e<172]=,172U>2YE1B2UI2Fp1N2Jk1Q3Me503M\\6,2`<172Y>3_F:2TB2?n1F2Cj2Jo3QDc2Lh1R,3L_52c;172]=1:2XB1?2UF2Cn1I2Eg2Kk1P,2Lb3Rf;162a=1:2]B1?2ZF1B2TH2Dj2Jm,1O2Kf1Q3M`603Q\\;182Y?2;q1A2WH2Cm,2Hq1O2Ji1P3Me603Qa;182]>1:2WA2[G2Ap,1G2Bi2Im1P3Mi72I_3Qf;3N\\72Eh1:2Z?29o,1@2UF2Bm1I2Fh1M2Je1Q3N`72f?3PY92]>19,2U?2YF2Bq1I2Fm1M2Jj1Q3Nd603O]72`=,182X?4]F:o1B4WI=k1F4UNCi2Jn3REc3Mh503N`6,2c<182\\>1:2VA2?q1F2Cm1J2Fg2Lk1R3Mc5,2f<172`=1:2[A1?2XF2Cq1I2Ek2Kn1R,2Lf1R3N_62d>3PZ:3aC72W?2;p1B2WI2Dn1J,2De2Ki1Q3Mc603Q_:182\\?1;2VB2<m2Cq1I,2Dh2Jl1P3Mg603Qd;182`?1;2ZA2<p1B,2UH2Cl1I2Ef3Mm82Jc1Q3N_703QY:2]@1;2UA,2XG2Bp1I2Fk1M2Jh1Q3Nc703Q]92`?1:,2X@4\\G:n1B2VI2Fp1M2Jl1R3Ng603P`82d>,192[?1;2UA2>o1F2Ck1J2Gg3Mk603Oc70,3OZ82_>1:2YA1?2VF2Cp1J2Fj1M2Gc3Nf5,03O^72b>1:2^B1?4[G;n1C2VJ2Fn1L2Gf,3Mi503Nb603Q]:172Y?1<2UB2>m2Eq1K2Fi,2Kl1R3Mf603Qa:182^?1;2YB2>q1D2VJ,2Dl1J2Fe3Mj603Qg;3N]72c@3QX;2]A1=2VB,2YI2Co1J2Fi1M2Je1Q3Nb703R]:2aA1<2XA,2<n1C2UI2Fn1M2Jj1Q3Nf703Q`903RX:,2[@1<2TB4YJ>l1E4UNBi1J2Ge3Mk703Pc803Q[9,2^?1;2XB2>q1E2Cn1J2Gj1M2Ic3Of70,3P^82b?1;2\\A1>2XF1C2UJ2Fm1M2Hf3Ni6,03Oa703Q[:3aB72W>1<2TC2?m2Fq1L2Gi3Ml5,03Ne703Q_:172\\>1<2XB2?q1E2WL2Fl,1L2Gd3Ni603Qd:172a?1;2\\B1>2VD2>k,2Eo1K2Gh1M2Ic1Q3N`703R\\;3aC62U=2YC2>o,1D2TJ2Fl1M2Jh1Q3Ne703R`:162Y<2\\B,1=2TC4XJ=j2Fp1M2Jm3QFc3Ni803Qc:152\\;2_A,1<2WB2>o1E2Bl1J2Gh1N2Jc3Qg903R^:,2b@1;2[B1>2VE2Cq1J2Gl1N2Jf3Pj80,3Qa803RZ;2_B1>4[F:o1C4XK?k2Fp1M2Ii1O2Ia,3Pd703R^:172Y>1<2VC2?p1F2Ai2Hl1M,2Hd3Oh703Qb:172^>1<2[C1?2UE2Al2Go,1L2Hg3Nl82Ia3Qg;3M]72e@3RZ;3`C72T>2YD2@o1E,2TK2Gk1M2Jf1Q3Nb703R^;172Y=2\\D1>,2TD4XK>i2Fo1M2Jj1Q3Ng703Rb;172\\<2`C1=,2WC2?n1F4VNBi1J2Gf1N2Kb3Rf:162_;15,2V<2ZB1?2TE2Bn1J2Gk1N2Kf1Q2L^3Rb:,152Z;2^B1>2YE1B2UJ2Go1N2Ji1P2Kb3Qd9,03R];172X>1;2TC2@n1G2Bi2Im1O2Jd,3Ph803Ra:172\\>1;2YC1@2UF2Bl2Hp1N,2Ig3Ol82J`3Qe:172a>1;4^C7q1?2XF2Ao1G2UN,2Hj1N2Jd1Q3N`703R];182X>2]F1@2TF,2@j2Gn1M2Jq1Q3Ne703Ra;172\\>192T?,2WE2@m1F4TMAf2Im3QEc3Nj82J`3Rf;172_=182W>,2ZD2?q1F2Bl1I2Gj1N2Ke1R3M_62b<17,2Z=2]C1?2WE2Bq1I2Gn1N2Ki1Q3Mb52e;16,2]<172V>4[F:o1B4XK?l1G4UOCh2Jl1Q2Le3Rh:,152`;172Z>1;2WB2@q1G2Cl2Ip1P2K_".split(",", -1);
    for (let x = 0, z = years.length; x < z; x++) {
      let ys = years[x];
      while (ys) {
        const len = ys.charCodeAt(0) - 48;
        const data = [];
        for (let i = 0; i < len; i++) {
          data.push(ys.charCodeAt(i + 1) - 83);
        }
        _RabByungMonth.DAYS[y * 13 + m + ""] = data;
        m++;
        ys = ys.substring(len + 1);
      }
      y++;
      m = 0;
    }
    _RabByungMonth.isInit = true;
  }
  constructor(year, month) {
    _RabByungMonth.init();
    const y = _RabByungMonth.numeric(year, "rab-byung year");
    const m = _RabByungMonth.numeric(month, "rab-byung month");
    _RabByungMonth.validate(y, m);
    super(y, Math.abs(m));
    this.leap = m < 0;
  }
  static validate(year, month) {
    if (month === 0 || month > 12 || month < -12) {
      throw new Error(`illegal rab-byung month: ${month}`);
    }
    if (year < 1950 || year > 2050) {
      throw new Error(`rab-byung year ${year} must between 1950 and 2050`);
    }
    const leap = month < 0;
    const m = Math.abs(month);
    if (year === 1950 && m < 12) {
      throw new Error(`month ${month} must be 12 in rab-byung year ${year}`);
    }
    if (leap && m != RabByungYear.fromYear(year).getLeapMonth()) {
      throw new Error(`illegal leap month ${m} in rab-byung year ${year}`);
    }
  }
  static fromYm(year, month) {
    return new _RabByungMonth(year, month);
  }
  getRabByungYear() {
    return RabByungYear.fromYear(this.year);
  }
  getMonthWithLeap() {
    return this.leap ? -this.month : this.month;
  }
  getDayCount() {
    return 30 + this.getLeapDays().length - this.getMissDays().length;
  }
  getIndexInYear() {
    let index = this.month - 1;
    if (this.leap) {
      index += 1;
    } else {
      const leapMonth = this.getRabByungYear().getLeapMonth();
      if (leapMonth > 0 && this.month > leapMonth) {
        index += 1;
      }
    }
    return index;
  }
  isLeap() {
    return this.leap;
  }
  getName() {
    return (this.leap ? "闰" : "") + LunarMonth.NAMES[this.month - 1];
  }
  getAlias() {
    return (this.leap ? "闰" : "") + _RabByungMonth.ALIAS[this.month - 1];
  }
  toString() {
    return this.getRabByungYear().toString() + this.getName();
  }
  next(n) {
    if (n === 0) {
      return _RabByungMonth.fromYm(this.getYear(), this.getMonthWithLeap());
    }
    let m = this.getIndexInYear() + 1 + n;
    let y = this.getRabByungYear();
    if (n > 0) {
      let monthCount = y.getMonthCount();
      while (m > monthCount) {
        m -= monthCount;
        y = y.next(1);
        monthCount = y.getMonthCount();
      }
    } else {
      while (m <= 0) {
        y = y.next(-1);
        m += y.getMonthCount();
      }
    }
    let leap = false;
    const leapMonth = y.getLeapMonth();
    if (leapMonth > 0) {
      if (m === leapMonth + 1) {
        leap = true;
      }
      if (m > leapMonth) {
        m--;
      }
    }
    return _RabByungMonth.fromYm(y.getYear(), leap ? -m : m);
  }
  getSpecialDays() {
    const days = _RabByungMonth.DAYS[this.getYear() * 13 + this.getIndexInYear() + ""];
    return days ? days : [];
  }
  getLeapDays() {
    const l = [];
    const days = this.getSpecialDays();
    for (let i = 0, j = days.length; i < j; i++) {
      const d = days[i];
      if (d > 0) {
        l.push(d);
      }
    }
    return l;
  }
  getMissDays() {
    const l = [];
    const days = this.getSpecialDays();
    for (let i = 0, j = days.length; i < j; i++) {
      const d = days[i];
      if (d < 0) {
        l.push(-d);
      }
    }
    return l;
  }
  getDays() {
    const y = this.getYear();
    const m = this.getMonthWithLeap();
    const l = [];
    const missDays = this.getMissDays();
    const leapDays = this.getLeapDays();
    for (let i = 1; i < 31; i++) {
      if (missDays.includes(i)) {
        continue;
      }
      l.push(RabByungDay.fromYmd(y, m, i));
      if (leapDays.includes(i)) {
        l.push(RabByungDay.fromYmd(y, m, -i));
      }
    }
    return l;
  }
  getFirstDay() {
    return RabByungDay.fromYmd(this.year, this.getMonthWithLeap(), 1);
  }
};
var RabByungDay = class _RabByungDay extends DayUnit {
  static {
    __name(this, "RabByungDay");
  }
  static NAMES = ["初一", "初二", "初三", "初四", "初五", "初六", "初七", "初八", "初九", "初十", "十一", "十二", "十三", "十四", "十五", "十六", "十七", "十八", "十九", "二十", "廿一", "廿二", "廿三", "廿四", "廿五", "廿六", "廿七", "廿八", "廿九", "三十"];
  leap;
  constructor(year, month, day) {
    const y = _RabByungDay.numeric(year, "rab-byung year");
    const m = _RabByungDay.numeric(month, "rab-byung month");
    const d = _RabByungDay.numeric(day, "rab-byung day");
    _RabByungDay.validate(y, m, d);
    super(y, m, Math.abs(d));
    this.leap = d < 0;
  }
  static validate(year, month, day) {
    if (day === 0 || day < -30 || day > 30) {
      throw new Error(`illegal day ${day} in ${month}`);
    }
    const m = RabByungMonth.fromYm(year, month);
    const leap = day < 0;
    const d = Math.abs(day);
    if (leap && !m.getLeapDays().includes(d)) {
      throw new Error(`illegal leap day ${d} in ${m}`);
    }
    if (!leap && m.getMissDays().includes(d)) {
      throw new Error(`illegal day ${d} in ${m}`);
    }
  }
  static fromYmd(year, month, day) {
    return new _RabByungDay(year, month, day);
  }
  static fromSolarDay(solarDay) {
    let days = solarDay.subtract(SolarDay.fromYmd(1951, 1, 8));
    let m = RabByungMonth.fromYm(1950, 12);
    let count = m.getDayCount();
    while (days >= count) {
      days -= count;
      m = m.next(1);
      count = m.getDayCount();
    }
    let day = days + 1;
    const specialDays = m.getSpecialDays();
    for (let i = 0, j = specialDays.length; i < j; i++) {
      const d = specialDays[i];
      if (d < 0) {
        if (day >= -d) {
          day++;
        }
      } else if (d > 0) {
        if (day === d + 1) {
          day = -d;
          break;
        } else if (day > d + 1) {
          day--;
        }
      }
    }
    return new _RabByungDay(m.getYear(), m.getMonthWithLeap(), day);
  }
  getRabByungMonth() {
    return RabByungMonth.fromYm(this.year, this.month);
  }
  isLeap() {
    return this.leap;
  }
  getDayWithLeap() {
    return this.leap ? -this.day : this.day;
  }
  getName() {
    return (this.leap ? "闰" : "") + _RabByungDay.NAMES[this.day - 1];
  }
  toString() {
    return this.getRabByungMonth().toString() + this.getName();
  }
  next(n) {
    return this.getSolarDay().next(n).getRabByungDay();
  }
  subtract(target) {
    return this.getSolarDay().subtract(target.getSolarDay());
  }
  getSolarDay() {
    let m = RabByungMonth.fromYm(1950, 12);
    const cm = this.getRabByungMonth();
    let n = 0;
    while (!m.equals(cm)) {
      n += m.getDayCount();
      m = m.next(1);
    }
    let t = this.day;
    const specialDays = m.getSpecialDays();
    for (let i = 0, j = specialDays.length; i < j; i++) {
      const d = specialDays[i];
      if (d < 0) {
        if (t > -d) {
          t--;
        }
      } else if (d > 0) {
        if (t > d) {
          t++;
        }
      }
    }
    if (this.leap) {
      t++;
    }
    return SolarDay.fromYmd(1951, 1, 7).next(n + t);
  }
};
var HijriYear = class _HijriYear extends YearUnit {
  static {
    __name(this, "HijriYear");
  }
  constructor(year) {
    const y = _HijriYear.numeric(year, "hijri year");
    _HijriYear.validate(y);
    super(y);
  }
  static validate(year) {
    _HijriYear.validateRange(year, -640, 9666, "hijri year");
  }
  static fromYear(year) {
    return new _HijriYear(year);
  }
  getDayCount() {
    return this.isLeap() ? 355 : 354;
  }
  isLeap() {
    const i = this.indexOf(this.year - 1, 30);
    return i === 1 || i === 4 || i === 6 || i === 9 || i === 12 || i === 15 || i === 17 || i === 20 || i === 23 || i === 25 || i === 28;
  }
  getName() {
    return `${this.year}年`;
  }
  next(n) {
    return _HijriYear.fromYear(this.year + n);
  }
  getMonths() {
    const months = [];
    for (let i = 1; i <= 12; i++) {
      months.push(HijriMonth.fromYm(this.year, i));
    }
    return months;
  }
  getFirstMonth() {
    return HijriMonth.fromYm(this.year, 1);
  }
};
var HijriMonth = class _HijriMonth extends MonthUnit {
  static {
    __name(this, "HijriMonth");
  }
  static NAMES = ["穆哈兰姆月", "色法尔月", "赖比尔·敖外鲁月", "赖比尔·阿色尼月", "主马达·敖外鲁月", "主马达·阿色尼月", "赖哲卜月", "舍尔邦月", "赖买丹月", "闪瓦鲁月", "都尔喀尔德月", "都尔黑哲月"];
  constructor(year, month) {
    const y = _HijriMonth.numeric(year, "hijri year");
    const m = _HijriMonth.numeric(month, "hijri month");
    _HijriMonth.validate(y, m);
    super(y, m);
  }
  static validate(year, month) {
    _HijriMonth.validateRange(month, 1, 12, "hijri month");
    HijriYear.validate(year);
  }
  static fromYm(year, month) {
    return new _HijriMonth(year, month);
  }
  getHijriYear() {
    return HijriYear.fromYear(this.year);
  }
  getDayCount() {
    let d = this.month % 2 === 0 ? 29 : 30;
    if (this.month === 12 && this.getHijriYear().isLeap()) {
      d++;
    }
    return d;
  }
  getIndexInYear() {
    return this.month - 1;
  }
  getName() {
    return _HijriMonth.NAMES[this.getIndexInYear()];
  }
  toString() {
    return `${this.getHijriYear()}${this.getName()}`;
  }
  next(n) {
    const i = this.month - 1 + n;
    return _HijriMonth.fromYm(~~((this.year * 12 + i) / 12), this.indexOf(i, 12) + 1);
  }
  getDays() {
    const l = [];
    const size = this.getDayCount();
    for (let i = 1; i <= size; i++) {
      l.push(HijriDay.fromYmd(this.year, this.month, i));
    }
    return l;
  }
  getFirstDay() {
    return HijriDay.fromYmd(this.year, this.month, 1);
  }
};
var HijriDay = class _HijriDay extends DayUnit {
  static {
    __name(this, "HijriDay");
  }
  static NAMES = ["1日", "2日", "3日", "4日", "5日", "6日", "7日", "8日", "9日", "10日", "11日", "12日", "13日", "14日", "15日", "16日", "17日", "18日", "19日", "20日", "21日", "22日", "23日", "24日", "25日", "26日", "27日", "28日", "29日", "30日"];
  constructor(year, month, day) {
    const y = _HijriDay.numeric(year, "hijri year");
    const m = _HijriDay.numeric(month, "hijri month");
    const d = _HijriDay.numeric(day, "hijri day");
    _HijriDay.validate(y, m, d);
    super(y, m, d);
  }
  static validate(year, month, day) {
    if (day < 1 || day > HijriMonth.fromYm(year, month).getDayCount()) {
      throw new Error(`illegal hijri day: ${year}-${month}-${day}`);
    }
  }
  static fromYmd(year, month, day) {
    return new _HijriDay(year, month, day);
  }
  getHijriMonth() {
    return HijriMonth.fromYm(this.year, this.month);
  }
  getName() {
    return _HijriDay.NAMES[this.day - 1];
  }
  toString() {
    return `${this.getHijriMonth()}${this.getName()}`;
  }
  next(n) {
    return this.getSolarDay().next(n).getHijriDay();
  }
  isBefore(target) {
    return this.getCompareIndex() < target.getCompareIndex();
  }
  isAfter(target) {
    return this.getCompareIndex() > target.getCompareIndex();
  }
  subtract(target) {
    return ~~this.getJulianDay().subtract(target.getJulianDay());
  }
  getJulianDay() {
    return JulianDay.fromJulianDay(Math.floor((11 * this.year + 3) / 30) + 354 * this.year + 30 * this.month - Math.floor((this.month - 1) / 2) + this.day + 1948055);
  }
  getSolarDay() {
    return SolarDay.fromYmd(622, 7, 16).next(this.subtract(new _HijriDay(1, 1, 1)));
  }
  getIndexInYear() {
    return this.subtract(new _HijriDay(this.year, 1, 1));
  }
};
var Event = class _Event extends AbstractCulture {
  static {
    __name(this, "Event");
  }
  name;
  data;
  static validate(data) {
    if (data.length != 9) {
      throw new Error(`illegal event data: ${data}`);
    }
  }
  constructor(name, data) {
    _Event.validate(data);
    super();
    this.name = name;
    this.data = data;
  }
  static builder() {
    return new EventBuilder();
  }
  static fromName(name) {
    const matcher = new RegExp(EventManager.REGEX + `(${name})`, "g").exec(EventManager.DATA);
    return matcher ? new _Event(name, matcher[1]) : null;
  }
  getCharIndex(index) {
    return EventManager.CHARS.indexOf(this.data.charAt(index));
  }
  getValue(index) {
    return this.getCharIndex(index) - 31;
  }
  getMonth(year) {
    let y = year;
    let m = this.getValue(2);
    if (m > 12) {
      m = 1;
      y += 1;
    }
    return [y, m];
  }
  getType() {
    switch (this.getCharIndex(1)) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 3:
        return 3;
      case 4:
        return 4;
      case 5:
        return 5;
      default:
        return 0;
    }
  }
  getName() {
    return this.name;
  }
  getData() {
    return this.data;
  }
  getStartYear() {
    let n = 0;
    const size = EventManager.CHARS.length;
    for (let i = 0; i < 3; i++) {
      n = n * size + this.getCharIndex(6 + i);
    }
    return n;
  }
  static fromSolarDay(d) {
    const l = [];
    const events = _Event.all();
    for (let i = 0, j = events.length; i < j; i++) {
      const e = events[i];
      const day = e.getSolarDay(d.getYear());
      if (day && d.equals(day)) {
        l.push(e);
      }
    }
    return l;
  }
  static all() {
    const l = [];
    const reg = new RegExp(EventManager.REGEX + `(.[^@]+)`, "g");
    let matcher;
    while (matcher = reg.exec(EventManager.DATA)) {
      l.push(new _Event(matcher[2], matcher[1]));
    }
    return l;
  }
  getSolarDay(year) {
    if (year < this.getStartYear()) {
      return null;
    }
    let d = null;
    switch (this.getType()) {
      case 0:
        d = this.getSolarDayBySolarDay(year);
        break;
      case 1:
        d = this.getSolarDayByWeek(year);
        break;
      case 2:
        d = this.getSolarDayByLunarDay(year);
        break;
      case 3:
        d = this.getSolarDayByTerm(year);
        break;
      case 4:
        d = this.getSolarDayByTermHeavenStem(year);
        break;
      case 5:
        d = this.getSolarDayByTermEarthBranch(year);
        break;
    }
    if (null === d) {
      return null;
    }
    const offset = this.getValue(5);
    return offset === 0 ? d : d.next(offset);
  }
  getSolarDayBySolarDay(year) {
    const month = this.getMonth(year);
    const y = month[0];
    const m = month[1];
    const d = this.getValue(3);
    const delay = this.getValue(4);
    const lastDay = SolarMonth.fromYm(y, m).getDayCount();
    if (d > lastDay) {
      if (delay === 0) {
        return null;
      }
      return delay < 0 ? SolarDay.fromYmd(y, m, d + delay) : SolarDay.fromYmd(y, m, lastDay).next(delay);
    }
    return SolarDay.fromYmd(y, m, d);
  }
  getSolarDayByLunarDay(year) {
    const month = this.getMonth(year);
    const y = month[0];
    const m = month[1];
    const d = this.getValue(3);
    const delay = this.getValue(4);
    const lastDay = LunarMonth.fromYm(y, m).getDayCount();
    if (d > lastDay) {
      if (delay === 0) {
        return null;
      }
      return delay < 0 ? LunarDay.fromYmd(y, m, d + delay).getSolarDay() : LunarDay.fromYmd(y, m, lastDay).getSolarDay().next(delay);
    }
    return LunarDay.fromYmd(y, m, d).getSolarDay();
  }
  getSolarDayByWeek(year) {
    const n = this.getValue(3);
    if (n === 0) {
      return null;
    }
    const m = SolarMonth.fromYm(year, this.getValue(2));
    const w = this.getValue(4);
    if (n > 0) {
      const d2 = m.getFirstDay();
      return d2.next(d2.getWeek().stepsTo(w) + 7 * n - 7);
    }
    const d = SolarDay.fromYmd(year, m.getMonth(), m.getDayCount());
    return d.next(d.getWeek().stepsBackTo(w) + 7 * n + 7);
  }
  getSolarDayByTerm(year) {
    const d = SolarTerm.fromIndex(year, this.getValue(2)).getSolarDay();
    const offset = this.getValue(4);
    return offset === 0 ? d : d.next(offset);
  }
  getSolarDayByTermHeavenStem(year) {
    const d = this.getSolarDayByTerm(year);
    return d.next(d.getLunarDay().getSixtyCycle().getHeavenStem().stepsTo(this.getValue(3)));
  }
  getSolarDayByTermEarthBranch(year) {
    const d = this.getSolarDayByTerm(year);
    return d.next(d.getLunarDay().getSixtyCycle().getEarthBranch().stepsTo(this.getValue(3)));
  }
};
var EventBuilder = class {
  static {
    __name(this, "EventBuilder");
  }
  _name;
  data;
  constructor() {
    this._name = "";
    this.data = ["@", "_", "_", "_", "_", "_", "0", "0", "0"];
  }
  name(n) {
    this._name = n;
    return this;
  }
  getChar(index) {
    return EventManager.CHARS.charAt(index);
  }
  setValue(index, n) {
    this.data[index] = this.getChar(31 + n);
    return this;
  }
  encodeType(t) {
    let n = 0;
    switch (t) {
      case 1:
        n = 1;
        break;
      case 2:
        n = 2;
        break;
      case 3:
        n = 3;
        break;
      case 4:
        n = 4;
        break;
      case 5:
        n = 5;
        break;
    }
    return this.getChar(n);
  }
  content(t, a, b, c) {
    this.data[1] = this.encodeType(t);
    return this.setValue(2, a).setValue(3, b).setValue(4, c);
  }
  solarDay(solarMonth, solarDay, delayDays) {
    return this.content(0, solarMonth, solarDay, delayDays);
  }
  lunarDay(lunarMonth, lunarDay, delayDays) {
    return this.content(2, lunarMonth, lunarDay, delayDays);
  }
  solarWeek(solarMonth, weekIndex, week) {
    return this.content(1, solarMonth, weekIndex, week);
  }
  termDay(termIndex, delayDays) {
    return this.content(3, termIndex, 0, delayDays);
  }
  termHeavenStem(termIndex, heavenStemIndex, delayDays) {
    return this.content(4, termIndex, heavenStemIndex, delayDays);
  }
  termEarthBranch(termIndex, earthBranchIndex, delayDays) {
    return this.content(5, termIndex, earthBranchIndex, delayDays);
  }
  startYear(year) {
    const size = EventManager.CHARS.length;
    let n = year;
    for (let i = 0; i < 3; i++) {
      this.data[8 - i] = this.getChar(n % size);
      n /= size;
    }
    return this;
  }
  offset(days) {
    return this.setValue(5, days);
  }
  build() {
    return new Event(this._name, this.data.join(""));
  }
};
var EventManager = class _EventManager {
  static {
    __name(this, "EventManager");
  }
  static REGEX = "(@[0-9A-Za-z_]{8})";
  static DATA = "";
  static CHARS = "0123456789ABCDEFGHIJKLMNOPQRSTU_VWXYZabcdefghijklmnopqrstuvwxyz";
  static remove(name) {
    _EventManager.DATA = _EventManager.DATA.replace(_EventManager.REGEX + name, "");
  }
  static saveOrUpdate(name, data) {
    const o = _EventManager.REGEX + name;
    const matcher = new RegExp(o, "g").exec(_EventManager.DATA);
    if (matcher) {
      _EventManager.DATA = _EventManager.DATA.replace(o, "");
    } else {
      _EventManager.DATA += data;
    }
  }
  static updateData(name, data) {
    Event.validate(data);
    _EventManager.saveOrUpdate(name, data);
  }
  static update(name, e) {
    _EventManager.saveOrUpdate(name, e.getData() + (e.getName() ? e.getName() : name));
  }
};

// scripts/node_modules/mingyu-core/dist/calendar/lunar.js
var LunarUtil = class {
  static {
    __name(this, "LunarUtil");
  }
  /**
   * 获取当前时间的完整信息
   */
  static getCurrentTimeInfo() {
    const now = /* @__PURE__ */ new Date();
    return this.getTimeInfo(now);
  }
  static assertValidDate(date) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new Error("时间不是有效日期。");
    }
  }
  static assertSolarYear(year) {
    if (!Number.isInteger(year) || year < 1900 || year > 2100) {
      throw new Error("年份需在 1900-2100 之间。");
    }
  }
  static assertSolarMonth(month) {
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      throw new Error("月份需在 1-12 之间。");
    }
  }
  static parseLunarDayText(lunarText) {
    const normalized = lunarText.replace(/^农历/, "");
    const [yearPart, rest] = normalized.split("年");
    if (!yearPart || !rest) {
      throw new Error(`无法解析农历日期文本：${lunarText}`);
    }
    const [monthPart, dayPart] = rest.split("月");
    if (!monthPart || !dayPart) {
      throw new Error(`无法解析农历日期文本：${lunarText}`);
    }
    return {
      yearInChinese: `${yearPart}年`,
      monthInChinese: `${monthPart}月`,
      dayInChinese: dayPart
    };
  }
  /**
   * 获取指定时间的完整信息
   */
  static getTimeInfo(date) {
    this.assertValidDate(date);
    try {
      const solarTime = SolarTime.fromYmdHms(date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds());
      const solar = solarTime.getSolarDay();
      const lunarHour = solarTime.getLunarHour();
      const lunar = lunarHour.getLunarDay();
      const eightChar = lunarHour.getEightChar();
      const jieQi = solarTime.getTerm();
      const lunarText = this.parseLunarDayText(lunar.toString());
      return {
        solar: {
          year: solar.getYear(),
          month: solar.getMonth(),
          day: solar.getDay(),
          hour: date.getHours(),
          minute: date.getMinutes()
        },
        lunar: {
          year: eightChar.getYear().getName(),
          month: eightChar.getMonth().getName(),
          day: eightChar.getDay().getName(),
          hour: eightChar.getHour().getName(),
          yearInChinese: lunarText.yearInChinese,
          monthInChinese: lunarText.monthInChinese,
          dayInChinese: lunarText.dayInChinese,
          hourInChinese: lunarHour.getName(),
          // 添加数字格式的月日（tyme4ts 闰月返回负数，规范为正数月序，闰月标志另行处理）
          monthNumber: Math.abs(lunar.getMonth()),
          dayNumber: lunar.getDay()
        },
        ganzhi: {
          year: eightChar.getYear().getName(),
          month: eightChar.getMonth().getName(),
          day: eightChar.getDay().getName(),
          hour: eightChar.getHour().getName()
        },
        eightChar: {
          year: eightChar.getYear().getName(),
          month: eightChar.getMonth().getName(),
          day: eightChar.getDay().getName(),
          hour: eightChar.getHour().getName()
        },
        jieQi: jieQi.getName()
      };
    } catch (error) {
      console.error("tyme4ts库调用失败:", error);
      throw error;
    }
  }
  /**
   * 获取干支信息
   */
  static getGanZhi(date) {
    const targetDate = date || /* @__PURE__ */ new Date();
    this.assertValidDate(targetDate);
    try {
      const solarTime = SolarTime.fromYmdHms(targetDate.getFullYear(), targetDate.getMonth() + 1, targetDate.getDate(), targetDate.getHours(), targetDate.getMinutes(), targetDate.getSeconds());
      const eightChar = solarTime.getLunarHour().getEightChar();
      return {
        year: eightChar.getYear().getName(),
        month: eightChar.getMonth().getName(),
        day: eightChar.getDay().getName(),
        hour: eightChar.getHour().getName()
      };
    } catch (error) {
      console.error("tyme4ts库调用失败:", error);
      throw error;
    }
  }
  /**
   * 获取农历信息
   */
  static getLunar(date) {
    const targetDate = date || /* @__PURE__ */ new Date();
    this.assertValidDate(targetDate);
    try {
      const solarTime = SolarTime.fromYmdHms(targetDate.getFullYear(), targetDate.getMonth() + 1, targetDate.getDate(), targetDate.getHours(), targetDate.getMinutes(), targetDate.getSeconds());
      const lunarHour = solarTime.getLunarHour();
      const lunar = lunarHour.getLunarDay();
      const eightChar = lunarHour.getEightChar();
      const lunarText = this.parseLunarDayText(lunar.toString());
      return {
        year: eightChar.getYear().getName(),
        month: eightChar.getMonth().getName(),
        day: eightChar.getDay().getName(),
        hour: eightChar.getHour().getName(),
        yearInChinese: lunarText.yearInChinese,
        monthInChinese: lunarText.monthInChinese,
        dayInChinese: lunarText.dayInChinese,
        hourInChinese: lunarHour.getName(),
        // 添加数字格式的月日（tyme4ts 闰月返回负数，此处规范为正数月序，闰月标志另行处理）
        monthNumber: Math.abs(lunar.getMonth()),
        dayNumber: lunar.getDay()
      };
    } catch (error) {
      console.error("tyme4ts库调用失败:", error);
      throw error;
    }
  }
  /**
   * 获取空亡地支
   */
  static getVoidBranches(dayGanZhi) {
    try {
      return SixtyCycle.fromName(dayGanZhi).getExtraEarthBranches().map((item) => item.getName());
    } catch (error) {
      throw new Error(`无法识别日柱干支 "${dayGanZhi}" 的旬空。`, { cause: error });
    }
  }
  /**
   * 根据日干获取六神起始
   */
  static getSixAnimalsStart(dayGan) {
    const startMap = {
      甲: "青龙",
      乙: "青龙",
      丙: "朱雀",
      丁: "朱雀",
      戊: "勾陈",
      己: "螣蛇",
      庚: "白虎",
      辛: "白虎",
      壬: "玄武",
      癸: "玄武"
    };
    const start = startMap[dayGan];
    if (!start) {
      throw new Error(`无法识别日干 "${dayGan}" 的六神起法。`);
    }
    return start;
  }
  /**
   * 获取六神序列
   * 修正：从第一爻（最下方）开始，按日干确定起始六神
   */
  static getSixAnimals(dayGan) {
    const animals = ["青龙", "朱雀", "勾陈", "螣蛇", "白虎", "玄武"];
    const startAnimal = this.getSixAnimalsStart(dayGan);
    const startIndex = animals.indexOf(startAnimal);
    const result = [];
    for (let i = 0; i < 6; i++) {
      result.push(animals[(startIndex + i) % 6]);
    }
    return result;
  }
  /**
   * 获取指定公历月份每日的干支
   */
  static getGanZhiForMonth(year, month) {
    this.assertSolarYear(year);
    this.assertSolarMonth(month);
    const daysInMonth = new Date(year, month, 0).getDate();
    const result = [];
    for (let day = 1; day <= daysInMonth; day++) {
      const solar = SolarDay.fromYmd(year, month, day);
      const lunar = solar.getLunarDay();
      const lunarText = this.parseLunarDayText(lunar.toString());
      result.push({
        date: `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`,
        ganZhi: lunar.getSixtyCycle().toString(),
        lunarDate: `${lunarText.monthInChinese}${lunarText.dayInChinese}`
      });
    }
    return result;
  }
  /**
   * 获取指定公历年份每月的干支
   */
  static getGanZhiForYear(year) {
    this.assertSolarYear(year);
    const result = [];
    for (let month = 1; month <= 12; month++) {
      const solarTime = SolarTime.fromYmdHms(year, month, 15, 12, 0, 0);
      const eightChar = solarTime.getLunarHour().getEightChar();
      result.push({
        month,
        ganZhi: eightChar.getMonth().getName()
      });
    }
    return result;
  }
  /**
   * 格式化时间显示
   */
  static formatTimeDisplay(timeInfo) {
    const { solar, lunar, ganzhi } = timeInfo;
    const lunarYear = lunar.yearInChinese.endsWith("年") ? lunar.yearInChinese : `${lunar.yearInChinese}年`;
    return {
      solar: `公历：${solar.year}年${solar.month}月${solar.day}日 ${solar.hour}时${solar.minute}分`,
      lunar: `农历：${lunarYear} ${lunar.monthInChinese}${lunar.dayInChinese} ${lunar.hourInChinese}`,
      ganzhi: `干支：${ganzhi.year}年 ${ganzhi.month}月 ${ganzhi.day}日 ${ganzhi.hour}时`
    };
  }
};
var getVoidBranches = /* @__PURE__ */ __name((dayGanZhi) => LunarUtil.getVoidBranches(dayGanZhi), "getVoidBranches");
var getSixAnimals = /* @__PURE__ */ __name((dayGan) => LunarUtil.getSixAnimals(dayGan), "getSixAnimals");

// scripts/node_modules/mingyu-core/dist/ganzhi/data.js
var HEAVENLY_STEMS = ["甲", "乙", "丙", "丁", "戊", "己", "庚", "辛", "壬", "癸"];
var EARTHLY_BRANCHES = [
  "子",
  "丑",
  "寅",
  "卯",
  "辰",
  "巳",
  "午",
  "未",
  "申",
  "酉",
  "戌",
  "亥"
];
var SIXTY_CYCLE = Array.from({ length: 60 }, (_, index) => `${HEAVENLY_STEMS[index % 10]}${EARTHLY_BRANCHES[index % 12]}`);
var SIX_XUN_HEADS = SIXTY_CYCLE.filter((_, index) => index % 10 === 0);
var CHANGSHENG_ORDER = [
  "长生",
  "沐浴",
  "冠带",
  "临官",
  "帝旺",
  "衰",
  "病",
  "死",
  "墓",
  "绝",
  "胎",
  "养"
];

// scripts/node_modules/mingyu-core/dist/divination/divination-data.js
var wuxing = {
  金: ["申", "酉"],
  木: ["寅", "卯"],
  水: ["子", "亥"],
  火: ["巳", "午"],
  土: ["辰", "戌", "丑", "未"]
};
var liuqinRelations = {
  金: { 金: "兄弟", 木: "妻财", 水: "子孙", 火: "官鬼", 土: "父母" },
  木: { 木: "兄弟", 土: "妻财", 火: "子孙", 金: "官鬼", 水: "父母" },
  水: { 水: "兄弟", 火: "妻财", 木: "子孙", 土: "官鬼", 金: "父母" },
  火: { 火: "兄弟", 金: "妻财", 土: "子孙", 水: "官鬼", 木: "父母" },
  土: { 土: "兄弟", 水: "妻财", 金: "子孙", 木: "官鬼", 火: "父母" }
};
var palaces = {
  乾: { name: "乾", wuxing: "金" },
  兑: { name: "兑", wuxing: "金" },
  离: { name: "离", wuxing: "火" },
  震: { name: "震", wuxing: "木" },
  巽: { name: "巽", wuxing: "木" },
  坎: { name: "坎", wuxing: "水" },
  艮: { name: "艮", wuxing: "土" },
  坤: { name: "坤", wuxing: "土" }
};
var palaceHexagrams = {
  乾: ["乾为天", "天风姤", "天山遁", "天地否", "风地观", "山地剥", "火地晋", "火天大有"],
  坎: ["坎为水", "水泽节", "水雷屯", "水火既济", "泽火革", "雷火丰", "地火明夷", "地水师"],
  艮: ["艮为山", "山火贲", "山天大畜", "山泽损", "火泽睽", "天泽履", "风泽中孚", "风山渐"],
  震: ["震为雷", "雷地豫", "雷水解", "雷风恒", "地风升", "水风井", "泽风大过", "泽雷随"],
  巽: ["巽为风", "风天小畜", "风火家人", "风雷益", "天雷无妄", "火雷噬嗑", "山雷颐", "山风蛊"],
  离: ["离为火", "火山旅", "火风鼎", "火水未济", "山水蒙", "风水涣", "天水讼", "天火同人"],
  坤: ["坤为地", "地雷复", "地泽临", "地天泰", "雷天大壮", "泽天夬", "水天需", "水地比"],
  兑: ["兑为泽", "泽水困", "泽地萃", "泽山咸", "水山蹇", "地山谦", "雷山小过", "雷泽归妹"]
};
var hexagramPalaceMap = Object.entries(palaceHexagrams).reduce((acc, [palace, hexagrams]) => {
  hexagrams.forEach((hexagram) => {
    acc[hexagram] = palace;
  });
  return acc;
}, {});
var hexagramNaJia = {
  // 乾宫 (金)
  乾为天: ["子", "寅", "辰", "午", "申", "戌"],
  天风姤: ["丑", "亥", "酉", "午", "申", "戌"],
  天山遁: ["辰", "午", "申", "午", "申", "戌"],
  天地否: ["未", "巳", "卯", "午", "申", "戌"],
  风地观: ["未", "巳", "卯", "未", "巳", "卯"],
  山地剥: ["未", "巳", "卯", "戌", "子", "寅"],
  火地晋: ["未", "巳", "卯", "酉", "未", "巳"],
  // 游魂
  火天大有: ["子", "寅", "辰", "酉", "未", "巳"],
  // 归魂
  // 坎宫 (水)
  坎为水: ["寅", "辰", "午", "申", "戌", "子"],
  水泽节: ["巳", "卯", "丑", "申", "戌", "子"],
  水雷屯: ["子", "寅", "辰", "申", "戌", "子"],
  水火既济: ["卯", "丑", "亥", "申", "戌", "子"],
  泽火革: ["卯", "丑", "亥", "亥", "酉", "未"],
  雷火丰: ["卯", "丑", "亥", "午", "申", "戌"],
  地火明夷: ["卯", "丑", "亥", "丑", "亥", "酉"],
  // 游魂
  地水师: ["寅", "辰", "午", "丑", "亥", "酉"],
  // 归魂
  // 艮宫 (土)
  艮为山: ["辰", "午", "申", "戌", "子", "寅"],
  山火贲: ["卯", "丑", "亥", "戌", "子", "寅"],
  山天大畜: ["子", "寅", "辰", "戌", "子", "寅"],
  山泽损: ["巳", "卯", "丑", "戌", "子", "寅"],
  火泽睽: ["巳", "卯", "丑", "酉", "未", "巳"],
  天泽履: ["巳", "卯", "丑", "午", "申", "戌"],
  风泽中孚: ["巳", "卯", "丑", "未", "巳", "卯"],
  // 游魂
  风山渐: ["辰", "午", "申", "未", "巳", "卯"],
  // 归魂
  // 震宫 (木)
  震为雷: ["子", "寅", "辰", "午", "申", "戌"],
  雷地豫: ["未", "巳", "卯", "午", "申", "戌"],
  雷水解: ["寅", "辰", "午", "午", "申", "戌"],
  雷风恒: ["丑", "亥", "酉", "午", "申", "戌"],
  地风升: ["丑", "亥", "酉", "丑", "亥", "酉"],
  水风井: ["丑", "亥", "酉", "申", "戌", "子"],
  泽风大过: ["丑", "亥", "酉", "亥", "酉", "未"],
  // 游魂
  泽雷随: ["子", "寅", "辰", "亥", "酉", "未"],
  // 归魂
  // 巽宫 (木)
  巽为风: ["丑", "亥", "酉", "未", "巳", "卯"],
  风天小畜: ["子", "寅", "辰", "未", "巳", "卯"],
  风火家人: ["卯", "丑", "亥", "未", "巳", "卯"],
  风雷益: ["子", "寅", "辰", "未", "巳", "卯"],
  天雷无妄: ["子", "寅", "辰", "午", "申", "戌"],
  火雷噬嗑: ["子", "寅", "辰", "酉", "未", "巳"],
  山雷颐: ["子", "寅", "辰", "戌", "子", "寅"],
  // 游魂
  山风蛊: ["丑", "亥", "酉", "戌", "子", "寅"],
  // 归魂
  // 离宫 (火)
  离为火: ["卯", "丑", "亥", "酉", "未", "巳"],
  火山旅: ["辰", "午", "申", "酉", "未", "巳"],
  火风鼎: ["丑", "亥", "酉", "酉", "未", "巳"],
  火水未济: ["寅", "辰", "午", "酉", "未", "巳"],
  山水蒙: ["寅", "辰", "午", "戌", "子", "寅"],
  风水涣: ["寅", "辰", "午", "未", "巳", "卯"],
  天水讼: ["寅", "辰", "午", "午", "申", "戌"],
  // 游魂
  天火同人: ["卯", "丑", "亥", "午", "申", "戌"],
  // 归魂
  // 坤宫 (土)
  坤为地: ["未", "巳", "卯", "丑", "亥", "酉"],
  地雷复: ["子", "寅", "辰", "丑", "亥", "酉"],
  地泽临: ["巳", "卯", "丑", "丑", "亥", "酉"],
  地天泰: ["子", "寅", "辰", "丑", "亥", "酉"],
  雷天大壮: ["子", "寅", "辰", "午", "申", "戌"],
  泽天夬: ["子", "寅", "辰", "亥", "酉", "未"],
  水天需: ["子", "寅", "辰", "申", "戌", "子"],
  // 游魂
  水地比: ["未", "巳", "卯", "申", "戌", "子"],
  // 归魂
  // 兑宫 (金)
  兑为泽: ["巳", "卯", "丑", "亥", "酉", "未"],
  泽水困: ["寅", "辰", "午", "亥", "酉", "未"],
  泽地萃: ["未", "巳", "卯", "亥", "酉", "未"],
  泽山咸: ["辰", "午", "申", "亥", "酉", "未"],
  水山蹇: ["辰", "午", "申", "申", "戌", "子"],
  地山谦: ["辰", "午", "申", "丑", "亥", "酉"],
  雷山小过: ["辰", "午", "申", "午", "申", "戌"],
  // 游魂
  雷泽归妹: ["巳", "卯", "丑", "午", "申", "戌"]
  // 归魂
};
var qimen = {
  dizhi: [...EARTHLY_BRANCHES],
  diPanPalaces: {
    子: 1,
    丑: 8,
    寅: 8,
    卯: 3,
    辰: 4,
    巳: 4,
    午: 9,
    未: 2,
    申: 2,
    酉: 7,
    戌: 6,
    亥: 6
  },
  palaceStars: ["天蓬", "天芮", "天冲", "天辅", "天禽", "天心", "天柱", "天任", "天英"],
  palaceDoors: ["休门", "生门", "伤门", "杜门", "景门", "死门", "惊门", "开门"],
  doorPalaceMap: { 休门: 1, 生门: 8, 伤门: 3, 杜门: 4, 景门: 9, 死门: 2, 惊门: 7, 开门: 6 },
  palaceDoorMap: {
    1: "休门",
    8: "生门",
    3: "伤门",
    4: "杜门",
    9: "景门",
    2: "死门",
    7: "惊门",
    6: "开门"
  },
  // 八神从值符起按洛书八宫排布，阴阳遁差异由排布方向决定。
  yangGods: ["值符", "九天", "九地", "玄武", "白虎", "六合", "太阴", "螣蛇"],
  yinGods: ["值符", "九天", "九地", "玄武", "白虎", "六合", "太阴", "螣蛇"],
  ninePositions: [
    { name: "坎一宫", direction: "正北", element: "水" },
    { name: "坤二宫", direction: "西南", element: "土" },
    { name: "震三宫", direction: "正东", element: "木" },
    { name: "巽四宫", direction: "东南", element: "木" },
    { name: "中五宫", direction: "中央", element: "土" },
    { name: "乾六宫", direction: "西北", element: "金" },
    { name: "兑七宫", direction: "正西", element: "金" },
    { name: "艮八宫", direction: "东北", element: "土" },
    { name: "离九宫", direction: "正南", element: "火" }
  ],
  // 奇门遁甲节气与三元局数表（置闰法）
  // 奇门起局之枢纽，决定了在特定节气下，使用阳遁还是阴遁，以及用几局。
  // 每个节气对应上、中、下三元，每元五日，各有不同局数。
  jieQiJuShuMap: {
    冬至: { dun: "阳", ju: [1, 7, 4] },
    小寒: { dun: "阳", ju: [2, 8, 5] },
    大寒: { dun: "阳", ju: [3, 9, 6] },
    立春: { dun: "阳", ju: [8, 5, 2] },
    雨水: { dun: "阳", ju: [9, 6, 3] },
    惊蛰: { dun: "阳", ju: [1, 7, 4] },
    春分: { dun: "阳", ju: [3, 9, 6] },
    清明: { dun: "阳", ju: [4, 1, 7] },
    谷雨: { dun: "阳", ju: [5, 2, 8] },
    立夏: { dun: "阳", ju: [4, 1, 7] },
    小满: { dun: "阳", ju: [5, 2, 8] },
    芒种: { dun: "阳", ju: [6, 3, 9] },
    夏至: { dun: "阴", ju: [9, 3, 6] },
    小暑: { dun: "阴", ju: [8, 2, 5] },
    大暑: { dun: "阴", ju: [7, 1, 4] },
    立秋: { dun: "阴", ju: [2, 5, 8] },
    处暑: { dun: "阴", ju: [1, 4, 7] },
    白露: { dun: "阴", ju: [9, 3, 6] },
    秋分: { dun: "阴", ju: [7, 1, 4] },
    寒露: { dun: "阴", ju: [6, 9, 3] },
    霜降: { dun: "阴", ju: [5, 8, 2] },
    立冬: { dun: "阴", ju: [6, 9, 3] },
    小雪: { dun: "阴", ju: [5, 8, 2] },
    大雪: { dun: "阴", ju: [4, 7, 1] }
  }
};

// scripts/node_modules/mingyu-core/dist/shared/version.js
var MINGYU_CORE_VERSION = "0.1.22";
var MINGYU_SCHEMA_VERSION = "1.0.0";

// scripts/node_modules/mingyu-core/dist/shared/result.js
var MingyuCoreError = class extends Error {
  static {
    __name(this, "MingyuCoreError");
  }
  code;
  category;
  recoverable;
  field;
  diagnostics;
  context;
  constructor(options) {
    super(options.message, { cause: options.cause });
    this.name = "MingyuCoreError";
    this.code = options.code;
    this.category = options.category;
    this.recoverable = options.recoverable ?? false;
    this.field = options.field;
    this.diagnostics = options.diagnostics ?? [
      {
        code: options.code,
        level: "error",
        message: options.message,
        field: options.field,
        recoverable: options.recoverable ?? false
      }
    ];
    this.context = options.context;
  }
  toJSON() {
    return {
      name: this.name,
      code: this.code,
      category: this.category,
      message: this.message,
      field: this.field,
      recoverable: this.recoverable,
      diagnostics: this.diagnostics,
      context: this.context
    };
  }
};
function normalizeForSerialization(value, seen) {
  if (value === null || typeof value === "string" || typeof value === "boolean")
    return value;
  if (typeof value === "number") {
    if (!Number.isFinite(value)) {
      throw new MingyuCoreError({
        code: "NON_FINITE_NUMBER",
        category: "serialization",
        message: "结果序列化不支持 NaN 或无穷大。"
      });
    }
    return Object.is(value, -0) ? 0 : value;
  }
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) {
      throw new MingyuCoreError({
        code: "INVALID_DATE",
        category: "serialization",
        message: "结果序列化不支持无效日期。"
      });
    }
    return value.toISOString();
  }
  if (typeof value === "undefined")
    return void 0;
  if (typeof value === "bigint" || typeof value === "symbol" || typeof value === "function") {
    throw new MingyuCoreError({
      code: "UNSUPPORTED_SERIALIZATION_TYPE",
      category: "serialization",
      message: `结果序列化不支持 ${typeof value} 类型。`
    });
  }
  if (typeof value !== "object")
    return value;
  if (seen.has(value)) {
    throw new MingyuCoreError({
      code: "CIRCULAR_REFERENCE",
      category: "serialization",
      message: "结果序列化不支持循环引用。"
    });
  }
  seen.add(value);
  try {
    if (Array.isArray(value)) {
      return value.map((item) => normalizeForSerialization(item, seen) ?? null);
    }
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== Object.prototype && prototype !== null) {
      throw new MingyuCoreError({
        code: "UNSUPPORTED_SERIALIZATION_OBJECT",
        category: "serialization",
        message: "结果序列化只支持普通对象、数组、日期和 JSON 基础类型。"
      });
    }
    const record = value;
    const normalized = {};
    for (const key of Object.keys(record).sort()) {
      const item = normalizeForSerialization(record[key], seen);
      if (item !== void 0)
        normalized[key] = item;
    }
    return normalized;
  } finally {
    seen.delete(value);
  }
}
__name(normalizeForSerialization, "normalizeForSerialization");
function stableStringify(value) {
  const normalized = normalizeForSerialization(value, /* @__PURE__ */ new WeakSet());
  if (normalized === void 0) {
    throw new MingyuCoreError({
      code: "UNDEFINED_ROOT_VALUE",
      category: "serialization",
      message: "结果序列化不支持顶层 undefined。"
    });
  }
  return JSON.stringify(normalized);
}
__name(stableStringify, "stableStringify");
function hashStableValue(value) {
  const text = stableStringify(value);
  let hash = 0xcbf29ce484222325n;
  for (let index = 0; index < text.length; index++) {
    hash ^= BigInt(text.charCodeAt(index));
    hash = BigInt.asUintN(64, hash * 0x100000001b3n);
  }
  return hash.toString(16).padStart(16, "0");
}
__name(hashStableValue, "hashStableValue");
function normalizeCalculatedAt(value) {
  const date = value === void 0 ? /* @__PURE__ */ new Date() : value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new MingyuCoreError({
      code: "INVALID_CALCULATED_AT",
      category: "validation",
      message: "计算时间必须是有效日期。",
      field: "calculatedAt"
    });
  }
  return date.toISOString();
}
__name(normalizeCalculatedAt, "normalizeCalculatedAt");
function normalizeRandomTrace(random) {
  if (random === void 0)
    return void 0;
  if (random === null || typeof random !== "object" || Array.isArray(random)) {
    throw new MingyuCoreError({
      code: "RANDOM_TRACE_INVALID",
      category: "validation",
      message: "随机轨迹必须是对象。",
      field: "random"
    });
  }
  if (!["system", "seeded", "custom", "replay"].includes(random.mode)) {
    throw new MingyuCoreError({
      code: "RANDOM_TRACE_MODE_INVALID",
      category: "validation",
      message: "随机轨迹模式无效。",
      field: "random.mode"
    });
  }
  if (!Array.isArray(random.samples)) {
    throw new MingyuCoreError({
      code: "RANDOM_TRACE_SAMPLES_INVALID",
      category: "validation",
      message: "随机轨迹样本必须是数组。",
      field: "random.samples"
    });
  }
  const samples = random.samples.map((sample) => {
    if (!Number.isFinite(sample) || sample < 0 || sample >= 1) {
      throw new MingyuCoreError({
        code: "RANDOM_TRACE_SAMPLE_INVALID",
        category: "validation",
        message: "随机轨迹样本必须大于等于 0 且小于 1。",
        field: "random.samples"
      });
    }
    return sample;
  });
  if (random.seed !== void 0 && typeof random.seed !== "string" && (typeof random.seed !== "number" || !Number.isFinite(random.seed))) {
    throw new MingyuCoreError({
      code: "RANDOM_TRACE_SEED_INVALID",
      category: "validation",
      message: "随机轨迹种子必须是有限数字或文本。",
      field: "random.seed"
    });
  }
  return {
    mode: random.mode,
    seed: random.seed,
    samples
  };
}
__name(normalizeRandomTrace, "normalizeRandomTrace");
function createResultMeta(options) {
  if (options === null || typeof options !== "object" || Array.isArray(options)) {
    throw new MingyuCoreError({
      code: "RESULT_META_OPTIONS_INVALID",
      category: "validation",
      message: "结果元数据设置必须是对象。"
    });
  }
  if (typeof options.algorithm !== "string" || !options.algorithm.trim()) {
    throw new MingyuCoreError({
      code: "ALGORITHM_REQUIRED",
      category: "validation",
      message: "结果元数据必须提供算法标识。",
      field: "algorithm"
    });
  }
  const algorithm = options.algorithm.trim();
  const inputHash = hashStableValue(options.input);
  const random = normalizeRandomTrace(options.random);
  const identityHash = hashStableValue({
    algorithm,
    engineVersion: MINGYU_CORE_VERSION,
    schemaVersion: MINGYU_SCHEMA_VERSION,
    model: options.model,
    inputHash,
    randomSamples: random?.samples
  });
  return {
    engineVersion: MINGYU_CORE_VERSION,
    schemaVersion: MINGYU_SCHEMA_VERSION,
    algorithm,
    model: options.model,
    calculatedAt: normalizeCalculatedAt(options.calculatedAt),
    inputHash,
    resultId: `${algorithm}:${identityHash}`,
    random,
    diagnostics: options.diagnostics?.length ? options.diagnostics.map((diagnostic) => ({
      ...diagnostic,
      details: diagnostic.details ? { ...diagnostic.details } : void 0
    })) : void 0
  };
}
__name(createResultMeta, "createResultMeta");
function attachResultMeta(result, options) {
  return { ...result, meta: createResultMeta(options) };
}
__name(attachResultMeta, "attachResultMeta");

// scripts/node_modules/mingyu-core/dist/shared/random.js
var RANDOM_TRACE_FACT_LIMITATION = "随机轨迹只用于核验或重放生成过程，不表示可信度或预测有效性，也不证明任何现实结论。";
function buildRandomTraceFact(options) {
  const trace = options.trace;
  const hasReplayableTrace = options.applicable && Boolean(trace?.samples.length);
  const status = !options.applicable ? "不适用" : hasReplayableTrace ? "可重放" : "缺少轨迹";
  const samples = hasReplayableTrace && trace ? [...trace.samples] : [];
  const promptText = status === "不适用" ? `${options.processLabel}不依赖随机抽样，随机轨迹不适用。` : status === "缺少轨迹" ? `${options.processLabel}属于随机过程，但当前结果未附足够的原始随机样本，无法核验或重放生成过程。` : `${options.processLabel}采用${trace?.mode ?? "未记录"}随机模式，已记录${samples.length}个原始随机样本，可用于重放生成过程；随机种子保留在结构化结果中，种子值和原始样本不写入自然语言提示词。`;
  return {
    key: options.key,
    status,
    mode: status === "不适用" ? "不适用" : trace?.mode ?? "未记录",
    ...status === "可重放" && trace?.seed !== void 0 ? { seed: trace.seed } : {},
    samples,
    sampleCount: samples.length,
    promptText,
    sources: Array.from(new Set(options.sources.filter(Boolean))),
    limitation: RANDOM_TRACE_FACT_LIMITATION
  };
}
__name(buildRandomTraceFact, "buildRandomTraceFact");
function formatLegacyRandomFacts(fact) {
  if (fact.status === "不适用")
    return [];
  if (fact.status === "缺少轨迹")
    return [fact.promptText];
  return [
    `随机模式：${fact.mode}`,
    `原始随机样本数：${fact.sampleCount}`,
    fact.seed !== void 0 ? `随机种子：${String(fact.seed)}` : ""
  ].filter(Boolean);
}
__name(formatLegacyRandomFacts, "formatLegacyRandomFacts");
function hasRandomOptions(options) {
  return options?.seed !== void 0 || options?.replay !== void 0 || options?.random !== void 0 || options?.rng !== void 0;
}
__name(hasRandomOptions, "hasRandomOptions");
function hashSeed(seed) {
  if (typeof seed === "number" && !Number.isFinite(seed)) {
    throwRandomError("RANDOM_SEED_INVALID", "随机种子必须是有限数字或文本。", "seed");
  }
  const text = String(seed);
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
__name(hashSeed, "hashSeed");
function createSeededRandom(seed) {
  let state = hashSeed(seed) || 1;
  return () => {
    state = state + 1831565813 >>> 0;
    let value = state;
    value = Math.imul(value ^ value >>> 15, value | 1);
    value ^= value + Math.imul(value ^ value >>> 7, value | 61);
    return ((value ^ value >>> 14) >>> 0) / 4294967296;
  };
}
__name(createSeededRandom, "createSeededRandom");
function assertRandomSample(value) {
  if (!Number.isFinite(value) || value < 0 || value >= 1) {
    throwRandomError("RANDOM_SAMPLE_INVALID", "随机源必须返回大于等于 0 且小于 1 的数字", "random");
  }
  return value;
}
__name(assertRandomSample, "assertRandomSample");
function throwRandomError(code, message, field) {
  throw new MingyuCoreError({
    code,
    category: "validation",
    message,
    field
  });
}
__name(throwRandomError, "throwRandomError");
function createRandomContext(options) {
  if (options !== void 0 && (options === null || typeof options !== "object" || Array.isArray(options))) {
    throwRandomError("RANDOM_OPTIONS_INVALID", "随机选项必须是对象。");
  }
  if (options?.random !== void 0 && options.rng !== void 0) {
    throwRandomError("RANDOM_SOURCE_CONFLICT", "random 与 rng 不能同时提供。");
  }
  const sourceCount = [
    options?.seed !== void 0,
    options?.replay !== void 0,
    options?.random !== void 0 || options?.rng !== void 0
  ].filter(Boolean).length;
  if (sourceCount > 1) {
    throwRandomError("RANDOM_OPTIONS_CONFLICT", "seed、replay 与自定义随机源只能提供一种。");
  }
  const customRandom = options?.random ?? options?.rng;
  let mode = "system";
  let source = Math.random;
  if (options?.replay !== void 0) {
    if (!Array.isArray(options.replay) || options.replay.length === 0) {
      throwRandomError("RANDOM_REPLAY_REQUIRED", "随机重放样本必须是非空数组。", "replay");
    }
    const replay = [...options.replay].map(assertRandomSample);
    let index = 0;
    mode = "replay";
    source = /* @__PURE__ */ __name(() => {
      const value = replay[index];
      if (value === void 0) {
        throwRandomError("RANDOM_REPLAY_EXHAUSTED", "随机重放样本已用尽。", "replay");
      }
      index++;
      return value;
    }, "source");
  } else if (customRandom !== void 0) {
    if (typeof customRandom !== "function") {
      throwRandomError("RANDOM_SOURCE_INVALID", "自定义随机源必须是函数。", "random");
    }
    mode = "custom";
    source = customRandom;
  } else if (options?.seed !== void 0) {
    if (typeof options.seed !== "string" && typeof options.seed !== "number") {
      throwRandomError("RANDOM_SEED_INVALID", "随机种子必须是有限数字或文本。", "seed");
    }
    mode = "seeded";
    source = createSeededRandom(options.seed);
  }
  const samples = [];
  return {
    random: /* @__PURE__ */ __name(() => {
      const value = assertRandomSample(source());
      samples.push(value);
      return value;
    }, "random"),
    getTrace: /* @__PURE__ */ __name(() => ({
      mode,
      seed: mode === "seeded" ? options?.seed : void 0,
      samples: [...samples]
    }), "getTrace")
  };
}
__name(createRandomContext, "createRandomContext");
function createRandomSource(options) {
  return createRandomContext(options).random;
}
__name(createRandomSource, "createRandomSource");
function randomFloat(rng) {
  return assertRandomSample(rng());
}
__name(randomFloat, "randomFloat");
function randomInt(maxExclusive, rng) {
  if (!Number.isSafeInteger(maxExclusive) || maxExclusive <= 0) {
    throwRandomError("RANDOM_RANGE_INVALID", "随机整数范围必须是安全范围内的正整数");
  }
  return Math.floor(randomFloat(rng) * maxExclusive);
}
__name(randomInt, "randomInt");

// scripts/node_modules/mingyu-core/dist/calendar/timeManager.js
var TimeManager = class {
  static {
    __name(this, "TimeManager");
  }
  /**
   * 时区偏移覆盖（单位：分钟，正数表示 UTC+）
   * - null：不覆盖，使用运行环境本地时区
   * - 例如：北京时间为 480
   * - 默认固定北京时间，避免服务端时区差异导致占卜盘与提示词不一致
   */
  static timezoneOffsetMinutesOverride = 480;
  /**
   * 设置时区偏移覆盖（用于服务端/边缘环境固定时区）
   */
  static setTimezoneOffsetMinutesOverride(offsetMinutes) {
    this.assertTimezoneOffsetMinutes(offsetMinutes);
    this.timezoneOffsetMinutesOverride = offsetMinutes;
  }
  /**
   * 获取目标时区偏移（分钟）
   */
  static getTimezoneOffsetMinutes(date) {
    const override = this.timezoneOffsetMinutesOverride;
    if (typeof override === "number" && Number.isFinite(override)) {
      return override;
    }
    return -date.getTimezoneOffset();
  }
  static assertFiniteNumber(value, label) {
    if (!Number.isFinite(value)) {
      throw new Error(`${label}必须是有效数字。`);
    }
  }
  static assertPositiveInteger(value, label) {
    if (!Number.isSafeInteger(value) || value <= 0) {
      throw new Error(`${label}必须是安全范围内的正整数。`);
    }
  }
  static assertTimezoneOffsetMinutes(value) {
    if (value === null) {
      return;
    }
    if (!Number.isInteger(value) || value < -720 || value > 840) {
      throw new Error("时区偏移分钟数需为 -720 到 840 之间的整数。");
    }
  }
  /**
   * 在指定时区偏移下提取年月日时分（不改变原始时间戳）
   */
  static getDatePartsInOffset(date, offsetMinutes) {
    const shifted = new Date(date.getTime() + offsetMinutes * 60 * 1e3);
    return {
      year: shifted.getUTCFullYear(),
      month: shifted.getUTCMonth() + 1,
      day: shifted.getUTCDate(),
      hour: shifted.getUTCHours(),
      minute: shifted.getUTCMinutes()
    };
  }
  /**
   * 获取占卜用的统一时间数据
   * @param customTime 自定义时间（可选）
   * @returns 统一的时间数据
   */
  static getDivinationTime(customTime) {
    const targetTime = customTime || /* @__PURE__ */ new Date();
    if (!(targetTime instanceof Date) || Number.isNaN(targetTime.getTime())) {
      throw new Error("自定义时间不是有效日期。");
    }
    const timeInfo = this.getTimeInfo(targetTime);
    const ganzhi = this.getGanZhi(targetTime);
    const timestamp = targetTime.getTime();
    return { timeInfo, ganzhi, timestamp };
  }
  /**
   * 按统一时区策略提取墙上时间的年月日时分（默认东八区）。
   * 供紫微等模块取"当前时刻"，避免直接读运行环境本地时区导致跨模块日期/时辰不一致。
   */
  static getWallClockParts(date = /* @__PURE__ */ new Date()) {
    if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
      throw new Error("当前时间不是有效日期。");
    }
    return this.getDatePartsInOffset(date, this.getTimezoneOffsetMinutes(date));
  }
  /**
   * 基于时间戳生成确定性随机数
   * @param timestamp 时间戳
   * @param range 范围
   * @returns 确定性随机数
   */
  static getSeededRandom(timestamp, range = 1) {
    this.assertFiniteNumber(timestamp, "随机种子时间戳");
    this.assertPositiveInteger(range, "随机范围");
    const rng = createRandomSource({ seed: `时间随机:${timestamp}` });
    return randomInt(range, rng);
  }
  /**
   * 基于时间生成爻象
   * @param timestamp 时间戳
   * @param count 爻象数量
   * @returns 爻象数组
   */
  static generateYaosByTime(timestamp, count = 6) {
    this.assertFiniteNumber(timestamp, "起卦时间戳");
    this.assertPositiveInteger(count, "爻象数量");
    const rng = createRandomSource({ seed: `时间起卦:${timestamp}` });
    const yaos = [];
    for (let i = 0; i < count; i++) {
      yaos.push(this.generateYaoByCoinMethod(() => randomInt(2, rng)));
    }
    return yaos;
  }
  /**
   * 随机生成爻象
   * @param count 爻象数量
   * @returns 爻象数组
   */
  static generateYaosByRandom(count = 6, options) {
    this.assertPositiveInteger(count, "爻象数量");
    const rng = createRandomSource(options);
    const yaos = [];
    for (let i = 0; i < count; i++) {
      yaos.push(this.generateYaoByCoinMethod(() => randomInt(2, rng)));
    }
    return yaos;
  }
  /**
   * 使用三钱法起一爻：正面记 3，反面记 2，三枚铜钱合计得 6/7/8/9。
   */
  static generateYaoByCoinMethod(getCoinBit) {
    let total = 0;
    for (let coinIndex = 0; coinIndex < 3; coinIndex++) {
      total += getCoinBit(coinIndex) === 0 ? 2 : 3;
    }
    return total;
  }
  /**
   * 获取指定时间的干支信息
   */
  static getGanZhi(date) {
    const offsetMinutes = this.getTimezoneOffsetMinutes(date);
    const parts = this.getDatePartsInOffset(date, offsetMinutes);
    const solarTime = SolarTime.fromYmdHms(parts.year, parts.month, parts.day, parts.hour, parts.minute, 0);
    const lunarHour = solarTime.getLunarHour();
    const eightChar = lunarHour.getEightChar();
    return {
      year: eightChar.getYear().getName(),
      month: eightChar.getMonth().getName(),
      day: eightChar.getDay().getName(),
      hour: eightChar.getHour().getName()
    };
  }
  /**
   * 获取指定时间的完整信息
   */
  static getTimeInfo(date) {
    const offsetMinutes = this.getTimezoneOffsetMinutes(date);
    const parts = this.getDatePartsInOffset(date, offsetMinutes);
    const solarTime = SolarTime.fromYmdHms(parts.year, parts.month, parts.day, parts.hour, parts.minute, 0);
    const solarDay = solarTime.getSolarDay();
    const lunarHour = solarTime.getLunarHour();
    const lunarDay = lunarHour.getLunarDay();
    const eightChar = lunarHour.getEightChar();
    const lunarDayText = lunarDay.toString().replace(/^农历/, "");
    const jieQi = solarTime.getTerm();
    return {
      solar: {
        year: solarDay.getYear(),
        month: solarDay.getMonth(),
        day: solarDay.getDay(),
        hour: parts.hour,
        minute: parts.minute
      },
      lunar: {
        year: eightChar.getYear().getName(),
        month: eightChar.getMonth().getName(),
        day: eightChar.getDay().getName(),
        hour: eightChar.getHour().getName(),
        yearInChinese: lunarDayText.split("年")[0] + "年",
        monthInChinese: lunarDayText.split("年")[1].split("月")[0] + "月",
        dayInChinese: lunarDayText.split("月")[1],
        hourInChinese: lunarHour.getName(),
        // tyme4ts 闰月返回负数，规范为正数月序供起卦取模使用（闰月标志另行处理）
        monthNumber: Math.abs(lunarDay.getMonth()),
        dayNumber: lunarDay.getDay()
      },
      ganzhi: {
        year: eightChar.getYear().getName(),
        month: eightChar.getMonth().getName(),
        day: eightChar.getDay().getName(),
        hour: eightChar.getHour().getName()
      },
      eightChar: {
        year: eightChar.getYear().getName(),
        month: eightChar.getMonth().getName(),
        day: eightChar.getDay().getName(),
        hour: eightChar.getHour().getName()
      },
      jieQi: jieQi.getName()
    };
  }
};
var getDivinationTime = TimeManager.getDivinationTime.bind(TimeManager);
var generateYaosByTime = TimeManager.generateYaosByTime.bind(TimeManager);

// scripts/node_modules/mingyu-core/dist/shared/validation.js
function assertOptionalRecord(value, label) {
  if (value === void 0)
    return;
  if (value === null || typeof value !== "object" || Array.isArray(value)) {
    throw new Error(`${label}必须是对象。`);
  }
}
__name(assertOptionalRecord, "assertOptionalRecord");

// scripts/node_modules/mingyu-core/dist/ganzhi/relations.js
var BRANCH_WUXING = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水"
};
var MONTH_LING_WUXING = {
  子: "水",
  丑: "土",
  寅: "木",
  卯: "木",
  辰: "土",
  巳: "火",
  午: "火",
  未: "土",
  申: "金",
  酉: "金",
  戌: "土",
  亥: "水"
};
var SANHE_GROUPS = {
  水局: ["申", "子", "辰"],
  木局: ["亥", "卯", "未"],
  火局: ["寅", "午", "戌"],
  金局: ["巳", "酉", "丑"]
};
var SanxingType;
(function(SanxingType2) {
  SanxingType2["WULI"] = "无礼之刑";
  SanxingType2["WUEN"] = "无恩之刑";
  SanxingType2["SHISHI"] = "恃势之刑";
  SanxingType2["ZIXING"] = "自刑";
})(SanxingType || (SanxingType = {}));
function getSanxingType(branch) {
  if (branch === "子" || branch === "卯")
    return SanxingType.WULI;
  if (["寅", "巳", "申"].includes(branch))
    return SanxingType.WUEN;
  if (["丑", "戌", "未"].includes(branch))
    return SanxingType.SHISHI;
  if (["辰", "午", "酉", "亥"].includes(branch))
    return SanxingType.ZIXING;
  return null;
}
__name(getSanxingType, "getSanxingType");
var BRANCH_ORDER = EARTHLY_BRANCHES;
var WUXING = ["木", "火", "土", "金", "水"];
var SHENG_MAP = {
  木: "火",
  火: "土",
  土: "金",
  金: "水",
  水: "木"
};
var KE_MAP = {
  木: "土",
  土: "水",
  水: "火",
  火: "金",
  金: "木"
};
function assertBranch(branch, label = "地支") {
  if (!BRANCH_ORDER.includes(branch)) {
    throw new Error(`${label}无效：${branch}`);
  }
}
__name(assertBranch, "assertBranch");
function assertWuxing(wuxing2, label = "五行") {
  if (!WUXING.includes(wuxing2)) {
    throw new Error(`${label}无效：${wuxing2}`);
  }
}
__name(assertWuxing, "assertWuxing");
function getSeasonState(yaoWuxing, monthBranch) {
  assertWuxing(yaoWuxing, "爻五行");
  assertBranch(monthBranch, "月支");
  const lingWuxing = MONTH_LING_WUXING[monthBranch];
  if (!lingWuxing) {
    throw new Error(`月令五行数据缺失：${monthBranch}`);
  }
  if (lingWuxing === yaoWuxing)
    return "旺";
  if (isSheng(lingWuxing, yaoWuxing))
    return "相";
  if (isSheng(yaoWuxing, lingWuxing))
    return "休";
  if (isKe(yaoWuxing, lingWuxing))
    return "囚";
  if (isKe(lingWuxing, yaoWuxing))
    return "死";
  throw new Error(`月令旺衰关系无法判断：${monthBranch}/${yaoWuxing}`);
}
__name(getSeasonState, "getSeasonState");
function isSheng(source, target) {
  return SHENG_MAP[source] === target;
}
__name(isSheng, "isSheng");
function isKe(source, target) {
  return KE_MAP[source] === target;
}
__name(isKe, "isKe");
function isSanxing(a, b) {
  if (!a || !b)
    return false;
  if (a === "子" && b === "卯" || a === "卯" && b === "子")
    return true;
  if (["寅", "巳", "申"].includes(a) && ["寅", "巳", "申"].includes(b) && a !== b)
    return true;
  if (["丑", "戌", "未"].includes(a) && ["丑", "戌", "未"].includes(b) && a !== b)
    return true;
  if (["辰", "午", "酉", "亥"].includes(a) && a === b)
    return true;
  return false;
}
__name(isSanxing, "isSanxing");

// scripts/node_modules/mingyu-core/dist/ganzhi/index.js
function isLiuhe(a, b) {
  return EarthBranch.fromName(a).getCombine().getName() === b;
}
__name(isLiuhe, "isLiuhe");
function isLiuchong(a, b) {
  return EarthBranch.fromName(a).getOpposite().getName() === b;
}
__name(isLiuchong, "isLiuchong");
function isLiuhai(a, b) {
  return EarthBranch.fromName(a).getHarm().getName() === b;
}
__name(isLiuhai, "isLiuhai");

// scripts/node_modules/mingyu-core/dist/prompt-evidence/format.js
var LEVEL_ORDER = {
  主证: 0,
  辅证: 1,
  反证: 2,
  限制: 3,
  应期: 4
};
function isEvidenceLevel(value) {
  return typeof value === "string" && Object.hasOwn(LEVEL_ORDER, value);
}
__name(isEvidenceLevel, "isEvidenceLevel");
function assertEvidenceLevel(value) {
  if (!isEvidenceLevel(value)) {
    throw new Error(`证据等级无效：${String(value)}`);
  }
}
__name(assertEvidenceLevel, "assertEvidenceLevel");
function cleanOptionalText(value, label) {
  if (value === void 0 || value === null) {
    return void 0;
  }
  if (typeof value !== "string") {
    throw new Error(`${label}必须是文本。`);
  }
  return value.trim().replace(/\s+/g, " ");
}
__name(cleanOptionalText, "cleanOptionalText");
function cleanTags(value) {
  if (value === void 0 || value === null) {
    return void 0;
  }
  if (!Array.isArray(value)) {
    throw new Error("证据标签必须是文本数组。");
  }
  return value.map((tag) => cleanOptionalText(tag, "证据标签")).filter((tag) => Boolean(tag));
}
__name(cleanTags, "cleanTags");
function normalizePromptEvidenceItem(item) {
  if (!item || typeof item !== "object") {
    throw new Error("证据条目必须是对象。");
  }
  assertEvidenceLevel(item.level);
  return {
    ...item,
    level: item.level,
    title: cleanOptionalText(item.title, "证据标题") ?? "",
    detail: cleanOptionalText(item.detail, "证据详情"),
    source: cleanOptionalText(item.source, "证据来源"),
    tags: cleanTags(item.tags)
  };
}
__name(normalizePromptEvidenceItem, "normalizePromptEvidenceItem");
function buildEvidenceKey(item) {
  return [item.level, item.title, item.detail, item.source].map((value) => cleanOptionalText(value, "证据内容") ?? "").join("|");
}
__name(buildEvidenceKey, "buildEvidenceKey");
function normalizePromptEvidenceItems(items) {
  if (!Array.isArray(items)) {
    throw new Error("证据条目必须是数组。");
  }
  const seen = /* @__PURE__ */ new Set();
  return items.map(normalizePromptEvidenceItem).filter((item) => item.title).sort((left, right) => LEVEL_ORDER[left.level] - LEVEL_ORDER[right.level]).filter((item) => {
    const key = buildEvidenceKey(item);
    if (seen.has(key))
      return false;
    seen.add(key);
    return true;
  });
}
__name(normalizePromptEvidenceItems, "normalizePromptEvidenceItems");
function formatPromptEvidenceItem(item) {
  const segments = [
    `【${item.level}】${item.title}`,
    item.detail,
    item.source ? `来源：${item.source}` : "",
    item.tags?.length ? `标签：${item.tags.join("、")}` : ""
  ].filter(Boolean);
  return segments.join("｜");
}
__name(formatPromptEvidenceItem, "formatPromptEvidenceItem");
function formatPromptEvidenceBundle(bundle) {
  const lines = normalizePromptEvidenceItems(bundle.items).map(formatPromptEvidenceItem);
  if (lines.length > 0) {
    return lines;
  }
  const emptyText = cleanOptionalText(bundle.emptyText, "空证据占位文本");
  return emptyText ? [emptyText] : [];
}
__name(formatPromptEvidenceBundle, "formatPromptEvidenceBundle");

// scripts/node_modules/mingyu-core/dist/divination/liuyao-evidence.js
var ELEMENTS = ["木", "火", "土", "金", "水"];
var LINE_FACT_LIMITATION = "逐爻字段是纳甲、世应、月日旺衰与动变规则的计算事实，只限定六爻取证条件，不单独证明现实吉凶、事件、身份、疾病、官非、关系或财务结果";
var HIDDEN_SPIRIT_FACT_LIMITATION = "伏神结构只证明本卦六亲排布中存在伏藏关系；透出、受制或得助仍须结合飞神、月日、动变与现实进展复核";
var GENERATION_FACT_LIMITATION = "起卦来源只说明卦象如何生成以及六个爻值如何录入或生成，不提高卦象证据等级，也不证明预测有效性或现实结果";
var CANDIDATE_FACT_LIMITATION = "用神候选只记录由明确指定、问题主题或世应动爻提出的取用范围及其盘面匹配；候选不等于已证明现实事项，也不得按候选顺序、数量或匹配数量换算吉凶分与成功率";
var GOD_CHAIN_FACT_LIMITATION = "原神、忌神与仇神只按已选候选五行的生克链定义，并记录盘中是否有对应爻；盘中有无对应不直接证明现实助力、阻碍、吉凶或结果";
var LINE_COVERAGE_FACT_LIMITATION = "六爻覆盖状态只说明当前结果能否完整核验初爻至上爻；缺少、重复或越界爻位时不得反推纳甲、六亲、六神、世应、空破墓或动变内容";
var HIDDEN_SPIRIT_COVERAGE_FACT_LIMITATION = "伏神覆盖状态只说明当前结果是否明确保存伏神数组以及是否检出伏神；字段缺失时不得把无记录解释为无伏神，也不得反推伏神位置与六亲";
var SELECTION_FACT_LIMITATION = "用神选择状态只说明当前候选是否在本卦或伏神中找到匹配；缺少匹配时不得硬取用神，已有匹配也仍须结合具体问题语义、求测者身份与现实资料复核";
var COUNTER_FACT_LIMITATION = "反证事实只表示候选用神命中空亡、月破、日破、休囚死、入墓、回头克冲、化空、化退或未匹配等限制；不得把单项反证直接写成现实失败、灾祸或必然结果";
var COUNTER_SUMMARY_LIMITATION = "反证汇总只说明当前候选核验是否发现明确限制；未见明确反证不代表现实风险为零，也不得按反证数量换算吉凶分或成功率";
var TIMING_FACT_LIMITATION = "六爻应期事实只提供动爻、出空冲实、伏神透出与静卦复核等触发条件；未给期限时不得把爻位、支序或卦数换算唯一日期，也不证明事件必然发生";
var TIMING_SUMMARY_LIMITATION = "应期汇总只说明当前盘面保存了哪些触发与边界条件；不得按条件数量、爻位或地支序换算固定天数、绝对日期或事件概率";
var HEXAGRAM_STRUCTURE_FACT_LIMITATION = "整卦六合六冲、反吟伏吟、特殊卦象与日月三合只描述已计算的卦内结构；不得直接写成现实和合、冲散、反复、成功、失败或固定应期";
var CALCULATION_STEP_LIMITATION = "计算步骤只证明起卦来源、逐爻、伏神、用神候选、五行作用链、反证与应期事实如何形成当前证据；不证明现实吉凶、预测有效性、事件概率或固定应期";
var SUMMARY_FACT_LIMITATION = "六爻证据汇总只统计起卦、逐爻、伏神、候选、五行作用链、卦内结构、反证与应期事实的覆盖情况；不得按数量生成吉凶总分、成功率、超自然判断或唯一日期";
var LIMITATION_FACT_LIMITATION = "限制事实用于约束六爻起卦、逐爻、伏神、用神、传统类象与应期资料能够支持的解释范围，不得被反向当作现实吉凶、疾病灾祸、超自然原因、事件概率或固定应期的证据";
var TRADITIONAL_RELATIVE_IMAGES = {
  父母: "传统常取文书、消息、单位、房屋、长辈、辛劳等类象",
  兄弟: "传统常取同辈、竞争、合作分配、朋友、资源消耗等类象",
  官鬼: "传统常取职责、职位、压力、忧虑、疾病、官非等类象",
  妻财: "传统常取财物、交易、资源、伴侣或关系对象等类象",
  子孙: "传统常取产出、子女、放松、解忧、医药、财源等类象"
};
function conditionLiuyaoTraditionalText(text) {
  return text.replace(/事势增强/g, "传统上视为合局条件较集中").replace(/事体不虚/g, "传统上可作为事项线索").replace(/主(?!(?:卦|轴|证|判|要|动|客))/g, "传统类象提示").replace(/必然/g, "可能").replace(/必定/g, "较可能");
}
__name(conditionLiuyaoTraditionalText, "conditionLiuyaoTraditionalText");
function branchOf(ganzhi) {
  return ganzhi.slice(1, 2);
}
__name(branchOf, "branchOf");
function formatYao(reference) {
  const changed = reference.changedYao ? `→${reference.changedYao.sixRelative}${reference.changedYao.branch}${reference.changedYao.wuxing}${reference.changedYao.relation ? `（${reference.changedYao.relation}）` : ""}${reference.changedYao.direction ? `（${reference.changedYao.direction}）` : ""}${reference.changedYao.isVoid ? "（变爻空亡）" : ""}` : "";
  return `${reference.source}${reference.position}爻${reference.sixRelative}${reference.branch}${reference.wuxing}${changed}`;
}
__name(formatYao, "formatYao");
function buildGenerationFact(data) {
  const method = data.generation?.method ?? "未记录";
  const methodLabel = method === "coins" ? "模拟三钱起卦" : method === "manual" ? "手工录入六爻值" : method === "time" ? "时间起卦" : "旧结果未记录起卦方式";
  const coinThrows = (data.generation?.coinThrows ?? []).map((item) => ({
    coins: [...item.coins],
    total: item.total
  }));
  const recordedLineCount = method === "manual" ? data.yaoArray.length : coinThrows.length;
  const status = method !== "未记录" && recordedLineCount === 6 ? "可核验" : "来源链缺失";
  const detail = method === "manual" ? `手工爻值为${data.yaoArray.join("、") || "未列"}` : coinThrows.length ? coinThrows.map((item, index) => `第${index + 1}爻计算样本${item.coins.join("+")}=${item.total}（${item.total === 6 ? "老阴" : item.total === 7 ? "少阳" : item.total === 8 ? "少阴" : "老阳"}）`).join("；") : "未附逐爻生成记录";
  return {
    key: `generation:liuyao:${method}`,
    status,
    method,
    methodLabel,
    yaoValues: [...data.yaoArray],
    coinThrows,
    expectedLineCount: 6,
    recordedLineCount,
    promptText: `起卦方式为${methodLabel}；${detail}${status === "来源链缺失" ? `；当前仅记录${recordedLineCount}/6爻来源，不能完整核验起卦链` : ""}`,
    sources: [
      method === "manual" ? "调用方手工录入的六个爻值" : "六爻逐爻三钱生成记录",
      "六爻起卦方式与原始爻值结果"
    ],
    limitation: GENERATION_FACT_LIMITATION
  };
}
__name(buildGenerationFact, "buildGenerationFact");
function buildVisibleReference(yao, monthBranch, dayBranch) {
  const support = [
    yao.isWorld ? "临世" : "",
    yao.isResponse ? "临应" : "",
    yao.isChanging ? "发动" : "",
    yao.isHiddenMove ? "暗动" : "",
    yao.seasonState === "旺" || yao.seasonState === "相" ? `月令${yao.seasonState}` : "",
    yao.najiaDizhi === monthBranch ? "值月建" : "",
    yao.najiaDizhi === dayBranch ? "值日辰" : "",
    isLiuhe(yao.najiaDizhi, monthBranch) ? "合月建" : "",
    isLiuhe(yao.najiaDizhi, dayBranch) ? "合日辰" : "",
    yao.changeRelation === "回头生" ? "回头生" : "",
    yao.changeDirection === "化进神" ? "化进神" : ""
  ].filter(Boolean);
  const constraints = [
    yao.isVoid ? "本爻空亡" : "",
    yao.isMonthBreak ? "月破" : "",
    yao.isDayBreak && !yao.isHiddenMove ? "日破" : "",
    yao.seasonState === "休" || yao.seasonState === "囚" || yao.seasonState === "死" ? `月令${yao.seasonState}` : "",
    yao.isYueMu ? "入月墓" : "",
    yao.isRiMu ? "入日墓" : "",
    yao.changeRelation === "回头克" ? "回头克" : "",
    yao.changeRelation === "回头冲" ? "回头冲" : "",
    yao.changeRelation === "化空" || yao.changedYao?.isVoid ? "变爻空亡" : "",
    yao.changeDirection === "化退神" ? "化退神" : ""
  ].filter(Boolean);
  return {
    key: `liuyao:reference:line:${yao.position}`,
    factKey: `本卦:第${yao.position}爻`,
    source: "本卦",
    status: "已匹配",
    position: yao.position,
    sixRelative: yao.sixRelative,
    branch: yao.najiaDizhi,
    wuxing: yao.wuxing,
    isWorld: yao.isWorld,
    isResponse: yao.isResponse,
    isChanging: yao.isChanging,
    isVoid: yao.isVoid,
    support,
    constraints,
    ...yao.changedYao ? {
      changedYao: {
        sixRelative: yao.changedYao.liuqin,
        branch: yao.changedYao.dizhi,
        wuxing: yao.changedYao.wuxing,
        isVoid: yao.changedYao.isVoid,
        relation: yao.changeRelation,
        direction: yao.changeDirection
      }
    } : {}
  };
}
__name(buildVisibleReference, "buildVisibleReference");
function buildHiddenReference(spirit) {
  return {
    key: `liuyao:reference:hidden:${spirit.position}:${spirit.sixRelative}`,
    factKey: `伏神:第${spirit.position}爻:${spirit.sixRelative}`,
    source: "伏神",
    status: "已匹配",
    position: spirit.position,
    sixRelative: spirit.sixRelative,
    branch: spirit.najiaDizhi,
    wuxing: spirit.wuxing,
    isVoid: spirit.isVoid,
    support: [],
    constraints: [
      "伏藏待透",
      `受飞神${spirit.underYao.sixRelative}${spirit.underYao.najiaDizhi}${spirit.underYao.wuxing}覆盖`,
      spirit.isVoid ? "伏神空亡" : ""
    ].filter(Boolean)
  };
}
__name(buildHiddenReference, "buildHiddenReference");
function allReferences(data, monthBranch, dayBranch) {
  return [
    ...data.yaosDetail.map((yao) => buildVisibleReference(yao, monthBranch, dayBranch)),
    ...(data.hiddenSpirits ?? []).map(buildHiddenReference)
  ];
}
__name(allReferences, "allReferences");
function buildLineFacts(data, monthBranch, dayBranch) {
  return data.yaosDetail.map((yao) => {
    const reference = buildVisibleReference(yao, monthBranch, dayBranch);
    const roles = [
      ...yao.isWorld ? ["世爻"] : [],
      ...yao.isResponse ? ["应爻"] : []
    ];
    const monthRelations = [
      yao.najiaDizhi === monthBranch ? "值月建" : "",
      isLiuhe(yao.najiaDizhi, monthBranch) ? "合月建" : "",
      yao.isMonthBreak ? "月破" : "",
      yao.isYueMu ? "入月墓" : "",
      isLiuhai(yao.najiaDizhi, monthBranch) ? "与月建相害" : "",
      isSanxing(yao.najiaDizhi, monthBranch) ? "与月建成刑" : ""
    ].filter(Boolean);
    const dayRelations = [
      yao.najiaDizhi === dayBranch ? "值日辰" : "",
      isLiuhe(yao.najiaDizhi, dayBranch) ? "合日辰" : "",
      yao.isHiddenMove ? "日冲暗动" : yao.isDayBreak ? "日冲成破" : "",
      yao.isRiMu ? "入日墓" : "",
      isLiuhai(yao.najiaDizhi, dayBranch) ? "与日辰相害" : "",
      isSanxing(yao.najiaDizhi, dayBranch) ? "与日辰成刑" : ""
    ].filter(Boolean);
    const activity = yao.isChanging ? "明动" : yao.isHiddenMove ? "暗动" : "静爻";
    const changedYao = yao.changedYao ? {
      sixRelative: yao.changedYao.liuqin,
      branch: yao.changedYao.dizhi,
      wuxing: yao.changedYao.wuxing,
      isVoid: yao.changedYao.isVoid,
      relation: yao.changeRelation,
      direction: yao.changeDirection
    } : void 0;
    const promptText = [
      `第${yao.position}爻${yao.sixRelative}${yao.najiaDizhi}${yao.wuxing}`,
      `六神${yao.sixGod}`,
      roles.length ? roles.join("、") : "",
      activity,
      yao.seasonState ? `月令${yao.seasonState}` : "",
      monthRelations.join("、"),
      dayRelations.join("、"),
      yao.isVoid ? "本爻空亡" : "",
      yao.shiErGong ? `十二宫${yao.shiErGong}` : "",
      changedYao ? `化${changedYao.sixRelative}${changedYao.branch}${changedYao.wuxing}${changedYao.direction ? `、${changedYao.direction}` : ""}${changedYao.relation ? `、${changedYao.relation}` : ""}${changedYao.isVoid ? "、变爻空亡" : ""}` : ""
    ].filter(Boolean).join("；");
    return {
      key: `本卦:第${yao.position}爻`,
      status: "已计算",
      position: yao.position,
      rawValue: yao.rawValue,
      yaoType: yao.yaoType,
      changeType: yao.changeType,
      sixGod: yao.sixGod,
      sixRelative: yao.sixRelative,
      najia: { branch: yao.najiaDizhi, wuxing: yao.wuxing },
      roles,
      activity,
      monthState: {
        branch: monthBranch,
        seasonState: yao.seasonState,
        relations: monthRelations
      },
      dayState: { branch: dayBranch, relations: dayRelations },
      traditionalRelations: {
        twelveStage: yao.shiErGong,
        sanxingType: yao.isSanxing ? yao.sanxingType : void 0,
        liuhePartner: yao.isLiuhe ? yao.liuhePartner : void 0,
        isLiuhai: Boolean(yao.isLiuhai),
        isRuMu: Boolean(yao.isRuMu)
      },
      isVoid: yao.isVoid,
      support: reference.support,
      constraints: reference.constraints,
      ...changedYao ? { changedYao } : {},
      promptText,
      sources: [
        "京房八宫纳甲与六亲排布",
        "日干起六神与八宫安世应",
        "起卦月建、日辰、旬空与动变计算"
      ],
      limitation: LINE_FACT_LIMITATION
    };
  });
}
__name(buildLineFacts, "buildLineFacts");
function buildHiddenSpiritFacts(data) {
  return (data.hiddenSpirits ?? []).map((spirit) => {
    const reference = buildHiddenReference(spirit);
    return {
      key: `伏神:第${spirit.position}爻:${spirit.sixRelative}`,
      status: "已计算",
      position: spirit.position,
      sixRelative: spirit.sixRelative,
      najia: { branch: spirit.najiaDizhi, wuxing: spirit.wuxing },
      isVoid: spirit.isVoid,
      coveringLine: spirit.underYao,
      support: reference.support,
      constraints: reference.constraints,
      promptText: `第${spirit.position}爻伏神${spirit.sixRelative}${spirit.najiaDizhi}${spirit.wuxing}，飞神${spirit.underYao.sixRelative}${spirit.underYao.najiaDizhi}${spirit.underYao.wuxing}覆盖${spirit.isVoid ? "，伏神空亡" : ""}`,
      sources: ["本宫首卦六亲全集与当前本卦六亲差集", "当前爻位飞伏配对与旬空计算"],
      limitation: HIDDEN_SPIRIT_FACT_LIMITATION
    };
  });
}
__name(buildHiddenSpiritFacts, "buildHiddenSpiritFacts");
function buildLineCoverageFact(lineFacts) {
  const expectedPositions = [1, 2, 3, 4, 5, 6];
  const rawPositions = lineFacts.map((item) => item.position);
  const actualPositions = [...new Set(rawPositions)].sort((left, right) => left - right);
  const missingPositions = expectedPositions.filter((position) => !actualPositions.includes(position));
  const duplicatePositions = actualPositions.filter((position) => rawPositions.filter((item) => item === position).length > 1);
  const invalidPositions = actualPositions.filter((position) => !Number.isInteger(position) || position < 1 || position > 6);
  const status = duplicatePositions.length || invalidPositions.length ? "爻位异常" : missingPositions.length ? "缺少爻位" : "完整";
  return {
    key: "liuyao:line-coverage",
    status,
    expectedPositions,
    actualPositions,
    missingPositions,
    duplicatePositions,
    invalidPositions,
    lineFactKeys: lineFacts.map((item) => item.key),
    promptText: status === "完整" ? "六爻资料完整覆盖初爻至上爻，可逐爻核验" : status === "缺少爻位" ? `六爻资料缺少第${missingPositions.join("、")}爻，不得补造缺失爻内容` : `六爻位置异常：重复${duplicatePositions.join("、") || "无"}；越界${invalidPositions.join("、") || "无"}`,
    sources: ["当前逐爻详情的位置、数量与唯一性核验"],
    limitation: LINE_COVERAGE_FACT_LIMITATION
  };
}
__name(buildLineCoverageFact, "buildLineCoverageFact");
function buildHiddenSpiritCoverageFact(data, hiddenSpiritFacts) {
  const status = Array.isArray(data.hiddenSpirits) ? hiddenSpiritFacts.length ? "有伏神" : "无伏神" : "字段缺失";
  return {
    key: "liuyao:hidden-spirit-coverage",
    status,
    hiddenSpiritFactKeys: hiddenSpiritFacts.map((item) => item.key),
    promptText: status === "有伏神" ? `当前记录${hiddenSpiritFacts.length}条伏神与飞神配对事实` : status === "无伏神" ? "当前结果明确记录伏神数组为空，不补造伏神" : "旧结果未提供伏神字段，不能据此断定无伏神，也不得反推伏神位置",
    sources: ["当前伏神字段存在性与伏神事实数量核验"],
    limitation: HIDDEN_SPIRIT_COVERAGE_FACT_LIMITATION
  };
}
__name(buildHiddenSpiritCoverageFact, "buildHiddenSpiritCoverageFact");
function buildHexagramStructureFacts(data) {
  const facts = [];
  const add = /* @__PURE__ */ __name((key, kind, originalText, sources) => {
    if (!originalText.trim())
      return;
    facts.push({
      key,
      kind,
      status: "已计算",
      originalText,
      promptText: conditionLiuyaoTraditionalText(originalText),
      sources,
      limitation: HEXAGRAM_STRUCTURE_FACT_LIMITATION
    });
  }, "add");
  if (data.hexagramRelations) {
    add("liuyao:structure:hexagram-relation", "整卦六合六冲", [
      data.hexagramRelations.original ? `主卦${data.hexagramRelations.original}` : "",
      data.hexagramRelations.changed ? `变卦${data.hexagramRelations.changed}` : "",
      data.hexagramRelations.transition ?? ""
    ].filter(Boolean).join("；"), ["主卦与变卦六支六合、六冲完整性核验"]);
  }
  [...data.fanfuRelations?.fanyin ?? [], ...data.fanfuRelations?.fuyin ?? []].forEach((item, index) => add(`liuyao:structure:fanfu:${index + 1}:${item.kind}:${item.scope}`, "反吟伏吟", `${item.label}：${item.description}`, ["主卦与变卦内外卦纳甲地支反吟伏吟核验"]));
  if (data.specialPattern) {
    add(`liuyao:structure:special:${data.specialPattern}`, "特殊卦象", `${data.specialPattern}${data.specialAdvice ? `：${data.specialAdvice}` : ""}`, ["六爻动静数量、乾坤用爻与特殊卦象核验"]);
  }
  if (data.isChaotic || data.chaoticReason) {
    add("liuyao:structure:chaotic", "特殊卦象", data.chaoticReason || "当前卦象标记为乱动结构", [
      "动爻数量与乱动条件核验"
    ]);
  }
  if (data.sanheWithDay) {
    add("liuyao:structure:sanhe-day", "日辰三合", data.sanheWithDay.description, [
      "当前动爻、变爻与日支三合成员完整性核验"
    ]);
  }
  if (data.sanheWithMonth) {
    add("liuyao:structure:sanhe-month", "月建三合", data.sanheWithMonth.description, [
      "当前动爻、变爻与月支三合成员完整性核验"
    ]);
  }
  return facts;
}
__name(buildHexagramStructureFacts, "buildHexagramStructureFacts");
function findGeneratingElement(target) {
  return ELEMENTS.find((element) => isSheng(element, target)) ?? "";
}
__name(findGeneratingElement, "findGeneratingElement");
function findControllingElement(target) {
  return ELEMENTS.find((element) => isKe(element, target)) ?? "";
}
__name(findControllingElement, "findControllingElement");
function candidateSpecs(data, options) {
  const topic = options.topic ?? "general";
  const world = data.yaosDetail.find((item) => item.isWorld);
  const response = data.yaosDetail.find((item) => item.isResponse);
  if (options.usefulGodRelative) {
    return [
      {
        label: "指定用神",
        relative: options.usefulGodRelative,
        reason: "按明确指定的六亲取用，并以盘面检索结果裁定。"
      }
    ];
  }
  if (topic === "shiye") {
    return [
      { label: "事业用神", relative: "官鬼", reason: "事业工作以官鬼为用神。" },
      { label: "文书辅证", relative: "父母", reason: "父母爻作为文书、单位与消息辅证。" }
    ];
  }
  if (topic === "caifu") {
    return [
      { label: "财运用神", relative: "妻财", reason: "财运交易以妻财为用神。" },
      { label: "财源辅证", relative: "子孙", reason: "子孙爻作为财源与经营能力辅证。" }
    ];
  }
  if (topic === "guaishen") {
    return [
      {
        label: "怪异事项候选",
        relative: "官鬼",
        reason: "仅按传统取官鬼为候选，不能据此证明超自然原因。"
      },
      ...world ? [
        {
          label: "求测者主轴",
          position: world.position,
          reason: "仍须先检查世爻状态与现实因素。"
        }
      ] : []
    ];
  }
  if (topic === "ganqing") {
    return [
      ...world ? [
        {
          label: "关系我方",
          position: world.position,
          reason: "感情关系以世爻为我方。"
        }
      ] : [],
      ...response ? [
        {
          label: "关系对方",
          position: response.position,
          reason: "感情关系以应爻为对方。"
        }
      ] : []
    ];
  }
  return [
    ...world ? [
      {
        label: "通用主轴",
        position: world.position,
        reason: "未另指定用神时，以世爻为求测者主轴。"
      }
    ] : [],
    ...response ? [{ label: "应爻辅轴", position: response.position, reason: "应爻用于观察对方与外部条件。" }] : [],
    ...data.yaosDetail.filter((item) => item.isChanging).slice(0, 2).map((item) => ({
      label: `动爻触发第${item.position}爻`,
      position: item.position,
      reason: "动爻作为事件变化触发点，并回扣世应主线。"
    }))
  ];
}
__name(candidateSpecs, "candidateSpecs");
function buildSummaryFact(params) {
  const factKeys = Array.from(/* @__PURE__ */ new Set([
    params.generationFact.key,
    params.randomFact.key,
    params.lineCoverageFact.key,
    ...params.lineFacts.map((item) => item.key),
    params.hiddenSpiritCoverageFact.key,
    ...params.hiddenSpiritFacts.map((item) => item.key),
    params.selectionFact.key,
    ...params.candidates.flatMap((item) => [item.key, ...item.referenceKeys]),
    ...params.godChain.flatMap((item) => [item.key, ...item.referenceKeys]),
    ...params.traditionalSymbols.map((item) => item.key),
    ...params.structureFacts.map((item) => item.key),
    params.counterSummaryFact.key,
    ...params.counterEvidenceFacts.map((item) => item.key),
    params.timingSummaryFact.key,
    ...params.timingFacts.map((item) => item.key)
  ]));
  const status = params.generationFact.status === "来源链缺失" || params.lineCoverageFact.status !== "完整" || params.hiddenSpiritCoverageFact.status === "字段缺失" ? "部分资料缺失" : params.selectionFact.status === "缺少可用候选" ? "缺少可用候选" : "证据链完整";
  const matchedCandidateCount = params.candidates.filter((item) => item.status === "已匹配").length;
  return {
    key: "liuyao:evidence-summary",
    status,
    factKeys,
    lineFactCount: params.lineFacts.length,
    hiddenSpiritFactCount: params.hiddenSpiritFacts.length,
    candidateCount: params.candidates.length,
    matchedCandidateCount,
    godChainFactCount: params.godChain.length,
    structureFactCount: params.structureFacts.length,
    counterEvidenceCount: params.counterEvidenceFacts.length,
    timingFactCount: params.timingFacts.length,
    promptText: `证据状态${status}：逐爻${params.lineFacts.length}项、伏神${params.hiddenSpiritFacts.length}项、用神候选${params.candidates.length}项（匹配${matchedCandidateCount}项）、五行作用链${params.godChain.length}项、卦内结构${params.structureFacts.length}项、反证${params.counterEvidenceFacts.length}项、应期${params.timingFacts.length}项`,
    sources: ["全部起卦、逐爻、伏神、候选、五行作用链、卦内结构、反证与应期事实逐项汇总"],
    limitation: SUMMARY_FACT_LIMITATION
  };
}
__name(buildSummaryFact, "buildSummaryFact");
function buildCalculationSteps(params) {
  return [
    {
      key: "liuyao:calculation:generation",
      stage: "起卦来源核验",
      status: params.generationFact.status === "可核验" ? "已计算" : "资料不足",
      inputs: {
        method: params.generationFact.method,
        expectedLineCount: params.generationFact.expectedLineCount
      },
      result: {
        generationStatus: params.generationFact.status,
        recordedLineCount: params.generationFact.recordedLineCount,
        randomTraceStatus: params.randomFact.status,
        randomSampleCount: params.randomFact.sampleCount
      },
      dependsOnStepKeys: [],
      promptText: `${params.generationFact.promptText}；随机轨迹${params.randomFact.status === "不适用" ? "不适用" : params.randomFact.status}`,
      sources: Array.from(/* @__PURE__ */ new Set([...params.generationFact.sources, ...params.randomFact.sources])),
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:lines",
      stage: "六爻逐爻计算",
      status: params.lineCoverageFact.status === "完整" ? "已计算" : "资料不足",
      inputs: {
        expectedPositions: params.lineCoverageFact.expectedPositions.map(String),
        recordedLineCount: params.lineFacts.length
      },
      result: {
        coverageStatus: params.lineCoverageFact.status,
        actualPositions: params.lineCoverageFact.actualPositions.map(String),
        missingPositions: params.lineCoverageFact.missingPositions.map(String)
      },
      dependsOnStepKeys: ["liuyao:calculation:generation"],
      promptText: `${params.lineCoverageFact.promptText}；已形成${params.lineFacts.length}项逐爻纳甲、世应、月日与动变事实`,
      sources: ["起卦六个爻值", ...params.lineCoverageFact.sources, "逐爻纳甲与动变计算"],
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:hidden-spirits",
      stage: "伏神资料核验",
      status: params.hiddenSpiritCoverageFact.status === "字段缺失" ? "资料不足" : "已计算",
      inputs: { lineFactCount: params.lineFacts.length },
      result: {
        coverageStatus: params.hiddenSpiritCoverageFact.status,
        hiddenSpiritFactCount: params.hiddenSpiritFacts.length
      },
      dependsOnStepKeys: ["liuyao:calculation:lines"],
      promptText: params.hiddenSpiritCoverageFact.promptText,
      sources: params.hiddenSpiritCoverageFact.sources,
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:candidates",
      stage: "用神候选筛选",
      status: params.selectionFact.status === "已选定候选" ? "已计算" : "资料不足",
      inputs: {
        candidateCount: params.candidates.length,
        candidateKeys: params.candidates.map((item) => item.key)
      },
      result: {
        selectionStatus: params.selectionFact.status,
        matchedCandidateCount: params.candidates.filter((item) => item.status === "已匹配").length,
        selectedCandidateKey: params.selectionFact.selectedCandidateKey ?? "无"
      },
      dependsOnStepKeys: ["liuyao:calculation:lines", "liuyao:calculation:hidden-spirits"],
      promptText: params.selectionFact.promptText,
      sources: params.selectionFact.sources,
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:god-chain",
      stage: "原忌仇神作用链",
      status: params.godChain.length ? "已计算" : "资料不足",
      inputs: { selectionStatus: params.selectionFact.status },
      result: {
        godChainFactCount: params.godChain.length,
        roles: params.godChain.map((item) => item.role)
      },
      dependsOnStepKeys: ["liuyao:calculation:candidates"],
      promptText: params.godChain.length ? `按所选候选五行建立${params.godChain.map((item) => item.role).join("、")}作用链` : "当前没有可用候选，未强定原神、忌神与仇神",
      sources: ["所选候选五行与五行生克关系", "本卦与伏神逐项五行匹配"],
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:counter-timing",
      stage: "反证与应期核验",
      status: "已计算",
      inputs: {
        candidateCount: params.candidates.length,
        lineFactCount: params.lineFacts.length
      },
      result: {
        counterEvidenceCount: params.counterEvidenceFacts.length,
        timingFactCount: params.timingFacts.length
      },
      dependsOnStepKeys: [
        "liuyao:calculation:lines",
        "liuyao:calculation:candidates",
        "liuyao:calculation:god-chain"
      ],
      promptText: `逐项核验候选限制${params.counterEvidenceFacts.length}项，并记录应期触发与边界${params.timingFacts.length}项`,
      sources: ["候选空破墓退等限制", "动爻、旬空、伏神与反吟伏吟触发条件"],
      limitation: CALCULATION_STEP_LIMITATION
    },
    {
      key: "liuyao:calculation:summary",
      stage: "证据汇总",
      status: params.summaryFact.status === "证据链完整" ? "已计算" : "资料不足",
      inputs: { factCount: params.summaryFact.factKeys.length },
      result: {
        summaryStatus: params.summaryFact.status,
        lineFactCount: params.summaryFact.lineFactCount,
        candidateCount: params.summaryFact.candidateCount,
        counterEvidenceCount: params.summaryFact.counterEvidenceCount,
        timingFactCount: params.summaryFact.timingFactCount
      },
      dependsOnStepKeys: [
        "liuyao:calculation:generation",
        "liuyao:calculation:lines",
        "liuyao:calculation:hidden-spirits",
        "liuyao:calculation:candidates",
        "liuyao:calculation:god-chain",
        "liuyao:calculation:counter-timing"
      ],
      promptText: params.summaryFact.promptText,
      sources: params.summaryFact.sources,
      limitation: CALCULATION_STEP_LIMITATION
    }
  ];
}
__name(buildCalculationSteps, "buildCalculationSteps");
function buildLimitationFacts(params) {
  const definitions = [
    {
      key: "liuyao:limitation:generation-random",
      type: "起卦与随机来源边界",
      ownerFactKeys: [params.generationFact.key, params.randomFact.key],
      promptText: "起卦来源与随机轨迹只用于核验六个爻值如何录入、生成或重放；模拟三钱和随机重放只记录生成过程，不等同于现实投掷，也不提高预测有效性",
      sources: ["起卦方式、原始爻值、三钱记录与随机轨迹"]
    },
    {
      key: "liuyao:limitation:lines-hidden-spirits",
      type: "逐爻与伏神资料边界",
      ownerFactKeys: [
        params.lineCoverageFact.key,
        ...params.lineFacts.map((item) => item.key),
        params.hiddenSpiritCoverageFact.key,
        ...params.hiddenSpiritFacts.map((item) => item.key)
      ],
      promptText: "逐爻与伏神事实只记录纳甲、六亲、六神、世应、月日、空破墓及动变条件；资料缺失时不得补造爻位或伏神，资料完整也不单独证明现实吉凶",
      sources: ["六爻覆盖、逐爻计算与伏神飞神配对事实"]
    },
    {
      key: "liuyao:limitation:candidates-god-chain",
      type: "用神候选与五行链边界",
      ownerFactKeys: [
        params.selectionFact.key,
        ...params.candidates.map((item) => item.key),
        ...params.godChain.map((item) => item.key)
      ],
      promptText: "主题默认用神只是候选；实际问题语义、求测者身份与所问对象可能改变取用。原神、忌神和仇神只按候选五行建立盘内关系，不证明现实助力、阻碍或结果",
      sources: ["用神候选来源、候选匹配与五行生克作用链"]
    },
    {
      key: "liuyao:limitation:structure-tradition",
      type: "卦内结构与传统类象边界",
      ownerFactKeys: [
        ...params.structureFacts.map((item) => item.key),
        ...params.traditionalSymbols.map((item) => item.key)
      ],
      promptText: "整卦六合六冲、反吟伏吟、三合、特殊卦象与六亲类象只提供盘内结构和传统事项候选；不得直接写成现实和合冲散、疾病官非、财运关系或固定应期",
      sources: ["卦内结构事实与传统六亲类象条件化映射"]
    },
    {
      key: "liuyao:limitation:counter-timing",
      type: "反证与应期边界",
      ownerFactKeys: [
        params.counterSummaryFact.key,
        ...params.counterEvidenceFacts.map((item) => item.key),
        params.timingSummaryFact.key,
        ...params.timingFacts.map((item) => item.key)
      ],
      promptText: "空亡、月破、日破、休囚死、入墓、回头克冲、化空化退等反证须与支持证据并列；应期只保留触发条件，未给期限时不得换算唯一日期或事件概率",
      sources: ["候选反证汇总、逐项应期触发与期限边界"]
    },
    {
      key: "liuyao:limitation:high-risk",
      type: "高风险输出边界",
      ownerFactKeys: [params.summaryFact.key],
      promptText: "不得按候选、支持、反证或动爻数量生成吉凶总分与成功率；不得仅凭官鬼、白虎、螣蛇等单项证明疾病、灾祸或超自然原因，也不得替代医疗、法律、财务与安全核验",
      sources: ["六爻证据汇总与高风险解释约束"]
    }
  ];
  return definitions.map((item) => ({
    ...item,
    status: "适用",
    limitation: LIMITATION_FACT_LIMITATION
  }));
}
__name(buildLimitationFacts, "buildLimitationFacts");
function analyzeLiuyaoEvidence(data, options = {}) {
  if (!data?.yaosDetail?.length)
    throw new Error("六爻证据分析缺少完整爻位资料。");
  const topic = options.topic ?? "general";
  const monthBranch = branchOf(data.ganzhi.month);
  const dayBranch = branchOf(data.ganzhi.day);
  const references = allReferences(data, monthBranch, dayBranch);
  const lineFacts = buildLineFacts(data, monthBranch, dayBranch);
  const hiddenSpiritFacts = buildHiddenSpiritFacts(data);
  const lineCoverageFact = buildLineCoverageFact(lineFacts);
  const hiddenSpiritCoverageFact = buildHiddenSpiritCoverageFact(data, hiddenSpiritFacts);
  const candidateSourceStatus = options.usefulGodRelative ? "用户指定" : topic === "general" ? "盘面补齐" : "主题默认";
  const candidates = candidateSpecs(data, options).map((spec, index) => {
    const matched = references.filter((reference) => spec.position ? reference.position === spec.position && reference.source === "本卦" : reference.sixRelative === spec.relative);
    const constraints = matched.length ? Array.from(new Set(matched.flatMap((item) => item.constraints))) : [`${spec.relative ?? "指定爻位"}未在本卦或伏神中找到，不能硬取为主证`];
    const support = Array.from(new Set(matched.flatMap((item) => item.support)));
    return {
      key: `liuyao:candidate:${index + 1}:${spec.label}`,
      status: matched.length ? "已匹配" : "未匹配",
      sourceStatus: candidateSourceStatus,
      ...spec,
      references: matched,
      referenceKeys: matched.map((item) => item.key),
      support,
      constraints,
      promptText: matched.length ? `${spec.label}由${candidateSourceStatus}提出：${spec.reason}；匹配${matched.map(formatYao).join("、")}；支持${support.join("、") || "未见额外增强"}；限制${constraints.join("、") || "未见明显空破墓退"}` : `${spec.label}由${candidateSourceStatus}提出：${spec.reason}；${constraints.join("、")}`,
      sources: ["当前问题取用范围", "本卦与伏神六亲、爻位及五行逐项匹配"],
      limitation: CANDIDATE_FACT_LIMITATION
    };
  });
  const selectedCandidate = candidates[0]?.references.length ? candidates[0] : null;
  const selectionFact = {
    key: "liuyao:useful-god-selection",
    status: selectedCandidate ? "已选定候选" : "缺少可用候选",
    topic,
    requestedRelative: options.usefulGodRelative ?? null,
    selectedCandidateKey: selectedCandidate?.key ?? null,
    candidateKeys: candidates.map((item) => item.key),
    promptText: selectedCandidate ? `本次用神取${selectedCandidate.label}；盘面匹配${selectedCandidate.references.map(formatYao).join("、")}` : "本次按既定取用规则检索后，本卦与伏神均未见对应用神爻，改以世应与动变主线裁定",
    sources: ["候选顺序、匹配状态与逐爻引用核验"],
    limitation: SELECTION_FACT_LIMITATION
  };
  const usefulElement = selectedCandidate?.references[0]?.wuxing ?? "";
  const sourceElement = usefulElement ? findGeneratingElement(usefulElement) : "";
  const tabooElement = usefulElement ? findControllingElement(usefulElement) : "";
  const enemyElement = tabooElement ? findGeneratingElement(tabooElement) : "";
  const chainSpecs = usefulElement ? [
    ["用神", usefulElement, "本次用神五行"],
    ["原神", sourceElement, `${sourceElement}生${usefulElement}`],
    ["忌神", tabooElement, `${tabooElement}克${usefulElement}`],
    ["仇神", enemyElement, `${enemyElement}生${tabooElement}并克${sourceElement}`]
  ] : [];
  const godChain = chainSpecs.map(([role, wuxing2, relation]) => {
    const matched = references.filter((item) => item.wuxing === wuxing2);
    return {
      key: `liuyao:god-chain:${role}`,
      role,
      status: matched.length ? "盘中有对应" : "盘中未见",
      wuxing: wuxing2,
      relation,
      references: matched,
      referenceKeys: matched.map((item) => item.key),
      promptText: `${role}${wuxing2}：${relation}；${matched.length ? `盘中对应${matched.map(formatYao).join("、")}` : "盘中未见对应爻"}`,
      sources: ["当前选定候选五行", "五行生克公共关系", "本卦与伏神逐爻五行"],
      limitation: GOD_CHAIN_FACT_LIMITATION
    };
  });
  const traditionalSymbols = Array.from(new Set(references.map((item) => item.sixRelative))).map((relative) => {
    const originalText = TRADITIONAL_RELATIVE_IMAGES[relative] ?? "传统类象未单列";
    return {
      key: `liuyao:traditional-symbol:${relative}`,
      status: "已映射",
      relative,
      positions: references.filter((item) => item.sixRelative === relative).map((item) => item.position),
      originalText,
      promptText: `${originalText}；须先结合问题主题、求测者身份、世应、动变、月日旺衰与空破墓判断`,
      source: "传统六亲类象表与当前六亲排布",
      sources: ["传统六亲类象表", "当前本卦与伏神六亲排布"],
      limitation: "六亲只提供随问题变化的事项候选，不证明现实身份、疾病、官非、财运或关系结果"
    };
  });
  const structureFacts = buildHexagramStructureFacts(data);
  const generationFact = buildGenerationFact(data);
  const generationMethod = data.generation?.method;
  const methodLabel = generationFact.methodLabel;
  const generationFacts = [
    `起卦方式：${methodLabel}`,
    ...generationFact.coinThrows.map((item, index) => `第${index + 1}爻计算样本：${item.coins.join("+")}=${item.total}（${item.total === 6 ? "老阴" : item.total === 7 ? "少阳" : item.total === 8 ? "少阴" : "老阳"}）`),
    generationMethod === "manual" ? `手工爻值：${data.yaoArray.join("、")}` : ""
  ].filter(Boolean);
  const trace = data.meta?.random;
  const expectsRandomTrace = generationMethod === "coins" || generationMethod === "time";
  const randomFact = buildRandomTraceFact({
    key: `random:liuyao:${generationMethod ?? "unknown"}`,
    applicable: expectsRandomTrace,
    trace,
    processLabel: `${methodLabel}的六爻生成过程`,
    sources: ["六爻起卦方式记录", "逐次随机投币样本与重放元数据"]
  });
  const randomFacts = formatLegacyRandomFacts(randomFact);
  const timingFacts = [];
  lineFacts.filter((item) => item.activity === "明动").forEach((item) => timingFacts.push({
    key: `liuyao:timing:changing-line:${item.position}`,
    type: "动爻触发",
    sourceStatus: "由盘面生成",
    ownerFactKeys: [item.key],
    promptText: `第${item.position}爻${item.sixRelative}${item.najia.branch}发动${item.changedYao ? `化${item.changedYao.sixRelative}${item.changedYao.branch}` : ""}`,
    sources: ["当前逐爻明动与变爻事实"],
    limitation: TIMING_FACT_LIMITATION
  }));
  if (data.voidBranches?.length) {
    timingFacts.push({
      key: "liuyao:timing:void",
      type: "空亡填实",
      sourceStatus: "由盘面生成",
      ownerFactKeys: [
        ...lineFacts.filter((item) => item.isVoid).map((item) => item.key),
        ...hiddenSpiritFacts.filter((item) => item.isVoid).map((item) => item.key)
      ],
      promptText: `空亡${data.voidBranches.join("、")}须待出空、冲实或透出再验`,
      sources: ["日柱旬空地支", "本卦与伏神空亡标记"],
      limitation: TIMING_FACT_LIMITATION
    });
  }
  if (hiddenSpiritFacts.length) {
    timingFacts.push({
      key: "liuyao:timing:hidden-spirit",
      type: "伏神透出",
      sourceStatus: "由盘面生成",
      ownerFactKeys: hiddenSpiritFacts.map((item) => item.key),
      promptText: "伏神须待透出、飞神受冲或得月日生扶再验",
      sources: ["伏神与飞神配对事实", "伏神透出及得助触发口径"],
      limitation: TIMING_FACT_LIMITATION
    });
  }
  const fanfuFacts = structureFacts.filter((item) => item.kind === "反吟伏吟");
  if (fanfuFacts.length) {
    timingFacts.push({
      key: "liuyao:timing:fanfu",
      type: "反吟伏吟节奏",
      sourceStatus: "由盘面生成",
      ownerFactKeys: fanfuFacts.map((item) => item.key),
      promptText: `反吟伏吟只提示反复、停滞或原地重复的传统节奏，须由现实进展复核`,
      sources: ["当前反吟伏吟结构事实"],
      limitation: TIMING_FACT_LIMITATION
    });
  }
  if (!lineFacts.some((item) => item.activity === "明动")) {
    timingFacts.push({
      key: "liuyao:timing:static",
      type: "静卦边界",
      sourceStatus: "由盘面生成",
      ownerFactKeys: lineFacts.map((item) => item.key),
      promptText: "静卦先看世应用神与月日旺衰，不补造动爻触发或绝对日期",
      sources: ["当前六爻动静状态"],
      limitation: TIMING_FACT_LIMITATION
    });
  }
  timingFacts.push({
    key: "liuyao:timing:deadline-boundary",
    type: "期限边界",
    sourceStatus: "统一边界",
    ownerFactKeys: [],
    promptText: "未给现实期限时，不把爻位、地支序、卦数或旬空机械换算成唯一日期",
    sources: ["盘内触发条件与现实日期分离原则"],
    limitation: TIMING_FACT_LIMITATION
  });
  const timingConditions = timingFacts.map((item) => item.promptText);
  const timingSummaryFact = {
    key: "liuyao:timing-summary",
    status: timingFacts.some((item) => !["静卦边界", "期限边界"].includes(item.type)) ? "已提供触发条件" : "仅有边界",
    factKeys: timingFacts.map((item) => item.key),
    promptText: `应期状态：已记录${timingFacts.length}项触发与边界条件，未给期限时不换算唯一日期`,
    sources: ["逐项应期事实汇总"],
    limitation: TIMING_SUMMARY_LIMITATION
  };
  const counterEvidenceFacts = candidates.flatMap((candidate, candidateIndex) => candidate.constraints.map((detail, index) => ({
    key: `liuyao:counter:${candidateIndex + 1}:${index + 1}`,
    ownerCandidateKey: candidate.key,
    candidateLabel: candidate.label,
    status: "已触发",
    detail,
    referenceKeys: candidate.referenceKeys,
    promptText: `${candidate.label}限制：${detail}`,
    sources: ["当前用神候选匹配结果", "对应本卦或伏神支持与限制字段"],
    limitation: COUNTER_FACT_LIMITATION
  })));
  const counterEvidence = Array.from(new Set(counterEvidenceFacts.map((item) => item.detail)));
  const counterSummaryFact = {
    key: "liuyao:counter-summary",
    status: counterEvidenceFacts.length ? "有明确反证" : "未见明确反证",
    factKeys: counterEvidenceFacts.map((item) => item.key),
    promptText: counterEvidenceFacts.length ? `当前${counterEvidenceFacts.length}项候选限制已逐项记录，须与支持证据同时核验` : "当前候选未见明确空破墓退限制，但仍须核实现实风险",
    sources: ["候选 constraints 字段逐项汇总"],
    limitation: COUNTER_SUMMARY_LIMITATION
  };
  const summaryFact = buildSummaryFact({
    generationFact,
    randomFact,
    lineCoverageFact,
    lineFacts,
    hiddenSpiritCoverageFact,
    hiddenSpiritFacts,
    candidates,
    selectionFact,
    godChain,
    traditionalSymbols,
    structureFacts,
    counterEvidenceFacts,
    counterSummaryFact,
    timingFacts,
    timingSummaryFact
  });
  const calculationSteps = buildCalculationSteps({
    generationFact,
    randomFact,
    lineCoverageFact,
    lineFacts,
    hiddenSpiritCoverageFact,
    hiddenSpiritFacts,
    candidates,
    selectionFact,
    godChain,
    counterEvidenceFacts,
    timingFacts,
    summaryFact
  });
  summaryFact.factKeys = Array.from(/* @__PURE__ */ new Set([...calculationSteps.map((item) => item.key), ...summaryFact.factKeys]));
  const limitationFacts = buildLimitationFacts({
    generationFact,
    randomFact,
    lineCoverageFact,
    lineFacts,
    hiddenSpiritCoverageFact,
    hiddenSpiritFacts,
    candidates,
    selectionFact,
    godChain,
    traditionalSymbols,
    structureFacts,
    counterEvidenceFacts,
    counterSummaryFact,
    timingFacts,
    timingSummaryFact,
    summaryFact
  });
  const limitations = limitationFacts.map((item) => item.promptText);
  const items = candidates.map((candidate, index) => ({
    level: candidate.references.length ? index === 0 ? "主证" : "辅证" : "限制",
    title: candidate.label,
    detail: `${candidate.promptText}；边界：${candidate.limitation}`,
    source: candidate.sources.join("、"),
    tags: [candidate.relative ?? "爻位候选", candidate.status, candidate.sourceStatus]
  }));
  items.push({
    level: calculationSteps.some((item) => item.status === "资料不足") ? "反证" : "辅证",
    title: "六爻计算链",
    detail: `${calculationSteps.map((item) => item.promptText).join("；")}；统一边界：${CALCULATION_STEP_LIMITATION}`,
    source: Array.from(new Set(calculationSteps.flatMap((item) => item.sources))).join("、"),
    tags: ["计算链", summaryFact.status]
  }, {
    level: selectionFact.status === "已选定候选" ? "主证" : "反证",
    title: "用神候选选择状态",
    detail: `${selectionFact.promptText}；边界：${selectionFact.limitation}`,
    source: selectionFact.sources.join("、"),
    tags: ["用神选择", selectionFact.status, topic]
  }, {
    level: lineCoverageFact.status === "完整" ? "辅证" : "反证",
    title: "六爻资料覆盖状态",
    detail: `${lineCoverageFact.promptText}；边界：${lineCoverageFact.limitation}`,
    source: lineCoverageFact.sources.join("、"),
    tags: ["六爻覆盖", lineCoverageFact.status]
  }, {
    level: lineCoverageFact.status === "完整" ? "主证" : "反证",
    title: "六爻逐爻计算事实",
    detail: `${lineFacts.map((item) => item.promptText).join("；")}；统一边界：${LINE_FACT_LIMITATION}`,
    source: "京房八宫纳甲、安世应、月日旺衰、旬空与动变规则逐爻计算",
    tags: ["逐爻事实", "纳甲", "世应", "月日", "动变"]
  }, {
    level: hiddenSpiritCoverageFact.status === "字段缺失" ? "反证" : hiddenSpiritCoverageFact.status === "有伏神" ? "辅证" : "限制",
    title: "伏神资料覆盖状态",
    detail: `${hiddenSpiritCoverageFact.promptText}；边界：${hiddenSpiritCoverageFact.limitation}`,
    source: hiddenSpiritCoverageFact.sources.join("、"),
    tags: ["伏神覆盖", hiddenSpiritCoverageFact.status]
  }, ...hiddenSpiritFacts.length ? [
    {
      level: "辅证",
      title: "伏神与飞神配对事实",
      detail: `${hiddenSpiritFacts.map((item) => item.promptText).join("；")}；统一边界：${HIDDEN_SPIRIT_FACT_LIMITATION}`,
      source: "本宫首卦六亲全集、当前六亲差集与飞伏配对",
      tags: ["伏神", "飞神", "伏藏条件"]
    }
  ] : [], {
    level: "辅证",
    title: "六亲传统类象映射（非事实结论）",
    detail: traditionalSymbols.map((item) => `${item.relative}见于第${item.positions.join("、")}爻：${item.promptText}；边界：${item.limitation}`).join("；"),
    source: "传统六亲类象表与当前六亲排布逐项映射",
    tags: ["六亲类象", "条件化表达", "非事实结论"]
  }, ...structureFacts.map((fact) => ({
    level: fact.kind === "日辰三合" || fact.kind === "月建三合" ? "辅证" : "限制",
    title: `${fact.kind}结构事实`,
    detail: `${fact.promptText}；边界：${fact.limitation}`,
    source: fact.sources.join("、"),
    tags: ["卦内结构", fact.kind]
  })), ...godChain.length ? [
    {
      level: "辅证",
      title: "用神原神忌神仇神五行作用链",
      detail: `${godChain.map((item) => item.promptText).join("；")}；统一边界：${GOD_CHAIN_FACT_LIMITATION}`,
      source: "当前选定候选五行、五行生克关系与逐爻五行匹配",
      tags: ["五行作用链", ...godChain.map((item) => item.role)]
    }
  ] : [], {
    level: generationFact.status === "可核验" ? "辅证" : "反证",
    title: generationFact.status === "可核验" ? `起卦来源：${methodLabel}` : "起卦来源缺失",
    detail: `${generationFact.promptText}；边界：${generationFact.limitation}`,
    source: generationFact.sources.join("、"),
    tags: ["起卦来源", generationFact.method, generationFact.status]
  }, ...expectsRandomTrace ? [
    {
      level: randomFact.status === "可重放" ? "辅证" : "反证",
      title: randomFact.status === "可重放" ? "六爻随机重放记录" : "随机轨迹缺失",
      detail: `${randomFact.promptText}；边界：${randomFact.limitation}`,
      source: randomFact.sources.join("、"),
      tags: ["随机轨迹", randomFact.status, "不代表预测有效性"]
    }
  ] : [], {
    level: counterSummaryFact.status === "有明确反证" ? "反证" : "辅证",
    title: "候选反证覆盖状态",
    detail: `${counterSummaryFact.promptText}；边界：${counterSummaryFact.limitation}`,
    source: counterSummaryFact.sources.join("、"),
    tags: ["反证汇总", counterSummaryFact.status]
  }, {
    level: "应期",
    title: "六爻触发与应期边界",
    detail: `${timingSummaryFact.promptText}；${timingFacts.map((item) => item.promptText).join("；")}；统一边界：${timingSummaryFact.limitation}`,
    source: Array.from(new Set(timingFacts.flatMap((item) => item.sources))).join("、"),
    tags: ["应期", "触发条件", "不换算固定日期"]
  }, {
    level: "辅证",
    title: `六爻证据汇总：${summaryFact.status}`,
    detail: `${summaryFact.promptText}；边界：${summaryFact.limitation}`,
    source: summaryFact.sources.join("、"),
    tags: ["证据汇总", summaryFact.status]
  }, {
    level: "限制",
    title: "六爻取用与作用链解释边界",
    detail: `${limitationFacts.map((item) => item.promptText).join("；")}；统一边界：${LIMITATION_FACT_LIMITATION}`,
    source: Array.from(new Set(limitationFacts.flatMap((item) => item.sources))).join("、")
  });
  const evidence = { title: "六爻用神作用链结构化证据", items };
  const calculationChain = calculationSteps.map((item) => item.promptText);
  const promptText = [
    "【六爻用神作用链结构化证据】",
    ...formatPromptEvidenceBundle(evidence),
    `计算链：${calculationChain.join(" → ")}。`,
    `证据汇总：${summaryFact.promptText}。`,
    godChain.length ? `作用链：${godChain.map((item) => item.promptText).join("；")}` : "作用链：本次未见可匹配用神爻，按世应与动变主线裁定。",
    `触发条件：${timingConditions.join("；")}`,
    `解释限制：${limitations.join("；")}。`
  ].join("\n");
  return {
    key: "liuyao:evidence",
    status: "已计算",
    topic,
    monthBranch,
    dayBranch,
    candidates,
    selectedCandidate,
    godChain,
    traditionalSymbols,
    structureFacts,
    lineCoverageFact,
    lineFacts,
    hiddenSpiritCoverageFact,
    hiddenSpiritFacts,
    selectionFact,
    generationFact,
    generationFacts,
    randomFact,
    randomFacts,
    timingFacts,
    timingSummaryFact,
    timingConditions,
    counterEvidenceFacts,
    counterSummaryFact,
    counterEvidence,
    calculationSteps,
    calculationChain,
    summaryFact,
    limitations,
    limitationFacts,
    evidence,
    promptText,
    methodology: [
      "先由明确指定或问题主题提出用神候选，再在本卦与伏神中检索，不把候选当成已证实结论。",
      "逐爻保留世应、发动、暗动、月令、月日同支合冲、空破墓、回头生克和进退神证据。",
      "原神取生用神者，忌神取克用神者，仇神取生忌神并克原神者。",
      "六亲类象保留传统原始范围，提示词只把它作为随问题变化的候选，不把单一持世六亲写成现实事件。",
      "只输出支持、反证、限制和触发条件，不生成吉凶总分或成功率。"
    ]
  };
}
__name(analyzeLiuyaoEvidence, "analyzeLiuyaoEvidence");

// scripts/node_modules/mingyu-core/dist/divination/algorithms/liuyao.js
var WUXING_RUMU = {
  金: "丑",
  木: "未",
  火: "戌",
  水: "辰",
  土: "辰"
};
function getShiErGong(wuxing2, branch) {
  const ZHANG_SHENG_START = {
    金: "巳",
    // 金长生在巳
    木: "亥",
    // 木长生在亥
    火: "寅",
    // 火长生在寅
    水: "申",
    // 水长生在申
    土: "申"
    // 土长生在申（与火不同，按《三命通会》水土共长生）
  };
  const startBranch = ZHANG_SHENG_START[wuxing2];
  if (!startBranch) {
    throw new Error(`六爻十二长生无法识别五行 "${wuxing2}"。`);
  }
  const startIndex = BRANCH_ORDER.indexOf(startBranch);
  const branchIndex = BRANCH_ORDER.indexOf(branch);
  if (startIndex === -1 || branchIndex === -1) {
    throw new Error(`六爻十二长生无法识别地支 "${branch}"。`);
  }
  const offset = ((branchIndex - startIndex) % 12 + 12) % 12;
  const stage = CHANGSHENG_ORDER[offset];
  if (!stage) {
    throw new Error(`六爻十二长生无法定位 ${wuxing2} 在 ${branch} 支的状态。`);
  }
  return stage;
}
__name(getShiErGong, "getShiErGong");
function isRuMu(branchWuxing2, monthBranch) {
  const muBranch = WUXING_RUMU[branchWuxing2];
  return muBranch === monthBranch;
}
__name(isRuMu, "isRuMu");
function isYueMu(branch, monthBranch) {
  const wuxing2 = BRANCH_WUXING[branch];
  return isRuMu(wuxing2, monthBranch);
}
__name(isYueMu, "isYueMu");
function isRiMu(branch, dayBranch) {
  const wuxing2 = BRANCH_WUXING[branch];
  return WUXING_RUMU[wuxing2] === dayBranch;
}
__name(isRiMu, "isRiMu");
function checkSanheWithTrigger(yaoBranches, triggerBranch, triggerLabel) {
  const allBranches = /* @__PURE__ */ new Set([...yaoBranches, triggerBranch]);
  for (const [group, members] of Object.entries(SANHE_GROUPS)) {
    if (!members.includes(triggerBranch)) {
      continue;
    }
    const present = members.filter((m) => allBranches.has(m));
    if (present.length === members.length) {
      return {
        group,
        members,
        description: `${triggerLabel}${triggerBranch}引动三合${group}，三合局成，事势增强`
      };
    }
  }
  return null;
}
__name(checkSanheWithTrigger, "checkSanheWithTrigger");
function getChangeRelation(originalWuxing, changedWuxing, originalBranch, changedBranch, changedIsVoid) {
  if (!originalWuxing || !changedWuxing)
    return null;
  if (changedIsVoid)
    return "化空";
  if (isLiuchong(originalBranch, changedBranch))
    return "回头冲";
  if (isSheng(changedWuxing, originalWuxing))
    return "回头生";
  if (isKe(changedWuxing, originalWuxing))
    return "回头克";
  if (originalWuxing === changedWuxing)
    return "比和";
  if (isSheng(originalWuxing, changedWuxing))
    return "化泄";
  if (isKe(originalWuxing, changedWuxing))
    return "化耗";
  throw new Error(`动变五行关系无法判定：${originalWuxing}→${changedWuxing}`);
}
__name(getChangeRelation, "getChangeRelation");
function isDayBreak(branch, dayBranch) {
  return isLiuchong(branch, dayBranch);
}
__name(isDayBreak, "isDayBreak");
function isMonthBreak(branch, monthBranch) {
  return isLiuchong(branch, monthBranch);
}
__name(isMonthBreak, "isMonthBreak");
var LIUYAO_ADVANCING_CHANGE = {
  亥: "子",
  寅: "卯",
  巳: "午",
  申: "酉",
  丑: "辰",
  辰: "未",
  未: "戌"
};
var LIUYAO_RETREATING_CHANGE = {
  子: "亥",
  卯: "寅",
  午: "巳",
  酉: "申",
  辰: "丑",
  未: "辰",
  戌: "未"
};
function getLiuyaoChangeDirection(originalBranch, changedBranch) {
  if (LIUYAO_ADVANCING_CHANGE[originalBranch] === changedBranch) {
    return "化进神";
  }
  if (LIUYAO_RETREATING_CHANGE[originalBranch] === changedBranch) {
    return "化退神";
  }
  return null;
}
__name(getLiuyaoChangeDirection, "getLiuyaoChangeDirection");
var WHOLE_HEXAGRAM_PAIR_INDEXES = [
  [0, 3],
  [1, 4],
  [2, 5]
];
var LIUYAO_FANYIN_TRIGRAM_PAIRS = {
  乾: "巽",
  巽: "乾",
  坎: "离",
  离: "坎",
  震: "兑",
  兑: "震",
  坤: "艮",
  艮: "坤"
};
function trimHexagramRelationSuffix(relation) {
  return relation.replace(/卦$/, "");
}
__name(trimHexagramRelationSuffix, "trimHexagramRelationSuffix");
function getLiuyaoHexagramRelation(hexagramName) {
  const branches = getNaJiaBranches(hexagramName);
  if (WHOLE_HEXAGRAM_PAIR_INDEXES.every(([lower, upper]) => isLiuhe(branches[lower], branches[upper]))) {
    return "六合卦";
  }
  if (WHOLE_HEXAGRAM_PAIR_INDEXES.every(([lower, upper]) => isLiuchong(branches[lower], branches[upper]))) {
    return "六冲卦";
  }
  return null;
}
__name(getLiuyaoHexagramRelation, "getLiuyaoHexagramRelation");
function getLiuyaoHexagramRelations(originalName, changedName, hasChangingYaos) {
  const original = getLiuyaoHexagramRelation(originalName);
  const changed = hasChangingYaos && changedName ? getLiuyaoHexagramRelation(changedName) : null;
  const transition = original && changed ? `${trimHexagramRelationSuffix(original)}变${trimHexagramRelationSuffix(changed)}` : null;
  return {
    original,
    changed,
    transition
  };
}
__name(getLiuyaoHexagramRelations, "getLiuyaoHexagramRelations");
function collectSanxingInBranches(branches) {
  const uniqueBranches = Array.from(new Set(branches));
  const result = [];
  const mutualGroups = [
    ["寅", "巳", "申"],
    ["丑", "戌", "未"],
    ["子", "卯"]
  ];
  for (const group of mutualGroups) {
    const present = group.filter((branch) => uniqueBranches.includes(branch));
    if (present.length >= 2 && present.some((branch, index) => present.slice(index + 1).some((other) => isSanxing(branch, other)))) {
      const type = getSanxingType(present[0]);
      if (type) {
        result.push({ branches: present, type });
      }
    }
  }
  for (const branch of ["辰", "午", "酉", "亥"]) {
    if (branches.filter((item) => item === branch).length >= 2 && isSanxing(branch, branch)) {
      const type = getSanxingType(branch);
      if (type) {
        result.push({ branches: [branch, branch], type });
      }
    }
  }
  return result;
}
__name(collectSanxingInBranches, "collectSanxingInBranches");
function getHexagramDataByName(hexagramName) {
  return hexagramsData.find((item) => item.name === hexagramName);
}
__name(getHexagramDataByName, "getHexagramDataByName");
function getRequiredHexagramData(hexagramName) {
  const hexagram = getHexagramDataByName(hexagramName);
  if (!hexagram) {
    throw new Error(`找不到卦象 "${hexagramName}"。`);
  }
  return hexagram;
}
__name(getRequiredHexagramData, "getRequiredHexagramData");
function getNaJiaBranches(hexagramName) {
  getRequiredHexagramData(hexagramName);
  const branches = hexagramNaJia[hexagramName];
  if (!branches || branches.length !== 6) {
    throw new Error(`找不到卦象 "${hexagramName}" 的完整纳甲信息。`);
  }
  return branches;
}
__name(getNaJiaBranches, "getNaJiaBranches");
function isTrigramFanyin(originalTrigram, changedTrigram) {
  return LIUYAO_FANYIN_TRIGRAM_PAIRS[originalTrigram] === changedTrigram;
}
__name(isTrigramFanyin, "isTrigramFanyin");
function getScope(lowerMatched, upperMatched) {
  if (lowerMatched && upperMatched)
    return "内外";
  if (lowerMatched)
    return "内卦";
  if (upperMatched)
    return "外卦";
  return null;
}
__name(getScope, "getScope");
function getScopes(scope) {
  return scope === "内外" ? ["内卦", "外卦"] : [scope];
}
__name(getScopes, "getScopes");
function buildFanyinLabel(kind, scope) {
  if (kind === "爻反吟") {
    return scope === "内外" ? "内外爻反吟" : `${scope}爻反吟`;
  }
  return scope === "内外" ? "内外反吟" : `${scope}反吟`;
}
__name(buildFanyinLabel, "buildFanyinLabel");
function buildFanyinDescription(kind, scope, original, changed) {
  const parts = getScopes(scope).map((item) => item === "内卦" ? `内卦${original.lower}变${changed.lower}` : `外卦${original.upper}变${changed.upper}`);
  const rule = kind === "爻反吟" ? "对应纳甲地支逐位相冲" : "按乾巽、坎离、震兑、坤艮相变";
  return `${parts.join("，")}，${rule}`;
}
__name(buildFanyinDescription, "buildFanyinDescription");
function buildFuyinDescription(scope, original, changed) {
  const parts = getScopes(scope).map((item) => item === "内卦" ? `内卦${original.lower}变${changed.lower}` : `外卦${original.upper}变${changed.upper}`);
  return `${parts.join("，")}，动变后纳甲地支不变`;
}
__name(buildFuyinDescription, "buildFuyinDescription");
function pushFanyinItem(items, kind, scope, original, changed) {
  if (!kind || !scope) {
    return;
  }
  items.push({
    kind,
    scope,
    label: buildFanyinLabel(kind, scope),
    description: buildFanyinDescription(kind, scope, original, changed)
  });
}
__name(pushFanyinItem, "pushFanyinItem");
function getLiuyaoFanFuRelations(originalName, changedName, hasChangingYaos) {
  const empty = { fanyin: [], fuyin: [], labels: [] };
  const original = getRequiredHexagramData(originalName);
  const originalBranches = getNaJiaBranches(originalName);
  if (!hasChangingYaos || !changedName) {
    return empty;
  }
  const changed = getRequiredHexagramData(changedName);
  const changedBranches = getNaJiaBranches(changedName);
  const lowerYaoFanyin = originalBranches.slice(0, 3).every((branch, index) => isLiuchong(branch, changedBranches[index]));
  const upperYaoFanyin = originalBranches.slice(3).every((branch, index) => isLiuchong(branch, changedBranches[index + 3]));
  const lowerGuaFanyin = isTrigramFanyin(original.lower, changed.lower);
  const upperGuaFanyin = isTrigramFanyin(original.upper, changed.upper);
  const lowerFanyinKind = lowerYaoFanyin ? "爻反吟" : lowerGuaFanyin ? "卦反吟" : null;
  const upperFanyinKind = upperYaoFanyin ? "爻反吟" : upperGuaFanyin ? "卦反吟" : null;
  const fanyin = [];
  if (lowerFanyinKind && lowerFanyinKind === upperFanyinKind) {
    pushFanyinItem(fanyin, lowerFanyinKind, "内外", original, changed);
  } else {
    pushFanyinItem(fanyin, lowerFanyinKind, lowerFanyinKind ? "内卦" : null, original, changed);
    pushFanyinItem(fanyin, upperFanyinKind, upperFanyinKind ? "外卦" : null, original, changed);
  }
  const lowerFuyin = original.lower !== changed.lower && originalBranches.slice(0, 3).every((branch, index) => branch === changedBranches[index]);
  const upperFuyin = original.upper !== changed.upper && originalBranches.slice(3).every((branch, index) => branch === changedBranches[index + 3]);
  const fuyinScope = getScope(lowerFuyin, upperFuyin);
  const fuyin = fuyinScope ? [
    {
      kind: "伏吟",
      scope: fuyinScope,
      label: fuyinScope === "内外" ? "内外伏吟" : `${fuyinScope}伏吟`,
      description: buildFuyinDescription(fuyinScope, original, changed)
    }
  ] : [];
  return {
    fanyin,
    fuyin,
    labels: [...fanyin, ...fuyin].map((item) => item.label)
  };
}
__name(getLiuyaoFanFuRelations, "getLiuyaoFanFuRelations");
function findPalace(hexagramName) {
  const palaceName = hexagramPalaceMap[hexagramName];
  const palace = palaces[palaceName];
  if (!palace) {
    throw new Error(`找不到卦象 "${hexagramName}" 的所属宫位。`);
  }
  return palace;
}
__name(findPalace, "findPalace");
function getNaJiaAndLiuQin(mainHexagramName, palace) {
  const yaosWithInfo = [];
  const najiaDizhiArray = hexagramNaJia[mainHexagramName];
  if (!najiaDizhiArray) {
    throw new Error(`找不到卦象 "${mainHexagramName}" 的纳甲信息。`);
  }
  for (let i = 0; i < 6; i++) {
    const dizhi = najiaDizhiArray[i];
    const yaoWuxing = Object.keys(wuxing).find((key) => wuxing[key].includes(dizhi));
    if (!yaoWuxing) {
      throw new Error(`无法根据地支 "${dizhi}" 推导五行属性。`);
    }
    const palaceLiuqin = liuqinRelations[palace.wuxing];
    if (!palaceLiuqin) {
      throw new Error(`找不到宫位五行 "${palace.wuxing}" 的六亲关系。`);
    }
    const liuqin = palaceLiuqin[yaoWuxing];
    if (!liuqin) {
      throw new Error(`找不到 "${palace.wuxing}" 与 "${yaoWuxing}" 的六亲关系。`);
    }
    yaosWithInfo.push({ dizhi, wuxing: yaoWuxing, liuqin });
  }
  return yaosWithInfo;
}
__name(getNaJiaAndLiuQin, "getNaJiaAndLiuQin");
function buildHiddenSpirits(params) {
  const { originalName, palace, yaosDetail, voidBranches } = params;
  const homeHexagramName = palaceHexagrams[palace.name]?.[0];
  if (!homeHexagramName || homeHexagramName === originalName) {
    return [];
  }
  const appearedRelatives = new Set(yaosDetail.map((item) => item.sixRelative));
  const homeYaos = getNaJiaAndLiuQin(homeHexagramName, palace);
  return homeYaos.map((homeYao, index) => ({
    sixRelative: homeYao.liuqin,
    position: index + 1,
    najiaDizhi: homeYao.dizhi,
    wuxing: homeYao.wuxing,
    isVoid: voidBranches.includes(homeYao.dizhi),
    underYao: {
      position: yaosDetail[index].position,
      sixRelative: yaosDetail[index].sixRelative,
      najiaDizhi: yaosDetail[index].najiaDizhi,
      wuxing: yaosDetail[index].wuxing
    }
  })).filter((item) => !appearedRelatives.has(item.sixRelative));
}
__name(buildHiddenSpirits, "buildHiddenSpirits");
function getLiuyaoPalaceStage(hexagramName, palaceName) {
  const palaceOrder = [
    "首卦",
    "一世",
    "二世",
    "三世",
    "四世",
    "五世",
    "游魂",
    "归魂"
  ];
  const resolvedPalaceName = palaceName || hexagramPalaceMap[hexagramName];
  const hexagramsInPalace = palaceHexagrams[resolvedPalaceName];
  if (!hexagramsInPalace) {
    throw new Error(`找不到宫位 "${resolvedPalaceName}" 的卦象列表。`);
  }
  const generation = hexagramsInPalace.indexOf(hexagramName);
  if (generation === -1) {
    throw new Error(`卦象 "${hexagramName}" 不在宫位 "${resolvedPalaceName}" 的列表中。`);
  }
  return palaceOrder[generation];
}
__name(getLiuyaoPalaceStage, "getLiuyaoPalaceStage");
function getShiYing(hexagramName, palaceName) {
  const shiYaoMap = {
    首卦: 6,
    一世: 1,
    二世: 2,
    三世: 3,
    四世: 4,
    五世: 5,
    游魂: 4,
    归魂: 3
  };
  const palaceStage = getLiuyaoPalaceStage(hexagramName, palaceName);
  const shiYao = shiYaoMap[palaceStage];
  const yingYao = shiYao + 3 > 6 ? shiYao - 3 : shiYao + 3;
  return { shi: shiYao, ying: yingYao };
}
__name(getShiYing, "getShiYing");
function getWorldAndResponseArray(shiYing) {
  const result = ["", "", "", "", "", ""];
  result[shiYing.shi - 1] = "世";
  result[shiYing.ying - 1] = "应";
  return result;
}
__name(getWorldAndResponseArray, "getWorldAndResponseArray");
function getSpecialPattern(changingCount, mainHexagramName) {
  if (changingCount === 0) {
    return {
      specialPattern: "静卦",
      specialAdvice: "六爻安静，以本卦卦意和世应用神为主，不取变爻之象。",
      isChaotic: false
    };
  }
  if (changingCount === 5) {
    return {
      specialPattern: "独静卦",
      specialAdvice: "五爻俱动，一爻独静。常见取法以独静爻为关键，同时兼看变卦所示趋势。",
      isChaotic: false
    };
  }
  if (changingCount === 6) {
    if (mainHexagramName === "乾为天") {
      return {
        specialPattern: "乾卦用九",
        specialAdvice: "乾卦六爻皆动，宜以用九“见群龙无首，吉”为主，兼参之卦总势，不按常规逐爻细断。",
        isChaotic: false
      };
    }
    if (mainHexagramName === "坤为地") {
      return {
        specialPattern: "坤卦用六",
        specialAdvice: "坤卦六爻皆动，宜以用六“利永贞”为主，兼参之卦总势，不按常规逐爻细断。",
        isChaotic: false
      };
    }
    return {
      specialPattern: "全动卦",
      specialAdvice: "六爻全动，宜总观本卦与变卦气势，不宜按常规逐爻细碎分断。",
      isChaotic: true,
      chaoticReason: "六爻全动，属于乱动卦。传统上此类卦不宜按常规多爻细断，宜另取用神旺衰总观。"
    };
  }
  return {
    isChaotic: false
  };
}
__name(getSpecialPattern, "getSpecialPattern");
function generateCoinYaos(method, options) {
  const context = createRandomContext(options);
  const coinThrows = [];
  const yaos = [];
  for (let yaoIndex = 0; yaoIndex < 6; yaoIndex++) {
    const coins = [0, 1, 2].map(() => randomInt(2, context.random) === 0 ? 2 : 3);
    const total = coins.reduce((sum, coin) => sum + coin, 0);
    coinThrows.push({ coins, total });
    yaos.push(total);
  }
  return {
    yaos,
    generation: { method, coinThrows },
    randomTrace: context.getTrace()
  };
}
__name(generateCoinYaos, "generateCoinYaos");
function resolveRawYaos(timestamp, options) {
  assertOptionalRecord(options, "六爻起卦设置");
  const method = options?.method ?? (options?.yaos !== void 0 ? "manual" : "time");
  if (!["time", "manual", "coins"].includes(method)) {
    throw new Error(`未知的六爻起卦方式: ${method}`);
  }
  const usesRandomOptions = hasRandomOptions(options);
  if (method === "time") {
    if (options?.yaos !== void 0)
      throw new Error("六爻时间起卦不能同时提供手工爻值。");
    if (usesRandomOptions)
      throw new Error("六爻时间起卦不接受额外随机选项。");
    return generateCoinYaos("time", { seed: `时间起卦:${timestamp}` });
  }
  if (method === "coins") {
    if (options?.yaos !== void 0)
      throw new Error("六爻模拟投掷不能同时提供手工爻值。");
    return generateCoinYaos("coins", options ?? {});
  }
  if (usesRandomOptions)
    throw new Error("六爻手工起卦不接受随机选项。");
  if (options?.yaos === void 0)
    throw new Error("六爻手工起卦必须提供六个爻值。");
  if (options.yaos.length !== 6) {
    throw new Error("六爻手工爻值必须恰好包含 6 爻。");
  }
  const yaos = [...options.yaos];
  if (!yaos.every((value) => Number.isInteger(value) && value >= 6 && value <= 9)) {
    throw new Error("六爻手工爻值只能是 6、7、8、9。");
  }
  return { yaos, generation: { method: "manual" } };
}
__name(resolveRawYaos, "resolveRawYaos");
function generateLiuyao(customDate, options) {
  const { ganzhi, timestamp } = getDivinationTime(customDate);
  const resolvedGeneration = resolveRawYaos(timestamp, options);
  const rawYaos = resolvedGeneration.yaos;
  const mainYaos = rawYaos.map((yao) => yao === 7 || yao === 9 ? "阳" : "阴");
  const changedYaos = rawYaos.map((yao, index) => {
    if (yao === 6)
      return "阳";
    if (yao === 9)
      return "阴";
    return mainYaos[index];
  });
  const mainBinary = mainYaos.map((y) => y === "阳" ? "1" : "0").reverse().join("");
  const changedBinary = changedYaos.map((y) => y === "阳" ? "1" : "0").reverse().join("");
  const getInterHexagram = /* @__PURE__ */ __name((yaos) => {
    const interLower = yaos.slice(1, 4);
    const interUpper = yaos.slice(2, 5);
    return [...interLower, ...interUpper];
  }, "getInterHexagram");
  const interYaos = getInterHexagram(mainYaos);
  const interBinary = interYaos.map((y) => y === "阳" ? "1" : "0").reverse().join("");
  const mainHexagram = hexagramsData.find((h) => h.binarySymbol === mainBinary);
  const changedHexagram = hexagramsData.find((h) => h.binarySymbol === changedBinary);
  const interHexagram = hexagramsData.find((h) => h.binarySymbol === interBinary);
  if (!mainHexagram || !changedHexagram || !interHexagram) {
    throw new Error(`卦象查找失败: 主=${mainBinary}, 变=${changedBinary}, 互=${interBinary}`);
  }
  const dayGan = ganzhi.day.substring(0, 1);
  const dayBranch = ganzhi.day.substring(1);
  const monthBranch = ganzhi.month.substring(1);
  const animals = getSixAnimals(dayGan);
  const palace = findPalace(mainHexagram.name);
  const yaosInfo = getNaJiaAndLiuQin(mainHexagram.name, palace);
  const shiYing = getShiYing(mainHexagram.name, palace.name);
  const palaceStage = getLiuyaoPalaceStage(mainHexagram.name, palace.name);
  const voids = getVoidBranches(ganzhi.day);
  const changedYaosInfo = getNaJiaAndLiuQin(changedHexagram.name, palace);
  const changingYaosResult = rawYaos.map((yao, index) => ({
    position: index + 1,
    isChanging: yao === 6 || yao === 9,
    type: yao === 6 ? "老阴" : yao === 9 ? "老阳" : "静爻"
  })).filter((yao) => yao.isChanging);
  const { specialPattern, specialAdvice, isChaotic, chaoticReason } = getSpecialPattern(changingYaosResult.length, mainHexagram.name);
  const hexagramRelations = getLiuyaoHexagramRelations(mainHexagram.name, changedHexagram.name, changingYaosResult.length > 0);
  const fanfuRelations = getLiuyaoFanFuRelations(mainHexagram.name, changedHexagram.name, changingYaosResult.length > 0);
  const yaosDetail = yaosInfo.map((info, index) => {
    const isChanging = rawYaos[index] === 6 || rawYaos[index] === 9;
    const changedInfo = isChanging ? changedYaosInfo[index] : null;
    const isDayBreakFlag = isDayBreak(info.dizhi, dayBranch);
    const isMonthBreakFlag = isMonthBreak(info.dizhi, monthBranch);
    const changeDirection = changedInfo ? getLiuyaoChangeDirection(info.dizhi, changedInfo.dizhi) : null;
    const seasonState = getSeasonState(info.wuxing, monthBranch);
    const isHiddenMove = !isChanging && isDayBreakFlag && (seasonState === "旺" || seasonState === "相");
    const changeRelation2 = changedInfo ? getChangeRelation(info.wuxing, changedInfo.wuxing, info.dizhi, changedInfo.dizhi, voids.includes(changedInfo.dizhi)) : null;
    return {
      position: index + 1,
      rawValue: rawYaos[index],
      yaoType: mainYaos[index],
      isChanging,
      changeType: rawYaos[index] === 6 ? "老阴" : rawYaos[index] === 9 ? "老阳" : "静爻",
      sixGod: animals[index],
      sixRelative: info.liuqin,
      najiaDizhi: info.dizhi,
      wuxing: info.wuxing,
      isWorld: shiYing.shi === index + 1,
      isResponse: shiYing.ying === index + 1,
      isVoid: voids.includes(info.dizhi),
      isDayBreak: isDayBreakFlag,
      isMonthBreak: isMonthBreakFlag,
      isHiddenMove,
      seasonState,
      changeDirection,
      changeRelation: changeRelation2,
      // 新增长支关系检测
      isSanxing: isSanxing(info.dizhi, dayBranch) || isSanxing(info.dizhi, monthBranch),
      sanxingType: getSanxingType(info.dizhi) || void 0,
      isLiuhe: isLiuhe(info.dizhi, dayBranch) || isLiuhe(info.dizhi, monthBranch),
      liuhePartner: isLiuhe(info.dizhi, dayBranch) ? dayBranch : isLiuhe(info.dizhi, monthBranch) ? monthBranch : void 0,
      isLiuhai: isLiuhai(info.dizhi, dayBranch) || isLiuhai(info.dizhi, monthBranch),
      isRuMu: isRuMu(info.wuxing, dayBranch) || isRuMu(info.wuxing, monthBranch),
      shiErGong: getShiErGong(info.wuxing, info.dizhi),
      isYueMu: isYueMu(info.dizhi, monthBranch),
      isRiMu: isRiMu(info.dizhi, dayBranch),
      changedYao: changedInfo ? {
        dizhi: changedInfo.dizhi,
        wuxing: changedInfo.wuxing,
        liuqin: changedInfo.liuqin,
        isVoid: voids.includes(changedInfo.dizhi)
      } : null
    };
  });
  const hiddenSpirits = buildHiddenSpirits({
    originalName: mainHexagram.name,
    palace,
    yaosDetail,
    voidBranches: voids
  });
  const yaoBranches = yaosInfo.map((i) => i.dizhi);
  const sanheWithDay = checkSanheWithTrigger(yaoBranches, dayBranch, "日辰");
  const sanheWithMonth = checkSanheWithTrigger(yaoBranches, monthBranch, "月建");
  const sanxingInYaos = collectSanxingInBranches(yaoBranches);
  const SHI_YANG_TO_GUA_SHEN = {
    1: "子",
    2: "丑",
    3: "寅",
    4: "卯",
    5: "辰",
    6: "巳"
  };
  const SHI_YIN_TO_GUA_SHEN = {
    1: "午",
    2: "未",
    3: "申",
    4: "酉",
    5: "戌",
    6: "亥"
  };
  const shiYaoIsYang = mainYaos[shiYing.shi - 1] === "阳";
  const guaShenBranch = (shiYaoIsYang ? SHI_YANG_TO_GUA_SHEN : SHI_YIN_TO_GUA_SHEN)[shiYing.shi] || "";
  const guaShenYao = yaosInfo.find((i) => i.dizhi === guaShenBranch);
  const guaShen = guaShenYao ? {
    branch: guaShenBranch,
    sixRelative: guaShenYao.liuqin,
    position: yaosInfo.indexOf(guaShenYao) + 1
  } : null;
  const result = {
    originalName: mainHexagram.name,
    changedName: changedHexagram.name,
    interName: interHexagram.name,
    yaoArray: rawYaos,
    changingYaos: changingYaosResult,
    sixGods: animals,
    sixRelatives: yaosInfo.map((info) => info.liuqin),
    najiaDizhi: yaosInfo.map((info) => info.dizhi),
    wuxing: yaosInfo.map((info) => info.wuxing),
    worldAndResponse: getWorldAndResponseArray(shiYing),
    voidBranches: voids,
    palace,
    palaceStage,
    ganzhi,
    specialPattern,
    specialAdvice,
    isChaotic,
    chaoticReason,
    yaosDetail,
    hiddenSpirits,
    hexagramRelations,
    fanfuRelations,
    sanheWithDay,
    sanheWithMonth,
    sanxingInYaos,
    guaShen,
    generation: resolvedGeneration.generation,
    timestamp
  };
  const resultWithMeta = attachResultMeta(result, {
    algorithm: "liuyao",
    input: {
      method: resolvedGeneration.generation.method,
      timestamp,
      yaos: resolvedGeneration.generation.method === "manual" ? rawYaos : void 0
    },
    calculatedAt: timestamp,
    random: resolvedGeneration.randomTrace
  });
  return { ...resultWithMeta, evidenceAnalysis: analyzeLiuyaoEvidence(resultWithMeta) };
}
__name(generateLiuyao, "generateLiuyao");

// scripts/node_modules/lunar-typescript/dist/index.mjs
var _SolarUtil = class {
  static {
    __name(this, "_SolarUtil");
  }
  static isLeapYear(year) {
    if (year < 1600) {
      return year % 4 === 0;
    }
    return year % 4 === 0 && year % 100 !== 0 || year % 400 === 0;
  }
  static getDaysOfMonth(year, month) {
    if (1582 === year && 10 === month) {
      return 21;
    }
    const m = month - 1;
    let d = _SolarUtil.DAYS_OF_MONTH[m];
    if (m === 1 && _SolarUtil.isLeapYear(year)) {
      d++;
    }
    return d;
  }
  static getDaysOfYear(year) {
    if (1582 === year) {
      return 355;
    }
    return _SolarUtil.isLeapYear(year) ? 366 : 365;
  }
  static getDaysInYear(year, month, day) {
    let days = 0;
    for (let i = 1; i < month; i++) {
      days += _SolarUtil.getDaysOfMonth(year, i);
    }
    let d = day;
    if (1582 === year && 10 === month && day >= 15) {
      if (day >= 15) {
        d -= 10;
      } else if (day > 4) {
        throw new Error(`wrong solar year ${year} month ${month} day ${day}`);
      }
    }
    days += d;
    return days;
  }
  static getWeeksOfMonth(year, month, start) {
    return Math.ceil((_SolarUtil.getDaysOfMonth(year, month) + Solar.fromYmd(year, month, 1).getWeek() - start) / 7);
  }
  static getDaysBetween(ay, am, ad, by, bm, bd) {
    if (ay == by) {
      return _SolarUtil.getDaysInYear(by, bm, bd) - _SolarUtil.getDaysInYear(ay, am, ad);
    } else if (ay > by) {
      let days = _SolarUtil.getDaysOfYear(by) - _SolarUtil.getDaysInYear(by, bm, bd);
      for (let i = by + 1; i < ay; i++) {
        days += _SolarUtil.getDaysOfYear(i);
      }
      days += _SolarUtil.getDaysInYear(ay, am, ad);
      return -days;
    } else {
      let days = _SolarUtil.getDaysOfYear(ay) - _SolarUtil.getDaysInYear(ay, am, ad);
      for (let i = ay + 1; i < by; i++) {
        days += _SolarUtil.getDaysOfYear(i);
      }
      days += _SolarUtil.getDaysInYear(by, bm, bd);
      return days;
    }
  }
};
var SolarUtil = _SolarUtil;
SolarUtil.WEEK = ["{w.sun}", "{w.mon}", "{w.tues}", "{w.wed}", "{w.thur}", "{w.fri}", "{w.sat}"];
SolarUtil.DAYS_OF_MONTH = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
SolarUtil.XINGZUO = ["{xz.aries}", "{xz.taurus}", "{xz.gemini}", "{xz.cancer}", "{xz.leo}", "{xz.virgo}", "{xz.libra}", "{xz.scorpio}", "{xz.sagittarius}", "{xz.capricornus}", "{xz.aquarius}", "{xz.pisces}"];
SolarUtil.FESTIVAL = {
  "1-1": "{jr.yuanDan}",
  "2-14": "{jr.qingRen}",
  "3-8": "{jr.fuNv}",
  "3-12": "{jr.zhiShu}",
  "3-15": "{jr.xiaoFei}",
  "4-1": "{jr.yuRen}",
  "5-1": "{jr.wuYi}",
  "5-4": "{jr.qingNian}",
  "6-1": "{jr.erTong}",
  "7-1": "{jr.jianDang}",
  "8-1": "{jr.jianJun}",
  "9-10": "{jr.jiaoShi}",
  "10-1": "{jr.guoQing}",
  "10-31": "{jr.wanShengYe}",
  "11-1": "{jr.wanSheng}",
  "12-24": "{jr.pingAn}",
  "12-25": "{jr.shengDan}"
};
SolarUtil.OTHER_FESTIVAL = {
  "1-8": ["周恩来逝世纪念日"],
  "1-10": ["中国人民警察节"],
  "1-14": ["日记情人节"],
  "1-21": ["列宁逝世纪念日"],
  "1-26": ["国际海关日"],
  "1-27": ["国际大屠杀纪念日"],
  "2-2": ["世界湿地日"],
  "2-4": ["世界抗癌日"],
  "2-7": ["京汉铁路罢工纪念日"],
  "2-10": ["国际气象节"],
  "2-19": ["邓小平逝世纪念日"],
  "2-20": ["世界社会公正日"],
  "2-21": ["国际母语日"],
  "2-24": ["第三世界青年日"],
  "3-1": ["国际海豹日"],
  "3-3": ["世界野生动植物日", "全国爱耳日"],
  "3-5": ["周恩来诞辰纪念日", "中国青年志愿者服务日"],
  "3-6": ["世界青光眼日"],
  "3-7": ["女生节"],
  "3-12": ["孙中山逝世纪念日"],
  "3-14": ["马克思逝世纪念日", "白色情人节"],
  "3-17": ["国际航海日"],
  "3-18": ["全国科技人才活动日", "全国爱肝日"],
  "3-20": ["国际幸福日"],
  "3-21": ["世界森林日", "世界睡眠日", "国际消除种族歧视日"],
  "3-22": ["世界水日"],
  "3-23": ["世界气象日"],
  "3-24": ["世界防治结核病日"],
  "3-29": ["中国黄花岗七十二烈士殉难纪念日"],
  "4-2": ["国际儿童图书日", "世界自闭症日"],
  "4-4": ["国际地雷行动日"],
  "4-7": ["世界卫生日"],
  "4-8": ["国际珍稀动物保护日"],
  "4-12": ["世界航天日"],
  "4-14": ["黑色情人节"],
  "4-15": ["全民国家安全教育日"],
  "4-22": ["世界地球日", "列宁诞辰纪念日"],
  "4-23": ["世界读书日"],
  "4-24": ["中国航天日"],
  "4-25": ["儿童预防接种宣传日"],
  "4-26": ["世界知识产权日", "全国疟疾日"],
  "4-28": ["世界安全生产与健康日"],
  "4-30": ["全国交通安全反思日"],
  "5-2": ["世界金枪鱼日"],
  "5-3": ["世界新闻自由日"],
  "5-5": ["马克思诞辰纪念日"],
  "5-8": ["世界红十字日"],
  "5-11": ["世界肥胖日"],
  "5-12": ["全国防灾减灾日", "护士节"],
  "5-14": ["玫瑰情人节"],
  "5-15": ["国际家庭日"],
  "5-19": ["中国旅游日"],
  "5-20": ["网络情人节"],
  "5-22": ["国际生物多样性日"],
  "5-25": ["525心理健康节"],
  "5-27": ["上海解放日"],
  "5-29": ["国际维和人员日"],
  "5-30": ["中国五卅运动纪念日"],
  "5-31": ["世界无烟日"],
  "6-3": ["世界自行车日"],
  "6-5": ["世界环境日"],
  "6-6": ["全国爱眼日"],
  "6-8": ["世界海洋日"],
  "6-11": ["中国人口日"],
  "6-14": ["世界献血日", "亲亲情人节"],
  "6-17": ["世界防治荒漠化与干旱日"],
  "6-20": ["世界难民日"],
  "6-21": ["国际瑜伽日"],
  "6-25": ["全国土地日"],
  "6-26": ["国际禁毒日", "联合国宪章日"],
  "7-1": ["香港回归纪念日"],
  "7-6": ["国际接吻日", "朱德逝世纪念日"],
  "7-7": ["七七事变纪念日"],
  "7-11": ["世界人口日", "中国航海日"],
  "7-14": ["银色情人节"],
  "7-18": ["曼德拉国际日"],
  "7-30": ["国际友谊日"],
  "8-3": ["男人节"],
  "8-5": ["恩格斯逝世纪念日"],
  "8-6": ["国际电影节"],
  "8-8": ["全民健身日"],
  "8-9": ["国际土著人日"],
  "8-12": ["国际青年节"],
  "8-14": ["绿色情人节"],
  "8-19": ["世界人道主义日", "中国医师节"],
  "8-22": ["邓小平诞辰纪念日"],
  "8-29": ["全国测绘法宣传日"],
  "9-3": ["中国抗日战争胜利纪念日"],
  "9-5": ["中华慈善日"],
  "9-8": ["世界扫盲日"],
  "9-9": ["毛泽东逝世纪念日", "全国拒绝酒驾日"],
  "9-14": ["世界清洁地球日", "相片情人节"],
  "9-15": ["国际民主日"],
  "9-16": ["国际臭氧层保护日"],
  "9-17": ["世界骑行日"],
  "9-18": ["九一八事变纪念日"],
  "9-20": ["全国爱牙日"],
  "9-21": ["国际和平日"],
  "9-27": ["世界旅游日"],
  "9-30": ["中国烈士纪念日"],
  "10-1": ["国际老年人日"],
  "10-2": ["国际非暴力日"],
  "10-4": ["世界动物日"],
  "10-11": ["国际女童日"],
  "10-10": ["辛亥革命纪念日"],
  "10-13": ["国际减轻自然灾害日", "中国少年先锋队诞辰日"],
  "10-14": ["葡萄酒情人节"],
  "10-16": ["世界粮食日"],
  "10-17": ["全国扶贫日"],
  "10-20": ["世界统计日"],
  "10-24": ["世界发展信息日", "程序员节"],
  "10-25": ["抗美援朝纪念日"],
  "11-5": ["世界海啸日"],
  "11-8": ["记者节"],
  "11-9": ["全国消防日"],
  "11-11": ["光棍节"],
  "11-12": ["孙中山诞辰纪念日"],
  "11-14": ["电影情人节"],
  "11-16": ["国际宽容日"],
  "11-17": ["国际大学生节"],
  "11-19": ["世界厕所日"],
  "11-28": ["恩格斯诞辰纪念日"],
  "11-29": ["国际声援巴勒斯坦人民日"],
  "12-1": ["世界艾滋病日"],
  "12-2": ["全国交通安全日"],
  "12-3": ["世界残疾人日"],
  "12-4": ["全国法制宣传日"],
  "12-5": ["世界弱能人士日", "国际志愿人员日"],
  "12-7": ["国际民航日"],
  "12-9": ["世界足球日", "国际反腐败日"],
  "12-10": ["世界人权日"],
  "12-11": ["国际山岳日"],
  "12-12": ["西安事变纪念日"],
  "12-13": ["国家公祭日"],
  "12-14": ["拥抱情人节"],
  "12-18": ["国际移徙者日"],
  "12-26": ["毛泽东诞辰纪念日"]
};
SolarUtil.WEEK_FESTIVAL = {
  "3-0-1": "全国中小学生安全教育日",
  "5-2-0": "母亲节",
  "5-3-0": "全国助残日",
  "6-3-0": "父亲节",
  "9-3-6": "全民国防教育日",
  "10-1-1": "世界住房日",
  "11-4-4": "感恩节"
};
var SolarWeek2 = class _SolarWeek {
  static {
    __name(this, "SolarWeek");
  }
  static fromYmd(year, month, day, start) {
    return new _SolarWeek(year, month, day, start);
  }
  static fromDate(date, start) {
    return _SolarWeek.fromYmd(date.getFullYear(), date.getMonth() + 1, date.getDate(), start);
  }
  constructor(year, month, day, start) {
    this._year = year;
    this._month = month;
    this._day = day;
    this._start = start;
  }
  getYear() {
    return this._year;
  }
  getMonth() {
    return this._month;
  }
  getDay() {
    return this._day;
  }
  getStart() {
    return this._start;
  }
  getIndex() {
    let offset = Solar.fromYmd(this._year, this._month, 1).getWeek() - this._start;
    if (offset < 0) {
      offset += 7;
    }
    return Math.ceil((this._day + offset) / 7);
  }
  getIndexInYear() {
    let offset = Solar.fromYmd(this._year, 1, 1).getWeek() - this._start;
    if (offset < 0) {
      offset += 7;
    }
    return Math.ceil((SolarUtil.getDaysInYear(this._year, this._month, this._day) + offset) / 7);
  }
  next(weeks, separateMonth) {
    const start = this._start;
    if (0 === weeks) {
      return _SolarWeek.fromYmd(this._year, this._month, this._day, start);
    }
    let solar = Solar.fromYmd(this._year, this._month, this._day);
    if (separateMonth) {
      let n = weeks;
      let week = _SolarWeek.fromYmd(this._year, this._month, this._day, start);
      let month = this._month;
      const plus = n > 0;
      while (0 !== n) {
        solar = solar.next(plus ? 7 : -7);
        week = _SolarWeek.fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
        let weekMonth = week.getMonth();
        if (month !== weekMonth) {
          const index = week.getIndex();
          if (plus) {
            if (1 === index) {
              const firstDay = week.getFirstDay();
              week = _SolarWeek.fromYmd(firstDay.getYear(), firstDay.getMonth(), firstDay.getDay(), start);
              weekMonth = week.getMonth();
            } else {
              solar = Solar.fromYmd(week.getYear(), week.getMonth(), 1);
              week = _SolarWeek.fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
            }
          } else {
            if (SolarUtil.getWeeksOfMonth(week.getYear(), week.getMonth(), start) === index) {
              const lastDay = week.getFirstDay().next(6);
              week = _SolarWeek.fromYmd(lastDay.getYear(), lastDay.getMonth(), lastDay.getDay(), start);
              weekMonth = week.getMonth();
            } else {
              solar = Solar.fromYmd(week.getYear(), week.getMonth(), SolarUtil.getDaysOfMonth(week.getYear(), week.getMonth()));
              week = _SolarWeek.fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
            }
          }
          month = weekMonth;
        }
        n -= plus ? 1 : -1;
      }
      return week;
    } else {
      solar = solar.next(weeks * 7);
      return _SolarWeek.fromYmd(solar.getYear(), solar.getMonth(), solar.getDay(), start);
    }
  }
  getFirstDay() {
    const solar = Solar.fromYmd(this._year, this._month, this._day);
    let prev = solar.getWeek() - this._start;
    if (prev < 0) {
      prev += 7;
    }
    return solar.next(-prev);
  }
  getFirstDayInMonth() {
    let index = 0;
    const days = this.getDays();
    for (let i = 0; i < days.length; i++) {
      if (this._month === days[i].getMonth()) {
        index = i;
        break;
      }
    }
    return days[index];
  }
  getDays() {
    const firstDay = this.getFirstDay();
    const l = [];
    l.push(firstDay);
    for (let i = 1; i < 7; i++) {
      l.push(firstDay.next(i));
    }
    return l;
  }
  getDaysInMonth() {
    const days = this.getDays();
    const l = [];
    for (let i = 0; i < days.length; i++) {
      const day = days[i];
      if (this._month !== day.getMonth()) {
        continue;
      }
      l.push(day);
    }
    return l;
  }
  toString() {
    return `${this.getYear()}.${this.getMonth()}.${this.getIndex()}`;
  }
  toFullString() {
    return `${this.getYear()}年${this.getMonth()}月第${this.getIndex()}周`;
  }
};
var _LunarUtil = class {
  static {
    __name(this, "_LunarUtil");
  }
  static getTimeZhiIndex(hm) {
    if (!hm) {
      return 0;
    }
    if (hm.length > 5) {
      hm = hm.substring(0, 5);
    }
    let x = 1;
    for (let i = 1; i < 22; i += 2) {
      if (hm >= (i < 10 ? "0" : "") + i + ":00" && hm <= (i + 1 < 10 ? "0" : "") + (i + 1) + ":59") {
        return x;
      }
      x++;
    }
    return 0;
  }
  static convertTime(hm) {
    return _LunarUtil.ZHI[_LunarUtil.getTimeZhiIndex(hm) + 1];
  }
  static getJiaZiIndex(ganZhi) {
    return _LunarUtil.index(ganZhi, _LunarUtil.JIA_ZI, 0);
  }
  static hex(n) {
    let hex = n.toString(16);
    if (hex.length < 2) {
      hex = "0" + hex;
    }
    return hex.toUpperCase();
  }
  static getDayYi(monthGanZhi, dayGanZhi) {
    const l = [];
    const day = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(dayGanZhi));
    const month = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(monthGanZhi));
    let right = _LunarUtil.DAY_YI_JI;
    let index = right.indexOf(day + "=");
    while (index > -1) {
      right = right.substring(index + 3);
      let left = right;
      if (left.indexOf("=") > -1) {
        left = left.substring(0, left.indexOf("=") - 2);
      }
      let matched = false;
      const months = left.substring(0, left.indexOf(":"));
      for (let i = 0, j = months.length; i < j; i += 2) {
        if (months.substring(i, i + 2) == month) {
          matched = true;
          break;
        }
      }
      if (matched) {
        let ys = left.substring(left.indexOf(":") + 1);
        ys = ys.substring(0, ys.indexOf(","));
        for (let i = 0, j = ys.length; i < j; i += 2) {
          l.push(_LunarUtil.YI_JI[parseInt(ys.substring(i, i + 2), 16)]);
        }
        break;
      }
      index = right.indexOf(day + "=");
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getDayJi(monthGanZhi, dayGanZhi) {
    const l = [];
    const day = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(dayGanZhi));
    const month = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(monthGanZhi));
    let right = _LunarUtil.DAY_YI_JI;
    let index = right.indexOf(day + "=");
    while (index > -1) {
      right = right.substring(index + 3);
      let left = right;
      if (left.indexOf("=") > -1) {
        left = left.substring(0, left.indexOf("=") - 2);
      }
      let matched = false;
      const months = left.substring(0, left.indexOf(":"));
      for (let i = 0, j = months.length; i < j; i += 2) {
        if (months.substring(i, i + 2) == month) {
          matched = true;
          break;
        }
      }
      if (matched) {
        const js = left.substring(left.indexOf(",") + 1);
        for (let i = 0, j = js.length; i < j; i += 2) {
          l.push(_LunarUtil.YI_JI[parseInt(js.substring(i, i + 2), 16)]);
        }
        break;
      }
      index = right.indexOf(day + "=");
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getDayJiShen(monthZhiIndex, dayGanZhi) {
    const l = [];
    let m = monthZhiIndex - 2;
    if (m < 0) {
      m += 12;
    }
    let index = _LunarUtil.getJiaZiIndex(dayGanZhi).toString(16).toUpperCase();
    if (index.length < 2) {
      index = "0" + index;
    }
    const matcher = new RegExp(`;${index}(.[^;]*)`, "g").exec(_LunarUtil.DAY_SHEN_SHA[m]);
    if (matcher) {
      const data = matcher[1];
      for (let i = 0, j = data.length; i < j; i += 2) {
        const n = parseInt(data.substring(i, i + 2), 16);
        if (n < 60) {
          l.push(_LunarUtil.SHEN_SHA[n + 1]);
        }
      }
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getDayXiongSha(monthZhiIndex, dayGanZhi) {
    const l = [];
    let m = monthZhiIndex - 2;
    if (m < 0) {
      m += 12;
    }
    let index = _LunarUtil.getJiaZiIndex(dayGanZhi).toString(16).toUpperCase();
    if (index.length < 2) {
      index = "0" + index;
    }
    const matcher = new RegExp(`;${index}(.[^;]*)`, "g").exec(_LunarUtil.DAY_SHEN_SHA[m]);
    if (matcher) {
      const data = matcher[1];
      for (let i = 0, j = data.length; i < j; i += 2) {
        const n = parseInt(data.substring(i, i + 2), 16);
        if (n >= 60) {
          l.push(_LunarUtil.SHEN_SHA[n + 1]);
        }
      }
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getTimeYi(dayGanZhi, timeGanZhi) {
    const l = [];
    const day = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(dayGanZhi));
    const time = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(timeGanZhi));
    const index = _LunarUtil.TIME_YI_JI.indexOf(day + time + "=");
    if (index > -1) {
      let left = _LunarUtil.TIME_YI_JI.substring(index + 5);
      if (left.indexOf("=") > -1) {
        left = left.substring(0, left.indexOf("=") - 4);
      }
      const ys = left.substring(0, left.indexOf(","));
      for (let i = 0, j = ys.length; i < j; i += 2) {
        l.push(_LunarUtil.YI_JI[parseInt(ys.substring(i, i + 2), 16)]);
      }
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getTimeJi(dayGanZhi, timeGanZhi) {
    const l = [];
    const day = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(dayGanZhi));
    const time = _LunarUtil.hex(_LunarUtil.getJiaZiIndex(timeGanZhi));
    const index = _LunarUtil.TIME_YI_JI.indexOf(day + time + "=");
    if (index > -1) {
      let left = _LunarUtil.TIME_YI_JI.substring(index + 5);
      if (left.indexOf("=") > -1) {
        left = left.substring(0, left.indexOf("=") - 4);
      }
      const js = left.substring(left.indexOf(",") + 1);
      for (let i = 0, j = js.length; i < j; i += 2) {
        l.push(_LunarUtil.YI_JI[parseInt(js.substring(i, i + 2), 16)]);
      }
    }
    if (l.length < 1) {
      l.push(_LunarUtil.SHEN_SHA[0]);
    }
    return l;
  }
  static getXunIndex(ganZhi) {
    const gan = _LunarUtil.find(ganZhi, _LunarUtil.GAN);
    const zhi = _LunarUtil.find(ganZhi, _LunarUtil.ZHI);
    let diff = gan.index - zhi.index;
    if (diff < 0) {
      diff += 12;
    }
    return Math.floor(diff / 2);
  }
  static getXun(ganZhi) {
    return _LunarUtil.XUN[_LunarUtil.getXunIndex(ganZhi)];
  }
  static getXunKong(ganZhi) {
    return _LunarUtil.XUN_KONG[_LunarUtil.getXunIndex(ganZhi)];
  }
  static find(s, arr) {
    for (let i = 0, j = arr.length; i < j; i++) {
      const v = arr[i];
      if (v.length < 1) {
        continue;
      }
      if (s.indexOf(v) > -1) {
        return {
          index: i,
          value: v
        };
      }
    }
    return null;
  }
  static index(name, names, offset) {
    for (let i = 0, j = names.length; i < j; i++) {
      if (names[i] === name) {
        return i + offset;
      }
    }
    return -1;
  }
};
var LunarUtil2 = _LunarUtil;
LunarUtil2.BASE_MONTH_ZHI_INDEX = 2;
LunarUtil2.XUN = [
  "{jz.jiaZi}",
  "{jz.jiaXu}",
  "{jz.jiaShen}",
  "{jz.jiaWu}",
  "{jz.jiaChen}",
  "{jz.jiaYin}"
];
LunarUtil2.XUN_KONG = [
  "{dz.xu}{dz.hai}",
  "{dz.shen}{dz.you}",
  "{dz.wu}{dz.wei}",
  "{dz.chen}{dz.si}",
  "{dz.yin}{dz.mao}",
  "{dz.zi}{dz.chou}"
];
LunarUtil2.CHANG_SHENG = [
  "{ds.changSheng}",
  "{ds.muYu}",
  "{ds.guanDai}",
  "{ds.linGuan}",
  "{ds.diWang}",
  "{ds.shuai}",
  "{ds.bing}",
  "{ds.si}",
  "{ds.mu}",
  "{ds.jue}",
  "{ds.tai}",
  "{ds.yang}"
];
LunarUtil2.MONTH_ZHI = [
  "",
  "{dz.yin}",
  "{dz.mao}",
  "{dz.chen}",
  "{dz.si}",
  "{dz.wu}",
  "{dz.wei}",
  "{dz.shen}",
  "{dz.you}",
  "{dz.xu}",
  "{dz.hai}",
  "{dz.zi}",
  "{dz.chou}"
];
LunarUtil2.JIE_QI = [
  "{jq.dongZhi}",
  "{jq.xiaoHan}",
  "{jq.daHan}",
  "{jq.liChun}",
  "{jq.yuShui}",
  "{jq.jingZhe}",
  "{jq.chunFen}",
  "{jq.qingMing}",
  "{jq.guYu}",
  "{jq.liXia}",
  "{jq.xiaoMan}",
  "{jq.mangZhong}",
  "{jq.xiaZhi}",
  "{jq.xiaoShu}",
  "{jq.daShu}",
  "{jq.liQiu}",
  "{jq.chuShu}",
  "{jq.baiLu}",
  "{jq.qiuFen}",
  "{jq.hanLu}",
  "{jq.shuangJiang}",
  "{jq.liDong}",
  "{jq.xiaoXue}",
  "{jq.daXue}"
];
LunarUtil2.JIE_QI_IN_USE = [
  "DA_XUE",
  "{jq.dongZhi}",
  "{jq.xiaoHan}",
  "{jq.daHan}",
  "{jq.liChun}",
  "{jq.yuShui}",
  "{jq.jingZhe}",
  "{jq.chunFen}",
  "{jq.qingMing}",
  "{jq.guYu}",
  "{jq.liXia}",
  "{jq.xiaoMan}",
  "{jq.mangZhong}",
  "{jq.xiaZhi}",
  "{jq.xiaoShu}",
  "{jq.daShu}",
  "{jq.liQiu}",
  "{jq.chuShu}",
  "{jq.baiLu}",
  "{jq.qiuFen}",
  "{jq.hanLu}",
  "{jq.shuangJiang}",
  "{jq.liDong}",
  "{jq.xiaoXue}",
  "{jq.daXue}",
  "DONG_ZHI",
  "XIAO_HAN",
  "DA_HAN",
  "LI_CHUN",
  "YU_SHUI",
  "JING_ZHE"
];
LunarUtil2.LIU_YAO = [
  "{ly.xianSheng}",
  "{ly.youYin}",
  "{ly.xianFu}",
  "{ly.foMie}",
  "{ly.daAn}",
  "{ly.chiKou}"
];
LunarUtil2.HOU = [
  "{h.first}",
  "{h.second}",
  "{h.third}"
];
LunarUtil2.WU_HOU = [
  "{h.qiuYinJie}",
  "{h.miJiao}",
  "{h.shuiQuan}",
  "{h.yanBei}",
  "{h.queShi}",
  "{h.zhiShi}",
  "{h.jiShi}",
  "{h.zhengNiao}",
  "{h.shuiZe}",
  "{h.dongFeng}",
  "{h.zheChongShiZhen}",
  "{h.yuZhi}",
  "{h.taJi}",
  "{h.houYan}",
  "{h.caoMuMengDong}",
  "{h.taoShi}",
  "{h.cangGeng}",
  "{h.yingHua}",
  "{h.xuanNiaoZhi}",
  "{h.leiNai}",
  "{h.shiDian}",
  "{h.tongShi}",
  "{h.tianShu}",
  "{h.hongShi}",
  "{h.pingShi}",
  "{h.mingJiu}",
  "{h.daiSheng}",
  "{h.louGuo}",
  "{h.qiuYinChu}",
  "{h.wangGua}",
  "{h.kuCai}",
  "{h.miCao}",
  "{h.maiQiu}",
  "{h.tangLang}",
  "{h.juShi}",
  "{h.fanShe}",
  "{h.luJia}",
  "{h.tiaoShi}",
  "{h.banXia}",
  "{h.wenFeng}",
  "{h.xiShuai}",
  "{h.yingShi}",
  "{h.fuCao}",
  "{h.tuRun}",
  "{h.daYu}",
  "{h.liangFeng}",
  "{h.baiLu}",
  "{h.hanChan}",
  "{h.yingNai}",
  "{h.tianDi}",
  "{h.heNai}",
  "{h.hongYanLai}",
  "{h.xuanNiaoGui}",
  "{h.qunNiao}",
  "{h.leiShi}",
  "{h.zheChongPiHu}",
  "{h.shuiShiHe}",
  "{h.hongYanLaiBin}",
  "{h.queRu}",
  "{h.juYou}",
  "{h.caiNai}",
  "{h.caoMuHuangLuo}",
  "{h.zheChongXianFu}",
  "{h.shuiShiBing}",
  "{h.diShi}",
  "{h.zhiRu}",
  "{h.hongCang}",
  "{h.tianQi}",
  "{h.biSe}",
  "{h.heDan}",
  "{h.huShi}",
  "{h.liTing}"
];
LunarUtil2.GAN = ["", "{tg.jia}", "{tg.yi}", "{tg.bing}", "{tg.ding}", "{tg.wu}", "{tg.ji}", "{tg.geng}", "{tg.xin}", "{tg.ren}", "{tg.gui}"];
LunarUtil2.POSITION_XI = ["", "{bg.gen}", "{bg.qian}", "{bg.kun}", "{bg.li}", "{bg.xun}", "{bg.gen}", "{bg.qian}", "{bg.kun}", "{bg.li}", "{bg.xun}"];
LunarUtil2.POSITION_YANG_GUI = ["", "{bg.kun}", "{bg.kun}", "{bg.dui}", "{bg.qian}", "{bg.gen}", "{bg.kan}", "{bg.li}", "{bg.gen}", "{bg.zhen}", "{bg.xun}"];
LunarUtil2.POSITION_YIN_GUI = ["", "{bg.gen}", "{bg.kan}", "{bg.qian}", "{bg.dui}", "{bg.kun}", "{bg.kun}", "{bg.gen}", "{bg.li}", "{bg.xun}", "{bg.zhen}"];
LunarUtil2.POSITION_FU = ["", "{bg.xun}", "{bg.xun}", "{bg.zhen}", "{bg.zhen}", "{bg.kan}", "{bg.li}", "{bg.kun}", "{bg.kun}", "{bg.qian}", "{bg.dui}"];
LunarUtil2.POSITION_FU_2 = ["", "{bg.kan}", "{bg.kun}", "{bg.qian}", "{bg.xun}", "{bg.gen}", "{bg.kan}", "{bg.kun}", "{bg.qian}", "{bg.xun}", "{bg.gen}"];
LunarUtil2.POSITION_CAI = ["", "{bg.gen}", "{bg.gen}", "{bg.kun}", "{bg.kun}", "{bg.kan}", "{bg.kan}", "{bg.zhen}", "{bg.zhen}", "{bg.li}", "{bg.li}"];
LunarUtil2.POSITION_TAI_SUI_YEAR = ["{bg.kan}", "{bg.gen}", "{bg.gen}", "{bg.zhen}", "{bg.xun}", "{bg.xun}", "{bg.li}", "{bg.kun}", "{bg.kun}", "{bg.dui}", "{bg.kan}", "{bg.kan}"];
LunarUtil2.POSITION_GAN = ["{bg.zhen}", "{bg.zhen}", "{bg.li}", "{bg.li}", "{ps.center}", "{ps.center}", "{bg.dui}", "{bg.dui}", "{bg.kan}", "{bg.kan}"];
LunarUtil2.POSITION_ZHI = ["{bg.kan}", "{ps.center}", "{bg.zhen}", "{bg.zhen}", "{ps.center}", "{bg.li}", "{bg.li}", "{ps.center}", "{bg.dui}", "{bg.dui}", "{ps.center}", "{bg.kan}"];
LunarUtil2.POSITION_TAI_DAY = [
  "{ts.zhan}{ts.men}{ts.dui} {ps.wai}{ps.dongNan}",
  "{ts.dui}{ts.mo}{ts.ce} {ps.wai}{ps.dongNan}",
  "{ts.chu}{ts.zao}{ts.lu} {ps.wai}{ps.zhengNan}",
  "{ts.cangKu}{ts.men} {ps.wai}{ps.zhengNan}",
  "{ts.fang}{ts.chuang}{ts.xi} {ps.wai}{ps.zhengNan}",
  "{ts.zhan}{ts.men}{ts.chuang} {ps.wai}{ps.zhengNan}",
  "{ts.zhan}{ts.dui}{ts.mo} {ps.wai}{ps.zhengNan}",
  "{ts.chu}{ts.zao}{ts.ce} {ps.wai}{ps.xiNan}",
  "{ts.cangKu}{ts.lu} {ps.wai}{ps.xiNan}",
  "{ts.fang}{ts.chuang}{ts.men} {ps.wai}{ps.xiNan}",
  "{ts.zhan}{ts.men}{ts.xi} {ps.wai}{ps.xiNan}",
  "{ts.dui}{ts.mo}{ts.chuang} {ps.wai}{ps.xiNan}",
  "{ts.chu}{ts.zao}{ts.dui} {ps.wai}{ps.xiNan}",
  "{ts.cangKu}{ts.ce} {ps.wai}{ps.zhengXi}",
  "{ts.fang}{ts.chuang}{ts.lu} {ps.wai}{ps.zhengXi}",
  "{ts.zhan}{ts.daMen} {ps.wai}{ps.zhengXi}",
  "{ts.dui}{ts.mo}{ts.xi} {ps.wai}{ps.zhengXi}",
  "{ts.chu}{ts.zao}{ts.chuang} {ps.wai}{ps.zhengXi}",
  "{ts.cangKu}{ts.dui} {ps.wai}{ps.xiBei}",
  "{ts.fang}{ts.chuang}{ts.ce} {ps.wai}{ps.xiBei}",
  "{ts.zhan}{ts.men}{ts.lu} {ps.wai}{ps.xiBei}",
  "{ts.dui}{ts.mo}{ts.men} {ps.wai}{ps.xiBei}",
  "{ts.chu}{ts.zao}{ts.xi} {ps.wai}{ps.xiBei}",
  "{ts.cangKu}{ts.chuang} {ps.wai}{ps.xiBei}",
  "{ts.fang}{ts.chuang}{ts.dui} {ps.wai}{ps.zhengBei}",
  "{ts.zhan}{ts.men}{ts.ce} {ps.wai}{ps.zhengBei}",
  "{ts.dui}{ts.mo}{ts.lu} {ps.wai}{ps.zhengBei}",
  "{ts.chu}{ts.zao}{ts.men} {ps.wai}{ps.zhengBei}",
  "{ts.cangKu}{ts.xi} {ps.wai}{ps.zhengBei}",
  "{ts.zhan}{ts.fang}{ts.chuang} {ps.fangNei}{ps.bei}",
  "{ts.zhan}{ts.men}{ts.dui} {ps.fangNei}{ps.bei}",
  "{ts.dui}{ts.mo}{ts.ce} {ps.fangNei}{ps.bei}",
  "{ts.chu}{ts.zao}{ts.lu} {ps.fangNei}{ps.bei}",
  "{ts.cangKu}{ts.men} {ps.fangNei}{ps.bei}",
  "{ts.fang}{ts.chuang}{ts.xi} {ps.fangNei}{ps.center}",
  "{ts.zhan}{ts.men}{ts.chuang} {ps.fangNei}{ps.center}",
  "{ts.zhan}{ts.dui}{ts.mo} {ps.fangNei}{ps.nan}",
  "{ts.chu}{ts.zao}{ts.ce} {ps.fangNei}{ps.nan}",
  "{ts.cangKu}{ts.lu} {ps.fangNei}{ps.nan}",
  "{ts.fang}{ts.chuang}{ts.men} {ps.fangNei}{ps.xi}",
  "{ts.zhan}{ts.men}{ts.xi} {ps.fangNei}{ps.dong}",
  "{ts.dui}{ts.mo}{ts.chuang} {ps.fangNei}{ps.dong}",
  "{ts.chu}{ts.zao}{ts.dui} {ps.fangNei}{ps.dong}",
  "{ts.cangKu}{ts.ce} {ps.fangNei}{ps.dong}",
  "{ts.fang}{ts.chuang}{ts.lu} {ps.fangNei}{ps.center}",
  "{ts.zhan}{ts.daMen} {ps.wai}{ps.dongBei}",
  "{ts.dui}{ts.mo}{ts.xi} {ps.wai}{ps.dongBei}",
  "{ts.chu}{ts.zao}{ts.chuang} {ps.wai}{ps.dongBei}",
  "{ts.cangKu}{ts.dui} {ps.wai}{ps.dongBei}",
  "{ts.fang}{ts.chuang}{ts.ce} {ps.wai}{ps.dongBei}",
  "{ts.zhan}{ts.men}{ts.lu} {ps.wai}{ps.dongBei}",
  "{ts.dui}{ts.mo}{ts.men} {ps.wai}{ps.zhengDong}",
  "{ts.chu}{ts.zao}{ts.xi} {ps.wai}{ps.zhengDong}",
  "{ts.cangKu}{ts.chuang} {ps.wai}{ps.zhengDong}",
  "{ts.fang}{ts.chuang}{ts.dui} {ps.wai}{ps.zhengDong}",
  "{ts.zhan}{ts.men}{ts.ce} {ps.wai}{ps.zhengDong}",
  "{ts.dui}{ts.mo}{ts.lu} {ps.wai}{ps.dongNan}",
  "{ts.chu}{ts.zao}{ts.men} {ps.wai}{ps.dongNan}",
  "{ts.cangKu}{ts.xi} {ps.wai}{ps.dongNan}",
  "{ts.zhan}{ts.fang}{ts.chuang} {ps.wai}{ps.dongNan}"
];
LunarUtil2.POSITION_TAI_MONTH = [
  "{ts.zhan}{ts.fang}{ts.chuang}",
  "{ts.zhan}{ts.hu}{ts.win}",
  "{ts.zhan}{ts.men}{ts.tang}",
  "{ts.zhan}{ts.chu}{ts.zao}",
  "{ts.zhan}{ts.fang}{ts.chuang}",
  "{ts.zhan}{ts.chuang}{ts.cang}",
  "{ts.zhan}{ts.dui}{ts.mo}",
  "{ts.zhan}{ts.ce}{ts.hu}",
  "{ts.zhan}{ts.men}{ts.fang}",
  "{ts.zhan}{ts.fang}{ts.chuang}",
  "{ts.zhan}{ts.zao}{ts.lu}",
  "{ts.zhan}{ts.fang}{ts.chuang}"
];
LunarUtil2.ZHI = ["", "{dz.zi}", "{dz.chou}", "{dz.yin}", "{dz.mao}", "{dz.chen}", "{dz.si}", "{dz.wu}", "{dz.wei}", "{dz.shen}", "{dz.you}", "{dz.xu}", "{dz.hai}"];
LunarUtil2.ZHI_XING = [
  "",
  "{zx.jian}",
  "{zx.chu}",
  "{zx.man}",
  "{zx.ping}",
  "{zx.ding}",
  "{zx.zhi}",
  "{zx.po}",
  "{zx.wei}",
  "{zx.cheng}",
  "{zx.shou}",
  "{zx.kai}",
  "{zx.bi}"
];
LunarUtil2.JIA_ZI = [
  "{jz.jiaZi}",
  "{jz.yiChou}",
  "{jz.bingYin}",
  "{jz.dingMao}",
  "{jz.wuChen}",
  "{jz.jiSi}",
  "{jz.gengWu}",
  "{jz.xinWei}",
  "{jz.renShen}",
  "{jz.guiYou}",
  "{jz.jiaXu}",
  "{jz.yiHai}",
  "{jz.bingZi}",
  "{jz.dingChou}",
  "{jz.wuYin}",
  "{jz.jiMao}",
  "{jz.gengChen}",
  "{jz.xinSi}",
  "{jz.renWu}",
  "{jz.guiWei}",
  "{jz.jiaShen}",
  "{jz.yiYou}",
  "{jz.bingXu}",
  "{jz.dingHai}",
  "{jz.wuZi}",
  "{jz.jiChou}",
  "{jz.gengYin}",
  "{jz.xinMao}",
  "{jz.renChen}",
  "{jz.guiSi}",
  "{jz.jiaWu}",
  "{jz.yiWei}",
  "{jz.bingShen}",
  "{jz.dingYou}",
  "{jz.wuXu}",
  "{jz.jiHai}",
  "{jz.gengZi}",
  "{jz.xinChou}",
  "{jz.renYin}",
  "{jz.guiMao}",
  "{jz.jiaChen}",
  "{jz.yiSi}",
  "{jz.bingWu}",
  "{jz.dingWei}",
  "{jz.wuShen}",
  "{jz.jiYou}",
  "{jz.gengXu}",
  "{jz.xinHai}",
  "{jz.renZi}",
  "{jz.guiChou}",
  "{jz.jiaYin}",
  "{jz.yiMao}",
  "{jz.bingChen}",
  "{jz.dingSi}",
  "{jz.wuWu}",
  "{jz.jiWei}",
  "{jz.gengShen}",
  "{jz.xinYou}",
  "{jz.renXu}",
  "{jz.guiHai}"
];
LunarUtil2.CHANG_SHENG_OFFSET = {
  "{tg.jia}": 1,
  "{tg.bing}": 10,
  "{tg.wu}": 10,
  "{tg.geng}": 7,
  "{tg.ren}": 4,
  "{tg.yi}": 6,
  "{tg.ding}": 9,
  "{tg.ji}": 9,
  "{tg.xin}": 0,
  "{tg.gui}": 3
};
LunarUtil2.TIAN_SHEN = ["", "{sn.qingLong}", "{sn.mingTang}", "{sn.tianXing}", "{sn.zhuQue}", "{sn.jinKui}", "{sn.tianDe}", "{sn.baiHu}", "{sn.yuTang}", "{sn.tianLao}", "{sn.xuanWu}", "{sn.siMing}", "{sn.gouChen}"];
LunarUtil2.ZHI_TIAN_SHEN_OFFSET = {
  "{dz.zi}": 4,
  "{dz.chou}": 2,
  "{dz.yin}": 0,
  "{dz.mao}": 10,
  "{dz.chen}": 8,
  "{dz.si}": 6,
  "{dz.wu}": 4,
  "{dz.wei}": 2,
  "{dz.shen}": 0,
  "{dz.you}": 10,
  "{dz.xu}": 8,
  "{dz.hai}": 6
};
LunarUtil2.TIAN_SHEN_TYPE = {
  "{sn.qingLong}": "{s.huangDao}",
  "{sn.mingTang}": "{s.huangDao}",
  "{sn.jinKui}": "{s.huangDao}",
  "{sn.tianDe}": "{s.huangDao}",
  "{sn.yuTang}": "{s.huangDao}",
  "{sn.siMing}": "{s.huangDao}",
  "{sn.tianXing}": "{s.heiDao}",
  "{sn.zhuQue}": "{s.heiDao}",
  "{sn.baiHu}": "{s.heiDao}",
  "{sn.tianLao}": "{s.heiDao}",
  "{sn.xuanWu}": "{s.heiDao}",
  "{sn.gouChen}": "{s.heiDao}"
};
LunarUtil2.TIAN_SHEN_TYPE_LUCK = {
  "{s.huangDao}": "{s.goodLuck}",
  "{s.heiDao}": "{s.badLuck}"
};
LunarUtil2.LU = {
  "{tg.jia}": "{dz.yin}",
  "{tg.yi}": "{dz.mao}",
  "{tg.bing}": "{dz.si}",
  "{tg.ding}": "{dz.wu}",
  "{tg.wu}": "{dz.si}",
  "{tg.ji}": "{dz.wu}",
  "{tg.geng}": "{dz.shen}",
  "{tg.xin}": "{dz.you}",
  "{tg.ren}": "{dz.hai}",
  "{tg.gui}": "{dz.zi}",
  "{dz.yin}": "{tg.jia}",
  "{dz.mao}": "{tg.yi}",
  "{dz.si}": "{tg.bing},{tg.wu}",
  "{dz.wu}": "{tg.ding},{tg.ji}",
  "{dz.shen}": "{tg.geng}",
  "{dz.you}": "{tg.xin}",
  "{dz.hai}": "{tg.ren}",
  "{dz.zi}": "{tg.gui}"
};
LunarUtil2.PENGZU_GAN = ["", "{tg.jia}不开仓财物耗散", "{tg.yi}不栽植千株不长", "{tg.bing}不修灶必见灾殃", "{tg.ding}不剃头头必生疮", "{tg.wu}不受田田主不祥", "{tg.ji}不破券二比并亡", "{tg.geng}不经络织机虚张", "{tg.xin}不合酱主人不尝", "{tg.ren}不泱水更难提防", "{tg.gui}不词讼理弱敌强"];
LunarUtil2.PENGZU_ZHI = ["", "{dz.zi}不问卜自惹祸殃", "{dz.chou}不冠带主不还乡", "{dz.yin}不祭祀神鬼不尝", "{dz.mao}不穿井水泉不香", "{dz.chen}不哭泣必主重丧", "{dz.si}不远行财物伏藏", "{dz.wu}不苫盖屋主更张", "{dz.wei}不服药毒气入肠", "{dz.shen}不安床鬼祟入房", "{dz.you}不会客醉坐颠狂", "{dz.xu}不吃犬作怪上床", "{dz.hai}不嫁娶不利新郎"];
LunarUtil2.NUMBER = ["{n.zero}", "{n.one}", "{n.two}", "{n.three}", "{n.four}", "{n.five}", "{n.six}", "{n.seven}", "{n.eight}", "{n.nine}", "{n.ten}", "{n.eleven}", "{n.twelve}"];
LunarUtil2.MONTH = [
  "",
  "{m.one}",
  "{m.two}",
  "{m.three}",
  "{m.four}",
  "{m.five}",
  "{m.six}",
  "{m.seven}",
  "{m.eight}",
  "{m.nine}",
  "{m.ten}",
  "{m.eleven}",
  "{m.twelve}"
];
LunarUtil2.SEASON = [
  "",
  "{od.first}{sz.chun}",
  "{od.second}{sz.chun}",
  "{od.third}{sz.chun}",
  "{od.first}{sz.xia}",
  "{od.second}{sz.xia}",
  "{od.third}{sz.xia}",
  "{od.first}{sz.qiu}",
  "{od.second}{sz.qiu}",
  "{od.third}{sz.qiu}",
  "{od.first}{sz.dong}",
  "{od.second}{sz.dong}",
  "{od.third}{sz.dong}"
];
LunarUtil2.SHENGXIAO = ["", "{sx.rat}", "{sx.ox}", "{sx.tiger}", "{sx.rabbit}", "{sx.dragon}", "{sx.snake}", "{sx.horse}", "{sx.goat}", "{sx.monkey}", "{sx.rooster}", "{sx.dog}", "{sx.pig}"];
LunarUtil2.DAY = [
  "",
  "{d.one}",
  "{d.two}",
  "{d.three}",
  "{d.four}",
  "{d.five}",
  "{d.six}",
  "{d.seven}",
  "{d.eight}",
  "{d.nine}",
  "{d.ten}",
  "{d.eleven}",
  "{d.twelve}",
  "{d.thirteen}",
  "{d.fourteen}",
  "{d.fifteen}",
  "{d.sixteen}",
  "{d.seventeen}",
  "{d.eighteen}",
  "{d.nighteen}",
  "{d.twenty}",
  "{d.twentyOne}",
  "{d.twentyTwo}",
  "{d.twentyThree}",
  "{d.twentyFour}",
  "{d.twentyFive}",
  "{d.twentySix}",
  "{d.twentySeven}",
  "{d.twentyEight}",
  "{d.twentyNine}",
  "{d.thirty}"
];
LunarUtil2.YUE_XIANG = [
  "",
  "{yx.shuo}",
  "{yx.jiShuo}",
  "{yx.eMeiXin}",
  "{yx.eMeiXin}",
  "{yx.eMei}",
  "{yx.xi}",
  "{yx.shangXian}",
  "{yx.shangXian}",
  "{yx.jiuYe}",
  "{yx.night}",
  "{yx.night}",
  "{yx.night}",
  "{yx.jianYingTu}",
  "{yx.xiaoWang}",
  "{yx.wang}",
  "{yx.jiWang}",
  "{yx.liDai}",
  "{yx.juDai}",
  "{yx.qinDai}",
  "{yx.gengDai}",
  "{yx.jianKuiTu}",
  "{yx.xiaXian}",
  "{yx.xiaXian}",
  "{yx.youMing}",
  "{yx.youMing}",
  "{yx.eMeiCan}",
  "{yx.eMeiCan}",
  "{yx.can}",
  "{yx.xiao}",
  "{yx.hui}"
];
LunarUtil2.XIU = {
  "{dz.shen}1": "{xx.bi}",
  "{dz.shen}2": "{xx.yi}",
  "{dz.shen}3": "{xx.ji}",
  "{dz.shen}4": "{xx.kui}",
  "{dz.shen}5": "{xx.gui}",
  "{dz.shen}6": "{xx.di}",
  "{dz.shen}0": "{xx.xu}",
  "{dz.zi}1": "{xx.bi}",
  "{dz.zi}2": "{xx.yi}",
  "{dz.zi}3": "{xx.ji}",
  "{dz.zi}4": "{xx.kui}",
  "{dz.zi}5": "{xx.gui}",
  "{dz.zi}6": "{xx.di}",
  "{dz.zi}0": "{xx.xu}",
  "{dz.chen}1": "{xx.bi}",
  "{dz.chen}2": "{xx.yi}",
  "{dz.chen}3": "{xx.ji}",
  "{dz.chen}4": "{xx.kui}",
  "{dz.chen}5": "{xx.gui}",
  "{dz.chen}6": "{xx.di}",
  "{dz.chen}0": "{xx.xu}",
  "{dz.si}1": "{xx.wei}",
  "{dz.si}2": "{xx.zi}",
  "{dz.si}3": "{xx.zhen}",
  "{dz.si}4": "{xx.dou}",
  "{dz.si}5": "{xx.lou}",
  "{dz.si}6": "{xx.liu}",
  "{dz.si}0": "{xx.fang}",
  "{dz.you}1": "{xx.wei}",
  "{dz.you}2": "{xx.zi}",
  "{dz.you}3": "{xx.zhen}",
  "{dz.you}4": "{xx.dou}",
  "{dz.you}5": "{xx.lou}",
  "{dz.you}6": "{xx.liu}",
  "{dz.you}0": "{xx.fang}",
  "{dz.chou}1": "{xx.wei}",
  "{dz.chou}2": "{xx.zi}",
  "{dz.chou}3": "{xx.zhen}",
  "{dz.chou}4": "{xx.dou}",
  "{dz.chou}5": "{xx.lou}",
  "{dz.chou}6": "{xx.liu}",
  "{dz.chou}0": "{xx.fang}",
  "{dz.yin}1": "{xx.xin}",
  "{dz.yin}2": "{xx.shi}",
  "{dz.yin}3": "{xx.can}",
  "{dz.yin}4": "{xx.jiao}",
  "{dz.yin}5": "{xx.niu}",
  "{dz.yin}6": "{xx.vei}",
  "{dz.yin}0": "{xx.xing}",
  "{dz.wu}1": "{xx.xin}",
  "{dz.wu}2": "{xx.shi}",
  "{dz.wu}3": "{xx.can}",
  "{dz.wu}4": "{xx.jiao}",
  "{dz.wu}5": "{xx.niu}",
  "{dz.wu}6": "{xx.vei}",
  "{dz.wu}0": "{xx.xing}",
  "{dz.xu}1": "{xx.xin}",
  "{dz.xu}2": "{xx.shi}",
  "{dz.xu}3": "{xx.can}",
  "{dz.xu}4": "{xx.jiao}",
  "{dz.xu}5": "{xx.niu}",
  "{dz.xu}6": "{xx.vei}",
  "{dz.xu}0": "{xx.xing}",
  "{dz.hai}1": "{xx.zhang}",
  "{dz.hai}2": "{xx.tail}",
  "{dz.hai}3": "{xx.qiang}",
  "{dz.hai}4": "{xx.jing}",
  "{dz.hai}5": "{xx.kang}",
  "{dz.hai}6": "{xx.nv}",
  "{dz.hai}0": "{xx.mao}",
  "{dz.mao}1": "{xx.zhang}",
  "{dz.mao}2": "{xx.tail}",
  "{dz.mao}3": "{xx.qiang}",
  "{dz.mao}4": "{xx.jing}",
  "{dz.mao}5": "{xx.kang}",
  "{dz.mao}6": "{xx.nv}",
  "{dz.mao}0": "{xx.mao}",
  "{dz.wei}1": "{xx.zhang}",
  "{dz.wei}2": "{xx.tail}",
  "{dz.wei}3": "{xx.qiang}",
  "{dz.wei}4": "{xx.jing}",
  "{dz.wei}5": "{xx.kang}",
  "{dz.wei}6": "{xx.nv}",
  "{dz.wei}0": "{xx.mao}"
};
LunarUtil2.XIU_LUCK = {
  "{xx.jiao}": "{s.goodLuck}",
  "{xx.kang}": "{s.badLuck}",
  "{xx.di}": "{s.badLuck}",
  "{xx.fang}": "{s.goodLuck}",
  "{xx.xin}": "{s.badLuck}",
  "{xx.tail}": "{s.goodLuck}",
  "{xx.ji}": "{s.goodLuck}",
  "{xx.dou}": "{s.goodLuck}",
  "{xx.niu}": "{s.badLuck}",
  "{xx.nv}": "{s.badLuck}",
  "{xx.xu}": "{s.badLuck}",
  "{xx.wei}": "{s.badLuck}",
  "{xx.shi}": "{s.goodLuck}",
  "{xx.qiang}": "{s.goodLuck}",
  "{xx.kui}": "{s.badLuck}",
  "{xx.lou}": "{s.goodLuck}",
  "{xx.vei}": "{s.goodLuck}",
  "{xx.mao}": "{s.badLuck}",
  "{xx.bi}": "{s.goodLuck}",
  "{xx.zi}": "{s.badLuck}",
  "{xx.can}": "{s.goodLuck}",
  "{xx.jing}": "{s.goodLuck}",
  "{xx.gui}": "{s.badLuck}",
  "{xx.liu}": "{s.badLuck}",
  "{xx.xing}": "{s.badLuck}",
  "{xx.zhang}": "{s.goodLuck}",
  "{xx.yi}": "{s.badLuck}",
  "{xx.zhen}": "{s.goodLuck}"
};
LunarUtil2.XIU_SONG = {
  "{xx.jiao}": "角星造作主荣昌，外进田财及女郎，嫁娶婚姻出贵子，文人及第见君王，惟有埋葬不可用，三年之后主瘟疫，起工修筑坟基地，堂前立见主人凶。",
  "{xx.kang}": "亢星造作长房当，十日之中主有殃，田地消磨官失职，接运定是虎狼伤，嫁娶婚姻用此日，儿孙新妇守空房，埋葬若还用此日，当时害祸主重伤。",
  "{xx.di}": "氐星造作主灾凶，费尽田园仓库空，埋葬不可用此日，悬绳吊颈祸重重，若是婚姻离别散，夜招浪子入房中，行船必定遭沉没，更生聋哑子孙穷。",
  "{xx.fang}": "房星造作田园进，钱财牛马遍山岗，更招外处田庄宅，荣华富贵福禄康，埋葬若然用此日，高官进职拜君王，嫁娶嫦娥至月殿，三年抱子至朝堂。",
  "{xx.xin}": "心星造作大为凶，更遭刑讼狱囚中，忤逆官非宅产退，埋葬卒暴死相从，婚姻若是用此日，子死儿亡泪满胸，三年之内连遭祸，事事教君没始终。",
  "{xx.tail}": "尾星造作主天恩，富贵荣华福禄增，招财进宝兴家宅，和合婚姻贵子孙，埋葬若能依此日，男清女正子孙兴，开门放水招田宅，代代公侯远播名。",
  "{xx.ji}": "箕星造作主高强，岁岁年年大吉昌，埋葬修坟大吉利，田蚕牛马遍山岗，开门放水招田宅，箧满金银谷满仓，福荫高官加禄位，六亲丰禄乐安康。",
  "{xx.dou}": "斗星造作主招财，文武官员位鼎台，田宅家财千万进，坟堂修筑贵富来，开门放水招牛马，旺蚕男女主和谐，遇此吉宿来照护，时支福庆永无灾。",
  "{xx.niu}": "牛星造作主灾危，九横三灾不可推，家宅不安人口退，田蚕不利主人衰，嫁娶婚姻皆自损，金银财谷渐无之，若是开门并放水，牛猪羊马亦伤悲。",
  "{xx.nv}": "女星造作损婆娘，兄弟相嫌似虎狼，埋葬生灾逢鬼怪，颠邪疾病主瘟惶，为事遭官财失散，泻利留连不可当，开门放水用此日，全家财散主离乡。",
  "{xx.xu}": "虚星造作主灾殃，男女孤眠不一双，内乱风声无礼节，儿孙媳妇伴人床，开门放水遭灾祸，虎咬蛇伤又卒亡，三三五五连年病，家破人亡不可当。",
  "{xx.wei}": "危星不可造高楼，自遭刑吊见血光，三年孩子遭水厄，后生出外永不还，埋葬若还逢此日，周年百日取高堂，三年两载一悲伤，开门放水到官堂。",
  "{xx.shi}": "室星修造进田牛，儿孙代代近王侯，家贵荣华天上至，寿如彭祖八千秋，开门放水招财帛，和合婚姻生贵儿，埋葬若能依此日，门庭兴旺福无休。",
  "{xx.qiang}": "壁星造作主增财，丝蚕大熟福滔天，奴婢自来人口进，开门放水出英贤，埋葬招财官品进，家中诸事乐陶然，婚姻吉利主贵子，早播名誉著祖鞭。",
  "{xx.kui}": "奎星造作得祯祥，家内荣和大吉昌，若是埋葬阴卒死，当年定主两三伤，看看军令刑伤到，重重官事主瘟惶，开门放水遭灾祸，三年两次损儿郎。",
  "{xx.lou}": "娄星修造起门庭，财旺家和事事兴，外进钱财百日进，一家兄弟播高名，婚姻进益生贵子，玉帛金银箱满盈，放水开门皆吉利，男荣女贵寿康宁。",
  "{xx.vei}": "胃星造作事如何，家贵荣华喜气多，埋葬贵临官禄位，夫妇齐眉永保康，婚姻遇此家富贵，三灾九祸不逢他，从此门前多吉庆，儿孙代代拜金阶。",
  "{xx.mao}": "昴星造作进田牛，埋葬官灾不得休，重丧二日三人死，尽卖田园不记增，开门放水招灾祸，三岁孩儿白了头，婚姻不可逢此日，死别生离是可愁。",
  "{xx.bi}": "毕星造作主光前，买得田园有余钱，埋葬此日添官职，田蚕大熟永丰年，开门放水多吉庆，合家人口得安然，婚姻若得逢此日，生得孩儿福寿全。",
  "{xx.zi}": "觜星造作有徒刑，三年必定主伶丁，埋葬卒死多因此，取定寅年使杀人，三丧不止皆由此，一人药毒二人身，家门田地皆退败，仓库金银化作尘。",
  "{xx.can}": "参星造作旺人家，文星照耀大光华，只因造作田财旺，埋葬招疾哭黄沙，开门放水加官职，房房子孙见田加，婚姻许遁遭刑克，男女朝开幕落花。",
  "{xx.jing}": "井星造作旺蚕田，金榜题名第一光，埋葬须防惊卒死，狂颠风疾入黄泉，开门放水招财帛，牛马猪羊旺莫言，贵人田塘来入宅，儿孙兴旺有余钱。",
  "{xx.gui}": "鬼星起造卒人亡，堂前不见主人郎，埋葬此日官禄至，儿孙代代近君王，开门放水须伤死，嫁娶夫妻不久长，修土筑墙伤产女，手扶双女泪汪汪。",
  "{xx.liu}": "柳星造作主遭官，昼夜偷闭不暂安，埋葬瘟惶多疾病，田园退尽守冬寒，开门放水遭聋瞎，腰驼背曲似弓弯，更有棒刑宜谨慎，妇人随客走盘桓。",
  "{xx.xing}": "星宿日好造新房，进职加官近帝王，不可埋葬并放水，凶星临位女人亡，生离死别无心恋，要自归休别嫁郎，孔子九曲殊难度，放水开门天命伤。",
  "{xx.zhang}": "张星日好造龙轩，年年并见进庄田，埋葬不久升官职，代代为官近帝前，开门放水招财帛，婚姻和合福绵绵，田蚕人满仓库满，百般顺意自安然。",
  "{xx.yi}": "翼星不利架高堂，三年二载见瘟惶，埋葬若还逢此日，子孙必定走他乡，婚姻此日不宜利，归家定是不相当，开门放水家须破，少女恋花贪外郎。",
  "{xx.zhen}": "轸星临水造龙宫，代代为官受皇封，富贵荣华增寿禄，库满仓盈自昌隆，埋葬文昌来照助，宅舍安宁不见凶，更有为官沾帝宠，婚姻龙子入龙宫。"
};
LunarUtil2.ZHENG = {
  "{xx.jiao}": "{wx.mu}",
  "{xx.jing}": "{wx.mu}",
  "{xx.kui}": "{wx.mu}",
  "{xx.dou}": "{wx.mu}",
  "{xx.kang}": "{wx.jin}",
  "{xx.gui}": "{wx.jin}",
  "{xx.lou}": "{wx.jin}",
  "{xx.niu}": "{wx.jin}",
  "{xx.di}": "{wx.tu}",
  "{xx.liu}": "{wx.tu}",
  "{xx.vei}": "{wx.tu}",
  "{xx.nv}": "{wx.tu}",
  "{xx.fang}": "{wx.ri}",
  "{xx.xing}": "{wx.ri}",
  "{xx.mao}": "{wx.ri}",
  "{xx.xu}": "{wx.ri}",
  "{xx.xin}": "{wx.yue}",
  "{xx.zhang}": "{wx.yue}",
  "{xx.bi}": "{wx.yue}",
  "{xx.wei}": "{wx.yue}",
  "{xx.tail}": "{wx.huo}",
  "{xx.yi}": "{wx.huo}",
  "{xx.zi}": "{wx.huo}",
  "{xx.shi}": "{wx.huo}",
  "{xx.ji}": "{wx.shui}",
  "{xx.zhen}": "{wx.shui}",
  "{xx.can}": "{wx.shui}",
  "{xx.qiang}": "{wx.shui}"
};
LunarUtil2.ANIMAL = {
  "{xx.jiao}": "{dw.jiao}",
  "{xx.dou}": "{dw.xie}",
  "{xx.kui}": "{dw.lang}",
  "{xx.jing}": "{dw.han}",
  "{xx.kang}": "{dw.long}",
  "{xx.niu}": "{dw.niu}",
  "{xx.lou}": "{dw.gou}",
  "{xx.gui}": "{dw.yang}",
  "{xx.nv}": "{dw.fu}",
  "{xx.di}": "{dw.he}",
  "{xx.vei}": "{dw.zhi}",
  "{xx.liu}": "{dw.zhang}",
  "{xx.fang}": "{dw.tu}",
  "{xx.xu}": "{dw.shu}",
  "{xx.mao}": "{dw.ji}",
  "{xx.xing}": "{dw.ma}",
  "{xx.xin}": "{dw.huLi}",
  "{xx.wei}": "{dw.yan}",
  "{xx.bi}": "{dw.wu}",
  "{xx.zhang}": "{dw.lu}",
  "{xx.tail}": "{dw.hu}",
  "{xx.shi}": "{dw.zhu}",
  "{xx.zi}": "{dw.hou}",
  "{xx.yi}": "{dw.she}",
  "{xx.ji}": "{dw.bao}",
  "{xx.qiang}": "{dw.xu}",
  "{xx.can}": "{dw.yuan}",
  "{xx.zhen}": "{dw.yin}"
};
LunarUtil2.GONG = {
  "{xx.jiao}": "{ps.dong}",
  "{xx.jing}": "{ps.nan}",
  "{xx.kui}": "{ps.xi}",
  "{xx.dou}": "{ps.bei}",
  "{xx.kang}": "{ps.dong}",
  "{xx.gui}": "{ps.nan}",
  "{xx.lou}": "{ps.xi}",
  "{xx.niu}": "{ps.bei}",
  "{xx.di}": "{ps.dong}",
  "{xx.liu}": "{ps.nan}",
  "{xx.vei}": "{ps.xi}",
  "{xx.nv}": "{ps.bei}",
  "{xx.fang}": "{ps.dong}",
  "{xx.xing}": "{ps.nan}",
  "{xx.mao}": "{ps.xi}",
  "{xx.xu}": "{ps.bei}",
  "{xx.xin}": "{ps.dong}",
  "{xx.zhang}": "{ps.nan}",
  "{xx.bi}": "{ps.xi}",
  "{xx.wei}": "{ps.bei}",
  "{xx.tail}": "{ps.dong}",
  "{xx.yi}": "{ps.nan}",
  "{xx.zi}": "{ps.xi}",
  "{xx.shi}": "{ps.bei}",
  "{xx.ji}": "{ps.dong}",
  "{xx.zhen}": "{ps.nan}",
  "{xx.can}": "{ps.xi}",
  "{xx.qiang}": "{ps.bei}"
};
LunarUtil2.SHOU = {
  "{ps.dong}": "{sn.qingLong}",
  "{ps.nan}": "{sn.zhuQue}",
  "{ps.xi}": "{sn.baiHu}",
  "{ps.bei}": "{sn.xuanWu}"
};
LunarUtil2.FESTIVAL = {
  "1-1": "{jr.chunJie}",
  "1-15": "{jr.yuanXiao}",
  "2-2": "{jr.longTou}",
  "5-5": "{jr.duanWu}",
  "7-7": "{jr.qiXi}",
  "8-15": "{jr.zhongQiu}",
  "9-9": "{jr.chongYang}",
  "12-8": "{jr.laBa}"
};
LunarUtil2.OTHER_FESTIVAL = {
  "1-4": ["接神日"],
  "1-5": ["隔开日"],
  "1-7": ["人日"],
  "1-8": ["谷日", "顺星节"],
  "1-9": ["天日"],
  "1-10": ["地日"],
  "1-20": ["天穿节"],
  "1-25": ["填仓节"],
  "1-30": ["正月晦"],
  "2-1": ["中和节"],
  "2-2": ["社日节"],
  "3-3": ["上巳节"],
  "5-20": ["分龙节"],
  "5-25": ["会龙节"],
  "6-6": ["天贶节"],
  "6-24": ["观莲节"],
  "6-25": ["五谷母节"],
  "7-15": ["中元节"],
  "7-22": ["财神节"],
  "7-29": ["地藏节"],
  "8-1": ["天灸日"],
  "10-1": ["寒衣节"],
  "10-10": ["十成节"],
  "10-15": ["下元节"],
  "12-7": ["驱傩日"],
  "12-16": ["尾牙"],
  "12-24": ["祭灶日"]
};
LunarUtil2.CHONG = ["{dz.wu}", "{dz.wei}", "{dz.shen}", "{dz.you}", "{dz.xu}", "{dz.hai}", "{dz.zi}", "{dz.chou}", "{dz.yin}", "{dz.mao}", "{dz.chen}", "{dz.si}"];
LunarUtil2.CHONG_GAN = ["{tg.wu}", "{tg.ji}", "{tg.geng}", "{tg.xin}", "{tg.ren}", "{tg.gui}", "{tg.jia}", "{tg.yi}", "{tg.bing}", "{tg.ding}"];
LunarUtil2.CHONG_GAN_TIE = ["{tg.ji}", "{tg.wu}", "{tg.xin}", "{tg.geng}", "{tg.gui}", "{tg.ren}", "{tg.yi}", "{tg.jia}", "{tg.ding}", "{tg.bing}"];
LunarUtil2.CHONG_GAN_4 = ["{tg.geng}", "{tg.xin}", "{tg.ren}", "{tg.gui}", "", "", "{tg.jia}", "{tg.yi}", "{tg.bing}", "{tg.ding}"];
LunarUtil2.HE_GAN_5 = ["{tg.ji}", "{tg.geng}", "{tg.xin}", "{tg.ren}", "{tg.gui}", "{tg.jia}", "{tg.yi}", "{tg.bing}", "{tg.ding}", "{tg.wu}"];
LunarUtil2.HE_ZHI_6 = ["{dz.chou}", "{dz.zi}", "{dz.hai}", "{dz.xu}", "{dz.you}", "{dz.shen}", "{dz.wei}", "{dz.wu}", "{dz.si}", "{dz.chen}", "{dz.mao}", "{dz.yin}"];
LunarUtil2.SHA = {
  "{dz.zi}": "{ps.nan}",
  "{dz.chou}": "{ps.dong}",
  "{dz.yin}": "{ps.bei}",
  "{dz.mao}": "{ps.xi}",
  "{dz.chen}": "{ps.nan}",
  "{dz.si}": "{ps.dong}",
  "{dz.wu}": "{ps.bei}",
  "{dz.wei}": "{ps.xi}",
  "{dz.shen}": "{ps.nan}",
  "{dz.you}": "{ps.dong}",
  "{dz.xu}": "{ps.bei}",
  "{dz.hai}": "{ps.xi}"
};
LunarUtil2.POSITION_DESC = {
  "{bg.kan}": "{ps.zhengBei}",
  "{bg.gen}": "{ps.dongBei}",
  "{bg.zhen}": "{ps.zhengDong}",
  "{bg.xun}": "{ps.dongNan}",
  "{bg.li}": "{ps.zhengNan}",
  "{bg.kun}": "{ps.xiNan}",
  "{bg.dui}": "{ps.zhengXi}",
  "{bg.qian}": "{ps.xiBei}",
  "{ps.center}": "{ps.zhong}"
};
LunarUtil2.NAYIN = {
  "{jz.jiaZi}": "{ny.haiZhong}{wx.jin}",
  "{jz.jiaWu}": "{ny.shaZhong}{wx.jin}",
  "{jz.bingYin}": "{ny.luZhong}{wx.huo}",
  "{jz.bingShen}": "{ny.shanXia}{wx.huo}",
  "{jz.wuChen}": "{ny.daLin}{wx.mu}",
  "{jz.wuXu}": "{ny.pingDi}{wx.mu}",
  "{jz.gengWu}": "{ny.luPang}{wx.tu}",
  "{jz.gengZi}": "{ny.biShang}{wx.tu}",
  "{jz.renShen}": "{ny.jianFeng}{wx.jin}",
  "{jz.renYin}": "{ny.jinBo}{wx.jin}",
  "{jz.jiaXu}": "{ny.shanTou}{wx.huo}",
  "{jz.jiaChen}": "{ny.fuDeng}{wx.huo}",
  "{jz.bingZi}": "{ny.jianXia}{wx.shui}",
  "{jz.bingWu}": "{ny.tianHe}{wx.shui}",
  "{jz.wuYin}": "{ny.chengTou}{wx.tu}",
  "{jz.wuShen}": "{ny.daYi}{wx.tu}",
  "{jz.gengChen}": "{ny.baiLa}{wx.jin}",
  "{jz.gengXu}": "{ny.chaiChuan}{wx.jin}",
  "{jz.renWu}": "{ny.yangLiu}{wx.mu}",
  "{jz.renZi}": "{ny.sangZhe}{wx.mu}",
  "{jz.jiaShen}": "{ny.quanZhong}{wx.shui}",
  "{jz.jiaYin}": "{ny.daXi}{wx.shui}",
  "{jz.bingXu}": "{ny.wuShang}{wx.tu}",
  "{jz.bingChen}": "{ny.shaZhong}{wx.tu}",
  "{jz.wuZi}": "{ny.piLi}{wx.huo}",
  "{jz.wuWu}": "{ny.tianShang}{wx.huo}",
  "{jz.gengYin}": "{ny.songBo}{wx.mu}",
  "{jz.gengShen}": "{ny.shiLiu}{wx.mu}",
  "{jz.renChen}": "{ny.changLiu}{wx.shui}",
  "{jz.renXu}": "{ny.daHai}{wx.shui}",
  "{jz.yiChou}": "{ny.haiZhong}{wx.jin}",
  "{jz.yiWei}": "{ny.shaZhong}{wx.jin}",
  "{jz.dingMao}": "{ny.luZhong}{wx.huo}",
  "{jz.dingYou}": "{ny.shanXia}{wx.huo}",
  "{jz.jiSi}": "{ny.daLin}{wx.mu}",
  "{jz.jiHai}": "{ny.pingDi}{wx.mu}",
  "{jz.xinWei}": "{ny.luPang}{wx.tu}",
  "{jz.xinChou}": "{ny.biShang}{wx.tu}",
  "{jz.guiYou}": "{ny.jianFeng}{wx.jin}",
  "{jz.guiMao}": "{ny.jinBo}{wx.jin}",
  "{jz.yiHai}": "{ny.shanTou}{wx.huo}",
  "{jz.yiSi}": "{ny.fuDeng}{wx.huo}",
  "{jz.dingChou}": "{ny.jianXia}{wx.shui}",
  "{jz.dingWei}": "{ny.tianHe}{wx.shui}",
  "{jz.jiMao}": "{ny.chengTou}{wx.tu}",
  "{jz.jiYou}": "{ny.daYi}{wx.tu}",
  "{jz.xinSi}": "{ny.baiLa}{wx.jin}",
  "{jz.xinHai}": "{ny.chaiChuan}{wx.jin}",
  "{jz.guiWei}": "{ny.yangLiu}{wx.mu}",
  "{jz.guiChou}": "{ny.sangZhe}{wx.mu}",
  "{jz.yiYou}": "{ny.quanZhong}{wx.shui}",
  "{jz.yiMao}": "{ny.daXi}{wx.shui}",
  "{jz.dingHai}": "{ny.wuShang}{wx.tu}",
  "{jz.dingSi}": "{ny.shaZhong}{wx.tu}",
  "{jz.jiChou}": "{ny.piLi}{wx.huo}",
  "{jz.jiWei}": "{ny.tianShang}{wx.huo}",
  "{jz.xinMao}": "{ny.songBo}{wx.mu}",
  "{jz.xinYou}": "{ny.shiLiu}{wx.mu}",
  "{jz.guiSi}": "{ny.changLiu}{wx.shui}",
  "{jz.guiHai}": "{ny.daHai}{wx.shui}"
};
LunarUtil2.WU_XING_GAN = {
  "{tg.jia}": "{wx.mu}",
  "{tg.yi}": "{wx.mu}",
  "{tg.bing}": "{wx.huo}",
  "{tg.ding}": "{wx.huo}",
  "{tg.wu}": "{wx.tu}",
  "{tg.ji}": "{wx.tu}",
  "{tg.geng}": "{wx.jin}",
  "{tg.xin}": "{wx.jin}",
  "{tg.ren}": "{wx.shui}",
  "{tg.gui}": "{wx.shui}"
};
LunarUtil2.WU_XING_ZHI = {
  "{dz.yin}": "{wx.mu}",
  "{dz.mao}": "{wx.mu}",
  "{dz.si}": "{wx.huo}",
  "{dz.wu}": "{wx.huo}",
  "{dz.chen}": "{wx.tu}",
  "{dz.chou}": "{wx.tu}",
  "{dz.xu}": "{wx.tu}",
  "{dz.wei}": "{wx.tu}",
  "{dz.shen}": "{wx.jin}",
  "{dz.you}": "{wx.jin}",
  "{dz.hai}": "{wx.shui}",
  "{dz.zi}": "{wx.shui}"
};
LunarUtil2.SHI_SHEN = {
  "{tg.jia}{tg.jia}": "{ss.biJian}",
  "{tg.jia}{tg.yi}": "{ss.jieCai}",
  "{tg.jia}{tg.bing}": "{ss.shiShen}",
  "{tg.jia}{tg.ding}": "{ss.shangGuan}",
  "{tg.jia}{tg.wu}": "{ss.pianCai}",
  "{tg.jia}{tg.ji}": "{ss.zhengCai}",
  "{tg.jia}{tg.geng}": "{ss.qiSha}",
  "{tg.jia}{tg.xin}": "{ss.zhengGuan}",
  "{tg.jia}{tg.ren}": "{ss.pianYin}",
  "{tg.jia}{tg.gui}": "{ss.zhengYin}",
  "{tg.yi}{tg.yi}": "{ss.biJian}",
  "{tg.yi}{tg.jia}": "{ss.jieCai}",
  "{tg.yi}{tg.ding}": "{ss.shiShen}",
  "{tg.yi}{tg.bing}": "{ss.shangGuan}",
  "{tg.yi}{tg.ji}": "{ss.pianCai}",
  "{tg.yi}{tg.wu}": "{ss.zhengCai}",
  "{tg.yi}{tg.xin}": "{ss.qiSha}",
  "{tg.yi}{tg.geng}": "{ss.zhengGuan}",
  "{tg.yi}{tg.gui}": "{ss.pianYin}",
  "{tg.yi}{tg.ren}": "{ss.zhengYin}",
  "{tg.bing}{tg.bing}": "{ss.biJian}",
  "{tg.bing}{tg.ding}": "{ss.jieCai}",
  "{tg.bing}{tg.wu}": "{ss.shiShen}",
  "{tg.bing}{tg.ji}": "{ss.shangGuan}",
  "{tg.bing}{tg.geng}": "{ss.pianCai}",
  "{tg.bing}{tg.xin}": "{ss.zhengCai}",
  "{tg.bing}{tg.ren}": "{ss.qiSha}",
  "{tg.bing}{tg.gui}": "{ss.zhengGuan}",
  "{tg.bing}{tg.jia}": "{ss.pianYin}",
  "{tg.bing}{tg.yi}": "{ss.zhengYin}",
  "{tg.ding}{tg.ding}": "{ss.biJian}",
  "{tg.ding}{tg.bing}": "{ss.jieCai}",
  "{tg.ding}{tg.ji}": "{ss.shiShen}",
  "{tg.ding}{tg.wu}": "{ss.shangGuan}",
  "{tg.ding}{tg.xin}": "{ss.pianCai}",
  "{tg.ding}{tg.geng}": "{ss.zhengCai}",
  "{tg.ding}{tg.gui}": "{ss.qiSha}",
  "{tg.ding}{tg.ren}": "{ss.zhengGuan}",
  "{tg.ding}{tg.yi}": "{ss.pianYin}",
  "{tg.ding}{tg.jia}": "{ss.zhengYin}",
  "{tg.wu}{tg.wu}": "{ss.biJian}",
  "{tg.wu}{tg.ji}": "{ss.jieCai}",
  "{tg.wu}{tg.geng}": "{ss.shiShen}",
  "{tg.wu}{tg.xin}": "{ss.shangGuan}",
  "{tg.wu}{tg.ren}": "{ss.pianCai}",
  "{tg.wu}{tg.gui}": "{ss.zhengCai}",
  "{tg.wu}{tg.jia}": "{ss.qiSha}",
  "{tg.wu}{tg.yi}": "{ss.zhengGuan}",
  "{tg.wu}{tg.bing}": "{ss.pianYin}",
  "{tg.wu}{tg.ding}": "{ss.zhengYin}",
  "{tg.ji}{tg.ji}": "{ss.biJian}",
  "{tg.ji}{tg.wu}": "{ss.jieCai}",
  "{tg.ji}{tg.xin}": "{ss.shiShen}",
  "{tg.ji}{tg.geng}": "{ss.shangGuan}",
  "{tg.ji}{tg.gui}": "{ss.pianCai}",
  "{tg.ji}{tg.ren}": "{ss.zhengCai}",
  "{tg.ji}{tg.yi}": "{ss.qiSha}",
  "{tg.ji}{tg.jia}": "{ss.zhengGuan}",
  "{tg.ji}{tg.ding}": "{ss.pianYin}",
  "{tg.ji}{tg.bing}": "{ss.zhengYin}",
  "{tg.geng}{tg.geng}": "{ss.biJian}",
  "{tg.geng}{tg.xin}": "{ss.jieCai}",
  "{tg.geng}{tg.ren}": "{ss.shiShen}",
  "{tg.geng}{tg.gui}": "{ss.shangGuan}",
  "{tg.geng}{tg.jia}": "{ss.pianCai}",
  "{tg.geng}{tg.yi}": "{ss.zhengCai}",
  "{tg.geng}{tg.bing}": "{ss.qiSha}",
  "{tg.geng}{tg.ding}": "{ss.zhengGuan}",
  "{tg.geng}{tg.wu}": "{ss.pianYin}",
  "{tg.geng}{tg.ji}": "{ss.zhengYin}",
  "{tg.xin}{tg.xin}": "{ss.biJian}",
  "{tg.xin}{tg.geng}": "{ss.jieCai}",
  "{tg.xin}{tg.gui}": "{ss.shiShen}",
  "{tg.xin}{tg.ren}": "{ss.shangGuan}",
  "{tg.xin}{tg.yi}": "{ss.pianCai}",
  "{tg.xin}{tg.jia}": "{ss.zhengCai}",
  "{tg.xin}{tg.ding}": "{ss.qiSha}",
  "{tg.xin}{tg.bing}": "{ss.zhengGuan}",
  "{tg.xin}{tg.ji}": "{ss.pianYin}",
  "{tg.xin}{tg.wu}": "{ss.zhengYin}",
  "{tg.ren}{tg.ren}": "{ss.biJian}",
  "{tg.ren}{tg.gui}": "{ss.jieCai}",
  "{tg.ren}{tg.jia}": "{ss.shiShen}",
  "{tg.ren}{tg.yi}": "{ss.shangGuan}",
  "{tg.ren}{tg.bing}": "{ss.pianCai}",
  "{tg.ren}{tg.ding}": "{ss.zhengCai}",
  "{tg.ren}{tg.wu}": "{ss.qiSha}",
  "{tg.ren}{tg.ji}": "{ss.zhengGuan}",
  "{tg.ren}{tg.geng}": "{ss.pianYin}",
  "{tg.ren}{tg.xin}": "{ss.zhengYin}",
  "{tg.gui}{tg.gui}": "{ss.biJian}",
  "{tg.gui}{tg.ren}": "{ss.jieCai}",
  "{tg.gui}{tg.yi}": "{ss.shiShen}",
  "{tg.gui}{tg.jia}": "{ss.shangGuan}",
  "{tg.gui}{tg.ding}": "{ss.pianCai}",
  "{tg.gui}{tg.bing}": "{ss.zhengCai}",
  "{tg.gui}{tg.ji}": "{ss.qiSha}",
  "{tg.gui}{tg.wu}": "{ss.zhengGuan}",
  "{tg.gui}{tg.xin}": "{ss.pianYin}",
  "{tg.gui}{tg.geng}": "{ss.zhengYin}"
};
LunarUtil2.ZHI_HIDE_GAN = {
  "{dz.zi}": ["{tg.gui}"],
  "{dz.chou}": ["{tg.ji}", "{tg.gui}", "{tg.xin}"],
  "{dz.yin}": ["{tg.jia}", "{tg.bing}", "{tg.wu}"],
  "{dz.mao}": ["{tg.yi}"],
  "{dz.chen}": ["{tg.wu}", "{tg.yi}", "{tg.gui}"],
  "{dz.si}": ["{tg.bing}", "{tg.geng}", "{tg.wu}"],
  "{dz.wu}": ["{tg.ding}", "{tg.ji}"],
  "{dz.wei}": ["{tg.ji}", "{tg.ding}", "{tg.yi}"],
  "{dz.shen}": ["{tg.geng}", "{tg.ren}", "{tg.wu}"],
  "{dz.you}": ["{tg.xin}"],
  "{dz.xu}": ["{tg.wu}", "{tg.xin}", "{tg.ding}"],
  "{dz.hai}": ["{tg.ren}", "{tg.jia}"]
};
LunarUtil2.YI_JI = [
  "{yj.jiSi}",
  "{yj.qiFu}",
  "{yj.qiuSi}",
  "{yj.kaiGuang}",
  "{yj.suHui}",
  "{yj.qiJiao}",
  "{yj.zhaiJiao}",
  "{yj.muYu}",
  "{yj.chouShen}",
  "{yj.zaoMiao}",
  "{yj.siZhao}",
  "{yj.fenXiang}",
  "{yj.xieTu}",
  "{yj.chuHuo}",
  "{yj.diaoKe}",
  "{yj.jiaQu}",
  "{yj.DingHun}",
  "{yj.naCai}",
  "{yj.wenMing}",
  "{yj.naXu}",
  "{yj.guiNing}",
  "{yj.anChuang}",
  "{yj.heZhang}",
  "{yj.guanJi}",
  "{yj.dingMeng}",
  "{yj.jinRenKou}",
  "{yj.caiYi}",
  "{yj.wanMian}",
  "{yj.kaiRong}",
  "{yj.xiuFen}",
  "{yj.qiZuan}",
  "{yj.poTu}",
  "{yj.anZang}",
  "{yj.liBei}",
  "{yj.chengFu}",
  "{yj.chuFu}",
  "{yj.kaiShengFen}",
  "{yj.heShouMu}",
  "{yj.ruLian}",
  "{yj.yiJiu}",
  "{yj.puDu}",
  "{yj.ruZhai}",
  "{yj.anXiang}",
  "{yj.anMen}",
  "{yj.xiuZao}",
  "{yj.qiJi}",
  "{yj.dongTu}",
  "{yj.shangLiang}",
  "{yj.shuZhu}",
  "{yj.kaiJing}",
  "{yj.zuoBei}",
  "{yj.chaiXie}",
  "{yj.poWu}",
  "{yj.huaiYuan}",
  "{yj.buYuan}",
  "{yj.faMuZuoLiang}",
  "{yj.zuoZhao}",
  "{yj.jieChu}",
  "{yj.kaiZhuYan}",
  "{yj.chuanPing}",
  "{yj.gaiWuHeJi}",
  "{yj.kaiCe}",
  "{yj.zaoCang}",
  "{yj.saiXue}",
  "{yj.pingZhi}",
  "{yj.zaoQiao}",
  "{yj.zuoCe}",
  "{yj.zhuDi}",
  "{yj.kaiChi}",
  "{yj.faMu}",
  "{yj.kaiQu}",
  "{yj.jueJing}",
  "{yj.saoShe}",
  "{yj.fangShui}",
  "{yj.zaoWu}",
  "{yj.heJi}",
  "{yj.zaoChuChou}",
  "{yj.xiuMen}",
  "{yj.dingSang}",
  "{yj.zuoLiang}",
  "{yj.xiuShi}",
  "{yj.jiaMa}",
  "{yj.kaiShi}",
  "{yj.guaBian}",
  "{yj.naChai}",
  "{yj.qiuCai}",
  "{yj.kaiCang}",
  "{yj.maiChe}",
  "{yj.zhiChan}",
  "{yj.guYong}",
  "{yj.chuHuoCai}",
  "{yj.anJiXie}",
  "{yj.zaoCheQi}",
  "{yj.jingLuo}",
  "{yj.yunNiang}",
  "{yj.zuoRan}",
  "{yj.guZhu}",
  "{yj.zaoChuan}",
  "{yj.geMi}",
  "{yj.zaiZhong}",
  "{yj.quYu}",
  "{yj.jieWang}",
  "{yj.muYang}",
  "{yj.anDuiWei}",
  "{yj.xiYi}",
  "{yj.ruXue}",
  "{yj.liFa}",
  "{yj.tanBing}",
  "{yj.jianGui}",
  "{yj.chengChuan}",
  "{yj.duShui}",
  "{yj.zhenJiu}",
  "{yj.chuXing}",
  "{yj.yiXi}",
  "{yj.fenJu}",
  "{yj.TiTou}",
  "{yj.zhengShou}",
  "{yj.naChu}",
  "{yj.buZhuo}",
  "{yj.tianLie}",
  "{yj.jiaoNiuMa}",
  "{yj.huiQinYou}",
  "{yj.fuRen}",
  "{yj.qiuYi}",
  "{yj.zhiBing}",
  "{yj.ciSong}",
  "{yj.qiJiDongTu}",
  "{yj.poWuHuaiYuan}",
  "{yj.gaiWu}",
  "{yj.zaoCangKu}",
  "{yj.liQuanJiaoYi}",
  "{yj.jiaoYi}",
  "{yj.liQuan}",
  "{yj.anJi}",
  "{yj.huiYou}",
  "{yj.qiuYiLiaoBing}",
  "{yj.zhuShi}",
  "{yj.yuShi}",
  "{yj.xingSang}",
  "{yj.duanYi}",
  "{yj.guiXiu}",
  "{s.none}"
];
LunarUtil2.DAY_YI_JI = "30=192531010D:838454151A4C200C1E23221D212726,030F522E1F00=2430000C18:8319000776262322200C1E1D,06292C2E1F04=32020E1A26:7917155B0001025D,0F522E38201D=162E3A0A22:790F181113332C2E2D302F1554,7001203810=0E1A263202:79026A17657603,522E201F05=0D19250131:7911192C2E302F00030401060F1571292A75,707C20522F=0C18243000:4F2C2E2B383F443D433663,0F01478A20151D=0E1A320226:3840,0001202B892F=14202C3808:3807504089,8829=0E1A263202:383940,6370018A75202B454F6605=32020E1A26:38394089,0001202B22=16223A0A2E:384C,8A2020=2B3707131F:2C2E5B000739337C38802D44484C2425201F1E272621,5229701535=121E2A3606:2C2E2D2B156343364C,0F4729710D708A20036A1904=0D19250131:5040262789,0F7129033B=202C380814:5040000738,0F7D7C584F012063452B35=1A2632020E:50400089,8813=1A2632020E:69687011180F791966762627201E,0352292E8034=182430000C:291503000D332E53261F2075,0F5238584F450B=000C182430:297170192C2E2D2F2B3E363F4C,0F521563200103470B=131F2B3707:297115030102195283840D332C2E,0F1F5863201D8A02=222E3A0A16:261F1E20232289,52290058363F32=16222E3A0A:261F201E232289,8D39=0D19310125:262322271E201D21,52450F4F09=0D19253101:262322271E202189,1F4526=16222E3A0A:262322271F1E20,712906=0F1B273303:17262322274050,80387C6B2C=0915212D39:1707702C2E71291F20,0F52000106111D15=16222E3A0A:170007386A7448363F261F1E,030F79636F2026=030F1B2733:1784832C2E5B26201F,0F010D2913=182430000C:175447440D15838477656A49,2B2E1F8A202228=101C283404:70504C7889,8803=0D19250131:700F181126151E20001A7919,8D2F=0915212D39:705283845B0D2F71,0F202E4106=3606121E2A:70786289,06802E1F23=1824000C30:70076A363F,292017=202C380814:700718111A302F717566,0F2B2E2026=3B0B17232F:70545283842E71291A7933192A5D5A5040,090C384F45208A1D6B38=212D390915:7039170F45513A2C2E7129242526271F201D,00010352153A=15212D3909:703911170E2C2E2D2F4B15712952633D,092B8A2027=010D192531:702D155483840F63262720,53292F017D4F38442B2E1F4717=16222E3A0A:705C4C39171A4F0E7971295B5248,0F2E1F1D37=1A2632020E:2E260F27201F,523815292F1A22=0E1A260232:64262322271F2021,0F2F293822=2F3B0B1723:161A0F1526271F4C,586103473818=2430000C18:161A7889,292E1F0F386131=17232F3B0B:04795B3F651A5D,0F5201062016=14202C3808:04170F79195D1A637566363F76,01522E8A2039=132B37071F:0470170F191A134C8384662426232227201E,8D08=0D19253101:040370181123220F1326271E2021,29153B=0D19310125:040307177938494C,0F26207017=0E2632021A:0403010218111A17332C2E2D2B15713E6575,45382064291D=142C380820:04033918110F0D2C2E7129332D2B72528384547566,8D1C=1830000C24:040318111A17332C15290D200C7A,4745063835=0F2733031B:040318111A16175B795452848315302F6563395D,387029202E=14202C3808:04031975363F6366,0F5401202C5283842E2F1E=0E1A320226:0403080618111A16332E2F152A09537919702C5445490D75072B,8063203820=182430000C:04067033392C7161262322271E1D210C,8D2F=101C283404:3F4889,881C=2733030F1B:3F74397677658988,0F3847201D=293505111D:3F8B657789,0F2029702E7D35=111D293505:3F8B6589,1F200A=020E1A2632:3F656477,0F2B71292005=111D290535:3F6589,8810=0F1B273303:3F88,2B38200F1C=293505111D:0F83843D363F776424,15462F2C520329712A=0F1B273303:0F17795B54838458,52807C3811=121E2A3606:0F172C2E387129363F7566512D4E4461,01034752203A=172F3B0B23:0F171511793F76584C,0347200C1D20=2D39091521:0F175B3975660745514F2B4825201E211D,010352292E2E=0F1B273303:0F170070792C2E261F,040341232228=05111D2935:0F1700707129385C363F3D1F1E232226,80412B202F14=14202C3808:0F17000728705448757A,522E1F15562F05=30000C1824:0F17000102061979454F3A15477677,241F8A2021=2F3B0B1723:0F17000102060370392E52838453331F,452F2C266A79292B203810=0C18243000:0F170001020E032A70692C2E302F802D2B0D7129474C201F2322,5211183809615D34=1A2632020E:0F171170792F5B1566770001032C2B802D,29387C207134=14202C3808:0F0D33000103452E528384297115752620,63386F7014=15212D3909:0F7045332C2E71201F1D21,4701155229530327=101C283404:0F70161715232238838426271F20,7D035219=121E2A3606:0F705B0004037C5D15653F1F26,522B473809=131F2B0737:0F705215261E20,012E1F25=182430000C:0F707B7C00012F75,52201B=2531010D19:0F706A151E201D528384544466,47010C2E292F2C3820=14202C3808:0F707500261E20,382E1F05=3606121E2A:0F161A17452F0D33712C2E2B5443633F,150170208A0327=0E1A263202:0F150370002E0D3979528384532971331F1E20,477D0D=06121E2A36:0F5B8370000102060403161A494447,386A418A201A=17232F3B0B:0F03700D332C2E2971152F52838463,01004547380C26=101C283404:0F03700D33195284835329711563,01260038206B0E=131F2B3707:0F03706A4F0D332C528384532E29711563,4500750F=131F2B3707:0F0370010239332E2C19528384532971156375262720,8D18=17232F3B0B:0F0370390D332C192E2971637547202322,581528=0E1A263202:0F0302791566046F,29710D722A38528384202E4530=0E1A263202:0F030102392E15634447001F1E,293845200D707538=1E2A360612:0F0300017039712952542D2C302F80380D2A363F3349483E616320,1118150C1F2E20=33030F1B27:0F03000102700D29713963451F0C20,528338542F15806128=121E2A3606:0F030001027039452971150D332C2F6327,2052838403=2C38081420:0F030001022A0D3945297115528384637020,476A382E1F4426=010D192531:0F03390D332C1929711563261D2E2322,382000521118750C706B15=131F2B3707:0F033915666A52261E272048,382E2F6329712C0114=0D19253101:0F52838403700D332C29712E1F27201E2322,1545017505=131F2B3707:0F528400012E7129,092026=3707131F2B:0F528471295B795D2B155333565A446375661F201E272621,00016B0C4113=14202C3808:0F280001363F8B4326232220,2E1F47032F7D35=16222E3A0A:0F0211195465756679,2F384570202B6A10=15212D3909:0F0102700D332C2E2F0319528384531529716345261F2322,8D32=101C283404:0F0102037039330D5284832971152E1F0C,0026206B37=16222E3A0A:0F003854,20521D2106=020E1A2632:0F00175058,5D6B80382E16=1B2733030F:0F00701784831952712C2E1526271F,033806201F=2B3707131F:0F00701A17830E544C5C78,7129632E1F38208A452F16=15212D3909:0F00040370396A742E15444948,458A384F2021=16222E3A0A:0F005B261F20,2E2F1D=2531010D19:0F0003450D3329712C2E2F1575,528A63705A20587D7C12=17232F3B0B:0F00030D70332C2E3952838453542971156375,6B2019=1B2733030F:0F000301020D297115332E1F0C,165220262E=121E2A3606:0F00030102700D332E2C192971155383846375261F1E20,8D1F=33030F1B27:0F00030102700D19297115332C2B535448,2E45208A00=2632020E1A:0F00030102705283842E544779,2920454F754C3836=16222E3A0A:0F0052037029710D332C15,7545584F8A201D2121=121E2A3606:0F00074850,8A2036=0D25310119:0F00071A706A717677492923221E202726,80522E1F39=1E2A360612:0F006A385040740717,1F70631E=212D390915:0F006A1938271779,565A4575522F801F1E632B=121E2A3606:0F00010D0302703352838453297115632E,208A454F2B=0E1A263202:0F000170390D332E2971152F63751F1E20,52846A381F=14202C3808:0F000106387129,2E1F24=14202C3808:0F0001062E7129,522010=0814202C38:0F0001062871292E7C528384032C5C2A15767765,11185D8A206B08=131F2B0737:0F0001067C1F20,522900=202C380814:0F0001020D700339332C192A83842971152E1F0C20262322,065256386110=111D293505:0F000102700D332C2E297115383F631F20,0347562B=14202C3808:0F000102700D332C712E15261F201E,80036A61473831=0C18243000:0F000102700D335283845329711563,38048A7D45202A=14202C3808:0F000102702E15471F1E,294F2B452C2F268011=0D19253101:0F0001022E792D3E75663D19,472063703852292B39=222E3A0A16:0F0001022E154826271F1E203874362322,036312=0D19253101:0F000102032971152C2E19,4720637038522B15=111D293505:0F000102030D70332E3919528384532971152B2F201F0C,8D1B=232F3B0B17:0F000102030D7033528384534529711520,63475814=131F2B3707:0F000102030D332C2E195283845329716375261E2322,8D19=15212D3909:0F00010203700D332C2E1929711552838453637526202322,8D09=111D293505:0F00010203700D332E2F192971152B52838453631F20,8D33=1A2632020E:0F00010203700D332E2F1929711552838453261F201E2322,8D03=2E3A0A1622:0F0001020370332C2E2F1575261F,2971476A458352380C=111D293505:0F0001020370332E2F0D19297115637566302B2C3979,8D08=000C182430:0F000102037039297175261F1D21,454F2E1563410F=17232F3B0B:0F0001020370390D3319297115632E2C752620212322,8D07=3606121E2A:0F0001020370390D332C1929712E157563548384534C,20248A38=16222E3A0A:0F0001020370390D1952838453542971631F0C,152036=14202C3808:0F00010203703915632719792322,80262045297158750F=111D293505:0F00010203528384157033,752971206B452F2B262E05=3404101C28:0F00010206030D7129302F79802D7C2B5C4744,11701D2052843833=111D293505:0F00010206181139702E1F686F6A792D2C304E153375664923221D21,52296B0D800D=15212D3909:0F000102070D70332C2E19528384297115637526201E2322,8D05=2C38081420:0F0001021A175D2C19152E302F7183846379,8A20704F7545410A=131F2B3707:0F001A651707,565A58202E1F476320=121E36062A:0F11707B7C5271291E20,2E1F39=111D293505:0F11700001522E71291F20,2B07=131F2B0737:0F11700001397129,2E2002=111D293505:0F11707129,2E1F2002=131F37072B:0F1152702E2F71291F20,000103=131F37072B:0F1152702E2F71291F20,7A3A=111D293505:0F117B7C2C2E71291F20,520300=111D350529:0F110001702E2F71291F20,0621=101C280434:0F11000170717B,522E1F0A=06121E2A36:0F110001708471292E1F20,03388051561C=121E2A3606:0F1100017B7C702E7129,522B22=2D39091521:0F110039702C2E522F1574487B7C2D4E804B,098A204538612B=05111D2935:0F1118795B65170002195D,52382E8A201E=2531010D19:0F111829711500010370390D332E750C201F,4552832F382B8004=2A3606121E:0F1118175C000301027039450D29332C2E2F15631F,8A582020=31010D1925:0F1118032A0D545283841A802D2C2E2B71296366774744201F26232221,010900150C06=2C38081420:0F11180300706A2E1549466319,292F26806B382B20754506=2E3A0A1622:0F1118528384530001035C702971152B332C2E63201F1E23222621,6B75452D4F802E=111D293505:0F1118060300017B7C792E39767566261F20,7129805136=232F3B0B17:0F111800171A454F514E3A3871157765443D23221E262720,80612E1F1C=212D390915:0F11180003706A4F0D332C2E192971155363751F20262322,524746416128=3B0B17232F:0F111800037039450D2971332C632026,1F2E2B38528327=3B0B17232F:0F11180006032A0D70332E011954838471152C202322,58477D630C=0814202C38:0F1118000106287129705B032C2E302F802D4E2B201F,528458384108=380814202C:0F11180001027039302971542F7526201E,63472E151F583A=1E2A360612:0F1118000102030D70332C2E192971158384535426201E2322,471F1B=1F2B370713:0F1118000102030D70332C2E195283845329711563261F0C20,4745752522=3505111D29:0F1118000102030D70332E2C192971153953631F0C262720,5284612528=390915212D:0F111800010203700D332C2E192971152F4B49471F270C2322,52562B2029=390915212D:0F111800010203391929710D1552838453,2075708A456309410F=0A16222E3A:0F111800010206032A0D097170292D302F1575761320,521F47251D=1F2B370713:0F18000102111A1703154F2C2E382D2F807566,7163708A1F207D2A=05111D2935:0F111800017C5C2C2E7129,527015382021=2B3707131F:0F11185C0370332D152322528384636626271E,2F292C2E1F00010601=2430000C18:0F11185C0001092A0D7014692983847B7C2C2E302F802D2B,06454F208A2E=0D19253101:0F11181200171A7919547638,5215201D09=3A0A16222E:0F1A1716007015713F261F2720,5263587D2B470304=111D293505:0F1A0070153871291F20,7A7629=010D192531:0F181179005B712980152D4E2A0D533358,5270208A11=0814202C38:0F181138171A7975665B52845415,47701F8A2013=121E2A3606:0F181117795B5C007054292A0D690403332D2C2E66632B3D,8A454F3822=121E2A3606:0F1811705200012E71291F20,382A=16222E0A3A:0F1811705200012E71291F20,062B27=14202C0838:0F18117052000171291E20,2E1F27=16222E0A3A:0F18117000012E71291F20,527A06=111D290535:0F1811700001062E2F1F20,712912=14202C3808:0F181100062839707952542C2E302F03565A7566441F1E,0D29802B2029=1824300C00:0F181100012C2E7129,522025=121E2A0636:0F18110001261F20,03522E=0915212D39:0F18110001702C2E7129,6F454F098A2025=030F1B2733:0F18110001702C2E71291F0D2B152F2127,5283162014=16222E3A0A:0F18110001707B7C0D7129,52565A152B2034=17232F3B0B:0F1811000104037115454F7677657B7C392023222726210C,52092E1F27=3707131F2B:0F181100010603797B7C802D302F2B6743441F202322,2952477D2528=14202C0838:0F181100017B7C2E71291F20,036F33=0D19253101:0F18110001027939706954528384685D15565A75201E1D26,29032E11=182430000C:0F1811000102062A0D2C2D804B2B672E2F7129,70471F8A2030=17232F3B0B:0F5C707971292C2E0E032A0D6A804B2D8C2B3348634C,52110915462031=15212D3909:0F5C5B0001032A0D7052842C2E71291F20,1118517D462B=0F1B273303:0F5C111800015B712952841F20,756A251A=2733030F1B:1545332C2E2F84836375662620,0F0003700D71292B1C=0E1A320226:1516291211020056,06382007=000C182430:1551000403706A454F3A3D771F262322271E1D21,382B41522016=17232F3B0B:1500443626271F1E,29710F47380D19520337=182430000C:150001021745512E443D65262322,2B63387C18=192531010D:151A83842627202322,580F7003632E1F297C26=0E1A263202:15391A302F83845475662627201E,0F702E4629004708=3606121E2A:5B000102073911522C302F3A678C363F33490D482425200C1E2322,0F15382E1F6116=1E2A360612:5B71297000010611182A0D39792C2E332D4E80151F202621,52454F3804=2C38081420:5B11180001020328700D332C2E195283847115632F751F2720,290F476630=0C18243000:201E27262322,8902=3404101C28:2A0D11180F52848353037039156358332C2E,3820002628=010D192531:4089,030F565A61206B27=1824300C00:4089,8836=1C28340410:0370833F0F6A5215,010D582E1F202C2F2938=112935051D:03700F,79192C2E2D715275262322271F201D2136=112935051D:0370110F45510D3371290941614C522623222720,8D3B=152D390921:03047039171A533852443D363F,8D11=0F1B273303:030402111A16175B4F3A2B153E0079015D54528483696A51,7006200F05=0F1B270333:03041A174533302F56795B3E808339528454,700F292026=121E2A3606:037B7C2E2F261F20,0F14=1E2A360612:030270170F45513A2C71295283842A0D532D24252623222720,155A382E1F2F=1B2733030F:03027011170D332D2C2E2F716152838454,010F201F2C=121E2A3606:03027039450D332C2F2D2971528384636626202322,581535=212D390915:03020E0F18110D332C2E2D2F4971293E615244756653,8A202531=1B2733030F:030102703945802D2C512B7129092322270C7566,112E528325=2D39091521:030102062C2E543E3D636679,380D19462971001F=293505111D:03111A171538193E3F,0F632C2E70454F200C19=17232F3B0B:031A2B7915656A,0F177001204529710D632E2F02=32020E1A26:033945302F838475262720,297071000F2E1F3810=17232F3B0B:0339332C2E1575201E26,0F520D631F29712A72473826=390915212D:0339332C2E302B66201D1F27,0D2971010015520F6B0E=15212D3909:03392D2E332F211D201F1E27,0F7015380029710D195824=16223A0A2E:036F791E20,522E1F31=1D29350511:5283845B79037B7C802D2C2E4E302F2B38493D4463664C1F2021,0F0D712917=15212D3909:5283845303702971150D2F,388A6A6D0F2012=111D293505:528384530370331929272E2B2F631F1D20,0F156B380E=0D19253101:528384530339454F0D297115332E2F637520,0F00705802=2A3606121E:528384530339332E152C2F58631F20,380D000F2900=283404101C:528384530003010215392C20,1112180F29560D2E1F754511=15212D3909:5283845300031929150D332C2E63,0F217045208A717521=3505111D29:5283845300010670802D2C2E4E155B201F1E232221,380F71296A0E=17232F3B0B:5283845354037029711575262720,631F58000F2E38010D=111D293505:528384000103451915332C2E631F2720,29716A0D0F7019=1D29350511:5283840001032E1570637566302F391F,0F4729712030=16222E3A0A:5283845479036A2627201E,0F380D70297115012F1A=1F2B370713:528384542E03700F111869565A7566631F1E2021,297138000C31=121E2A3606:52838454443D65002C2E15495D1F,0F417D712B38630F=0D19253101:5283845444360F11756415,2C2F29016B472E2B20381D=212D390915:528384545363000103332E15,0F1F197029710D757D2032=121E2A3606:528384546315332C2E2F26201F2322,0F0D45002971756B17=192531010D:52838454754C2971150301022E,0F63206A0938268A4117=1B2733030F:52848353000103297115332E2F19,0F8A514F6A6620754526=1824300C00:528403395B2F1E20,0F012D=0B17232F3B:5254700001020612692D4E584647336375662E1F1E,71290D262037=131F2B3707:525400045B17791A565D754C7866,2E1F207C34=0F2733031B:483F89,8838=232F3B0B17:767779392623222789,152B1F1D200E=0A16222E3A:767789,528300292025=14202C3808:7665261F20,0F291A=222E3A0A16:7665262322271F201E21,0F0029807124=1824000C30:7889,292E1F24=101C283404:8D,8832=1D29350511:63767789,522E0006206B31=131F2B3707:7B7C343589,0F7038=2632020E1A:7B7C343589,520F20=0E1A260232:7B34,8812=1C28340410:02703918110F7919155283756626232227201E,012C2E1F0C29=121E2A3606:020F11161A17454F2C2E2D302F2B38434C,2070016328=1824300C00:02060418110D332C2E415B637566262322271F20,520F23=142038082C:07504089,0F010C=15212D3909:07262723221F40,0F7129523B=2430000C18:0717363F1A2C4F3A67433D8B,71290F0103471A=2531010D19:0704031118528384542D2E4E49201F1E1D2127,292B000C3B=283404101C:073F7765644889,012014=111D293505:074048261F202322,0F71454F1500018008=111D293505:07404826271F1E2089,882C=0D19253101:07565A5283845463756677261F20,010F15296120=2F3B0B1723:07487677393F89,0F2952151F1D30=111D293505:074889,06520F3808=17232F3B0B:074889,883B=131F2B3707:074889,8832=15212D3909:07762623221F1E20,000F1552296B2F2A=0D19253101:0776776A742623221F200C211D1E,11180F2F5206802B0B=04101C2834:0776776564,000F29382011=101C283404:0706397B7C794C636A48,520F7129472026=14202C3808:077C343589,880A=380814202C:076A79040363660F5D363F,52292E1F20382F15560123=16223A0A2E:076A696819,0F2918=222E3A0A16:076A171552847983546578,712970010F2D=182430000C:076A48,45752F29384C0F204F612B30=131F2B3707:076A7626271F1E20,0D0F29382F2E0E=0814202C38:07343589,065238=1C28340410:070039201F0C2789,06030F292F23=101C280434:076564,0F292002=0D19253101:073918111A17332C2E71292322271F1E20481D45548384,38002F702A=1824300C00:7C343589,8801=172F3B0B23:6A79363F65,0F292B7118=1B2733030F:6A170F19,5845754C201F4F382430=1B2733030F:6A170F1963766F,5452201F32=0C18243000:6A0339332C20528384531563,29713801000F0C47806B3B=2A3606121E:77766564000789,0F52201E8A01=202C380814:1F2027260076232289,0F29528339=0F1B330327:3435,8809=0F1B273303:34357B7C,8818=121E2A3606:34357B7C7789,0F291D=232F3B0B17:34357B7C89,0F2021=33030F1B27:34357B7C89,030F27=390915212D:34357B7C89,712917=1D29350511:3435073989,8802=2C38081420:34357C89,0111180F292006=30000C1824:34357C89,71291A=14202C3808:34357C89,8A2036=182430000C:3435000789,8835=232F3B0B17:34350089,0F2025=3707131F2B:34353989,0F2037=0D25310119:343589,0F52202D=0F1B273303:343589,0F7152290D=131F2B3707:343589,8830=121E2A3606:343589,881C=16222E3A0A:343589,8819=131F2B3707:343589,880F=15212D3909:343589,8832=14202C3808:343589,8813=0D19253101:343589,8811=17232F3B0B:343589,881E=142C380820:017018110F1A2E15495247838463462322271F,8D03=0F1B270333:0103040818111A155284262322271E20217A79708330,38472E631B=14202C3808:010670170F0E3A294152838454262322271F201E,2E1815442C=0F1B273303:01067071292C2E1F20,1103150F520A=17232F0B3B:010670181126271F202165,293816=182430000C:0106111839513A2C2E2D2F8C804B4723221F63,7152292037=0F2733031B:010203040618110F3315292A271D200C6339171A712C2E30491E21,7A21=0E1A260232:010206040318110F2E292A27200C70072C302F541F392B49,381512=1A2632020E:010206110F452C2E7129095B5226232227201F0C,58804B036B2B381C=142C380820:01023918112E2D493E52756624262322271F20,8D12=121E2A3606:008354,06462F2E1F27=030F1B2733:00797084831754,0F2E472D4E1F06=0D19250131:0079701811072C2E01060F33152627200C7A1A302F4576631F2B,8052382900=172F3B0B23:00790F072C2E0103047018111A262322271E7A302F5448637545,293815561E=101C340428:007952151E20,0F2E1F33=0F1B273303:007984831A160F1719,632E20471D6B01=152D390921:0079110F0304062A528423222627207A19701A2C2E2F5D83,294513=0F1B273303:0079181A165B332F2B262322271E2021030469702D4E49712930845D,454F05=152139092D:0079192E2F030417332D1552847A5D,4E201F=162E3A0A22:003826232277,632E20523A=0D19310125:0038262389,521513=1C28340410:00384089,0F202E157C07=04101C2834:00384089,152967631F=101C283404:00384740,0F2037=1C28340410:00387765504089,0F157C04=131F37072B:00385476,521F13=16222E3A0A:003854767789,2E1F522010=131F2B3707:003854637519,205D1D1F52151E210F=121E2A3606:003889,52201F1D4733=121E2A3606:003889,881F=212D390915:001D23221E2789,52290F2E1F202B=07131F2B37:002C7080305C784C62,2E1F472001=283404101C:004D64547589,0F292E=131F2B3707:005040,522E1F0F2C2004=3404101C28:005089,032C2E1F33=182430000C:005089,8815=192531010D:00261F23221E201D2189,8D12=131F2B3707:00261F2322271E200C89,8D1E=121E2A3606:0026271E20,2F2E1F33=16222E3A0A:002627241F1E20232289,8D33=14202C3808:002627651E20232289,881B=182430000C:00262789,292C2E1F2B2F2A=07131F2B37:00262322271F1E203F8B65,52290F038002=15212D3909:001779332D2322271E2007760304,38290F1C=1F2B370713:00173883546365756619,466115201F701D47522434=0D25310119:00170F79191A6540,712909387C2015=0E1A263202:00170F332C2E2D2F802952443F26232227201F,15637C383A=132B37071F:00170F7665776489,8D2A=390915212D:00177689,0F52804F2507=2E3A0A1622:00177179546A76,0F52443D1F2D=0915212D39:0070,0F292C2E791F13=131F2B3707:007083624C,0F38202E7D4F45471F7107=380814202C:00704F0D332C2E2D15363F261F20274C,0F2906036F4703=3404101C28:00702C2E164C157126271F1E202425363F,29386A032B0F=0F1B273303:00700F1715262720,472E386309=15212D0939:007022230726,2E17712952302F15=15212D3909:00704889,8834=1C28340410:0070784889,0345201F21=2D39091521:007007482089,2E1F58470B=0D19253101:0070071A010618110F5B52846775,6326202E=16222E3A0A:00701A17794C0F302F715475,2E454F8A20243A=0F1B330327:007018111A1617192E15382627201F656477,4F090A=0F1B273303:002E2F18110F5B3315292A26271F20210C7A70710102393E19,035A37=14202C3808:002E4344793F26271F20,03702C2F292B381A31=0E1A263202:00161A5D454F153826201E27,7D0D2904=152139092D:0004037039180F332D152952262322271F0C533A83,4117804735=1F2B370713:0004037B7C0F79494766754667,80293869208A1E=162E3A0A22:00040301067018111A0F332C15292A261E200C7A7919712F5D52838454,5617454F06=3404101C28:000403110F527079156523221E2027,0129802E1F6B1D=1830000C24:0004031A170F11332C2E302F1571292A657677451949,70201D5218=102834041C:0004031811171A5B332C2E155D52,0D29204504=17233B0B2F:00040318110F1519262322271E2021,52831F3825=3B0B17232F:00046A7966444C7765,010C202F38520F70292E31=14202C3808:003F261F202789,8836=131F2B3707:003F657789,7152290F032B3A=2632020E1A:003F651F0C2027232289,0F292B=16222E3A0A:003F89,8836=212D390915:000F76,032E1F522C292B22=2B3707131F:000F7765,2E1F7C4607=0F1B273303:000F01111A1615292A2627200C2C670279538384543E49,634512=0F1B273303:000F1320,6380382936=0F2733031B:000F1323222627,2E3829031535=0D25310119:00676589,0F200F=0C18243000:00401D232289,71290F47202B=101C283404:0040395089,8803=30000C1824:004023222089,0F291118470D=0A16222E3A:004089,0F5211=1A2632020E:004089,0F0147200B=3A0A16222E:00037039454F0D332971152C4C48,090F476341382E0A=111D293505:00037039041A26271F1E202322,0F2F2C335129452E0D3A3B=222E3A0A16:000370396A450D332F4B154C,0F208A7D41381F2E14=0F1B273303:00030401061A16170F332E71292627200C02696A45514F0D2C2D4E497A,2B0B=0F1B273303:000304111A33152D2E302F71292A5284530770022B,0F6345203B=0F1B330327:00030418111617332E2D2F292A52845407020D302B,090F452001=0F1B273303:000304080618110F1A2E2D0D3371292A2C302F7566010239454E802B,632039=2430000C18:00036A7415384878,45751F20240F522E834F2E=182430000C:000301394F2E154763751F27,0F707A802629710D192035=14202C3808:0003391983845475,2E1F0F6A702971722A0D04=0F1B270333:00483F,6338200F2A=3B0B17232F:00481F2023221E27262189,0F292C2E1B=122A36061E:0076645089,8819=202C380814:0076777566262322271F201E,0F111852290D=101C283404:00763989,0F2036=1E2A360612:00788B89,0671292E25=010D192531:00784C793989,0F29702E1F208A21=31010D1925:0006261F1E201D212322,0F2938111801=2A3606121E:00060403702C2E4C154947443D651F,0D2920=101C283404:0006522E261F20,0F712939=2632020E1A:00060724232227261F2025,520F157929382F22=31010D1925:0006547677,0F5229151F201B=0E1A320226:00061A161718110F292A0C26271F21797001022F49,470D=0814202C38:002876396577261F20,5283290F37=212D390915:0028397976771E232227,0F522E47442027=121E2A3606:006389,8822=101C280434:007B7C3989,881E=1830000C24:007B343589,8805=2E3A0A1622:00021719792B155D5466774962,010611180F292030=14202C3808:00020370454F0D3933192C2E2D156375261F202322,0F7123=0E1A260232:0002070818111A16175B153E445D5452848365647576,2038454F15=182430000C:0007385476771548,52061F2024=2D39091521:0007504089,0F29157030=15212D3909:0007504089,060F71702F2918=15212D3909:0007504089,880B=17232F0B3B:000770171989,0F2E20382F=0B17232F3B:00077089,522E1F8A202C=07131F2B37:000704036939487C4466,0F7011293821=1824000C30:000715547776,521F18=0E2632021A:0007030401021811171A0F2E2322271F1E706749528483,202F293800=0F1B330327:00077663,0F297138202C=0B17232F3B:000776776548,0F1118152E1F2017=121E2A3606:00077665776489,52830F208A14=1A2632020E:00077B7C4834353989,2952203B=2632020E1A:00076A386563,0F7D8A2066454F52754C15=1E2A360612:00076A0F3874485040,06707C2509=3606121E2A:00076A74504089,5229702C7D15=14202C3808:00076A74173926271F1E20,0F7029522B09=000C182430:00076A54196348767765,7920297115528A0D382B16=101C283404:000734357B7C3989,0F528329200C=06121E2A36:0007343589,290F7104=2E3A0A1622:0007343589,0F292F702012=182430000C:0007343589,0F71296B708003=15212D3909:0007343589,7129706300=0D19310125:0007010618111A332D302F15262322271E530270164C,560F712924=0E1A263202:000701020618111A1752848354230C7027,262038292C=111D293505:0007711F204840,010F29153814=17232F3B0B:00076527262322,1552835A201D0F382D=0D19253101:0007363F8B3989,09292C208A0F28=030F1B2733:000739483F66,0F208A2B0A=04101C2834:0007397B7C343589,0106522008=020E1A2632:0007396A48343589,0F203A=283404101C:00073934357B7C89,0F5223=3505111D29:000739343589,032010=0A16222E3A:000739343589,520F2F=111D293505:000739343589,8A200A=15212D0939:00077A7089,8817=17232F3B0B:000789,8D3B=172F3B0B23:000789,8815=1B2733030F:007C343589,881B=212D390915:007C343589,8812=15212D3909:006A79190F6F2627,6B46204538290B=380814202C:006A38075040,0F630141202B454F2D=121E2A3606:006A5040077448,702B2C0F2F292E=0B17232F3B:006A583F232227261F20,0F291547031C=232F3B0B17:006A6F391974,0F2E614447702C292F71201F38521F=31010D1925:0034353989,522E1F2B=0D19253101:00343589,060F5200=2A3606121E:00343589,7129565A01=131F2B3707:00343589,883B=111D350529:00343589,8800=152D390921:000150402627,0F292F2B1E=2733030F1B:00010F17505840,565A80385283846315=101C283404:000103020611187B7C2D4E616439201E0C26,522E474429=101C283404:0001030239450D297115332C2E4C,0F542070528438632C=101C283404:000103392E54837548,19700F58157A20381F=1830000C24:00010670175B71292A152322271E,03637C2B380F=0E1A263202:0001067052842E71291F20,030F38477533=131F2B3707:0001067011185B0D332C2E2D712909262322271F200C,0F5263250C=17232F0B3B:000106040318111A170F33292A26276A201D0C7A71077C1F1E74694F,520A=0D19253101:0001060403232226380F767754,568020152D=111D293505:000106025B75712904032D302F382B2A0D801E20,2E1F0F0C=0D19253101:00010607155B5C26271E2021165D83,38470F2920=16222E3A0A:000106073018110F3329271E0C7A0D75,3826201508=0F1B273303:00010618111A16332C2E2F2D27200C07483A450D,1552843825=0E1A263202:000102261E2027,03476F700F2971382E39=15212D3909:0001027007834878,2E388A201D17=131F2B3707:00010203450D3329152C2E2F5375,0F638A6A1D382D=0E1A263202:000102030D70332C2E29712F534426201F1E,0F38152F=121E2A3606:0001020370450D332C2E2D152971,0F52838A201D1B=1D29350511:0001020370528384631575712D2E4E3E581F1E1D,292C2B452620803A=222E3A0A16:0001020370392F2971152B54754C,458A1F0F20462C=14202C3808:0001020370392F80712B546675201E26,1F58472E152F=16222E3A0A:000102037039714515750D33,201D381F092E0F1103=32020E1A26:000102030F7039453319152E2D2F63751F0C1E20,71290D38472C=16222E3A0A:000102035270392E2D5863,0F381D2B2921201511=131F2B3707:0001020352666A,0F7020262938172F3A=2430000C18:00010203332C2E2F1558631F,0F1920707A2971264627=05111D2935:0001020311180F702E1F7952838468332D6749443E46630C1E1D21,292B2035=1C28340410:000102031118396375664819,1D4138702080291F=232F3B0B17:000102033945332C6375201D21,0F1929710D702D=101C283404:00010203390D3329152C2B751E20,2E1F54475352458316=111D293505:0001020339161745514F2C190F1A152E2D2F304979,8D13=17232F3B0B:00010203396A79637566201D211E,29387D71707A30=101C283404:000102033911170D3319152E2F0947442627201F,8D25=3505111D29:000102031811392E2D19528384543E4463751F20,152F1A290F0D=0E1A263202:0001020626232227201E,0F2E03801F0F=101C283404:0001020617385483,030F47202B6B1B=2733030F1B:000102060F17705283797823221E2027,2E712910=121E2A3606:000102062A397129797B7C2E1F2425,162F5D20262B=182430000C:0001020603691817452C2E2D498344,412B6A09633808=3A0A16222E:0001020603700F7B7C2E1F692D48302F565A586366240C21,2B151A292039=17232F3B0B:000102060717706A33392D2E4E674447482322271E210C,71292B4F2023=33030F1B27:0001020607036A5D397C2163664744,0F4E25208A08=04101C2834:000102060775261F20,71290F70150C=101C283404:00010206111803302F565A802D4E2B881F261E0C,0D0F521B=16222E3A0A:00010206090D5B7952838454685D7B7C443D77656366201F1E,030F47454F24=010D192531:000102071283542627201D210C4C78,29580F2E6352031F01=32020E1A26:00010275261E0C2322,6303706F0F292E1F19=0E2632021A:000102081A158483262322270C1E,700F292E1B=101C283404:00011A1615262322271F1E200C214C,472B0F1124=3707131F2B:00013974150726271F1E200C,0F06520D297170382B4507=17233B0B2F:000118111A16175B154C26271E200C232279302F5D528384547543,0F297C7A03=17232F3B0B:000118111A332C2E2D1571292A2627200C7A1979,387C02=172F3B0B23:000118111A332C2E2D1571292A23222627200C7A791970302F5D5283845456,387C454F1F=0E1A263202:0001081811171A160F1571292A26271E20396476452B0D,632E523813=15212D3909:00211D1E232289,8D16=0E2632021A:006526232227201F,8926=05111D2935:00657689,6B0F5225=16223A0A2E:00654C89,8D03=2A3606121E:006589,2970472008=15212D3909:001A170F5B332E2D7129261E203E5D,1503528306=152139092D:001A170F1379232227761926,71293833=1C28340410:001A1715838444363F261F1E200C2322,0F476B52036338=14202C3808:001A2B5448701938754C,152E20242510=0D19253101:0039504089,8D39=283404101C:003926271E20747677642322480C06,2E1F38=0F1B273303:0039262322271E201D210C0748766465776A,150F382939=202C380814:0039332C2E2D2F152B4644261F1E,0F7019382971637A31=192531010D:0039787989,1F2E2010=101C283404:0039787089,2E1F8A034F206B29=05111D2935:00398B7989,0F200C=131F2B3707:0039077426271F1E20,0F29713852832B632D=14202C3808:0039076A7426271F2048,0F79197029717A382C=0E1A263202:00397C343548,8929=3B0B17232F:003934357B7C89,0F2028=16222E0A3A:0039343589,8D34=16222E3A0A:0039343589,880B=111D293505:0039343589,8805=17233B0B2F:0039343589,882E=101C283404:0039343589,8806=17233B0B2F:00390103040618111A17332C2E262322271E157A7071302F45631F2075,807C2B=0915212D39:00396577647969271E2322,52012E1F2620612D=16222E3A0A:00391A6A15384C4943363F7448,0F0379472B6319=192531010D:00394C786F89,0F2E442035=182430000C:003989,882A=121E2A3606:003989,8816=13191F252B313701070D:003989,8801=0D19310125:003989,880D=0F1B273303:0018112C2E01040607332D292A09270C2322696870302F47023945,382052801C=101C340428:00190F153917701A48,472E1F200334=1F2B370713:00195475667689,5229152E2019=222E3A0A16:004C504089,0F5215470A=3A0A16222E:005C702C2F802B154C78,5A562E1F208A45466319=102834041C:0089,090F1538=131F2B3707:71297C790001062A0F802D,5215705D2F=0E1A263202:7100030170391959152E2D2F2B,0F201F4F75668A3824=030F1B2733:5483846376656419786A,298030201A=2430000C18:5452838479195D00012A0D7B7C2C2E3348156366242526201E,0F71292D=07131F2B37:54528384700001020339482D301571565A363F637566,06292B201F8A29=030F1B2733:54528384036F796A153E65,7129631D=2733030F1B:5452848303152F802C2D,2E1F208A7A700F29710C7D22=33030F1B27:118384155B20272E1F21,0F03380E=0E1A263202:1179302F842627201E,0071292E1F0E=06121E2A36:11177B7C52842C2E5B1F20,060071292F0F0E=101C283404:110F70528475660D7129,012E1F20262A=101C283404:110F03706A795215636626271E,0C012F38062C292B07=020E1A2632:110F0001702C2E7129201F,52060C=0E1A263202:110F00017052792E1F1E,71290D2B2020=293505111D:110F1A6A702C2E1952838453712F6375,45201500011D=101C340428:11037B7C2E2F7129,0F52200B=0E1A263202:11000170792C2E7129,0F52201F01=111D350529:110001527B7C2E75,0F2009=04101C2834:1100010206702D804E2B2620,0F52540D00=131F2B3707:110001392E1F20,0F712932=17232F3B0B:117154528384292C2E302D4E092A0D50407970443D,5680410023=2B3707131F:111879690001020370396A2E2D528384543E637566,0F380D58292000=222E3A0A16:111879076A1A171523221E272024,5229700F1D012E2B0C2F0B=06121E2A36:111817000106702C2E71292A0D33802D302F4E2B44,0F52252029=07131F2B37:11180F000704030D7C684580302F153867534775,70204119=2430000C18:11180F00012A0D70795D7B7C39332D2C2E4E4863664C,064F478A2037=1E2A360612:11180F000152548471702C2E2D4E303348492A156144474C63,8A201F38450618=202C380814:11180F000128032A0D7129302C2E2F2D802B09411F1E20,5284543824=2F3B0B1723:11180F0001020370391952845329712B632E7B7C792D2C8020,385D151E=293505111D:11180F0001020339700D29716375662E1F2620,3815568016=16222E3A0A:11180F000102587B7C5283847971302F804B2B497675,09612E1F201E=232F3B0B17:11180F00010E715229702E79692C2D2B15093954444C66,2F565A806132=131F2B3707:11180F71297052838454792A0D33802D153853201F1E212627,012F56476628=3707131F2B:11180F71297000010604032A0D793969302F33802D636675,201F52565A1E18=1D29350511:11180F5C000102030D332C2E195329711563261F202322,52843A=202C380814:11180370392A0D3329712C2F156375795B5D,450C8A00382E1F20010C=3A0A16222E:11185283847975661271393D692D15565A201E262322,292F060D0C02=30000C1824:111852838470795B302F404533802D152B39201E23221D212726,0F2E1F010D2923=2D39091521:111852838453546319297115030D332B2C,060F8A2E38201F38=0D19253101:111800020D041A796933483E5347446563751F1D212026,010F09150C17=2430000C18:1118000717161A2C2E3371292B56433D6375363F,0F010347208A09=020E1A2632:111800012A0D2C705271292E201F,1538617904=30000C1824:11180001032A0D70795B2C2E302F802D4E152B33714161201F26,520958470A=000C182430:11180001020439332C2E302F2B5844477515634C1F2721,0F520D19267A2971702037=232F3B0B17:111800010206037939695483845D2D2E4E446375661F262120,0F52290D7123=31010D1925:111800010206071979697C67474475664C,0F16298A2014=182430000C:11187129705B79000106032A0D397B6F7C802D2C2B61756627261E0C1D21,0F2E15414732=192531010D:111871545283842979397B7C69152B2A0D33485324251F1D1E26,6B00702F800C201E=1F2B370713:5D0007363F232227261E21,037C0F471F202E=0E1A263202:6526232227201F,880E=111D293505:653989,8806=131F2B3707:363F6526232227201E89,8832=1A2632020E:1A454F548384,881D=121E2A3606:1A38712975,0F201A=0E1A263202:1A162623227954,0001710F290C=0F1B273303:1A16170F13152654,3852204F32=0F1B273303:1A5D453A332C2E2F4B25262322271F201E1D21,000F704723=2F3B0B1723:3950177089,522E1F0F201A=1D29350511:39701117302F713819297566,004551152C2E201D1F34=121E2A3606:393589,881A=15212D3909:393589,882C=182430000C:393589,8825=101C283404:393589,881C=2531010D19:394089,71294709636F7C440D=0D19253101:3948007889,8D38=2430000C18:394889,8811=111D293505:394889,882A=0E1A263202:3907,8807=0D19253101:39343589,8831=101C283404:393489,8801=222E3A0A16:390050404C89,0F528329692018=131F2B3707:39006A26201F,0F520D38580629712B09=380814202C:390001022C2E302F1575804B2D261F20,0D0F0319707D5229717A15=17232F3B0B:3989,8D11=0A16222E3A:181179838454637566,0F5229012007=111D293505:18117915384C,52200E=0C18243000:1811795B032C2E302F802D4163754C27261E1D2120,010D0F29521F29=16222E0A3A:1811795B5466,01202F=192531010D:181179000607040D03302F5283844F3A45512B1533664C47,090F702E208A2B=0B17232F3B:18117900012C2E5B1F20,0F710D52291A=122A36061E:181179190E332C2E2D52637566262322271F20,8D02=0F1B273303:181117332C2E1526232227201F1E3E,38030F522922=142038082C:181170792C2F7129,52201F=121E36062A:18117001061579,71292023=121E2A3606:18117000012C2E7129,522024=3505111D29:18110F3900010203700D3329711563752E1F0C201D,38525D1A=101C283404:18110F197983842E230C271F1E7A70525463,2620291503=111D293505:1811002E1F8384,0F2022=1824000C30:181100012C2E2F1F,0F3821=142038082C:181100012C2E2F1F20,0F5229=14202C3808:181100015B3875,2E2034=15212D3909:181100012A0D2C2E2F2B2D304E447129841F,0F09416138200F=0814202C38:181100012A0D52842953411E20,2E1F0F47152F=131F2B3707:18110001032A0D845B7129302F791533536678,0F208A1F1D33=17232F3B0B:18115452840001712970802D2C2E302F2B2A0D78791F,0F204758610E=0F1B273303:18111A16175B3315262322271F1E201D215D838454433E363F754551,00030F290D=0C18243000:18115C0001702A2C2E2F5283847129795B6375802D154C,1F208A2407=15212D3909:88,262052830D=17232F3B0B:88,8D17=102834041C:88,8D0B=15212D0939:88,8D24=121E2A0636:88,8D09=17232F0B3B:88,8D13=111D293505:1979,3F2F2E45207D37=112935051D:1966583F6589,8831=16222E3A0A:4C4089,880C=0C18243000:4C78,297172380D2A2E0F47484112=16222E3A0A:5C0F1811790070528471291F20,2F0380512514=1C28340410:5C0001020652835B0E03804B2D4E2B752024210C,292E565A36=1A2632020E:5C11180001027170520D2984832B15200C,03802E386333=15212D3909:89,6B34=111D293505:89,8D";
LunarUtil2.TIME_YI_JI = "0D28=,2C2E2128=,2C2E0110=,2C2E0C1F=,2C2E7A701B1C=,01022308=,01026D003026=,000106037A702D02=,000106037A702802=,000106037A703131=,000106037A70341B=,000106087A701F0E=,000106087A702E15=,000106087A702C2E0E39=,000106087A702C2E0D2B=,881727=,88032D=,88352F=,882B2F=,882125=,882A22=,880C1E=,880220=,88161A=,882018=,883422=,880113=,880B11=,883315=,882915=,881F17=,88150D=,88122E=,88302A=,88262A=,883A28=,880826=,881C2C=,881905=,882303=,880F09=,88050B=,883701=,882D01=,88060C=,882410=,881A12=,882E0E=,88380E=,881010=,883630=,881834=,880E38=,882232=,882C30=,88043A=,881E0A=,880006=,883208=,880A04=,881400=,882808=,883137=,883B35=,882737=,881D39=,88133B=,880933=,88251D=,882F1B=,881B1F=,88111D=,880719=,88391B=,88212D=,7A702C0B15=,7A70551515=,7A70552D00=,7A7D2C2E1334=382C,000106083528=382C,7A70000106080504=382C7A6C55700F197120,00010608223A=380006082C,01026D0D2C=380006082C,01027A70551D30=380006082C0F71295283,01027A703636=380006082C0F71295283,0102416D1226=380006082C7A706C550F297120,0102251C=380006082C7A6C55700F197120,01026D2300=3800010608,2C2E0324=3800010608,7A702C2E082E=3800010608,7A70552C2E3B34=38000106082C,2F8026330C=38000106082C,2F80267A701622=38000106082C7A70556C0F197120,1904=38000106082C7A6C55700F197120,1514=38000106087A70556C0F197120,2C2E3138=38000106087A70556C0F197120,2C2E0B10=38000106087A6C55700F197120,2C2E2B28=387A6C55700F197120,000106082C2E2E16=38082C,000106037A700E3A=38082C,000106037A703708=38082C6C550F197120,000106037A701B20=38082C6C550F197120,000106037A70111C=38082C6C550F197120,000106037A703A2D=2C38,000106082733=2C38,000106081015=2C38020F71295283,000106083817=2C2920,7A700F03=2C2920,616D1839=2C292070556C100F,00010608161B=2C2920020F7100010608,302B=2C2920556C0F1971,7A701E07=2C2920010F,1B1B=2C2920010670100F00,352B=2C292000010206100F70,082B=2C292000010206100F707A,0C21=2C292000010870556C100F7A,0617=2C29206C0F1971,7A70552807=2C29207A70556C0F197100010206,122F=2C29207A706C55100F1971,1017=2C29207A706C55100F1971,2731=2C20,616D0436=2C2070550F,7A7D01022E12=2C200F71295283,01021831=2C20556C0F1971,7A702912=2C20100F52,01026D1D33=2C807138152952,000106080E31=2C80713815295270556C100F,000106083201=2C80713815295270556C100F7A,000106080327=2C80713815295202100F,000106037A702B2B=2C80713815295202100F,000106037A702801=2C80713815295202100F,000106083639=2C80713815295202100F7A7055,00010608341D=2C807138152952556C100F,000106037A701B23=2C807138152952010F6C55,7A70302D=2C8071381529520102100F7A7055,2231=2C8071381529520102100F7A6C55,1F13=2C80713815295200010206100F20,7A70313B=2C8071381529526C550F,000106037A701A15=2C8071381529527A70550F,000106080219=2C8071381529527A70556C0F19,000106082E0D=2C80713815295208556C100F,000106037A70161F=2C80711529525670556C100F,000106083813=2C80711529525670556C100F,000106082D05=2C807115295256020F7A706C55,2237=2C80711529525602100F,000106081F0D=2C80711529525602100F55,000106037A702627=2C8071152952560102100F7A706C,2C33=2C8071152952560102100F7A706C,0939=2C80711529525601100F7A7055,416D021F=2C80711529525600010206100F70,0E37=2C80711529525600010870556C10,2129=2C8071152952566C550F,7A702519=2C8071152952566C550F19,7A702417=2C8071152952566C55100F19,000106037A70043B=2C8071152952566C55100F19,000106037A700C1B=2C8071152952566C55100F19,7A703B31=2C8071152952566C100F19,7A705500010603172D=2C8071152952567A70550F,416D3A2F=2C8071152952567A70556C100F,1901=2C8071152952567A706C55100F19,1119=2C8071152952567A6C55700F19,1C2B=2C80711529525608556C100F,000106037A701403=2C80711529525608556C100F,000106037A70071D=2C80711529525608100F55,000106037A701908=292C20,7A7D01026D2E0F=292C200102100F7A7055,032C=292C20000608,0102071C=292C206C550F1971,000106037A700E33=292C207A70556C000108,0503=2920550F,7A702C2E0721=2920556C100F,7A702C1225=2920000108556C100F,7A702C2E1F11=2900010870556C100F7A,032C201A11=297A70556C100F,032C200E35=297A70556C100F,032C20000A=70556C0F197120,7A7D3A29=70556C100F2C20,000106081C25=70556C100F2C20,000106082805=70556C100F2C20,000106082F20=70556C100F2C20,00010608150C=70556C100F29522002,7A7D000106033314=70556C100F,00010608032C20122A=70556C08,7A7D000106032415=70100F2C715220,000106081A0D=4B0F2C20,000106037A701902=4B0F2C20,000106080E3B=4B0F20,7A702C000106032E17=0F2C09382920,7A7000010603363B=0F2C093829206C55,000106037A70082C=0F29528320,7A2C71707D01026D0718=0F712952832C20,7A7D01021C26=0F712952832C20,7A7D01026D3918=0F712952832C2038000608,01027A70552126=0F712952832C2010,01021330=0F712952832C207A7055,01021118=0F712952832C207A7055,01023524=0F715220,7A70552C2E3419=20556C0F1971,7A702C2E1D31=2000010206100F,7A702C1E05=0270290F2C207A,00010608212C=0270550F,00010608032C200C23=0270550F,00010608032C203706=0270550F20,000106082C2E2520=0270550F20,7A7D000106032E13=0270550F202C807115295256,000106081620=020F29528320,000106087A2C71707D0112=020F2952832055,7A2C71707D000106030F08=020F20,7A7055000106032A23=020F712952832C20,2521=020F712952832C20,000106082F21=020F712952832C20,000106080003=020F712952832C20,7A700432=020F712952832C2038000106086C,7A701E03=020F712952832C2070556C10,000106081623=020F712952832C2001,2236=020F712952832C2001,000B=020F712952832C2001,7A70552C36=020F712952832C20013800,416D341E=020F712952832C20017055,7A7D0E32=020F712952832C200110,7A7D0329=020F712952832C2001107A706C55,262D=020F712952832C20017A7055,1229=020F712952832C2000010608,122D=020F712952832C2000010608,1011=020F712952832C2000010608,0A0B=020F712952832C2000010608,1F0F=020F712952832C2000010870556C,1A0E=020F712952832C206C55,7A703312=020F712952832C2010,000106037A70172A=020F712952832C2010,7A7055000106033B3B=020F712952832C2010,416D000106037A700B12=020F712952832C20106C55,000106037A700615=020F712952832C207A7055,3203=020F712952832C207A7055,201B=020F712952832C207A706C5510,2023=020F712952832C207A6C7055,2A1B=020F7129528320,000106087A702C2629=020F7129528320,7A702C2E3709=020F7129528320,7A702C000106083A24=020F7129528320,7A70552C2E341A=020F712952832038000106087A70,2C2E1C2D=020F712952832001,7A702C2E0611=020F712952832001,7A702C2E021A=020F712952832001,7A7D2C2E3815=020F71295283200100,7A702C2E3024=020F71295283200110,616D2C2E093B=020F71295283206C55,7A702C2E000106030505=020F71295283206C55,7A702C030C1A=020F71295283207A706C55,000106082C2E3705=020F712952837A706C55,032C201F0C=02550F20,000106037A700508=02550F20,000106037A703029=02550F20,000106087A702C2E3027=02550F202C807115295256,000106037A703526=02100F2C29528320,000106037A70150E=02100F2C29528320,00010608380F=02100F2C29528320,000106083527=02100F2C29528320,7A70000106031C27=02100F2C2955528320,000106081227=02100F2C29555283207A706C,00010608060F=02100F2C29555283207A706C,000106081D34=02100F7020,7A7D000106030F02=02100F7055528315,2F8026000106083920=02100F7055528315,2F802600010608212A=02100F7055528315,000106082A20=02100F7055528315,000106083A26=02100F7055528315,000106080439=02100F7055528315,000106080008=02100F7055528315,000106081B21=02100F7055528315,00010608071B=02100F7055528315,000106080D24=02100F7055528315,000106082C2E2C32=02100F7055528315,000106082C2E2B2C=02100F7055528315,00010608032C201402=02100F7055528315,00010608032C20391C=02100F7055528315,7A7D000106031F10=02100F705552831538,2F8026000106082D06=02100F70555283157A,2F802600010608290D=02100F20,7A702C000106032416=02100F20,616D000106037A702C34=02100F20292C,7A70000106031C2A=02100F528315,7A7055000106032234=02100F528315,7A7055000106032A21=02100F55528315,000106037A703313=02100F55528315,000106037A700509=02100F55528315,000106037A702D03=02100F55528315,000106037A700613=02100F55528315,000106037A702235=02100F55528315,000106037A70391D=02100F55528315,000106037A70100F=02100F55528315,000106087A702C111B=02100F55528315,000106087A702C2E2916=02100F55528315,7A2C71707D000106030430=02100F55528315,7A2C71707D000106033B32=02100F55528315,7A2C71707D000106081903=02100F55528315,7A702C2E000106033A27=02100F55528315,7A702C000106030931=02100F55528315,7A702C000106030C1C=02100F55528315,7A70000106032735=02100F555283152C8071,000106037A700B13=02100F555283152C807138,000106037A701517=02100F555283152C807138,000106037A702917=02100F555283156C,000106037A703136=550F522010,7A2C71707D01022A1E=550F715220,7A702C2E1333=550F715220,7A702C2E000106081405=556C,000106087A702C2E0433=556C,7A70000106083B38=556C0F197120,7A702C2E1E01=556C0F19712001,7A702C2E190B=556C000108,7A70230B=556C000108,7A702C2E1A0F=556C0001082C807115295256,7A701830=556C0008,7A2C71707D01023814=556C100F295220,7A2C71707D03082F=556C100F295220,7A702C0C1D=556C100F295220,7A702C2E00010603021D=556C100F295220,7A70000106031121=556C100F2952202C,7A701835=556C100F2952202C80713815,000106037A703B30=556C100F29522002,000106037A70290C=556C100F29522002,7A70000106030930=556C100F2952200238,000106037A702B27=556C100F2952200102,7A702C2E3812=556C08,000106037A701012=556C08,000106037A701621=556C08,7A702C2E000106033209=556C08,7A702C2E000106032021=556C082C807138152952,000106037A700009=556C082C807138152952,000106037A702A1D=807138152952000170100F,032C200A05=807138152952000170100F,032C20273B=8071381529527A706C550F,032C203423=80711529525600010870556C100F,032C201511=80711529525600010870556C100F,032C20183B=80711529525600010870556C100F,032C203311=010F2C80093829206C55,7A702B29=010F2C80093829206C55,7A70616D3A25=010F2C09382920,7A70550825=010F2C093829207A6C5570,201E=010F09382920,7A702C2E352E=010670100F2C71522000,1C28=010670100F7152207A6C55,2C2E2E11=0106100F7152,7A70032C203205=0106100F71526C,7A70032C202A19=0102290F20,7A702C2E2A1F=010270290F2C207A6C55,2413=010270290F2C207A6C55,0437=010270290F2C207A6C55,0935=010270550F,032C201B18=010270550F20,2B24=010270550F20,2F80261906=010270550F20,2C2E2732=010270550F20,2C2E071A=010270550F20,2C2E3700=010270550F20,7A7D1724=010270550F203800,2F80263921=010270550F202C29,416D290F=010270550F202C807138152952,1619=010270550F202C8071381529527A,3207=010270550F202C80711529525600,0829=010270550F2000,060D=010270550F2000,0001=010270550F2000,2736=010270550F207A,1B1E=010270550F207A,2C2E140B=010270550F207A6C,0114=010270550F7A6C,032C202C3B=010270550F7A6C,032C20201F=0102550F20,7A702C1A13=0102550F20,7A702C3637=0102550F20,7A702C280B=0102550F20,7A702C223B=0102550F20,7A702C032D04=0102100F2C29528320,7A701409=0102100F2C29528320,7A70552307=0102100F2C2952832000,0005=0102100F295283,032C207A700A00=0102100F2955528320,7A2C71707D082D=0102100F2955528320,7A702C2E2809=0102100F295552832000,7A702C2E2B2D=0102100F7055528315,021E=0102100F7055528315,0C20=0102100F7055528315,2F80263420=0102100F7055528315,2F80261510=0102100F7055528315,2F80262E10=0102100F7055528315,2F80262806=0102100F7055528315,2F80263134=0102100F7055528315,2F80261D38=0102100F7055528315,2F8026251A=0102100F7055528315,2F80263A2A=0102100F7055528315,2F80267A7D1120=0102100F7055528315,2F80267A7D0824=0102100F7055528315,2C2E1E00=0102100F7055528315,2C2E7A2F1D=0102100F7055528315,032C200A06=0102100F7055528315,7A7D2C2E1C2E=0102100F70555283153800,2F80261832=0102100F70555283153800,2C2E280A=0102100F70555283153800,2C2E320A=0102100F705552831538007A,2738=0102100F705552831538007A6C,2F80260720=0102100F705552831538007A6C,2F8026032B=0102100F70555283152C292000,1907=0102100F70555283152C292000,3703=0102100F70555283152C292000,2739=0102100F70555283152C29207A,251B=0102100F70555283152C29207A,2B25=0102100F70555283152C29207A6C,1331=0102100F70555283152C207A,0D29=0102100F70555283152C80717A,1B1D=0102100F70555283158071,032C200D2D=0102100F705552831500,1725=0102100F705552831500,352D=0102100F705552831500,0C19=0102100F705552831500,150F=0102100F705552831500,3025=0102100F705552831500,0F07=0102100F705552831500,1E09=0102100F705552831500,251F=0102100F705552831500,010C=0102100F705552831500,2F80261A10=0102100F705552831500,2F80261016=0102100F705552831500,2F80260934=0102100F705552831500,2F80262910=0102100F705552831500,2F80267A7D1A14=0102100F705552831500,2C2E2304=0102100F705552831500,7A7D3421=0102100F7055528315002C2920,212F=0102100F7055528315002C807138,111F=0102100F7055528315002C807138,3135=0102100F7055528315008071,032C200828=0102100F7055528315007A6C,2022=0102100F70555283156C,7A7D140A=0102100F70555283156C,7A7D2C2E2127=0102100F70555283157A,1618=0102100F70555283157A,0B0F=0102100F70555283157A,1836=0102100F70555283157A,172E=0102100F70555283157A,2F8026352A=0102100F70555283157A,2F80262B2E=0102100F70555283157A,2F8026082A=0102100F70555283157A,2F80262306=0102100F70555283157A,2F80263702=0102100F70555283157A,2F80262C38=0102100F70555283157A,2F80261E06=0102100F70555283157A,2F80261B1A=0102100F70555283157A,2F8026032A=0102100F70555283157A,2C2E1F14=0102100F70555283157A,2C2E3810=0102100F70555283157A,2C2E262C=0102100F70555283157A29,032C20201A=0102100F70555283157A00,2F80260A02=0102100F70555283157A00,2F80261838=0102100F70555283157A6C,2F80260E34=0102100F70555283157A6C,2F80260438=0102100F70555283157A6C,2C2E2F1A=0102100F70555283157A6C,2C2E2305=0102100F528315,7A70553525=0102100F5283152C8071,7A70550723=0102100F528315807138,7A7055032C200D2A=0102100F55528315,2F80267A2C71707D3316=0102100F55528315,2F80267A2C71707D1224=0102100F55528315,2F80267A2C71707D212E=0102100F55528315,2F80267A700616=0102100F55528315,2F80267A70380C=0102100F55528315,2F80267A700434=0102100F55528315,2F80267A702A18=0102100F55528315,7A2C71707D2628=0102100F55528315,7A2C71707D100C=0102100F55528315,7A2C71707D2F80261729=0102100F55528315,7A701F15=0102100F55528315,7A70240E=0102100F55528315,7A703632=0102100F55528315,7A701339=0102100F55528315,7A700115=0102100F55528315,7A702C2C37=0102100F55528315,7A702C320B=0102100F55528315,7A702C3206=0102100F55528315,7A702C2E2238=0102100F55528315,616D2F80267A2C71707D3816=0102100F555283153800,2F80267A701406=0102100F555283153800,2F80267A700111=0102100F555283152C8071,7A700501=0102100F555283152C8071,7A70370B=0102100F555283152C807138,7A703B37=0102100F555283152C80713800,7A701C2F=0102100F555283152920,7A702C240F=0102100F555283152920,7A702C0A03=0102100F555283152920,7A702C0221=0102100F55528315292000,7A702C2E3317=0102100F55528315292000,7A702C2E3634=0102100F5552831500,2F80267A2C71707D3028=0102100F5552831500,7A2C71707D111A=0102100F5552831500,7A2C71707D071E=0102100F5552831500,7A2C71707D2913=0102100F5552831500,7A702F19=0102100F5552831500,7A702301=0102100F5552831500,7A702C3919=0102100F5552831500,7A702C3B33=0102100F5552831500,7A702C2E0223=0102100F5552831500,7A702C03032F=0102100F55528315006C,7A702C2E262E=0102100F555283156C,2F80267A70032E=0102100F555283156C,7A2C71707D0F0B=0102100F555283156C,7A701D3B=0102100F555283156C,7A702C2E030116=01100F1571292C20,2F80267A703200=01100F1571292C20,7A7055370A=01100F1571292C2000,7A701B22=01100F1571292C2000,7A701E04=01100F1571292C2000,416D1336=01100F1571292C20007A70556C,391A=01100F1571292C20007A6C7055,1C24=01100F1571292C207A7055,2F80260D2E=01100F15712920,7A702C2E2D0A=01100F15712920,7A702C2E2800=01100F15712920027A7055,2C2E251E=01100F157129207A70556C,2C2E1228=01100F157129207A70556C,416D2C2E050A=01100F5220,7A70550000=01100F5220,616D2624=01100F5220,616D2F80267A702804=01100F5220006C,7A70550F06=01100F52207A70556C,2C2E2F1E=01100F52207A70556C,2C2E1014=01100F527A70556C,032C20161E=01100F712920,7A702C2E0A0A=01100F71522C2920,616D161C=0070100F292C20,01020F04=0006100F7020,7A7D01026D183A=0006100F7020,616D0102201C=0006100F20,7A2C71707D01026D1D37=000170100F292C20,2F18=000170100F292C802038,161D=00014B0F,032C201338=00014B0F2C2002,2F80261728=00014B0F20,2C2E0F0A=00014B0F20,7A2C71707D1833=00014B0F20,7A702C1407=00014B0F20,7A702C1401=0001060838,2C2E1123=0001060838,416D032C202019=000106082C38,2C31=000106082C38,391F=000106082C38,2523=000106082C38,7A70416D1C29=000106082C38020F71295283,3811=000106082C38020F71295283,7A700937=000106082C386C550F197120,7A700117=00010252100F29202C7A706C55,1337=00010206700F202C807138152952,3A2E=00010206100F7020,616D0610=00010206100F20,7A2C71707D0328=00010206100F20,7A700F01=00010206100F20,7A702C3310=00010206100F20,7A702C2E3139=0001100F298020,7A702C2625=00010870556C100F2C20,1909=00010870556C100F2C20,391E=00010870556C100F2C20,2124=00010870556C100F2C20,2F80267A7D0F00=00010870556C100F2C2038,2D09=00010870556C100F2C2002,0500=00010870556C100F2C207A,2C39=00010870556C100F2C207A,2518=00010870556C100F2C207A,0B0C=00010870556C100F2C207A,2F80262911=00010870556C100F7A,032C200007=000108556C100F2C2029,7A700A07=000108556C100F2C2029,7A701332=000108556C100F20,2C2E7A70100D=000108556C100F20,7A702C2E2239=000108556C100F20,7A702C2E0A01=000108556C100F20,7A702C2E380D=0001086C100F2C20,7A70551D36=0001086C100F2C20,7A70552F1F=000108100F70552920,010D=000108100F70552920,616D0507=000108100F705529202C80713815,0B0D=000108100F705529202C8071157A,3133=000108100F7055292002,2309=000108100F7055292002,416D0002=000108100F705529207A,2F80263202=000108100F705529207A,2F80263638=000108100F705529207A,2C2E2A1A=000108100F705529207A38,2F80262414=000108100F705529207A6C,2C2E2E14=000108100F552920,7A2C71707D1404=000108100F552920,7A2C71707D0B17=000108100F552920,7A70330D=000108100F552920,7A702C172F=000108100F552920,7A702C2E3707=000108100F5529206C,616D7A702C2E302E=6C55700F197120,2C2E7A7D0C22=6C55700F197120,7A7D01026D1E02=6C550F297120,000106037A703923=6C550F297120,7A702C2E03230A=6C550F1920,7A2C71707D240C=6C550F19200210,7A2C71707D000106031A16=6C550F197120,000106037A701513=6C550F197120,7A703A2B=6C550F197120,7A701837=6C550F197120,7A702F23=6C550F197120,7A702F22=6C550F197120,7A702D07=6C550F197120,7A702C2E3922=6C550F197120,7A700102093A=6C550F197120,7A70000106031B19=6C550F197120,616D7A70071F=6C550F197120,616D7A702C2E212B=6C550F197120,616D7A702C2E000106032734=6C550F197120292C,000106037A700325=6C550F1971200001020610,7A702C122B=6C550F19712008,000106037A702411=6C100F2952,7A7055032C20010E=100F2C29528320,01023704=100F2C29528320,0102363A=100F292C206C55,000106037A702B26=100F2920,7A2C71707D01026D302C=100F7055528315,01021E08=100F7055528315,01022730=100F7055528315,01021512=100F7055528315,010200352C=100F7055528315,7A7D01026D2F1C=100F7055528315,7A7D01026D0222=100F70555283153800,01026D2412=100F70555283157A,01022230=100F70555283157A,0102060E=100F70555283157A6C,01022C3A=100F70555283157A6C,01026D1F12=100F1571292C20,01026D3B36=100F1571292C20,01026D1516=100F1571292C20,000106037A702302=100F1571292C20,000106037A701D32=100F1571292C20,000106082F8026330E=100F1571292C20,000106086D2A1C=100F1571292C20,7A7001026D313A=100F1571292C20,7A7000010603341C=100F1571292C20,416D7A70000106032B2A=100F1571292C2002,000106037A700326=100F1571292C20556C,000106037A70273A=100F1571292C2000,01026D0722=100F1571292C2000,01026D2E0C=100F1571292C206C55,000106037A701408=100F1571292C207A706C55,01022020=100F1571292C207A706C55,000106081726=100F1571292C207A6C7055,0102290E=100F1571292C207A6C7055,000106080932=100F1571292C207A6C7055,000106080D26=100F52,00010608032C20100E=100F5283153800,01027A70550B16=100F5220,2F8026000106081122=100F5220,6D010200133A=100F5220,01026D1F16=100F5220,000106037A703132=100F5220,000106083B3A=100F5220,000106082522=100F5220,00010608190A=100F5220,000106082C2E021C=100F5220,7A70000106030936=100F52202C,01026D3A2C=100F52206C55,01027A701A0C=100F52206C55,000106037A700E30=100F52206C55,000106037A700A08=100F52207A706C55,000106083204=100F52207A6C5570,01026D0B0E=100F55528315,01027A2C71707D0004=100F55528315,7A2C71707D01026D1D3A=100F55528315,7A2C71707D01026D3418=100F5552831500,7A2C71707D0102201D=100F712920,7A702C2E00010608030E36=100F71522C2920,01023635=100F715229,00010608032C20021B=7A70550F2C715220,1900=7A70550F715220,2C2E0A09=7A70556C,00010608172C=7A70556C,00010608032C200B14=7A70556C,00010608032C202914=7A70556C0F197120,2C2E0938=7A70556C0F197120,000106082C2E111E=7A70556C000108,0502=7A70556C000108,2F80260D2F=7A70556C0001082C807138152952,2D0B=7A70556C0001082C807138152952,3633=7A70556C0001082C807115295256,0C18=7A70556C0008,01020218=7A70556C0008,0102302F=7A70556C100F295220,000106082C35=7A70556C100F295220,000106081E0B=7A70556C100F2952202C807115,3130=7A70556C100F29522002,000106080506=7A70556C100F29522001,2C2E330F=7A70556C100F29522001022C8071,010F=7A70556C100F295220010200,0435=7A70556C100F295280713815,032C200614=7A70556C100F295201,032C20122C=7A70556C100F29520102,032C203B39=7A706C550F297120,0F05=7A706C550F297102,032C200D25=7A706C550F19712001,616D2233=7A706C550F19712000010608,2626=7A6C70550F197120,01021A17=7A6C70550F197120,00010608262F=7A6C70550F1971202C29,000106083529=7A6C70550F19712002,616D000106082D08=7A6C70550F197120103800,0102341F=7A6C55700F197120,2C2E172B=082C38,7A7055000106030D27=082C38,7A70000106030827=08556C100F2C20,000106037A702803=08556C100F2C20,000106037A701013=08556C100F2C20,7A7000010603262B=08556C100F2C20,7A7000010603240D=08556C100F2C20,7A70000106033631=08556C100F2C20,7A70000106030431=08556C100F20,7A702C2E000106031D35=08100F552920,000106037A701335=08100F552920,000106037A700612=08100F55292038,000106037A70";
LunarUtil2.SHEN_SHA = [
  "{s.none}",
  "{sn.tianEn}",
  "{sn.mingFei}",
  "{sn.muCang}",
  "{sn.buJiang}",
  "{sn.siXiang}",
  "{sn.mingFeiDui}",
  "{sn.wuHe}",
  "{sn.sanHe}",
  "{sn.chuShen}",
  "{sn.yueDe}",
  "{sn.yueKong}",
  "{sn.yueDeHe}",
  "{sn.yueEn}",
  "{sn.shiYin}",
  "{sn.wuFu}",
  "{sn.shengQi}",
  "{sn.jinKui}",
  "{sn.xiangRi}",
  "{sn.yinDe}",
  "{sn.liuHe}",
  "{sn.yiHou}",
  "{sn.qingLong}",
  "{sn.xuShi}",
  "{sn.mingTang}",
  "{sn.wangRi}",
  "{sn.yaoAn}",
  "{sn.guanRi}",
  "{sn.jiQi}",
  "{sn.fuDe}",
  "{sn.liuYi}",
  "{sn.jinTang}",
  "{sn.baoGuang}",
  "{sn.minRi}",
  "{sn.linRi}",
  "{sn.tianMa}",
  "{sn.jingAn}",
  "{sn.puHu}",
  "{sn.yiMa}",
  "{sn.tianHou}",
  "{sn.yangDe}",
  "{sn.tianXi}",
  "{sn.tianYi}",
  "{sn.siMing}",
  "{sn.shengXin}",
  "{sn.yuYu}",
  "{sn.shouRi}",
  "{sn.shiDe}",
  "{sn.jieShen}",
  "{sn.shiYang}",
  "{sn.tianCang}",
  "{sn.tianWu}",
  "{sn.yuTang}",
  "{sn.fuSheng}",
  "{sn.tianDe}",
  "{sn.tianDeHe}",
  "{sn.tianYuan}",
  "{sn.tianShe}",
  "{sn.tianFu}",
  "{sn.yinShen}",
  "{sn.jieChu}",
  "{sn.wuXu}",
  "{sn.wuLi}",
  "{sn.chongRi}",
  "{sn.fuRi}",
  "{sn.xueZhi}",
  "{sn.tianZei}",
  "{sn.tuFu}",
  "{sn.youHuo}",
  "{sn.baiHu}",
  "{sn.xiaoHao}",
  "{sn.zhiSi}",
  "{sn.heKui}",
  "{sn.jieSha}",
  "{sn.yueSha}",
  "{sn.yueJian}",
  "{sn.wangWang}",
  "{sn.daShi}",
  "{sn.daBai}",
  "{sn.xianChi}",
  "{sn.yanDui}",
  "{sn.zhaoYao}",
  "{sn.jiuKan}",
  "{sn.jiuJiao}",
  "{sn.tianGang}",
  "{sn.siShen}",
  "{sn.yueHai}",
  "{sn.siQi}",
  "{sn.yuePo}",
  "{sn.daHao}",
  "{sn.tianLao}",
  "{sn.yuanWu}",
  "{sn.yueYan}",
  "{sn.yueXu}",
  "{sn.guiJi}",
  "{sn.xiaoShi}",
  "{sn.tianXing}",
  "{sn.zhuQue}",
  "{sn.jiuKong}",
  "{sn.tianLi}",
  "{sn.diHuo}",
  "{sn.fourHit}",
  "{sn.daSha}",
  "{sn.gouChen}",
  "{sn.baZhuan}",
  "{sn.zaiSha}",
  "{sn.tianHuo}",
  "{sn.xueJi}",
  "{sn.tuHu}",
  "{sn.yueXing}",
  "{sn.chuShuiLong}",
  "{sn.diNang}",
  "{sn.baFeng}",
  "{sn.siFei}",
  "{sn.siJi}",
  "{sn.siQiong}",
  "{sn.wuMu}",
  "{sn.yinCuo}",
  "{sn.siHao}",
  "{sn.yangCuo}",
  "{sn.guChen}",
  "{sn.xiaoHui}",
  "{sn.daHui}",
  "{sn.baLong}",
  "{sn.qiNiao}",
  "{sn.jiuHu}",
  "{sn.liuShe}",
  "{sn.tianGou}",
  "{sn.xingHen}",
  "{sn.liaoLi}",
  "{sn.suiBo}",
  "{sn.zhuZhen}",
  "{sn.sanSang}",
  "{sn.sanYin}",
  "{sn.yinDaoChongYang}",
  "{sn.yinWei}",
  "{sn.yinYangJiaoPo}",
  "{sn.yinYangJuCuo}",
  "{sn.yinYangJiChong}",
  "{sn.guiKu}",
  "{sn.danYin}",
  "{sn.jueYin}",
  "{sn.chunYang}",
  "{sn.yangCuoYinChong}",
  "{sn.qiFu}",
  "{sn.chengRi}",
  "{sn.guYang}",
  "{sn.jueYang}",
  "{sn.chunYin}",
  "{sn.daTui}",
  "{sn.siLi}",
  "{sn.yangPoYinChong}"
];
LunarUtil2.DAY_SHEN_SHA = [
  ";000002300F14156869717A3F;01001617495C40413C425D6A;0209000C041831031906054A5E6B4B5F;033500041A1B032C06054C4D4E60;04002D321C1D1E104F50615152;05111F53546C55433C3E;062E200721220D01566E44;070B2333242F45;08360A2526242F080157583D59;091234080162463C3D5A;0A270728292A5B6364653F79;0B0237130E2B4748727A3E66;0C09020C04300F0314150568696D;0D3504031617495C40413C6F425D6A;0E38183119064A5E6B4B5F;0F001A1B032C064C4D4E60;10002D321C1D1E104F50615152;110B00111F53546C55433C3E;12360A002E200721220D015644;13002333456D;142526242F080157583F3D59;15001234080162463C3D5A;16090004270728292A5B636465;17350204130E032B47483E66;1802300F14156869;19031617495C40413C425D6A;1A1831031906054A5E6B4B5F;1B0B1A1B032C06054C4D4E;1C360A2D321C1D1E104F50615152;1D111F53546C55433C3E;1E2E200721220D01563F44;1F23334573;20090C042526242F080157583D;2135041234080162463C3D5A;22270728292A5B636465;2302130E032B47483E66;2402300F0314150568696E;250B031617495C40413C425D6A;26360A18311906054A5E6B4B5F;271A1B2C06054C4D4E60;282D321C1D1E104F506151523F;29111F53546C55433C3E;2A090C042E200721220D015644;2B350423334567;2C2526242F0857583D59;2D001234080162463C3D5A;2E00270728292A5B63646574;2F0B0002130E032B47483E66;30360A0002300F141505686975;31001617495C40413C425D6A676D;3218311906054A5E6B4B3F675F76;331A1B2C06054C4D4E60;34090C042D321C1D1E104F50615152;353504111F53546C55433C6F3E;362E200721220D5644;3723334567;382526242F08015758703D6759;390B123408016246703C3D5A84;3A360A270728292A5B636465;3B02130E2B47483E66;",
  ";00090002272A536C4C4D4E41717A;0100300F3103233C6151523F66;020004180E032406150543405D;03000C041A1D340617054A5E6B4F50;04002D1B555F;050B112526321C2B3C42654B3E60;060A2E2014100547546246;0712070D161F566A;0822192F0148453D44;092C083301575868695B633C3D;0A0937131E495C6459;0B020721282903727A3F3E5A;0C020427032A05536C4C4D4E416D;0D0C04300F03233C6F61515266;0E38180E24061543405D;0F0B001A1D3406174A5E6B4F5078;100A002D1B555F;1100112526321C2B3C42654B3E60;12002E2014100147546246;130012070D161F566A6D;140922192F080148453D44;152C083301575868695B633C3F3D44;160413031E495C6459;17020C0407212829033E5A;1802272A536C4C4D4E41;190B300F3103233C61515266;1A0A180E032406150543405D;1B1A1D340617014A5E6B4F50;1C2D1B555F;1D112526321C2B3C42654B3E60;1E092E2014100147546246;1F12070D161F56736E6A3F;200422192F080148453D44;210C042C083301575868695B633C3D;22131E495C6459;230B0207212829033E5A;240A0227032A05536C4C4D4E41;25300F31233C61515266;26180E2406150543405D;271A1D340617054A5E6B4F50;28092D1B555F;29112526321C2B3C42654B3F3E60;2A042E2014100147546246;2B0C0412070D161F566A67;2C22192F0848453D44;2D0B002C083301575868695B633C3D85;2E0A0013031E495C6459;2F0002072128293E5A;300002272A05536C4C4D4E4175;3100300F31233C6151526E676D66;3209180E2406150543405D;331A1D340617054A5E6B4F503F76;34042D1B555F;350C04112526321C2B3C6F42654B3E60;362E20141047546246;370B12070D161F566A67;380A22192F08014845703D6744;392C083301575868695B63703C3D74;3A131E495C6459;3B02072128293E5A;",
  ";00000207282931032B717A6E5D59;01000314473C5A;020A000427182526300F1D16062A054F506A;03360B00041A1906055562464066;04002D2C154A5E6B6C733F788B;0512111B0E1E17483C3E;060C2E20321C016869655F;0753544960;08350907210D230810015B63564B3D77;091324081F014C4D4E453C423D;0A2203342F57586461515244;0B02032C4341727A3E;0C0A020407282931032B055D6D59;0D360B040314473C6F5A;0E3827182526300F1D16062A4F506A3F;0F001A19065562464066;10000C2D2C154A5E6B6C86;110012111B0E1E17483C3E;123509002E20321C0168696E655F;13005354495C6D60;1407210D230810015B63564B3D7F;1537130324081F014C4D4E453C423D;160A042203342F57586461515244;17360B0204033343413E;1802072829312B5D3F59;190314473C5A;1A0C27182526300F1D16062A054F506A;1B1A1906055562464066;1C35092D2C154A5E6B6C;1D12111B0E1E17483C3E;1E2E20321C016869655F;1F5354495C60;200A0407210D230810015B63564B3D80;21360B04130324081F014C4D4E453C423D;2222342F5758646151523F44;2302033343413E;24020C072829312B055D59;2514473C5A;26120927182526300F1D16062A054F506A;271A1906055562464066;282D2C154A5E6B6C76;2912111B0E1E17483C3E;2A0A042E20321C016869655F;2B360B045354495C6760;2C07210D2308105B63564B3F3D77;2D00130324081F014C4D4E453C423D;2E000C22342F57586461515244;2F00023343413E;3035090002072829312B05755D59;310014473C676D5A;3227182526300F1D16062A054F506A67;331A1906055562464066;340A042D2C154A5E6B6C;35360B0412111B0E1E17483C6F3E;362E20321C6869653F5F;375354495C6760;380C07210D230810015B6356704B3D677774;391324081F014C4D4E45703C423D;3A350922342F57586461515244;3B023343413E;",
  ";000A00220362463C44;010B00072128291D334F50645D;02360002230605534855423F59;03000212300F24060568695A;0400042E27342A495C403C8C;050C04184A5E6B3E66788D76;06091A1B2B15014C4D4E;07352D321C14175B636151526577;0811130E16080147546C433C6A3D5F;0920070D190801563D60;0A0A032C2F104541;0B0B252631031E1F57584B3E;0C362203056246717B3C3F6D44;0D072128291D334F50645D;0E020423065348554259;0F00020C0412300F240668696E5A;1009002E12342A495C403C;113500184A5E6B3E66;12001A1B2B15014C4D4E;13002D321C14175B63615152656D77;140A11130E0316080147546C433C6F6A3D5F;150B20070D03190801563D60;1636032C2F104541733F;17252631031E1F5758727B4B3E;1804220362463C44;190C04072128291D334F50645D;1A09022306055348554259;1B3502120D0F24060568695A;1C2E27342A495C403C;1D184A5E6B3E66;1E0A381A1B2B15014C4D4E;1F0B2D321C14175B63615152657F;20363711130E0316080147546C433C6A3F3D5F;2120070D03190801563D60;2204032C2F104541;230C042526311E1F57584B3E;2409220562463C44;2535072128291D334F50645D;26022306055348554259;270212300F24060568695A;280A2E27342A495C403C6F;290B184A5E6B3E66;2A361A1B2B15014C4D4E3F81;2B2D321C14175B6361515265678074;2C0411130E03160847546C433C6A3D5F;2D000C0420070D190801566E3D60;2E09002C2F104541;2F35002526311E1F57584B3E;300022056246703C44;3100072128291D334F50645D676D;320A02230605534855426759;330B02120D0F2406056869755A;34362E27342A495C403C3F;35184A5E6B3E6676;36041A1B2B154C4D4E81;370C042D321C14175B6361515265677774;380911130E16080147546C433C6A3D675F;393520070D190801563D60;3A2C2F104541;3B2526311E1F5758704B3E87;",
  ";00001D2F10575868694F503C;0100122B1F495C5564;0209000207222829140605655D44;03000216063305474C4D4E51526A4B3F;04000C042E300F193C6159;0504182C43403E5A;06271A1E2A014A5E6B6C5B6342;070B2D1B1366;080A112526321C0815013C3D;0920032308170153546246413D;0A07210D310324565F;0B0E033448453E60;0C091D2F1005575868694F50717B3C6D;0D122B1F495C553F;0E020C04072228291406655D44;0F000204160633474C4D4E51526A4B;10002E300F193C6159;110B00182C43403E5A;120A00271A1E2A014A5E6B6C5B6342;13002D1B13036D66;14112526321C030815013C6F3D;1520032308170153546246413D;160907210D31032456735F;170E344845727B3F3E60;180C041D2F10575868694F503C;1904122B1F495C5564;1A0207222829140605655D44;1B0B0216063305474C4D4E51526A4B;1C0A2E300F193C6159;1D182C43403E5A;1E38271A1E2A014A5E6B6C5B6342;1F2D1B130366;2009112526321C030815013C3D;21202308170153546246413F3D;220C0407210D3103565F;23040E3448453E60;241D2F1005575868694F503C;250B122B1F495C5564;260A0207222829140605655D44;270216063305474C4D4E51526A4B;282E300F193C6F616E59;29182C43403E5A;2A09271A1E2A014A5E6B6C5B63427988;2B372D1B133F6766;2C0C04112526321C0308153C3D;2D0004202308170153546246413D;2E0007210D3124565F;2F0B000E3448453E60;300A001D2F1005575868694F50703C89;3100122B1F495C5564676D;320207222829140605655D6744;330216063305474C4D4E7551526A4B;34092E300F193C6159;35182C43403F3E5A;360904271A1E2A4A5E6B6C5B634278;37042D1B136766;38112526321C0815013C3D67;390B202308170153546246413D;3A0A07210D3124566E5F;3B0E03344845703E60;",
  ";003509001E2F554C4D4E453C51525D5F;010057586C646160;0200020E06100543;0300020721282923061F0565;0400042E2224533C7344;05360B04182526300F34335B633F3E74;060A1A13016246404B59;070C2D2B4A5E6B5A;0827111B0314082A0148413C3D;0920321C310316080148413C3D;0A35090319154754495C42;0B12070D1D2C174F50563E;0C1E2F05554C4D4E45717B3C51525D6D5F;0D57586C646160;0E02040E061043;0F360B0002040721282923061F653F;100A002E2224533C44;11000C182526300F34335B633E;12001A1303016246404B59;13002D032B4A5E6B6D5A;14350927111B0314082A0148413C6F3D;1520321C310316080168696A3D66;1619154754495C426E;1712070D1D2C174F5056727B3E;18041E2F554C4D4E453C51525D5F;19360B0457586C64613F60;1A0A020E06100543;1B020C0721282923061F0565;1C2E2224533C44;1D182526300F34335B633E;1E3509381A1303016246404B59;1F2D032B4A5E6B5A;2027111B14082A0148413C3D;2120321C3116080168696A3D66;22040319154754495C42;23360B0412070D1D2C174F50563F3E;240A1E2F05554C4D4E453C51525D5F;250C57586C646160;26020E06100543;27020721282923061F0565;2835092E2224533C6F44;29182526300F34335B633E;2A1A13016246404B5982;2B2D2B4A5E6B675A76;2C0427111B0314082A48413C3D;2D360B000420321C3116080168696A3F3D66;2E0A0019154754495C42;2F000C12070D1D2C174F50563E;30001E2F05554C4D4E45703C51525D5F;310057586C6461676D608E;323509020E0610054367;33020721282923061F057565;342E2224533C6E44;35182526300F34335B633E7974;3637041A13036246404B5982;37360B042D2B4A5E6B3F675A76;380A27111B14082A0148413C3D67;390C20321C3116080168696A3D66;3A0319154754495C42;3B12070D1D2C174F5056703E;",
  ";0000302007210D341556;01000217455D;020A0025262B2F060557586C5F;030B001406056246603C8F;0436000207282916105B6364656A;0537130E191F47483E;0622300F2C0168693F44;07021E33495C40413C;08090C04184A5E423D59;093504121A1B0308014C4D4E51524B3D5A;0A02272D321C1D232A4F507E61;0B1124535455433E66;0C0A2E2007210D341505566D;0D0B0217455D;0E3625262B2F0657586C;0F00140662463C4260;10000207282916105B6364656A3F79;1100130E191F47483E;1209350C0422300F032C01686944;1335000204031E33495C40413C6D;1418310308014A5E6B3D59;15121A1B0308014C4D4E51524B3D5A;160A02272D321C1D232A4F507E61;170B1124535455433C6F6E3E66;18362E2007210D341556;190217455D;1A25262B060557586C3F5F;1B14060562463C4260;1C09020C0407282916105B6364656A;1D3504130E03191F47483E;1E22300F032C01686944;1F02031E495C40413C;200A183108014A5E6B3D59;210B121A1B08014C4D4E51524B3D5A;223602272D321C1D232A4F507E61;231124535455433C3E66;242E2007210D34150556717C3F;25021745735D;26090C0425262B2F060557586C5F;27350414060562463C4260;280207282916105B6364656A74;29130E03191F47483E;2A0A22300F2C01686944;2B0B021E33495C40413C6F67;2C36381831034A5E6B3D59;2D00121A1B08014C4D4E51524B3D5A;2E0002272D321C1D232A4F507E613F;2F00112453545543727C3C3E66;3009000C042E2007210D34150556;313500020417455D676D;3225262B2F060557586C70675F;331406056246703C426084;340A0207282916105B6364656A;350B130E191F47486E3E;363622300F032C7544;37021E33495C40413C67;38183108014A5E6B3F3D675976;39121A1B08014C4D4E51524B3D5A;3A09020C04272D321C1D232A4F507E61;3B35041124535455433C3E66;",
  ";000A002E27202C2A475462464B;010B0002070D1E5666;02002F06150548456E5D;0300061705575868695B633C;040002130323495C645F;0507212829249060;0609341001534C4D4E415152;070212300F31031F3C61423F;080418220E032B080143403D44;090C041A1D14080833014A5E6B6C4F503D;0A0A022D1B16556A59;0B0B112526321C193C653E5A;0C2E27202C2A05475462464B6D;0D02070D1E5666;0E2F061548455D;0F000617575868695B633C85;10090002371323495C645F;11000721282903243F3E60;12000403341001534C4D4E415152;1300020C0412300F31031F3C61426D;140A18220E032B080143403D44;150B1A1D140833014A5E6B6C4F503D;16022D1B16556A59;17112526321C193C6F653E5A;182E27202C2A475462464B;1902070D1E5666;1A092F06150548455D;1B061705575868695B633C3F79;1C0204130323495C645F;1D0C040721282903243E60;1E0A03341001534C4D4E415152;1F0B0227300F311F3C6142;2018220E2B080143406E3D44;211A1D140833014A5E6B6C4F503D;22022D1B16556A59;23112526321C193C653E5A;24092E27202C2A0547546246717C4B;2502070D1E56733F66;26042F06150548455D;270C04061705575868695B633C;280A02130323495C645F;290B07212829243E60;2A341001534C4D4E415152;2B0212300F311F3C6F614267;2C3818220E032B0843403D44;2D001A1D140833014A5E6B5B4F503D78;2E0900022D1B16556A59;2F00112526321C19727C3C653F3E5A;3000042E27202C2A05475462464B;3100020C04070D1E56676D66;320A2F0615054845705D67;330B061705575868695B63703C74;34021323495C645F;3507212829243E60;36033410534C4D4E41755152;370212300F311F3C614267;380918220E2B080143403D6744;391A1D140833014A5E6B6C4F503F3D76;3A02042D1B16556A59;3B0C04112526321C193C653E5A;",
  ";00002E20391C246869655D59;010002345354495C5A;023509002707210D062A055B6356515277;0300132B06054C4D4E453C66;04000203142F1557586473614B3F;0512161743416A3E;060C072829310319015F;07360B02032C476C3C6E60;080A04182526300F1D1E0810014F503D;09041A081F01556246403D;0A022D224A5E6B4486;0B111B0E2333483C423E;0C35092E20321C24056869655D6D59;0D02345354495C5A;0E2707210D062A5B635651523F77;0F00132B064C4D4E453C66;1000020C03142F15575864614B;11360B001203161743416A3E;120A0004072829310319015F;13000204032C476C3C6D60;14182526300F1D1E0810014F503D;151A081F01556246403D;163509022D224A5E6B44;17111B0E2333483C6F423E;182E20321C246869655D3F59;1902345354495C5A;1A0C2707210D062A055B635651527F;1B360B3713032B06054C4D4E453C66;1C0A020403142F15575864614B;1D041203161743416A3E;1E0728293119015F;1F022C476C3C60;203509182526300F1D1E08104F503D;211A081F01556246403D;22022D224A5E6B3F447891;23111B0E2333483C423E;240C2E20321C24056869717C655D59;25360B021C5354495C6E5A;260A042707210D062A055B6356515280;270413032B06054C4D4E453C66;2802142F15575864614B;2912161743416A3E;2A35090728293119015F;2B022C476C3C6F6760;2C38182526300F1D1E08104F503F3D;2D001A081F01556246403D;2E0002092D224A5E6B4476;2F360B00111B0E233348727C3C423E;300A00042E20321C24056869655D59;31000204345354495C676D5A;322707210D062A055B6356705152677774;33132B06054C4D4E45703C66;34350902142F15575864614B;3512161743416A3E;36072829310319753F5F;37022C476C3C6760;380C182526300F1D1E0810014F503D67;39360B1A081F01556246403D;3A0A02042D224A5E6B44;3B04111B0E2333483C423E;",
  ";00090038041A221B194C4D4E44;0135000C042D321C2C335B6361655D77;02002E11130E1E06054754433C59;03001220070D0605565A;0400272F2A454142;050B252631032357583E66;06360A0324150162463C;07072128291D34174F50644B;080208015348553F3D5F;0902300F2B080168693D60;0A09041410495C403C6F;0B35090418161F4A5E6B6C5152403E;0C1A221B19054C4D4E6D44;0D2D321C2C335B6361655D77;0E2E11130E1E064754433C6E59;0F0B351220070D0306565A;10360A0027032F2A454142;1100252631032357583E66;12000324150162463C3F;1300072128291D34174F50644B6D;1409020408015348553D5F;1535020C04300F2B080168693D60;161410495C403C;1718161F4A5E6B6C51526A3E;181A221B194C4D4E4481;190B0A2E11130E031E06054754433C59;1A360A2E11130E031E06054754433C59;1B1220070D030605565A;1C27032F2A454173423F;1D252631032357583E66;1E090424150162463C;1F350C04072128291D34174F50644B;200208015348553D5F;2102300F2B080168693D60;221410495C403C92;230B18161F4A5E6B6C51526A3E7893;24360A1A221B19054C4D4E44;252D321C2C335B6361655D7F;26372E11130E031E06054754433C3F59;271220070D030605565A;280904272F2A454142;29350C042526312357583E66;2A2415016246703C;2B072128291D34174F50644B67;2C02085348556E3D5F;2D090002300F2B080168693D60;2E360A001410495C403C;2F0018161F4A5E6B6C51526A3E;30001A221B19054C4D4E717D3F4481;31002D321C2C335B6361655D676D8074;3209042E11130E1E06054754433C6F6759;33350C042720070D0605565A;34272F2A454142;35252631235758703E6687;36241562463C;370B072128291D34174F50644B67;38360A023A015348553D675F;3902300F2B08016869753D60;3A1410495C403C3F;3B18161F4A5E6B6C727D51526A3E76;",
  ";0000380C041A23104A5E6B5B63;010004122D1B13241F838A;020A002E11252622321C3406053C5D44;030B00200306330553544641;040007210D312B5659;050E031448453E5A;060E1D162F2A01575868694F503C6A;0719495C556466;0809020728292C081501515242653D;09021E081701474C4D4E3F3D;0A0C04300F3C6F614B5F;0B041843403E60;0C0A1A2310054A5E6B5B636D;0D0B122D1B1303241F838A94;0E2E11252622321C34063C5D44;0F002003063353546C624641;100007210D31032B5659;11000E031448453E5A;120900271D162F2A01575868694F503C6A;130019495C55643F6D66;14020C040728292C081501515242653D;1502041E081701474C4D4E3D;160A300F3C614B5F;170B1843403E60;181A23104A456B5B6378;19122D1B1303241F9583;1A2E11252622321C033406053C5D44;1B200306330553546C6246416E;1C0907210D31032B567359;1D0E1448453F3E5A;1E0C04271D163B2A01575868694F503C6A;1F0419495C556466;200A020728292C081501515242653D;210B021E081701474C4D4E3D;22300F3C614B5F;231843403E60;241A2310054A5E425B63;25122D1B1303241F;26092E11252622321C033406053C5D44;272006330553546C6246413F;280C0407210D312B5659;29040E1448453E5A;2A0A271D162F2A01575868694F50703C6A89;2B0B19495C55646766;2C020728292C0815515242653D;2D00021E081701474C4D4E3D;2E00300F3C614B5F;2F001843403E60;3009001A2310054A5E6B5B63717D7988;310037122D1B13241F3F676D;320C042E11252622321C3406053C6F5D6744;33042006330553546C624641;340A07210D312B5659;350B0E03144845703E5A;36271D162F2A575868694F503C6A;3719495C55646766;38020728292C081501515242653D67;39021E081701474C4D4E756E3D;3A09300F3C614B5F;3B184340727D3F3E60;",
  ";000A003837041A1316624640425D6A5F;01360B00042D194A5E6B4B60;020009111B032C06100548413C;030020321C310310061F056869;0400224754495C7344;05070D1D334F505651523F3E;063509232F01554C4D4E453C59;070C24575864615A;0802270E34082A01433D;09020721282908016E653D66;0A0A042B15536C3C6F;0B360B0412182526300F14175B633E;0C1A13031605624640425D6A6D5F;0D2D03194A5E6B4B60;0E2E111B33061048413C;0F0020321C31031E061F68693F;1035090022034754495C44;11000C070D1D334F505651523E;1200232F01554C4D4E453C59;130024575864616D5A;140A0204270E0F082A01433D;15360B0204072128290801653D66;162B15536C3C;17121825260D0F14175B633E;181A1316624640425D6A5F82;192D03194A5E6B4B3F60;1A35092E111B032C061048413C;1B0C20321C31031E061F056869;1C224754495C44;1D07121D334F505651523E;1E0A04232F01554C4D4E453C59;1F360B0424575864615A;2002270E34082A01433D;2102072128290801653D66;222B15536C3C;2312182526300F14175B633F3E;2435091A13031605624640425D6A5F;250C2D03194A5E6B4B60;262E111B2C06100548413C;2720321C311E061F056869;280A04224746495C44;29360B04070D1D334F505651523E;2A232F01554C4D4E45703C59;2B2457586461675A96;2C02270E34082A433D;2D0002072128290801653F3D66;2E3509002B15536C3C;2F000C12182526300F14175B633E;30001A1316624640717D425D6A5F82;31002D194A5E6B4B676D6076;320A042E111B2C06100548413C6F67;33360B0420321C311E061F0568696E;3422034754495C44;35070D1D334F50567051523E;36232F554C4D4E453C59;3724575864613F675A;38350902270E34082A01433D67;39020C07212829080175653D66;3A2B15536C3C;3B12182526300F14175B63727D3E7974;"
];
var Holiday = class _Holiday {
  static {
    __name(this, "Holiday");
  }
  constructor(day, name, work, target) {
    this._day = _Holiday._ymd(day);
    this._name = name;
    this._work = work;
    this._target = _Holiday._ymd(target);
  }
  static _ymd(s) {
    return s.indexOf("-") < 0 ? s.substring(0, 4) + "-" + s.substring(4, 6) + "-" + s.substring(6) : s;
  }
  getDay() {
    return this._day;
  }
  setDay(value) {
    this._day = _Holiday._ymd(value);
  }
  getName() {
    return this._name;
  }
  setName(value) {
    this._name = value;
  }
  isWork() {
    return this._work;
  }
  setWork(value) {
    this._work = value;
  }
  getTarget() {
    return this._target;
  }
  setTarget(value) {
    this._target = _Holiday._ymd(value);
  }
  toString() {
    return this._day + " " + this._name + (this._work ? "调休" : "") + " " + this._target;
  }
};
var _HolidayUtil = class {
  static {
    __name(this, "_HolidayUtil");
  }
  static _padding(n) {
    return (n < 10 ? "0" : "") + n;
  }
  static _findForward(key) {
    const start = _HolidayUtil._DATA_IN_USE.indexOf(key);
    if (start < 0) {
      return null;
    }
    let right = _HolidayUtil._DATA_IN_USE.substring(start);
    const n = right.length % _HolidayUtil._SIZE;
    if (n > 0) {
      right = right.substring(n);
    }
    while (0 !== right.indexOf(key) && right.length >= _HolidayUtil._SIZE) {
      right = right.substring(_HolidayUtil._SIZE);
    }
    return right;
  }
  static _findBackward(key) {
    const start = _HolidayUtil._DATA_IN_USE.lastIndexOf(key);
    if (start < 0) {
      return null;
    }
    const keySize = key.length;
    let left = _HolidayUtil._DATA_IN_USE.substring(0, start + keySize);
    let size = left.length;
    const n = size % _HolidayUtil._SIZE;
    if (n > 0) {
      left = left.substring(0, size - n);
    }
    size = left.length;
    while (size - keySize !== left.lastIndexOf(key) && size >= _HolidayUtil._SIZE) {
      left = left.substring(0, size - _HolidayUtil._SIZE);
      size = left.length;
    }
    return left;
  }
  static _buildHolidayForward(s) {
    const day = s.substring(0, 8);
    const name = _HolidayUtil._NAMES_IN_USE[s.charCodeAt(8) - _HolidayUtil._ZERO];
    const work = s.charCodeAt(9) === _HolidayUtil._ZERO;
    const target = s.substring(10, 18);
    return new Holiday(day, name, work, target);
  }
  static _buildHolidayBackward(s) {
    const size = s.length;
    const day = s.substring(size - 18, size - 10);
    const name = _HolidayUtil._NAMES_IN_USE[s.charCodeAt(size - 10) - _HolidayUtil._ZERO];
    const work = s.charCodeAt(size - 9) === _HolidayUtil._ZERO;
    const target = s.substring(size - 8);
    return new Holiday(day, name, work, target);
  }
  static _findHolidaysForward(key) {
    const l = [];
    let s = _HolidayUtil._findForward(key);
    if (null == s) {
      return l;
    }
    while (0 === s.indexOf(key)) {
      l.push(_HolidayUtil._buildHolidayForward(s));
      s = s.substring(_HolidayUtil._SIZE);
    }
    return l;
  }
  static _findHolidaysBackward(key) {
    const l = [];
    let s = _HolidayUtil._findBackward(key);
    if (null == s) {
      return l;
    }
    let size = s.length;
    const keySize = key.length;
    while (size - keySize === s.lastIndexOf(key)) {
      l.push(_HolidayUtil._buildHolidayBackward(s));
      s = s.substring(0, size - _HolidayUtil._SIZE);
      size = s.length;
    }
    l.reverse();
    return l;
  }
  static getHoliday(yearOrYmd, month = 0, day = 0) {
    const l = month == 0 || day == 0 ? _HolidayUtil._findHolidaysForward((yearOrYmd + "").replace(/-/g, "")) : _HolidayUtil._findHolidaysForward(yearOrYmd + _HolidayUtil._padding(month) + _HolidayUtil._padding(day));
    return l.length < 1 ? null : l[0];
  }
  static getHolidays(yearOrYmd, month = 0) {
    if (month == 0) {
      return _HolidayUtil._findHolidaysForward((yearOrYmd + "").replace(/-/g, ""));
    }
    return _HolidayUtil._findHolidaysForward(yearOrYmd + _HolidayUtil._padding(month));
  }
  static getHolidaysByTarget(yearOrYmd, month = 0) {
    if (month == 0) {
      return _HolidayUtil._findHolidaysBackward((yearOrYmd + "").replace(/-/g, ""));
    }
    return _HolidayUtil._findHolidaysBackward(yearOrYmd + _HolidayUtil._padding(month));
  }
  static _fixNames(names) {
    if (names) {
      _HolidayUtil._NAMES_IN_USE = names;
    }
  }
  static _fixData(data) {
    if (!data) {
      return;
    }
    const append = [];
    while (data.length >= _HolidayUtil._SIZE) {
      const segment = data.substring(0, _HolidayUtil._SIZE);
      const day = segment.substring(0, 8);
      const remove = _HolidayUtil._TAG_REMOVE == segment.substring(8, 9);
      const holiday = _HolidayUtil.getHoliday(day);
      if (!holiday) {
        if (!remove) {
          append.push(segment);
        }
      } else {
        let nameIndex = -1;
        for (let i = 0, j = _HolidayUtil._NAMES_IN_USE.length; i < j; i++) {
          if (_HolidayUtil._NAMES_IN_USE[i] === holiday.getName()) {
            nameIndex = i;
            break;
          }
        }
        if (nameIndex > -1) {
          const old = day + String.fromCharCode(nameIndex + _HolidayUtil._ZERO) + (holiday.isWork() ? "0" : "1") + holiday.getTarget().replace(/-/g, "");
          _HolidayUtil._DATA_IN_USE = _HolidayUtil._DATA_IN_USE.replace(new RegExp(old, "g"), remove ? "" : segment);
        }
      }
      data = data.substring(_HolidayUtil._SIZE);
    }
    if (append.length > 0) {
      _HolidayUtil._DATA_IN_USE += append.join("");
    }
  }
  static fix(a, b) {
    if (!b) {
      if (Array.isArray(a)) {
        _HolidayUtil._fixNames(a);
      } else {
        _HolidayUtil._fixData(a);
      }
    } else {
      if (Array.isArray(a)) {
        _HolidayUtil._fixNames(a);
      }
      _HolidayUtil._fixData(b);
    }
  }
};
var HolidayUtil = _HolidayUtil;
HolidayUtil.NAMES = ["元旦节", "春节", "清明节", "劳动节", "端午节", "中秋节", "国庆节", "国庆中秋", "抗战胜利日"];
HolidayUtil.DATA = "200112290020020101200112300020020101200201010120020101200201020120020101200201030120020101200202091020020212200202101020020212200202121120020212200202131120020212200202141120020212200202151120020212200202161120020212200202171120020212200202181120020212200204273020020501200204283020020501200205013120020501200205023120020501200205033120020501200205043120020501200205053120020501200205063120020501200205073120020501200209286020021001200209296020021001200210016120021001200210026120021001200210036120021001200210046120021001200210056120021001200210066120021001200210076120021001200301010120030101200302011120030201200302021120030201200302031120030201200302041120030201200302051120030201200302061120030201200302071120030201200302081020030201200302091020030201200304263020030501200304273020030501200305013120030501200305023120030501200305033120030501200305043120030501200305053120030501200305063120030501200305073120030501200309276020031001200309286020031001200310016120031001200310026120031001200310036120031001200310046120031001200310056120031001200310066120031001200310076120031001200401010120040101200401171020040122200401181020040122200401221120040122200401231120040122200401241120040122200401251120040122200401261120040122200401271120040122200401281120040122200405013120040501200405023120040501200405033120040501200405043120040501200405053120040501200405063120040501200405073120040501200405083020040501200405093020040501200410016120041001200410026120041001200410036120041001200410046120041001200410056120041001200410066120041001200410076120041001200410096020041001200410106020041001200501010120050101200501020120050101200501030120050101200502051020050209200502061020050209200502091120050209200502101120050209200502111120050209200502121120050209200502131120050209200502141120050209200502151120050209200504303020050501200505013120050501200505023120050501200505033120050501200505043120050501200505053120050501200505063120050501200505073120050501200505083020050501200510016120051001200510026120051001200510036120051001200510046120051001200510056120051001200510066120051001200510076120051001200510086020051001200510096020051001200512310020060101200601010120060101200601020120060101200601030120060101200601281020060129200601291120060129200601301120060129200601311120060129200602011120060129200602021120060129200602031120060129200602041120060129200602051020060129200604293020060501200604303020060501200605013120060501200605023120060501200605033120060501200605043120060501200605053120060501200605063120060501200605073120060501200609306020061001200610016120061001200610026120061001200610036120061001200610046120061001200610056120061001200610066120061001200610076120061001200610086020061001200612300020070101200612310020070101200701010120070101200701020120070101200701030120070101200702171020070218200702181120070218200702191120070218200702201120070218200702211120070218200702221120070218200702231120070218200702241120070218200702251020070218200704283020070501200704293020070501200705013120070501200705023120070501200705033120070501200705043120070501200705053120070501200705063120070501200705073120070501200709296020071001200709306020071001200710016120071001200710026120071001200710036120071001200710046120071001200710056120071001200710066120071001200710076120071001200712290020080101200712300120080101200712310120080101200801010120080101200802021020080206200802031020080206200802061120080206200802071120080206200802081120080206200802091120080206200802101120080206200802111120080206200802121120080206200804042120080404200804052120080404200804062120080404200805013120080501200805023120080501200805033120080501200805043020080501200806074120080608200806084120080608200806094120080608200809135120080914200809145120080914200809155120080914200809276020081001200809286020081001200809296120081001200809306120081001200810016120081001200810026120081001200810036120081001200810046120081001200810056120081001200901010120090101200901020120090101200901030120090101200901040020090101200901241020090125200901251120090125200901261120090125200901271120090125200901281120090125200901291120090125200901301120090125200901311120090125200902011020090125200904042120090404200904052120090404200904062120090404200905013120090501200905023120090501200905033120090501200905284120090528200905294120090528200905304120090528200905314020090528200909276020091001200910016120091001200910026120091001200910036120091001200910046120091001200910055120091003200910065120091003200910075120091003200910085120091003200910105020091003201001010120100101201001020120100101201001030120100101201002131120100213201002141120100213201002151120100213201002161120100213201002171120100213201002181120100213201002191120100213201002201020100213201002211020100213201004032120100405201004042120100405201004052120100405201005013120100501201005023120100501201005033120100501201006124020100616201006134020100616201006144120100616201006154120100616201006164120100616201009195020100922201009225120100922201009235120100922201009245120100922201009255020100922201009266020101001201010016120101001201010026120101001201010036120101001201010046120101001201010056120101001201010066120101001201010076120101001201010096020101001201101010120110101201101020120110101201101030120110101201101301020110203201102021120110203201102031120110203201102041120110203201102051120110203201102061120110203201102071120110203201102081120110203201102121020110203201104022020110405201104032120110405201104042120110405201104052120110405201104303120110501201105013120110501201105023120110501201106044120110606201106054120110606201106064120110606201109105120110912201109115120110912201109125120110912201110016120111001201110026120111001201110036120111001201110046120111001201110056120111001201110066120111001201110076120111001201110086020111001201110096020111001201112310020120101201201010120120101201201020120120101201201030120120101201201211020120123201201221120120123201201231120120123201201241120120123201201251120120123201201261120120123201201271120120123201201281120120123201201291020120123201203312020120404201204012020120404201204022120120404201204032120120404201204042120120404201204283020120501201204293120120501201204303120120501201205013120120501201205023020120501201206224120120623201206234120120623201206244120120623201209295020120930201209305120120930201210016120121001201210026120121001201210036120121001201210046120121001201210056120121001201210066120121001201210076120121001201210086020121001201301010120130101201301020120130101201301030120130101201301050020130101201301060020130101201302091120130210201302101120130210201302111120130210201302121120130210201302131120130210201302141120130210201302151120130210201302161020130210201302171020130210201304042120130404201304052120130404201304062120130404201304273020130501201304283020130501201304293120130501201304303120130501201305013120130501201306084020130612201306094020130612201306104120130612201306114120130612201306124120130612201309195120130919201309205120130919201309215120130919201309225020130919201309296020131001201310016120131001201310026120131001201310036120131001201310046120131001201310056120131001201310066120131001201310076120131001201401010120140101201401261020140131201401311120140131201402011120140131201402021120140131201402031120140131201402041120140131201402051120140131201402061120140131201402081020140131201404052120140405201404062120140405201404072120140405201405013120140501201405023120140501201405033120140501201405043020140501201405314120140602201406014120140602201406024120140602201409065120140908201409075120140908201409085120140908201409286020141001201410016120141001201410026120141001201410036120141001201410046120141004201410056120141001201410066120141001201410076120141001201410116020141001201501010120150101201501020120150101201501030120150101201501040020150101201502151020150219201502181120150219201502191120150219201502201120150219201502211120150219201502221120150219201502231120150219201502241120150219201502281020150219201504042120150405201504052120150405201504062120150405201505013120150501201505023120150501201505033120150501201506204120150620201506214120150620201506224120150620201509038120150903201509048120150903201509058120150903201509068020150903201509265120150927201509275120150927201510016120151001201510026120151001201510036120151001201510046120151004201510056120151001201510066120151001201510076120151001201510106020151001201601010120160101201601020120160101201601030120160101201602061020160208201602071120160208201602081120160208201602091120160208201602101120160208201602111120160208201602121120160208201602131120160208201602141020160208201604022120160404201604032120160404201604042120160404201604303120160501201605013120160501201605023120160501201606094120160609201606104120160609201606114120160609201606124020160609201609155120160915201609165120160915201609175120160915201609185020160915201610016120161001201610026120161001201610036120161001201610046120161001201610056120161001201610066120161001201610076120161001201610086020161001201610096020161001201612310120170101201701010120170101201701020120170101201701221020170128201701271120170128201701281120170128201701291120170128201701301120170128201701311120170128201702011120170128201702021120170128201702041020170128201704012020170404201704022120170404201704032120170404201704042120170404201704293120170501201704303120170501201705013120170501201705274020170530201705284120170530201705294120170530201705304120170530201709306020171001201710016120171001201710026120171001201710036120171001201710045120171004201710056120171001201710066120171001201710076120171001201710086120171001201712300120180101201712310120180101201801010120180101201802111020180216201802151120180216201802161120180216201802171120180216201802181120180216201802191120180216201802201120180216201802211120180216201802241020180216201804052120180405201804062120180405201804072120180405201804082020180405201804283020180501201804293120180501201804303120180501201805013120180501201806164120180618201806174120180618201806184120180618201809225120180924201809235120180924201809245120180924201809296020181001201809306020181001201810016120181001201810026120181001201810036120181001201810046120181001201810056120181001201810066120181001201810076120181001201812290020190101201812300120190101201812310120190101201901010120190101201902021020190205201902031020190205201902041120190205201902051120190205201902061120190205201902071120190205201902081120190205201902091120190205201902101120190205201904052120190405201904062120190405201904072120190405201904283020190501201905013120190501201905023120190501201905033120190501201905043120190501201905053020190501201906074120190607201906084120190607201906094120190607201909135120190913201909145120190913201909155120190913201909296020191001201910016120191001201910026120191001201910036120191001201910046120191001201910056120191001201910066120191001201910076120191001201910126020191001202001010120200101202001191020200125202001241120200125202001251120200125202001261120200125202001271120200125202001281120200125202001291120200125202001301120200125202001311120200125202002011120200125202002021120200125202004042120200404202004052120200404202004062120200404202004263020200501202005013120200501202005023120200501202005033120200501202005043120200501202005053120200501202005093020200501202006254120200625202006264120200625202006274120200625202006284020200625202009277020201001202010017120201001202010026120201001202010036120201001202010046120201001202010056120201001202010066120201001202010076120201001202010086120201001202010106020201001202101010120210101202101020120210101202101030120210101202102071020210212202102111120210212202102121120210212202102131120210212202102141120210212202102151120210212202102161120210212202102171120210212202102201020210212202104032120210404202104042120210404202104052120210404202104253020210501202105013120210501202105023120210501202105033120210501202105043120210501202105053120210501202105083020210501202106124120210614202106134120210614202106144120210614202109185020210921202109195120210921202109205120210921202109215120210921202109266020211001202110016120211001202110026120211001202110036120211001202110046120211001202110056120211001202110066120211001202110076120211001202110096020211001202201010120220101202201020120220101202201030120220101202201291020220201202201301020220201202201311120220201202202011120220201202202021120220201202202031120220201202202041120220201202202051120220201202202061120220201202204022020220405202204032120220405202204042120220405202204052120220405202204243020220501202204303120220501202205013120220501202205023120220501202205033120220501202205043120220501202205073020220501202206034120220603202206044120220603202206054120220603202209105120220910202209115120220910202209125120220910202210016120221001202210026120221001202210036120221001202210046120221001202210056120221001202210066120221001202210076120221001202210086020221001202210096020221001202212310120230101202301010120230101202301020120230101202301211120230122202301221120230122202301231120230122202301241120230122202301251120230122202301261120230122202301271120230122202301281020230122202301291020230122202304052120230405202304233020230501202304293120230501202304303120230501202305013120230501202305023120230501202305033120230501202305063020230501202306224120230622202306234120230622202306244120230622202306254020230622202309295120230929202309306120231001202310016120231001202310026120231001202310036120231001202310046120231001202310056120231001202310066120231001202310076020231001202310086020231001202312300120240101202312310120240101202401010120240101202402041020240210202402101120240210202402111120240210202402121120240210202402131120240210202402141120240210202402151120240210202402161120240210202402171120240210202402181020240210202404042120240404202404052120240404202404062120240404202404072020240404202404283020240501202405013120240501202405023120240501202405033120240501202405043120240501202405053120240501202405113020240501202406084120240610202406094120240610202406104120240610202409145020240917202409155120240917202409165120240917202409175120240917202409296020241001202410016120241001202410026120241001202410036120241001202410046120241001202410056120241001202410066120241001202410076120241001202410126020241001202501010120250101202501261020250129202501281120250129202501291120250129202501301120250129202501311120250129202502011120250129202502021120250129202502031120250129202502041120250129202502081020250129202504042120250404202504052120250404202504062120250404202504273020250501202505013120250501202505023120250501202505033120250501202505043120250501202505053120250501202505314120250531202506014120250531202506024120250531202509287020251001202510017120251001202510027120251001202510037120251001202510047120251001202510057120251001202510067120251001202510077120251001202510087120251001202510117020251001202601010120260101202601020120260101202601030120260101202601040020260101202602141020260217202602151120260217202602161120260217202602171120260217202602181120260217202602191120260217202602201120260217202602211120260217202602221120260217202602231120260217202602281020260217202604042120260405202604052120260405202604062120260405202605013120260501202605023120260501202605033120260501202605043120260501202605053120260501202605093020260501202606194120260619202606204120260619202606214120260619202609206020261001202609255120260925202609265120260925202609275120260925202610016120261001202610026120261001202610036120261001202610046120261001202610056120261001202610066120261001202610076120261001202610106020261001";
HolidayUtil._SIZE = 18;
HolidayUtil._ZERO = "0".charCodeAt(0);
HolidayUtil._TAG_REMOVE = "~";
HolidayUtil._NAMES_IN_USE = _HolidayUtil.NAMES;
HolidayUtil._DATA_IN_USE = _HolidayUtil.DATA;
var JieQi = class {
  static {
    __name(this, "JieQi");
  }
  constructor(name, solar) {
    let jie = false, qi = false;
    for (let i = 0, j = LunarUtil2.JIE_QI.length; i < j; i++) {
      if (LunarUtil2.JIE_QI[i] === name) {
        if (i % 2 == 0) {
          qi = true;
        } else {
          jie = true;
        }
        break;
      }
    }
    this._name = name;
    this._solar = solar;
    this._jie = jie;
    this._qi = qi;
  }
  getName() {
    return this._name;
  }
  getSolar() {
    return this._solar;
  }
  setName(name) {
    this._name = name;
  }
  setSolar(solar) {
    this._solar = solar;
  }
  isJie() {
    return this._jie;
  }
  isQi() {
    return this._qi;
  }
  toString() {
    return this.getName();
  }
};
var LiuYue = class {
  static {
    __name(this, "LiuYue");
  }
  constructor(liuNian, index) {
    this._liuNian = liuNian;
    this._index = index;
  }
  getIndex() {
    return this._index;
  }
  getMonthInChinese() {
    return LunarUtil2.MONTH[this._index + 1];
  }
  getGanZhi() {
    const yearGanIndex = LunarUtil2.find(this._liuNian.getGanZhi(), LunarUtil2.GAN).index - 1;
    const offset = [2, 4, 6, 8, 0][yearGanIndex % 5];
    const gan = LunarUtil2.GAN[(this._index + offset) % 10 + 1];
    const zhi = LunarUtil2.ZHI[(this._index + LunarUtil2.BASE_MONTH_ZHI_INDEX) % 12 + 1];
    return gan + zhi;
  }
  getXun() {
    return LunarUtil2.getXun(this.getGanZhi());
  }
  getXunKong() {
    return LunarUtil2.getXunKong(this.getGanZhi());
  }
};
var TaoFestival = class {
  static {
    __name(this, "TaoFestival");
  }
  constructor(name, remark = "") {
    this._name = name;
    this._remark = remark;
  }
  getName() {
    return this._name;
  }
  getRemark() {
    return this._remark;
  }
  toString() {
    return this._name;
  }
  toFullString() {
    const l = [this._name];
    if (this._remark) {
      l.push("[" + this._remark + "]");
    }
    return l.join("");
  }
};
var TaoUtil = class {
  static {
    __name(this, "TaoUtil");
  }
};
TaoUtil.SAN_HUI = ["1-7", "7-7", "10-15"];
TaoUtil.SAN_YUAN = ["1-15", "7-15", "10-15"];
TaoUtil.WU_LA = ["1-1", "5-5", "7-7", "10-1", "12-8"];
TaoUtil.AN_WU = ["{dz.wei}", "{dz.xu}", "{dz.chen}", "{dz.yin}", "{dz.wu}", "{dz.zi}", "{dz.you}", "{dz.shen}", "{dz.si}", "{dz.hai}", "{dz.mao}", "{dz.chou}"];
TaoUtil.BA_HUI = {
  "{jz.bingWu}": "天会",
  "{jz.renWu}": "地会",
  "{jz.renZi}": "人会",
  "{jz.gengWu}": "日会",
  "{jz.gengShen}": "月会",
  "{jz.xinYou}": "星辰会",
  "{jz.jiaChen}": "五行会",
  "{jz.jiaXu}": "四时会"
};
TaoUtil.BA_JIE = {
  "{jq.liChun}": "东北方度仙上圣天尊同梵炁始青天君下降",
  "{jq.chunFen}": "东方玉宝星上天尊同青帝九炁天君下降",
  "{jq.liXia}": "东南方好生度命天尊同梵炁始丹天君下降",
  "{jq.xiaZhi}": "南方玄真万福天尊同赤帝三炁天君下降",
  "{jq.liQiu}": "西南方太灵虚皇天尊同梵炁始素天君下降",
  "{jq.qiuFen}": "西方太妙至极天尊同白帝七炁天君下降",
  "{jq.liDong}": "西北方无量太华天尊同梵炁始玄天君下降",
  "{jq.dongZhi}": "北方玄上玉宸天尊同黑帝五炁天君下降"
};
TaoUtil.FESTIVAL = {
  "1-1": [new TaoFestival("天腊之辰", "天腊，此日五帝会于东方九炁青天")],
  "1-3": [new TaoFestival("郝真人圣诞"), new TaoFestival("孙真人圣诞")],
  "1-5": [new TaoFestival("孙祖清静元君诞")],
  "1-7": [new TaoFestival("举迁赏会", "此日上元赐福，天官同地水二官考校罪福")],
  "1-9": [new TaoFestival("玉皇上帝圣诞")],
  "1-13": [new TaoFestival("关圣帝君飞升")],
  "1-15": [new TaoFestival("上元天官圣诞"), new TaoFestival("老祖天师圣诞")],
  "1-19": [new TaoFestival("长春邱真人(邱处机)圣诞")],
  "1-28": [new TaoFestival("许真君(许逊天师)圣诞")],
  "2-1": [new TaoFestival("勾陈天皇大帝圣诞"), new TaoFestival("长春刘真人(刘渊然)圣诞")],
  "2-2": [new TaoFestival("土地正神诞"), new TaoFestival("姜太公圣诞")],
  "2-3": [new TaoFestival("文昌梓潼帝君圣诞")],
  "2-6": [new TaoFestival("东华帝君圣诞")],
  "2-13": [new TaoFestival("度人无量葛真君圣诞")],
  "2-15": [new TaoFestival("太清道德天尊(太上老君)圣诞")],
  "2-19": [new TaoFestival("慈航真人圣诞")],
  "3-1": [new TaoFestival("谭祖(谭处端)长真真人圣诞")],
  "3-3": [new TaoFestival("玄天上帝圣诞")],
  "3-6": [new TaoFestival("眼光娘娘圣诞")],
  "3-15": [new TaoFestival("天师张大真人圣诞"), new TaoFestival("财神赵公元帅圣诞")],
  "3-16": [new TaoFestival("三茅真君得道之辰"), new TaoFestival("中岳大帝圣诞")],
  "3-18": [new TaoFestival("王祖(王处一)玉阳真人圣诞"), new TaoFestival("后土娘娘圣诞")],
  "3-19": [new TaoFestival("太阳星君圣诞")],
  "3-20": [new TaoFestival("子孙娘娘圣诞")],
  "3-23": [new TaoFestival("天后妈祖圣诞")],
  "3-26": [new TaoFestival("鬼谷先师诞")],
  "3-28": [new TaoFestival("东岳大帝圣诞")],
  "4-1": [new TaoFestival("长生谭真君成道之辰")],
  "4-10": [new TaoFestival("何仙姑圣诞")],
  "4-14": [new TaoFestival("吕祖纯阳祖师圣诞")],
  "4-15": [new TaoFestival("钟离祖师圣诞")],
  "4-18": [new TaoFestival("北极紫微大帝圣诞"), new TaoFestival("泰山圣母碧霞元君诞"), new TaoFestival("华佗神医先师诞")],
  "4-20": [new TaoFestival("眼光圣母娘娘诞")],
  "4-28": [new TaoFestival("神农先帝诞")],
  "5-1": [new TaoFestival("南极长生大帝圣诞")],
  "5-5": [new TaoFestival("地腊之辰", "地腊，此日五帝会于南方三炁丹天"), new TaoFestival("南方雷祖圣诞"), new TaoFestival("地祗温元帅圣诞"), new TaoFestival("雷霆邓天君圣诞")],
  "5-11": [new TaoFestival("城隍爷圣诞")],
  "5-13": [new TaoFestival("关圣帝君降神"), new TaoFestival("关平太子圣诞")],
  "5-18": [new TaoFestival("张天师圣诞")],
  "5-20": [new TaoFestival("马祖丹阳真人圣诞")],
  "5-29": [new TaoFestival("紫青白祖师圣诞")],
  "6-1": [new TaoFestival("南斗星君下降")],
  "6-2": [new TaoFestival("南斗星君下降")],
  "6-3": [new TaoFestival("南斗星君下降")],
  "6-4": [new TaoFestival("南斗星君下降")],
  "6-5": [new TaoFestival("南斗星君下降")],
  "6-6": [new TaoFestival("南斗星君下降")],
  "6-10": [new TaoFestival("刘海蟾祖师圣诞")],
  "6-15": [new TaoFestival("灵官王天君圣诞")],
  "6-19": [new TaoFestival("慈航(观音)成道日")],
  "6-23": [new TaoFestival("火神圣诞")],
  "6-24": [new TaoFestival("南极大帝中方雷祖圣诞"), new TaoFestival("关圣帝君圣诞")],
  "6-26": [new TaoFestival("二郎真君圣诞")],
  "7-7": [new TaoFestival("道德腊之辰", "道德腊，此日五帝会于西方七炁素天"), new TaoFestival("庆生中会", "此日中元赦罪，地官同天水二官考校罪福")],
  "7-12": [new TaoFestival("西方雷祖圣诞")],
  "7-15": [new TaoFestival("中元地官大帝圣诞")],
  "7-18": [new TaoFestival("王母娘娘圣诞")],
  "7-20": [new TaoFestival("刘祖(刘处玄)长生真人圣诞")],
  "7-22": [new TaoFestival("财帛星君文财神增福相公李诡祖圣诞")],
  "7-26": [new TaoFestival("张三丰祖师圣诞")],
  "8-1": [new TaoFestival("许真君飞升日")],
  "8-3": [new TaoFestival("九天司命灶君诞")],
  "8-5": [new TaoFestival("北方雷祖圣诞")],
  "8-10": [new TaoFestival("北岳大帝诞辰")],
  "8-15": [new TaoFestival("太阴星君诞")],
  "9-1": [new TaoFestival("北斗九皇降世之辰")],
  "9-2": [new TaoFestival("北斗九皇降世之辰")],
  "9-3": [new TaoFestival("北斗九皇降世之辰")],
  "9-4": [new TaoFestival("北斗九皇降世之辰")],
  "9-5": [new TaoFestival("北斗九皇降世之辰")],
  "9-6": [new TaoFestival("北斗九皇降世之辰")],
  "9-7": [new TaoFestival("北斗九皇降世之辰")],
  "9-8": [new TaoFestival("北斗九皇降世之辰")],
  "9-9": [new TaoFestival("北斗九皇降世之辰"), new TaoFestival("斗姥元君圣诞"), new TaoFestival("重阳帝君圣诞"), new TaoFestival("玄天上帝飞升"), new TaoFestival("酆都大帝圣诞")],
  "9-22": [new TaoFestival("增福财神诞")],
  "9-23": [new TaoFestival("萨翁真君圣诞")],
  "9-28": [new TaoFestival("五显灵官马元帅圣诞")],
  "10-1": [new TaoFestival("民岁腊之辰", "民岁腊，此日五帝会于北方五炁黑天"), new TaoFestival("东皇大帝圣诞")],
  "10-3": [new TaoFestival("三茅应化真君圣诞")],
  "10-6": [new TaoFestival("天曹诸司五岳五帝圣诞")],
  "10-15": [new TaoFestival("下元水官大帝圣诞"), new TaoFestival("建生大会", "此日下元解厄，水官同天地二官考校罪福")],
  "10-18": [new TaoFestival("地母娘娘圣诞")],
  "10-19": [new TaoFestival("长春邱真君飞升")],
  "10-20": [new TaoFestival("虚靖天师(即三十代天师弘悟张真人)诞")],
  "11-6": [new TaoFestival("西岳大帝圣诞")],
  "11-9": [new TaoFestival("湘子韩祖圣诞")],
  "11-11": [new TaoFestival("太乙救苦天尊圣诞")],
  "11-26": [new TaoFestival("北方五道圣诞")],
  "12-8": [new TaoFestival("王侯腊之辰", "王侯腊，此日五帝会于上方玄都玉京")],
  "12-16": [new TaoFestival("南岳大帝圣诞"), new TaoFestival("福德正神诞")],
  "12-20": [new TaoFestival("鲁班先师圣诞")],
  "12-21": [new TaoFestival("天猷上帝圣诞")],
  "12-22": [new TaoFestival("重阳祖师圣诞")],
  "12-23": [new TaoFestival("祭灶王", "最适宜谢旧年太岁，开启拜新年太岁")],
  "12-25": [new TaoFestival("玉帝巡天"), new TaoFestival("天神下降")],
  "12-29": [new TaoFestival("清静孙真君(孙不二)成道")]
};
var FotoFestival = class {
  static {
    __name(this, "FotoFestival");
  }
  constructor(name, result = "", everyMonth = false, remark = "") {
    this._name = name;
    this._result = result ? result : "";
    this._everyMonth = everyMonth;
    this._remark = remark;
  }
  getName() {
    return this._name;
  }
  getResult() {
    return this._result;
  }
  isEveryMonth() {
    return this._everyMonth;
  }
  getRemark() {
    return this._remark;
  }
  toString() {
    return this._name;
  }
  toFullString() {
    const l = [this._name];
    if (this._result) {
      l.push(this._result);
    }
    if (this._remark) {
      l.push(this._remark);
    }
    return l.join(" ");
  }
};
var _FotoUtil = class {
  static {
    __name(this, "_FotoUtil");
  }
  static getXiu(month, day) {
    return _FotoUtil.XIU_27[(_FotoUtil.XIU_OFFSET[Math.abs(month) - 1] + day - 1) % _FotoUtil.XIU_27.length];
  }
};
var FotoUtil = _FotoUtil;
FotoUtil.DAY_ZHAI_GUAN_YIN = ["1-8", "2-7", "2-9", "2-19", "3-3", "3-6", "3-13", "4-22", "5-3", "5-17", "6-16", "6-18", "6-19", "6-23", "7-13", "8-16", "9-19", "9-23", "10-2", "11-19", "11-24", "12-25"];
FotoUtil.XIU_27 = [
  "{xx.jiao}",
  "{xx.kang}",
  "{xx.di}",
  "{xx.fang}",
  "{xx.xin}",
  "{xx.tail}",
  "{xx.ji}",
  "{xx.dou}",
  "{xx.nv}",
  "{xx.xu}",
  "{xx.wei}",
  "{xx.shi}",
  "{xx.qiang}",
  "{xx.kui}",
  "{xx.lou}",
  "{xx.vei}",
  "{xx.mao}",
  "{xx.bi}",
  "{xx.zi}",
  "{xx.can}",
  "{xx.jing}",
  "{xx.gui}",
  "{xx.liu}",
  "{xx.xing}",
  "{xx.zhang}",
  "{xx.yi}",
  "{xx.zhen}"
];
FotoUtil.XIU_OFFSET = [11, 13, 15, 17, 19, 21, 24, 0, 2, 4, 7, 9];
FotoUtil._DJ = "犯者夺纪";
FotoUtil._JS = "犯者减寿";
FotoUtil._SS = "犯者损寿";
FotoUtil._XL = "犯者削禄夺纪";
FotoUtil._JW = "犯者三年内夫妇俱亡";
FotoUtil._Y = new FotoFestival("杨公忌");
FotoUtil._T = new FotoFestival("四天王巡行", "", true);
FotoUtil._D = new FotoFestival("斗降", _FotoUtil._DJ, true);
FotoUtil._S = new FotoFestival("月朔", _FotoUtil._DJ, true);
FotoUtil._W = new FotoFestival("月望", _FotoUtil._DJ, true);
FotoUtil._H = new FotoFestival("月晦", _FotoUtil._JS, true);
FotoUtil._L = new FotoFestival("雷斋日", _FotoUtil._JS, true);
FotoUtil._J = new FotoFestival("九毒日", "犯者夭亡，奇祸不测");
FotoUtil._R = new FotoFestival("人神在阴", "犯者得病", true, "宜先一日即戒");
FotoUtil._M = new FotoFestival("司命奏事", _FotoUtil._JS, true, "如月小，即戒廿九");
FotoUtil._HH = new FotoFestival("月晦", _FotoUtil._JS, true, "如月小，即戒廿九");
FotoUtil.FESTIVAL = {
  "1-1": [new FotoFestival("天腊，玉帝校世人神气禄命", _FotoUtil._XL), _FotoUtil._S],
  "1-3": [new FotoFestival("万神都会", _FotoUtil._DJ), _FotoUtil._D],
  "1-5": [new FotoFestival("五虚忌")],
  "1-6": [new FotoFestival("六耗忌"), _FotoUtil._L],
  "1-7": [new FotoFestival("上会日", _FotoUtil._SS)],
  "1-8": [new FotoFestival("五殿阎罗天子诞", _FotoUtil._DJ), _FotoUtil._T],
  "1-9": [new FotoFestival("玉皇上帝诞", _FotoUtil._DJ)],
  "1-13": [_FotoUtil._Y],
  "1-14": [new FotoFestival("三元降", _FotoUtil._JS), _FotoUtil._T],
  "1-15": [new FotoFestival("三元降", _FotoUtil._JS), new FotoFestival("上元神会", _FotoUtil._DJ), _FotoUtil._W, _FotoUtil._T],
  "1-16": [new FotoFestival("三元降", _FotoUtil._JS)],
  "1-19": [new FotoFestival("长春真人诞")],
  "1-23": [new FotoFestival("三尸神奏事"), _FotoUtil._T],
  "1-25": [_FotoUtil._H, new FotoFestival("天地仓开日", "犯者损寿，子带疾")],
  "1-27": [_FotoUtil._D],
  "1-28": [_FotoUtil._R],
  "1-29": [_FotoUtil._T],
  "1-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "2-1": [new FotoFestival("一殿秦广王诞", _FotoUtil._DJ), _FotoUtil._S],
  "2-2": [new FotoFestival("万神都会", _FotoUtil._DJ), new FotoFestival("福德土地正神诞", "犯者得祸")],
  "2-3": [new FotoFestival("文昌帝君诞", _FotoUtil._XL), _FotoUtil._D],
  "2-6": [new FotoFestival("东华帝君诞"), _FotoUtil._L],
  "2-8": [new FotoFestival("释迦牟尼佛出家", _FotoUtil._DJ), new FotoFestival("三殿宋帝王诞", _FotoUtil._DJ), new FotoFestival("张大帝诞", _FotoUtil._DJ), _FotoUtil._T],
  "2-11": [_FotoUtil._Y],
  "2-14": [_FotoUtil._T],
  "2-15": [new FotoFestival("释迦牟尼佛涅槃", _FotoUtil._XL), new FotoFestival("太上老君诞", _FotoUtil._XL), new FotoFestival("月望", _FotoUtil._XL, true), _FotoUtil._T],
  "2-17": [new FotoFestival("东方杜将军诞")],
  "2-18": [new FotoFestival("四殿五官王诞", _FotoUtil._XL), new FotoFestival("至圣先师孔子讳辰", _FotoUtil._XL)],
  "2-19": [new FotoFestival("观音大士诞", _FotoUtil._DJ)],
  "2-21": [new FotoFestival("普贤菩萨诞")],
  "2-23": [_FotoUtil._T],
  "2-25": [_FotoUtil._H],
  "2-27": [_FotoUtil._D],
  "2-28": [_FotoUtil._R],
  "2-29": [_FotoUtil._T],
  "2-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "3-1": [new FotoFestival("二殿楚江王诞", _FotoUtil._DJ), _FotoUtil._S],
  "3-3": [new FotoFestival("玄天上帝诞", _FotoUtil._DJ), _FotoUtil._D],
  "3-6": [_FotoUtil._L],
  "3-8": [new FotoFestival("六殿卞城王诞", _FotoUtil._DJ), _FotoUtil._T],
  "3-9": [new FotoFestival("牛鬼神出", "犯者产恶胎"), _FotoUtil._Y],
  "3-12": [new FotoFestival("中央五道诞")],
  "3-14": [_FotoUtil._T],
  "3-15": [new FotoFestival("昊天上帝诞", _FotoUtil._DJ), new FotoFestival("玄坛诞", _FotoUtil._DJ), _FotoUtil._W, _FotoUtil._T],
  "3-16": [new FotoFestival("准提菩萨诞", _FotoUtil._DJ)],
  "3-19": [new FotoFestival("中岳大帝诞"), new FotoFestival("后土娘娘诞"), new FotoFestival("三茅降")],
  "3-20": [new FotoFestival("天地仓开日", _FotoUtil._SS), new FotoFestival("子孙娘娘诞")],
  "3-23": [_FotoUtil._T],
  "3-25": [_FotoUtil._H],
  "3-27": [new FotoFestival("七殿泰山王诞"), _FotoUtil._D],
  "3-28": [_FotoUtil._R, new FotoFestival("苍颉至圣先师诞", _FotoUtil._XL), new FotoFestival("东岳大帝诞")],
  "3-29": [_FotoUtil._T],
  "3-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "4-1": [new FotoFestival("八殿都市王诞", _FotoUtil._DJ), _FotoUtil._S],
  "4-3": [_FotoUtil._D],
  "4-4": [new FotoFestival("万神善会", "犯者失瘼夭胎"), new FotoFestival("文殊菩萨诞")],
  "4-6": [_FotoUtil._L],
  "4-7": [new FotoFestival("南斗、北斗、西斗同降", _FotoUtil._JS), _FotoUtil._Y],
  "4-8": [new FotoFestival("释迦牟尼佛诞", _FotoUtil._DJ), new FotoFestival("万神善会", "犯者失瘼夭胎"), new FotoFestival("善恶童子降", "犯者血死"), new FotoFestival("九殿平等王诞"), _FotoUtil._T],
  "4-14": [new FotoFestival("纯阳祖师诞", _FotoUtil._JS), _FotoUtil._T],
  "4-15": [_FotoUtil._W, new FotoFestival("钟离祖师诞"), _FotoUtil._T],
  "4-16": [new FotoFestival("天地仓开日", _FotoUtil._SS)],
  "4-17": [new FotoFestival("十殿转轮王诞", _FotoUtil._DJ)],
  "4-18": [new FotoFestival("天地仓开日", _FotoUtil._SS), new FotoFestival("紫徽大帝诞", _FotoUtil._SS)],
  "4-20": [new FotoFestival("眼光圣母诞")],
  "4-23": [_FotoUtil._T],
  "4-25": [_FotoUtil._H],
  "4-27": [_FotoUtil._D],
  "4-28": [_FotoUtil._R],
  "4-29": [_FotoUtil._T],
  "4-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "5-1": [new FotoFestival("南极长生大帝诞", _FotoUtil._DJ), _FotoUtil._S],
  "5-3": [_FotoUtil._D],
  "5-5": [new FotoFestival("地腊", _FotoUtil._XL), new FotoFestival("五帝校定生人官爵", _FotoUtil._XL), _FotoUtil._J, _FotoUtil._Y],
  "5-6": [_FotoUtil._J, _FotoUtil._L],
  "5-7": [_FotoUtil._J],
  "5-8": [new FotoFestival("南方五道诞"), _FotoUtil._T],
  "5-11": [new FotoFestival("天地仓开日", _FotoUtil._SS), new FotoFestival("天下都城隍诞")],
  "5-12": [new FotoFestival("炳灵公诞")],
  "5-13": [new FotoFestival("关圣降", _FotoUtil._XL)],
  "5-14": [new FotoFestival("夜子时为天地交泰", _FotoUtil._JW), _FotoUtil._T],
  "5-15": [_FotoUtil._W, _FotoUtil._J, _FotoUtil._T],
  "5-16": [new FotoFestival("九毒日", _FotoUtil._JW), new FotoFestival("天地元气造化万物之辰", _FotoUtil._JW)],
  "5-17": [_FotoUtil._J],
  "5-18": [new FotoFestival("张天师诞")],
  "5-22": [new FotoFestival("孝娥神诞", _FotoUtil._DJ)],
  "5-23": [_FotoUtil._T],
  "5-25": [_FotoUtil._J, _FotoUtil._H],
  "5-26": [_FotoUtil._J],
  "5-27": [_FotoUtil._J, _FotoUtil._D],
  "5-28": [_FotoUtil._R],
  "5-29": [_FotoUtil._T],
  "5-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "6-1": [_FotoUtil._S],
  "6-3": [new FotoFestival("韦驮菩萨圣诞"), _FotoUtil._D, _FotoUtil._Y],
  "6-5": [new FotoFestival("南赡部洲转大轮", _FotoUtil._SS)],
  "6-6": [new FotoFestival("天地仓开日", _FotoUtil._SS), _FotoUtil._L],
  "6-8": [_FotoUtil._T],
  "6-10": [new FotoFestival("金粟如来诞")],
  "6-14": [_FotoUtil._T],
  "6-15": [_FotoUtil._W, _FotoUtil._T],
  "6-19": [new FotoFestival("观世音菩萨成道", _FotoUtil._DJ)],
  "6-23": [new FotoFestival("南方火神诞", "犯者遭回禄"), _FotoUtil._T],
  "6-24": [new FotoFestival("雷祖诞", _FotoUtil._XL), new FotoFestival("关帝诞", _FotoUtil._XL)],
  "6-25": [_FotoUtil._H],
  "6-27": [_FotoUtil._D],
  "6-28": [_FotoUtil._R],
  "6-29": [_FotoUtil._T],
  "6-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "7-1": [_FotoUtil._S, _FotoUtil._Y],
  "7-3": [_FotoUtil._D],
  "7-5": [new FotoFestival("中会日", _FotoUtil._SS, false, "一作初七")],
  "7-6": [_FotoUtil._L],
  "7-7": [new FotoFestival("道德腊", _FotoUtil._XL), new FotoFestival("五帝校生人善恶", _FotoUtil._XL), new FotoFestival("魁星诞", _FotoUtil._XL)],
  "7-8": [_FotoUtil._T],
  "7-10": [new FotoFestival("阴毒日", "", false, "大忌")],
  "7-12": [new FotoFestival("长真谭真人诞")],
  "7-13": [new FotoFestival("大势至菩萨诞", _FotoUtil._JS)],
  "7-14": [new FotoFestival("三元降", _FotoUtil._JS), _FotoUtil._T],
  "7-15": [_FotoUtil._W, new FotoFestival("三元降", _FotoUtil._DJ), new FotoFestival("地官校籍", _FotoUtil._DJ), _FotoUtil._T],
  "7-16": [new FotoFestival("三元降", _FotoUtil._JS)],
  "7-18": [new FotoFestival("西王母诞", _FotoUtil._DJ)],
  "7-19": [new FotoFestival("太岁诞", _FotoUtil._DJ)],
  "7-22": [new FotoFestival("增福财神诞", _FotoUtil._XL)],
  "7-23": [_FotoUtil._T],
  "7-25": [_FotoUtil._H],
  "7-27": [_FotoUtil._D],
  "7-28": [_FotoUtil._R],
  "7-29": [_FotoUtil._Y, _FotoUtil._T],
  "7-30": [new FotoFestival("地藏菩萨诞", _FotoUtil._DJ), _FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "8-1": [_FotoUtil._S, new FotoFestival("许真君诞")],
  "8-3": [_FotoUtil._D, new FotoFestival("北斗诞", _FotoUtil._XL), new FotoFestival("司命灶君诞", "犯者遭回禄")],
  "8-5": [new FotoFestival("雷声大帝诞", _FotoUtil._DJ)],
  "8-6": [_FotoUtil._L],
  "8-8": [_FotoUtil._T],
  "8-10": [new FotoFestival("北斗大帝诞")],
  "8-12": [new FotoFestival("西方五道诞")],
  "8-14": [_FotoUtil._T],
  "8-15": [_FotoUtil._W, new FotoFestival("太明朝元", "犯者暴亡", false, "宜焚香守夜"), _FotoUtil._T],
  "8-16": [new FotoFestival("天曹掠刷真君降", "犯者贫夭")],
  "8-18": [new FotoFestival("天人兴福之辰", "", false, "宜斋戒，存想吉事")],
  "8-23": [new FotoFestival("汉恒候张显王诞"), _FotoUtil._T],
  "8-24": [new FotoFestival("灶君夫人诞")],
  "8-25": [_FotoUtil._H],
  "8-27": [_FotoUtil._D, new FotoFestival("至圣先师孔子诞", _FotoUtil._XL), _FotoUtil._Y],
  "8-28": [_FotoUtil._R, new FotoFestival("四天会事")],
  "8-29": [_FotoUtil._T],
  "8-30": [new FotoFestival("诸神考校", "犯者夺算"), _FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "9-1": [_FotoUtil._S, new FotoFestival("南斗诞", _FotoUtil._XL), new FotoFestival("北斗九星降世", _FotoUtil._DJ, false, "此九日俱宜斋戒")],
  "9-3": [_FotoUtil._D, new FotoFestival("五瘟神诞")],
  "9-6": [_FotoUtil._L],
  "9-8": [_FotoUtil._T],
  "9-9": [new FotoFestival("斗母诞", _FotoUtil._XL), new FotoFestival("酆都大帝诞"), new FotoFestival("玄天上帝飞升")],
  "9-10": [new FotoFestival("斗母降", _FotoUtil._DJ)],
  "9-11": [new FotoFestival("宜戒")],
  "9-13": [new FotoFestival("孟婆尊神诞")],
  "9-14": [_FotoUtil._T],
  "9-15": [_FotoUtil._W, _FotoUtil._T],
  "9-17": [new FotoFestival("金龙四大王诞", "犯者遭水厄")],
  "9-19": [new FotoFestival("日宫月宫会合", _FotoUtil._JS), new FotoFestival("观世音菩萨诞", _FotoUtil._JS)],
  "9-23": [_FotoUtil._T],
  "9-25": [_FotoUtil._H, _FotoUtil._Y],
  "9-27": [_FotoUtil._D],
  "9-28": [_FotoUtil._R],
  "9-29": [_FotoUtil._T],
  "9-30": [new FotoFestival("药师琉璃光佛诞", "犯者危疾"), _FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "10-1": [_FotoUtil._S, new FotoFestival("民岁腊", _FotoUtil._DJ), new FotoFestival("四天王降", "犯者一年内死")],
  "10-3": [_FotoUtil._D, new FotoFestival("三茅诞")],
  "10-5": [new FotoFestival("下会日", _FotoUtil._JS), new FotoFestival("达摩祖师诞", _FotoUtil._JS)],
  "10-6": [_FotoUtil._L, new FotoFestival("天曹考察", _FotoUtil._DJ)],
  "10-8": [new FotoFestival("佛涅槃日", "", false, "大忌色欲"), _FotoUtil._T],
  "10-10": [new FotoFestival("四天王降", "犯者一年内死")],
  "10-11": [new FotoFestival("宜戒")],
  "10-14": [new FotoFestival("三元降", _FotoUtil._JS), _FotoUtil._T],
  "10-15": [_FotoUtil._W, new FotoFestival("三元降", _FotoUtil._DJ), new FotoFestival("下元水府校籍", _FotoUtil._DJ), _FotoUtil._T],
  "10-16": [new FotoFestival("三元降", _FotoUtil._JS), _FotoUtil._T],
  "10-23": [_FotoUtil._Y, _FotoUtil._T],
  "10-25": [_FotoUtil._H],
  "10-27": [_FotoUtil._D, new FotoFestival("北极紫徽大帝降")],
  "10-28": [_FotoUtil._R],
  "10-29": [_FotoUtil._T],
  "10-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "11-1": [_FotoUtil._S],
  "11-3": [_FotoUtil._D],
  "11-4": [new FotoFestival("至圣先师孔子诞", _FotoUtil._XL)],
  "11-6": [new FotoFestival("西岳大帝诞")],
  "11-8": [_FotoUtil._T],
  "11-11": [new FotoFestival("天地仓开日", _FotoUtil._DJ), new FotoFestival("太乙救苦天尊诞", _FotoUtil._DJ)],
  "11-14": [_FotoUtil._T],
  "11-15": [new FotoFestival("月望", "上半夜犯男死 下半夜犯女死"), new FotoFestival("四天王巡行", "上半夜犯男死 下半夜犯女死")],
  "11-17": [new FotoFestival("阿弥陀佛诞")],
  "11-19": [new FotoFestival("太阳日宫诞", "犯者得奇祸")],
  "11-21": [_FotoUtil._Y],
  "11-23": [new FotoFestival("张仙诞", "犯者绝嗣"), _FotoUtil._T],
  "11-25": [new FotoFestival("掠刷大夫降", "犯者遭大凶"), _FotoUtil._H],
  "11-26": [new FotoFestival("北方五道诞")],
  "11-27": [_FotoUtil._D],
  "11-28": [_FotoUtil._R],
  "11-29": [_FotoUtil._T],
  "11-30": [_FotoUtil._HH, _FotoUtil._M, _FotoUtil._T],
  "12-1": [_FotoUtil._S],
  "12-3": [_FotoUtil._D],
  "12-6": [new FotoFestival("天地仓开日", _FotoUtil._JS), _FotoUtil._L],
  "12-7": [new FotoFestival("掠刷大夫降", "犯者得恶疾")],
  "12-8": [new FotoFestival("王侯腊", _FotoUtil._DJ), new FotoFestival("释迦如来成佛之辰"), _FotoUtil._T, new FotoFestival("初旬内戊日，亦名王侯腊", _FotoUtil._DJ)],
  "12-12": [new FotoFestival("太素三元君朝真")],
  "12-14": [_FotoUtil._T],
  "12-15": [_FotoUtil._W, _FotoUtil._T],
  "12-16": [new FotoFestival("南岳大帝诞")],
  "12-19": [_FotoUtil._Y],
  "12-20": [new FotoFestival("天地交道", "犯者促寿")],
  "12-21": [new FotoFestival("天猷上帝诞")],
  "12-23": [new FotoFestival("五岳诞降"), _FotoUtil._T],
  "12-24": [new FotoFestival("司今朝天奏人善恶", "犯者得大祸")],
  "12-25": [new FotoFestival("三清玉帝同降，考察善恶", "犯者得奇祸"), _FotoUtil._H],
  "12-27": [_FotoUtil._D],
  "12-28": [_FotoUtil._R],
  "12-29": [new FotoFestival("华严菩萨诞"), _FotoUtil._T],
  "12-30": [new FotoFestival("诸神下降，察访善恶", "犯者男女俱亡")]
};
FotoUtil.OTHER_FESTIVAL = {
  "1-1": ["弥勒菩萨圣诞"],
  "1-6": ["定光佛圣诞"],
  "2-8": ["释迦牟尼佛出家"],
  "2-15": ["释迦牟尼佛涅槃"],
  "2-19": ["观世音菩萨圣诞"],
  "2-21": ["普贤菩萨圣诞"],
  "3-16": ["准提菩萨圣诞"],
  "4-4": ["文殊菩萨圣诞"],
  "4-8": ["释迦牟尼佛圣诞"],
  "4-15": ["佛吉祥日"],
  "4-28": ["药王菩萨圣诞"],
  "5-13": ["伽蓝菩萨圣诞"],
  "6-3": ["韦驮菩萨圣诞"],
  "6-19": ["观音菩萨成道"],
  "7-13": ["大势至菩萨圣诞"],
  "7-15": ["佛欢喜日"],
  "7-24": ["龙树菩萨圣诞"],
  "7-30": ["地藏菩萨圣诞"],
  "8-15": ["月光菩萨圣诞"],
  "8-22": ["燃灯佛圣诞"],
  "9-9": ["摩利支天菩萨圣诞"],
  "9-19": ["观世音菩萨出家"],
  "9-30": ["药师琉璃光佛圣诞"],
  "10-5": ["达摩祖师圣诞"],
  "10-20": ["文殊菩萨出家"],
  "11-17": ["阿弥陀佛圣诞"],
  "11-19": ["日光菩萨圣诞"],
  "12-8": ["释迦牟尼佛成道"],
  "12-23": ["监斋菩萨圣诞"],
  "12-29": ["华严菩萨圣诞"]
};
var NineStarUtil = class {
  static {
    __name(this, "NineStarUtil");
  }
};
NineStarUtil.NUMBER = [
  "{n.one}",
  "{n.two}",
  "{n.three}",
  "{n.four}",
  "{n.five}",
  "{n.six}",
  "{n.seven}",
  "{n.eight}",
  "{n.nine}"
];
NineStarUtil.WU_XING = [
  "{wx.shui}",
  "{wx.tu}",
  "{wx.mu}",
  "{wx.mu}",
  "{wx.tu}",
  "{wx.jin}",
  "{wx.jin}",
  "{wx.tu}",
  "{wx.huo}"
];
NineStarUtil.POSITION = [
  "{bg.kan}",
  "{bg.kun}",
  "{bg.zhen}",
  "{bg.xun}",
  "{ps.center}",
  "{bg.qian}",
  "{bg.dui}",
  "{bg.gen}",
  "{bg.li}"
];
NineStarUtil.LUCK_XUAN_KONG = [
  "{s.goodLuck}",
  "{s.badLuck}",
  "{s.badLuck}",
  "{s.goodLuck}",
  "{s.badLuck}",
  "{s.goodLuck}",
  "{s.badLuck}",
  "{s.goodLuck}",
  "{s.goodLuck}"
];
NineStarUtil.YIN_YANG_QI_MEN = [
  "{s.yang}",
  "{s.yin}",
  "{s.yang}",
  "{s.yang}",
  "{s.yang}",
  "{s.yin}",
  "{s.yin}",
  "{s.yang}",
  "{s.yin}"
];
NineStarUtil.COLOR = [
  "{s.white}",
  "{s.black}",
  "{s.blue}",
  "{s.green}",
  "{s.yellow}",
  "{s.white}",
  "{s.red}",
  "{s.white}",
  "{s.purple}"
];
var _I18n = class {
  static {
    __name(this, "_I18n");
  }
  static updateArray(c) {
    const v = _I18n._ARRAYS[c];
    const o = _I18n._OBJ_ARRAYS[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const arr = v[k];
      for (let i = 0, j = arr.length; i < j; i++) {
        o[k][i] = arr[i].replace(/{(.[^}]*)}/g, (_$0, $1) => {
          return _I18n.getMessage($1);
        });
      }
    }
  }
  static updateStringDictionary(c) {
    const v = _I18n._DICT_STRING[c];
    const o = _I18n._OBJ_STRING[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = v[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        const i = key.replace(/{(.[^}]*)}/g, (_$0, $1) => {
          return _I18n.getMessage($1);
        });
        o[k][i] = dict[key].replace(/{(.[^}]*)}/g, (_$0, $1) => {
          return _I18n.getMessage($1);
        });
      }
    }
  }
  static updateNumberDictionary(c) {
    const v = _I18n._DICT_NUMBER[c];
    const o = _I18n._OBJ_NUMBER[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = v[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        const i = key.replace(/{(.[^}]*)}/g, (_$0, $1) => {
          return _I18n.getMessage($1);
        });
        o[k][i] = dict[key];
      }
    }
  }
  static updateArrayDictionary(c) {
    const v = _I18n._DICT_ARRAY[c];
    const o = _I18n._OBJ_ARRAY[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = v[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        const x2 = key.replace(/{(.[^}]*)}/g, (_$0, $1) => {
          return _I18n.getMessage($1);
        });
        const arr = dict[key];
        for (let i = 0, j = arr.length; i < j; i++) {
          arr[i] = arr[i].replace(/{(.[^}]*)}/g, (_$0, $1) => {
            return _I18n.getMessage($1);
          });
        }
        o[k][x2] = arr;
      }
    }
  }
  static update() {
    let keys = Object.keys(_I18n._ARRAYS);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.updateArray(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_STRING);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.updateStringDictionary(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_NUMBER);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.updateNumberDictionary(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_ARRAY);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.updateArrayDictionary(keys[x]);
    }
  }
  static setMessages(lang, messages) {
    if (!messages) {
      return;
    }
    if (!_I18n._MESSAGES[lang]) {
      _I18n._MESSAGES[lang] = {};
    }
    const keys = Object.keys(messages);
    for (let x = 0, y = keys.length; x < y; x++) {
      const key = keys[x];
      _I18n._MESSAGES[lang][key] = messages[key];
    }
    _I18n.update();
  }
  static getMessage(key) {
    let s = _I18n._MESSAGES[_I18n._LANG][key];
    if (void 0 == s) {
      s = _I18n._MESSAGES[_I18n._DEFAULT_LANG][key];
    }
    if (void 0 == s) {
      s = key;
    }
    return s;
  }
  static setLanguage(lang) {
    if (_I18n._MESSAGES[lang]) {
      _I18n._LANG = lang;
      _I18n.update();
    }
  }
  static getLanguage() {
    return _I18n._LANG;
  }
  static initArray(c) {
    const v = _I18n._ARRAYS[c];
    const o = _I18n._OBJ_ARRAYS[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      v[k].length = 0;
      const arr = o[k];
      for (let i = 0, j = arr.length; i < j; i++) {
        v[k].push(arr[i]);
      }
    }
  }
  static initArrayDictionary(c) {
    const v = _I18n._DICT_ARRAY[c];
    const o = _I18n._OBJ_ARRAY[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = o[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        v[k][key] = dict[key];
      }
    }
  }
  static initStringDictionary(c) {
    const v = _I18n._DICT_STRING[c];
    const o = _I18n._OBJ_STRING[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = o[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        v[k][key] = dict[key];
      }
    }
  }
  static initNumberDictionary(c) {
    const v = _I18n._DICT_NUMBER[c];
    const o = _I18n._OBJ_NUMBER[c];
    const keys = Object.keys(v);
    for (let x = 0, y = keys.length; x < y; x++) {
      const k = keys[x];
      const dict = o[k];
      const subKeys = Object.keys(dict);
      for (let m = 0, n = subKeys.length; m < n; m++) {
        const key = subKeys[m];
        v[k][key] = dict[key];
      }
    }
  }
  static init() {
    if (_I18n._INIT) {
      return;
    }
    _I18n._INIT = true;
    let keys = Object.keys(_I18n._ARRAYS);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.initArray(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_STRING);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.initStringDictionary(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_NUMBER);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.initNumberDictionary(keys[x]);
    }
    keys = Object.keys(_I18n._DICT_ARRAY);
    for (let x = 0, y = keys.length; x < y; x++) {
      _I18n.initArrayDictionary(keys[x]);
    }
    _I18n.setLanguage(_I18n._DEFAULT_LANG);
  }
};
var I18n = _I18n;
I18n._DEFAULT_LANG = "chs";
I18n._INIT = false;
I18n._MESSAGES = {
  "chs": {
    "tg.jia": "甲",
    "tg.yi": "乙",
    "tg.bing": "丙",
    "tg.ding": "丁",
    "tg.wu": "戊",
    "tg.ji": "己",
    "tg.geng": "庚",
    "tg.xin": "辛",
    "tg.ren": "壬",
    "tg.gui": "癸",
    "dz.zi": "子",
    "dz.chou": "丑",
    "dz.yin": "寅",
    "dz.mao": "卯",
    "dz.chen": "辰",
    "dz.si": "巳",
    "dz.wu": "午",
    "dz.wei": "未",
    "dz.shen": "申",
    "dz.you": "酉",
    "dz.xu": "戌",
    "dz.hai": "亥",
    "zx.jian": "建",
    "zx.chu": "除",
    "zx.man": "满",
    "zx.ping": "平",
    "zx.ding": "定",
    "zx.zhi": "执",
    "zx.po": "破",
    "zx.wei": "危",
    "zx.cheng": "成",
    "zx.shou": "收",
    "zx.kai": "开",
    "zx.bi": "闭",
    "jz.jiaZi": "甲子",
    "jz.yiChou": "乙丑",
    "jz.bingYin": "丙寅",
    "jz.dingMao": "丁卯",
    "jz.wuChen": "戊辰",
    "jz.jiSi": "己巳",
    "jz.gengWu": "庚午",
    "jz.xinWei": "辛未",
    "jz.renShen": "壬申",
    "jz.guiYou": "癸酉",
    "jz.jiaXu": "甲戌",
    "jz.yiHai": "乙亥",
    "jz.bingZi": "丙子",
    "jz.dingChou": "丁丑",
    "jz.wuYin": "戊寅",
    "jz.jiMao": "己卯",
    "jz.gengChen": "庚辰",
    "jz.xinSi": "辛巳",
    "jz.renWu": "壬午",
    "jz.guiWei": "癸未",
    "jz.jiaShen": "甲申",
    "jz.yiYou": "乙酉",
    "jz.bingXu": "丙戌",
    "jz.dingHai": "丁亥",
    "jz.wuZi": "戊子",
    "jz.jiChou": "己丑",
    "jz.gengYin": "庚寅",
    "jz.xinMao": "辛卯",
    "jz.renChen": "壬辰",
    "jz.guiSi": "癸巳",
    "jz.jiaWu": "甲午",
    "jz.yiWei": "乙未",
    "jz.bingShen": "丙申",
    "jz.dingYou": "丁酉",
    "jz.wuXu": "戊戌",
    "jz.jiHai": "己亥",
    "jz.gengZi": "庚子",
    "jz.xinChou": "辛丑",
    "jz.renYin": "壬寅",
    "jz.guiMao": "癸卯",
    "jz.jiaChen": "甲辰",
    "jz.yiSi": "乙巳",
    "jz.bingWu": "丙午",
    "jz.dingWei": "丁未",
    "jz.wuShen": "戊申",
    "jz.jiYou": "己酉",
    "jz.gengXu": "庚戌",
    "jz.xinHai": "辛亥",
    "jz.renZi": "壬子",
    "jz.guiChou": "癸丑",
    "jz.jiaYin": "甲寅",
    "jz.yiMao": "乙卯",
    "jz.bingChen": "丙辰",
    "jz.dingSi": "丁巳",
    "jz.wuWu": "戊午",
    "jz.jiWei": "己未",
    "jz.gengShen": "庚申",
    "jz.xinYou": "辛酉",
    "jz.renXu": "壬戌",
    "jz.guiHai": "癸亥",
    "sx.rat": "鼠",
    "sx.ox": "牛",
    "sx.tiger": "虎",
    "sx.rabbit": "兔",
    "sx.dragon": "龙",
    "sx.snake": "蛇",
    "sx.horse": "马",
    "sx.goat": "羊",
    "sx.monkey": "猴",
    "sx.rooster": "鸡",
    "sx.dog": "狗",
    "sx.pig": "猪",
    "dw.long": "龙",
    "dw.niu": "牛",
    "dw.gou": "狗",
    "dw.yang": "羊",
    "dw.tu": "兔",
    "dw.shu": "鼠",
    "dw.ji": "鸡",
    "dw.ma": "马",
    "dw.hu": "虎",
    "dw.zhu": "猪",
    "dw.hou": "猴",
    "dw.she": "蛇",
    "dw.huLi": "狐",
    "dw.yan": "燕",
    "dw.bao": "豹",
    "dw.yuan": "猿",
    "dw.yin": "蚓",
    "dw.lu": "鹿",
    "dw.wu": "乌",
    "dw.jiao": "蛟",
    "dw.lang": "狼",
    "dw.fu": "蝠",
    "dw.zhang": "獐",
    "dw.xu": "獝",
    "dw.xie": "獬",
    "dw.han": "犴",
    "dw.he": "貉",
    "dw.zhi": "彘",
    "wx.jin": "金",
    "wx.mu": "木",
    "wx.shui": "水",
    "wx.huo": "火",
    "wx.tu": "土",
    "wx.ri": "日",
    "wx.yue": "月",
    "n.zero": "〇",
    "n.one": "一",
    "n.two": "二",
    "n.three": "三",
    "n.four": "四",
    "n.five": "五",
    "n.six": "六",
    "n.seven": "七",
    "n.eight": "八",
    "n.nine": "九",
    "n.ten": "十",
    "n.eleven": "十一",
    "n.twelve": "十二",
    "d.one": "初一",
    "d.two": "初二",
    "d.three": "初三",
    "d.four": "初四",
    "d.five": "初五",
    "d.six": "初六",
    "d.seven": "初七",
    "d.eight": "初八",
    "d.nine": "初九",
    "d.ten": "初十",
    "d.eleven": "十一",
    "d.twelve": "十二",
    "d.thirteen": "十三",
    "d.fourteen": "十四",
    "d.fifteen": "十五",
    "d.sixteen": "十六",
    "d.seventeen": "十七",
    "d.eighteen": "十八",
    "d.nighteen": "十九",
    "d.twenty": "二十",
    "d.twentyOne": "廿一",
    "d.twentyTwo": "廿二",
    "d.twentyThree": "廿三",
    "d.twentyFour": "廿四",
    "d.twentyFive": "廿五",
    "d.twentySix": "廿六",
    "d.twentySeven": "廿七",
    "d.twentyEight": "廿八",
    "d.twentyNine": "廿九",
    "d.thirty": "三十",
    "m.one": "正",
    "m.two": "二",
    "m.three": "三",
    "m.four": "四",
    "m.five": "五",
    "m.six": "六",
    "m.seven": "七",
    "m.eight": "八",
    "m.nine": "九",
    "m.ten": "十",
    "m.eleven": "冬",
    "m.twelve": "腊",
    "w.sun": "日",
    "w.mon": "一",
    "w.tues": "二",
    "w.wed": "三",
    "w.thur": "四",
    "w.fri": "五",
    "w.sat": "六",
    "xz.aries": "白羊",
    "xz.taurus": "金牛",
    "xz.gemini": "双子",
    "xz.cancer": "巨蟹",
    "xz.leo": "狮子",
    "xz.virgo": "处女",
    "xz.libra": "天秤",
    "xz.scorpio": "天蝎",
    "xz.sagittarius": "射手",
    "xz.capricornus": "摩羯",
    "xz.aquarius": "水瓶",
    "xz.pisces": "双鱼",
    "bg.qian": "乾",
    "bg.kun": "坤",
    "bg.zhen": "震",
    "bg.xun": "巽",
    "bg.kan": "坎",
    "bg.li": "离",
    "bg.gen": "艮",
    "bg.dui": "兑",
    "ps.center": "中",
    "ps.dong": "东",
    "ps.nan": "南",
    "ps.xi": "西",
    "ps.bei": "北",
    "ps.zhong": "中宫",
    "ps.zhengDong": "正东",
    "ps.zhengNan": "正南",
    "ps.zhengXi": "正西",
    "ps.zhengBei": "正北",
    "ps.dongBei": "东北",
    "ps.dongNan": "东南",
    "ps.xiBei": "西北",
    "ps.xiNan": "西南",
    "ps.wai": "外",
    "ps.fangNei": "房内",
    "jq.dongZhi": "冬至",
    "jq.xiaoHan": "小寒",
    "jq.daHan": "大寒",
    "jq.liChun": "立春",
    "jq.yuShui": "雨水",
    "jq.jingZhe": "惊蛰",
    "jq.chunFen": "春分",
    "jq.qingMing": "清明",
    "jq.guYu": "谷雨",
    "jq.liXia": "立夏",
    "jq.xiaoMan": "小满",
    "jq.mangZhong": "芒种",
    "jq.xiaZhi": "夏至",
    "jq.xiaoShu": "小暑",
    "jq.daShu": "大暑",
    "jq.liQiu": "立秋",
    "jq.chuShu": "处暑",
    "jq.baiLu": "白露",
    "jq.qiuFen": "秋分",
    "jq.hanLu": "寒露",
    "jq.shuangJiang": "霜降",
    "jq.liDong": "立冬",
    "jq.xiaoXue": "小雪",
    "jq.daXue": "大雪",
    "sn.qingLong": "青龙",
    "sn.baiHu": "白虎",
    "sn.zhuQue": "朱雀",
    "sn.xuanWu": "玄武",
    "sn.mingTang": "明堂",
    "sn.tianXing": "天刑",
    "sn.tianDe": "天德",
    "sn.jinKui": "金匮",
    "sn.yuTang": "玉堂",
    "sn.siMing": "司命",
    "sn.tianLao": "天牢",
    "sn.gouChen": "勾陈",
    "sn.tianEn": "天恩",
    "sn.muCang": "母仓",
    "sn.shiYang": "时阳",
    "sn.shengQi": "生气",
    "sn.yiHou": "益后",
    "sn.zaiSha": "灾煞",
    "sn.tianHuo": "天火",
    "sn.siJi": "四忌",
    "sn.baLong": "八龙",
    "sn.fuRi": "复日",
    "sn.xuShi": "续世",
    "sn.yueSha": "月煞",
    "sn.yueXu": "月虚",
    "sn.xueZhi": "血支",
    "sn.tianZei": "天贼",
    "sn.wuXu": "五虚",
    "sn.tuFu": "土符",
    "sn.guiJi": "归忌",
    "sn.xueJi": "血忌",
    "sn.yueDe": "月德",
    "sn.yueEn": "月恩",
    "sn.siXiang": "四相",
    "sn.wangRi": "王日",
    "sn.tianCang": "天仓",
    "sn.buJiang": "不将",
    "sn.wuHe": "五合",
    "sn.mingFeiDui": "鸣吠对",
    "sn.yueJian": "月建",
    "sn.xiaoShi": "小时",
    "sn.tuHu": "土府",
    "sn.wangWang": "往亡",
    "sn.yaoAn": "要安",
    "sn.siShen": "死神",
    "sn.tianMa": "天马",
    "sn.jiuHu": "九虎",
    "sn.qiNiao": "七鸟",
    "sn.liuShe": "六蛇",
    "sn.guanRi": "官日",
    "sn.jiQi": "吉期",
    "sn.yuYu": "玉宇",
    "sn.daShi": "大时",
    "sn.daBai": "大败",
    "sn.xianChi": "咸池",
    "sn.shouRi": "守日",
    "sn.tianWu": "天巫",
    "sn.fuDe": "福德",
    "sn.liuYi": "六仪",
    "sn.jinTang": "金堂",
    "sn.yanDui": "厌对",
    "sn.zhaoYao": "招摇",
    "sn.jiuKong": "九空",
    "sn.jiuKan": "九坎",
    "sn.jiuJiao": "九焦",
    "sn.xiangRi": "相日",
    "sn.baoGuang": "宝光",
    "sn.tianGang": "天罡",
    "sn.yueXing": "月刑",
    "sn.yueHai": "月害",
    "sn.youHuo": "游祸",
    "sn.chongRi": "重日",
    "sn.shiDe": "时德",
    "sn.minRi": "民日",
    "sn.sanHe": "三合",
    "sn.linRi": "临日",
    "sn.shiYin": "时阴",
    "sn.mingFei": "鸣吠",
    "sn.siQi": "死气",
    "sn.diNang": "地囊",
    "sn.yueDeHe": "月德合",
    "sn.jingAn": "敬安",
    "sn.puHu": "普护",
    "sn.jieShen": "解神",
    "sn.xiaoHao": "小耗",
    "sn.tianDeHe": "天德合",
    "sn.yueKong": "月空",
    "sn.yiMa": "驿马",
    "sn.tianHou": "天后",
    "sn.chuShen": "除神",
    "sn.yuePo": "月破",
    "sn.daHao": "大耗",
    "sn.wuLi": "五离",
    "sn.yinDe": "阴德",
    "sn.fuSheng": "福生",
    "sn.tianLi": "天吏",
    "sn.zhiSi": "致死",
    "sn.yuanWu": "元武",
    "sn.yangDe": "阳德",
    "sn.tianXi": "天喜",
    "sn.tianYi": "天医",
    "sn.yueYan": "月厌",
    "sn.diHuo": "地火",
    "sn.fourHit": "四击",
    "sn.daSha": "大煞",
    "sn.daHui": "大会",
    "sn.tianYuan": "天愿",
    "sn.liuHe": "六合",
    "sn.wuFu": "五富",
    "sn.shengXin": "圣心",
    "sn.heKui": "河魁",
    "sn.jieSha": "劫煞",
    "sn.siQiong": "四穷",
    "sn.chuShuiLong": "触水龙",
    "sn.baFeng": "八风",
    "sn.tianShe": "天赦",
    "sn.wuMu": "五墓",
    "sn.baZhuan": "八专",
    "sn.yinCuo": "阴错",
    "sn.siHao": "四耗",
    "sn.yangCuo": "阳错",
    "sn.siFei": "四废",
    "sn.sanYin": "三阴",
    "sn.xiaoHui": "小会",
    "sn.yinDaoChongYang": "阴道冲阳",
    "sn.danYin": "单阴",
    "sn.guChen": "孤辰",
    "sn.yinWei": "阴位",
    "sn.xingHen": "行狠",
    "sn.liaoLi": "了戾",
    "sn.jueYin": "绝阴",
    "sn.chunYang": "纯阳",
    "sn.suiBo": "岁薄",
    "sn.yinYangJiaoPo": "阴阳交破",
    "sn.yinYangJuCuo": "阴阳俱错",
    "sn.yinYangJiChong": "阴阳击冲",
    "sn.zhuZhen": "逐阵",
    "sn.yangCuoYinChong": "阳错阴冲",
    "sn.qiFu": "七符",
    "sn.tianGou": "天狗",
    "sn.chengRi": "成日",
    "sn.tianFu": "天符",
    "sn.guYang": "孤阳",
    "sn.jueYang": "绝阳",
    "sn.chunYin": "纯阴",
    "sn.yinShen": "阴神",
    "sn.jieChu": "解除",
    "sn.yangPoYinChong": "阳破阴冲",
    "ss.biJian": "比肩",
    "ss.jieCai": "劫财",
    "ss.shiShen": "食神",
    "ss.shangGuan": "伤官",
    "ss.pianCai": "偏财",
    "ss.zhengCai": "正财",
    "ss.qiSha": "七杀",
    "ss.zhengGuan": "正官",
    "ss.pianYin": "偏印",
    "ss.zhengYin": "正印",
    "s.none": "无",
    "s.huangDao": "黄道",
    "s.heiDao": "黑道",
    "s.goodLuck": "吉",
    "s.badLuck": "凶",
    "s.yin": "阴",
    "s.yang": "阳",
    "s.white": "白",
    "s.black": "黑",
    "s.blue": "碧",
    "s.green": "绿",
    "s.yellow": "黄",
    "s.red": "赤",
    "s.purple": "紫",
    "jr.chuXi": "除夕",
    "jr.chunJie": "春节",
    "jr.yuanXiao": "元宵节",
    "jr.longTou": "龙头节",
    "jr.duanWu": "端午节",
    "jr.qiXi": "七夕节",
    "jr.zhongQiu": "中秋节",
    "jr.chongYang": "重阳节",
    "jr.laBa": "腊八节",
    "jr.yuanDan": "元旦节",
    "jr.qingRen": "情人节",
    "jr.fuNv": "妇女节",
    "jr.zhiShu": "植树节",
    "jr.xiaoFei": "消费者权益日",
    "jr.wuYi": "劳动节",
    "jr.qingNian": "青年节",
    "jr.erTong": "儿童节",
    "jr.yuRen": "愚人节",
    "jr.jianDang": "建党节",
    "jr.jianJun": "建军节",
    "jr.jiaoShi": "教师节",
    "jr.guoQing": "国庆节",
    "jr.wanShengYe": "万圣节前夜",
    "jr.wanSheng": "万圣节",
    "jr.pingAn": "平安夜",
    "jr.shengDan": "圣诞节",
    "ds.changSheng": "长生",
    "ds.muYu": "沐浴",
    "ds.guanDai": "冠带",
    "ds.linGuan": "临官",
    "ds.diWang": "帝旺",
    "ds.shuai": "衰",
    "ds.bing": "病",
    "ds.si": "死",
    "ds.mu": "墓",
    "ds.jue": "绝",
    "ds.tai": "胎",
    "ds.yang": "养",
    "h.first": "初候",
    "h.second": "二候",
    "h.third": "三候",
    "h.qiuYinJie": "蚯蚓结",
    "h.miJiao": "麋角解",
    "h.shuiQuan": "水泉动",
    "h.yanBei": "雁北乡",
    "h.queShi": "鹊始巢",
    "h.zhiShi": "雉始雊",
    "h.jiShi": "鸡始乳",
    "h.zhengNiao": "征鸟厉疾",
    "h.shuiZe": "水泽腹坚",
    "h.dongFeng": "东风解冻",
    "h.zheChongShiZhen": "蛰虫始振",
    "h.yuZhi": "鱼陟负冰",
    "h.taJi": "獭祭鱼",
    "h.houYan": "候雁北",
    "h.caoMuMengDong": "草木萌动",
    "h.taoShi": "桃始华",
    "h.cangGeng": "仓庚鸣",
    "h.yingHua": "鹰化为鸠",
    "h.xuanNiaoZhi": "玄鸟至",
    "h.leiNai": "雷乃发声",
    "h.shiDian": "始电",
    "h.tongShi": "桐始华",
    "h.tianShu": "田鼠化为鴽",
    "h.hongShi": "虹始见",
    "h.pingShi": "萍始生",
    "h.mingJiu": "鸣鸠拂其羽",
    "h.daiSheng": "戴胜降于桑",
    "h.louGuo": "蝼蝈鸣",
    "h.qiuYinChu": "蚯蚓出",
    "h.wangGua": "王瓜生",
    "h.kuCai": "苦菜秀",
    "h.miCao": "靡草死",
    "h.maiQiu": "麦秋至",
    "h.tangLang": "螳螂生",
    "h.juShi": "鵙始鸣",
    "h.fanShe": "反舌无声",
    "h.luJia": "鹿角解",
    "h.tiaoShi": "蜩始鸣",
    "h.banXia": "半夏生",
    "h.wenFeng": "温风至",
    "h.xiShuai": "蟋蟀居壁",
    "h.yingShi": "鹰始挚",
    "h.fuCao": "腐草为萤",
    "h.tuRun": "土润溽暑",
    "h.daYu": "大雨行时",
    "h.liangFeng": "凉风至",
    "h.baiLu": "白露降",
    "h.hanChan": "寒蝉鸣",
    "h.yingNai": "鹰乃祭鸟",
    "h.tianDi": "天地始肃",
    "h.heNai": "禾乃登",
    "h.hongYanLai": "鸿雁来",
    "h.xuanNiaoGui": "玄鸟归",
    "h.qunNiao": "群鸟养羞",
    "h.leiShi": "雷始收声",
    "h.zheChongPiHu": "蛰虫坯户",
    "h.shuiShiHe": "水始涸",
    "h.hongYanLaiBin": "鸿雁来宾",
    "h.queRu": "雀入大水为蛤",
    "h.juYou": "菊有黄花",
    "h.caiNai": "豺乃祭兽",
    "h.caoMuHuangLuo": "草木黄落",
    "h.zheChongXianFu": "蛰虫咸俯",
    "h.shuiShiBing": "水始冰",
    "h.diShi": "地始冻",
    "h.zhiRu": "雉入大水为蜃",
    "h.hongCang": "虹藏不见",
    "h.tianQi": "天气上升地气下降",
    "h.biSe": "闭塞而成冬",
    "h.heDan": "鹖鴠不鸣",
    "h.huShi": "虎始交",
    "h.liTing": "荔挺出",
    "ts.zhan": "占",
    "ts.hu": "户",
    "ts.win": "窗",
    "ts.fang": "房",
    "ts.chuang": "床",
    "ts.lu": "炉",
    "ts.zao": "灶",
    "ts.dui": "碓",
    "ts.mo": "磨",
    "ts.xi": "栖",
    "ts.chu": "厨",
    "ts.ce": "厕",
    "ts.cang": "仓",
    "ts.cangKu": "仓库",
    "ts.daMen": "大门",
    "ts.men": "门",
    "ts.tang": "堂",
    "ly.xianSheng": "先胜",
    "ly.xianFu": "先负",
    "ly.youYin": "友引",
    "ly.foMie": "佛灭",
    "ly.daAn": "大安",
    "ly.chiKou": "赤口",
    "yj.jiSi": "祭祀",
    "yj.qiFu": "祈福",
    "yj.qiuSi": "求嗣",
    "yj.kaiGuang": "开光",
    "yj.suHui": "塑绘",
    "yj.qiJiao": "齐醮",
    "yj.zhaiJiao": "斋醮",
    "yj.muYu": "沐浴",
    "yj.chouShen": "酬神",
    "yj.zaoMiao": "造庙",
    "yj.siZhao": "祀灶",
    "yj.fenXiang": "焚香",
    "yj.xieTu": "谢土",
    "yj.chuHuo": "出火",
    "yj.diaoKe": "雕刻",
    "yj.jiaQu": "嫁娶",
    "yj.DingHun": "订婚",
    "yj.naCai": "纳采",
    "yj.wenMing": "问名",
    "yj.naXu": "纳婿",
    "yj.guiNing": "归宁",
    "yj.anChuang": "安床",
    "yj.heZhang": "合帐",
    "yj.guanJi": "冠笄",
    "yj.dingMeng": "订盟",
    "yj.jinRenKou": "进人口",
    "yj.caiYi": "裁衣",
    "yj.wanMian": "挽面",
    "yj.kaiRong": "开容",
    "yj.xiuFen": "修坟",
    "yj.qiZuan": "启钻",
    "yj.poTu": "破土",
    "yj.anZang": "安葬",
    "yj.liBei": "立碑",
    "yj.chengFu": "成服",
    "yj.chuFu": "除服",
    "yj.kaiShengFen": "开生坟",
    "yj.heShouMu": "合寿木",
    "yj.ruLian": "入殓",
    "yj.yiJiu": "移柩",
    "yj.puDu": "普渡",
    "yj.ruZhai": "入宅",
    "yj.anXiang": "安香",
    "yj.anMen": "安门",
    "yj.xiuZao": "修造",
    "yj.qiJi": "起基",
    "yj.dongTu": "动土",
    "yj.shangLiang": "上梁",
    "yj.shuZhu": "竖柱",
    "yj.kaiJing": "开井开池",
    "yj.zuoBei": "作陂放水",
    "yj.chaiXie": "拆卸",
    "yj.poWu": "破屋",
    "yj.huaiYuan": "坏垣",
    "yj.buYuan": "补垣",
    "yj.faMuZuoLiang": "伐木做梁",
    "yj.zuoZhao": "作灶",
    "yj.jieChu": "解除",
    "yj.kaiZhuYan": "开柱眼",
    "yj.chuanPing": "穿屏扇架",
    "yj.gaiWuHeJi": "盖屋合脊",
    "yj.kaiCe": "开厕",
    "yj.zaoCang": "造仓",
    "yj.saiXue": "塞穴",
    "yj.pingZhi": "平治道涂",
    "yj.zaoQiao": "造桥",
    "yj.zuoCe": "作厕",
    "yj.zhuDi": "筑堤",
    "yj.kaiChi": "开池",
    "yj.faMu": "伐木",
    "yj.kaiQu": "开渠",
    "yj.jueJing": "掘井",
    "yj.saoShe": "扫舍",
    "yj.fangShui": "放水",
    "yj.zaoWu": "造屋",
    "yj.heJi": "合脊",
    "yj.zaoChuChou": "造畜稠",
    "yj.xiuMen": "修门",
    "yj.dingSang": "定磉",
    "yj.zuoLiang": "作梁",
    "yj.xiuShi": "修饰垣墙",
    "yj.jiaMa": "架马",
    "yj.kaiShi": "开市",
    "yj.guaBian": "挂匾",
    "yj.naChai": "纳财",
    "yj.qiuCai": "求财",
    "yj.kaiCang": "开仓",
    "yj.maiChe": "买车",
    "yj.zhiChan": "置产",
    "yj.guYong": "雇佣",
    "yj.chuHuoCai": "出货财",
    "yj.anJiXie": "安机械",
    "yj.zaoCheQi": "造车器",
    "yj.jingLuo": "经络",
    "yj.yunNiang": "酝酿",
    "yj.zuoRan": "作染",
    "yj.guZhu": "鼓铸",
    "yj.zaoChuan": "造船",
    "yj.geMi": "割蜜",
    "yj.zaiZhong": "栽种",
    "yj.quYu": "取渔",
    "yj.jieWang": "结网",
    "yj.muYang": "牧养",
    "yj.anDuiWei": "安碓磑",
    "yj.xiYi": "习艺",
    "yj.ruXue": "入学",
    "yj.liFa": "理发",
    "yj.tanBing": "探病",
    "yj.jianGui": "见贵",
    "yj.chengChuan": "乘船",
    "yj.duShui": "渡水",
    "yj.zhenJiu": "针灸",
    "yj.chuXing": "出行",
    "yj.yiXi": "移徙",
    "yj.fenJu": "分居",
    "yj.TiTou": "剃头",
    "yj.zhengShou": "整手足甲",
    "yj.naChu": "纳畜",
    "yj.buZhuo": "捕捉",
    "yj.tianLie": "畋猎",
    "yj.jiaoNiuMa": "教牛马",
    "yj.huiQinYou": "会亲友",
    "yj.fuRen": "赴任",
    "yj.qiuYi": "求医",
    "yj.zhiBing": "治病",
    "yj.ciSong": "词讼",
    "yj.qiJiDongTu": "起基动土",
    "yj.poWuHuaiYuan": "破屋坏垣",
    "yj.gaiWu": "盖屋",
    "yj.zaoCangKu": "造仓库",
    "yj.liQuanJiaoYi": "立券交易",
    "yj.jiaoYi": "交易",
    "yj.liQuan": "立券",
    "yj.anJi": "安机",
    "yj.huiYou": "会友",
    "yj.qiuYiLiaoBing": "求医疗病",
    "yj.zhuShi": "诸事不宜",
    "yj.yuShi": "馀事勿取",
    "yj.xingSang": "行丧",
    "yj.duanYi": "断蚁",
    "yj.guiXiu": "归岫",
    "xx.bi": "毕",
    "xx.yi": "翼",
    "xx.ji": "箕",
    "xx.kui": "奎",
    "xx.gui": "鬼",
    "xx.di": "氐",
    "xx.xu": "虚",
    "xx.wei": "危",
    "xx.zi": "觜",
    "xx.zhen": "轸",
    "xx.dou": "斗",
    "xx.lou": "娄",
    "xx.liu": "柳",
    "xx.fang": "房",
    "xx.xin": "心",
    "xx.shi": "室",
    "xx.can": "参",
    "xx.jiao": "角",
    "xx.niu": "牛",
    "xx.vei": "胃",
    "xx.xing": "星",
    "xx.zhang": "张",
    "xx.tail": "尾",
    "xx.qiang": "壁",
    "xx.jing": "井",
    "xx.kang": "亢",
    "xx.nv": "女",
    "xx.mao": "昴",
    "sz.chun": "春",
    "sz.xia": "夏",
    "sz.qiu": "秋",
    "sz.dong": "冬",
    "od.first": "孟",
    "od.second": "仲",
    "od.third": "季",
    "yx.shuo": "朔",
    "yx.jiShuo": "既朔",
    "yx.eMeiXin": "蛾眉新",
    "yx.eMei": "蛾眉",
    "yx.xi": "夕",
    "yx.shangXian": "上弦",
    "yx.jiuYe": "九夜",
    "yx.night": "宵",
    "yx.jianYingTu": "渐盈凸",
    "yx.xiaoWang": "小望",
    "yx.wang": "望",
    "yx.jiWang": "既望",
    "yx.liDai": "立待",
    "yx.juDai": "居待",
    "yx.qinDai": "寝待",
    "yx.gengDai": "更待",
    "yx.jianKuiTu": "渐亏凸",
    "yx.xiaXian": "下弦",
    "yx.youMing": "有明",
    "yx.eMeiCan": "蛾眉残",
    "yx.can": "残",
    "yx.xiao": "晓",
    "yx.hui": "晦",
    "ny.sangZhe": "桑柘",
    "ny.baiLa": "白蜡",
    "ny.yangLiu": "杨柳",
    "ny.jinBo": "金箔",
    "ny.haiZhong": "海中",
    "ny.daHai": "大海",
    "ny.shaZhong": "沙中",
    "ny.luZhong": "炉中",
    "ny.shanXia": "山下",
    "ny.daLin": "大林",
    "ny.pingDi": "平地",
    "ny.luPang": "路旁",
    "ny.biShang": "壁上",
    "ny.jianFeng": "剑锋",
    "ny.shanTou": "山头",
    "ny.fuDeng": "覆灯",
    "ny.jianXia": "涧下",
    "ny.tianHe": "天河",
    "ny.chengTou": "城头",
    "ny.daYi": "大驿",
    "ny.chaiChuan": "钗钏",
    "ny.quanZhong": "泉中",
    "ny.daXi": "大溪",
    "ny.wuShang": "屋上",
    "ny.piLi": "霹雳",
    "ny.tianShang": "天上",
    "ny.songBo": "松柏",
    "ny.shiLiu": "石榴",
    "ny.changLiu": "长流"
  },
  "en": {
    "tg.jia": "Jia",
    "tg.yi": "Yi",
    "tg.bing": "Bing",
    "tg.ding": "Ding",
    "tg.wu": "Wu",
    "tg.ji": "Ji",
    "tg.geng": "Geng",
    "tg.xin": "Xin",
    "tg.ren": "Ren",
    "tg.gui": "Gui",
    "dz.zi": "Zi",
    "dz.chou": "Chou",
    "dz.yin": "Yin",
    "dz.mao": "Mao",
    "dz.chen": "Chen",
    "dz.si": "Si",
    "dz.wu": "Wu",
    "dz.wei": "Wei",
    "dz.shen": "Shen",
    "dz.you": "You",
    "dz.xu": "Xu",
    "dz.hai": "Hai",
    "zx.jian": "Build",
    "zx.chu": "Remove",
    "zx.man": "Full",
    "zx.ping": "Flat",
    "zx.ding": "Stable",
    "zx.zhi": "Hold",
    "zx.po": "Break",
    "zx.wei": "Danger",
    "zx.cheng": "Complete",
    "zx.shou": "Collect",
    "zx.kai": "Open",
    "zx.bi": "Close",
    "jz.jiaZi": "JiaZi",
    "jz.yiChou": "YiChou",
    "jz.bingYin": "BingYin",
    "jz.dingMao": "DingMao",
    "jz.wuChen": "WuChen",
    "jz.jiSi": "JiSi",
    "jz.gengWu": "GengWu",
    "jz.xinWei": "XinWei",
    "jz.renShen": "RenShen",
    "jz.guiYou": "GuiYou",
    "jz.jiaXu": "JiaXu",
    "jz.yiHai": "YiHai",
    "jz.bingZi": "BingZi",
    "jz.dingChou": "DingChou",
    "jz.wuYin": "WuYin",
    "jz.jiMao": "JiMao",
    "jz.gengChen": "GengChen",
    "jz.xinSi": "XinSi",
    "jz.renWu": "RenWu",
    "jz.guiWei": "GuiWei",
    "jz.jiaShen": "JiaShen",
    "jz.yiYou": "YiYou",
    "jz.bingXu": "BingXu",
    "jz.dingHai": "DingHai",
    "jz.wuZi": "WuZi",
    "jz.jiChou": "JiChou",
    "jz.gengYin": "GengYin",
    "jz.xinMao": "XinMao",
    "jz.renChen": "RenChen",
    "jz.guiSi": "GuiSi",
    "jz.jiaWu": "JiaWu",
    "jz.yiWei": "YiWei",
    "jz.bingShen": "BingShen",
    "jz.dingYou": "DingYou",
    "jz.wuXu": "WuXu",
    "jz.jiHai": "JiHai",
    "jz.gengZi": "GengZi",
    "jz.xinChou": "XinChou",
    "jz.renYin": "RenYin",
    "jz.guiMao": "GuiMao",
    "jz.jiaChen": "JiaChen",
    "jz.yiSi": "YiSi",
    "jz.bingWu": "BingWu",
    "jz.dingWei": "DingWei",
    "jz.wuShen": "WuShen",
    "jz.jiYou": "JiYou",
    "jz.gengXu": "GengXu",
    "jz.xinHai": "XinHai",
    "jz.renZi": "RenZi",
    "jz.guiChou": "GuiChou",
    "jz.jiaYin": "JiaYin",
    "jz.yiMao": "YiMao",
    "jz.bingChen": "BingChen",
    "jz.dingSi": "DingSi",
    "jz.wuWu": "WuWu",
    "jz.jiWei": "JiWei",
    "jz.gengShen": "GengShen",
    "jz.xinYou": "XinYou",
    "jz.renXu": "RenXu",
    "jz.guiHai": "GuiHai",
    "sx.rat": "Rat",
    "sx.ox": "Ox",
    "sx.tiger": "Tiger",
    "sx.rabbit": "Rabbit",
    "sx.dragon": "Dragon",
    "sx.snake": "Snake",
    "sx.horse": "Horse",
    "sx.goat": "Goat",
    "sx.monkey": "Monkey",
    "sx.rooster": "Rooster",
    "sx.dog": "Dog",
    "sx.pig": "Pig",
    "dw.long": "Dragon",
    "dw.niu": "Ox",
    "dw.gou": "Dog",
    "dw.yang": "Goat",
    "dw.tu": "Rabbit",
    "dw.shu": "Rat",
    "dw.ji": "Rooster",
    "dw.ma": "Horse",
    "dw.hu": "Tiger",
    "dw.zhu": "Pig",
    "dw.hou": "Monkey",
    "dw.she": "Snake",
    "dw.huLi": "Fox",
    "dw.yan": "Swallow",
    "dw.bao": "Leopard",
    "dw.yuan": "Ape",
    "dw.yin": "Earthworm",
    "dw.lu": "Deer",
    "dw.wu": "Crow",
    "dw.lang": "Wolf",
    "dw.fu": "Bat",
    "wx.jin": "Metal",
    "wx.mu": "Wood",
    "wx.shui": "Water",
    "wx.huo": "Fire",
    "wx.tu": "Earth",
    "wx.ri": "Sun",
    "wx.yue": "Moon",
    "n.zero": "0",
    "n.one": "1",
    "n.two": "2",
    "n.three": "3",
    "n.four": "4",
    "n.five": "5",
    "n.six": "6",
    "n.seven": "7",
    "n.eight": "8",
    "n.nine": "9",
    "n.ten": "10",
    "n.eleven": "11",
    "n.twelve": "12",
    "w.sun": "Sunday",
    "w.mon": "Monday",
    "w.tues": "Tuesday",
    "w.wed": "Wednesday",
    "w.thur": "Thursday",
    "w.fri": "Friday",
    "w.sat": "Saturday",
    "xz.aries": "Aries",
    "xz.taurus": "Taurus",
    "xz.gemini": "Gemini",
    "xz.cancer": "Cancer",
    "xz.leo": "Leo",
    "xz.virgo": "Virgo",
    "xz.libra": "Libra",
    "xz.scorpio": "Scorpio",
    "xz.sagittarius": "Sagittarius",
    "xz.capricornus": "Capricornus",
    "xz.aquarius": "Aquarius",
    "xz.pisces": "Pisces",
    "bg.qian": "Qian",
    "bg.kun": "Kun",
    "bg.zhen": "Zhen",
    "bg.xun": "Xun",
    "bg.kan": "Kan",
    "bg.li": "Li",
    "bg.gen": "Gen",
    "bg.dui": "Dui",
    "ps.center": "Center",
    "ps.dong": "East",
    "ps.nan": "South",
    "ps.xi": "West",
    "ps.bei": "North",
    "ps.zhong": "Center",
    "ps.zhengDong": "East",
    "ps.zhengNan": "South",
    "ps.zhengXi": "West",
    "ps.zhengBei": "North",
    "ps.dongBei": "Northeast",
    "ps.dongNan": "Southeast",
    "ps.xiBei": "Northwest",
    "ps.xiNan": "Southwest",
    "jq.dongZhi": "Winter Solstice",
    "jq.xiaoHan": "Lesser Cold",
    "jq.daHan": "Great Cold",
    "jq.liChun": "Spring Beginning",
    "jq.yuShui": "Rain Water",
    "jq.jingZhe": "Awakening from Hibernation",
    "jq.chunFen": "Spring Equinox",
    "jq.qingMing": "Fresh Green",
    "jq.guYu": "Grain Rain",
    "jq.liXia": "Beginning of Summer",
    "jq.xiaoMan": "Lesser Fullness",
    "jq.mangZhong": "Grain in Ear",
    "jq.xiaZhi": "Summer Solstice",
    "jq.xiaoShu": "Lesser Heat",
    "jq.daShu": "Greater Heat",
    "jq.liQiu": "Beginning of Autumn",
    "jq.chuShu": "End of Heat",
    "jq.baiLu": "White Dew",
    "jq.qiuFen": "Autumnal Equinox",
    "jq.hanLu": "Cold Dew",
    "jq.shuangJiang": "First Frost",
    "jq.liDong": "Beginning of Winter",
    "jq.xiaoXue": "Light Snow",
    "jq.daXue": "Heavy Snow",
    "sn.qingLong": "Azure Dragon",
    "sn.baiHu": "White Tiger",
    "sn.zhuQue": "Rosefinch",
    "sn.xuanWu": "Black Tortoise",
    "sn.tianEn": "Serene Grace",
    "sn.siShen": "Death",
    "sn.tianMa": "Pegasus",
    "sn.baLong": "Eight Dragon",
    "sn.jiuHu": "Nine Tiger",
    "sn.qiNiao": "Seven Bird",
    "sn.liuShe": "Six Snake",
    "s.none": "None",
    "s.goodLuck": "Good luck",
    "s.badLuck": "Bad luck",
    "s.yin": "Yin",
    "s.yang": "Yang",
    "s.white": "White",
    "s.black": "Black",
    "s.blue": "Blue",
    "s.green": "Green",
    "s.yellow": "Yellow",
    "s.red": "Red",
    "s.purple": "Purple",
    "jr.chuXi": "Chinese New Year's Eve",
    "jr.chunJie": "Luna New Year",
    "jr.yuanXiao": "Lantern Festival",
    "jr.duanWu": "Dragon Boat Festival",
    "jr.qiXi": "Begging Festival",
    "jr.zhongQiu": "Mid-Autumn Festival",
    "jr.laBa": "Laba Festival",
    "jr.yuanDan": "New Year's Day",
    "jr.qingRen": "Valentine's Day",
    "jr.fuNv": "Women's Day",
    "jr.xiaoFei": "Consumer Rights Day",
    "jr.zhiShu": "Arbor Day",
    "jr.wuYi": "International Worker's Day",
    "jr.erTong": "Children's Day",
    "jr.qingNian": "Youth Day",
    "jr.yuRen": "April Fools' Day",
    "jr.jianDang": "Party's Day",
    "jr.jianJun": "Army Day",
    "jr.jiaoShi": "Teachers' Day",
    "jr.guoQing": "National Day",
    "jr.wanShengYe": "All Saints' Eve",
    "jr.wanSheng": "All Saints' Day",
    "jr.pingAn": "Christmas Eve",
    "jr.shengDan": "Christmas Day",
    "ts.zhan": "At",
    "ts.hu": "Household",
    "ts.zao": "Cooker",
    "ts.dui": "Pestle",
    "ts.xi": "Habitat",
    "ts.win": "Window",
    "ts.fang": "Room",
    "ts.chuang": "Bed",
    "ts.lu": "Stove",
    "ts.mo": "Mill",
    "ts.chu": "Kitchen",
    "ts.ce": "Toilet",
    "ts.cang": "Depot",
    "ts.cangKu": "Depot",
    "ts.daMen": "Gate",
    "ts.men": "Door",
    "ts.tang": "Hall",
    "ly.xianSheng": "Win first",
    "ly.xianFu": "Lose first",
    "ly.youYin": "Friend's referral",
    "ly.foMie": "Buddhism's demise",
    "ly.daAn": "Great safety",
    "ly.chiKou": "Chikagoro",
    "yj.jiSi": "Sacrifice",
    "yj.qiFu": "Pray",
    "yj.qiuSi": "Seek heirs",
    "yj.kaiGuang": "Consecretion",
    "yj.suHui": "Paint sculptural",
    "yj.qiJiao": "Build altar",
    "yj.zhaiJiao": "Taoist rites",
    "yj.muYu": "Bathing",
    "yj.chouShen": "Reward gods",
    "yj.zaoMiao": "Build temple",
    "yj.siZhao": "Offer kitchen god",
    "yj.fenXiang": "Burn incense",
    "yj.xieTu": "Earth gratitude",
    "yj.chuHuo": "Expel the flame",
    "yj.diaoKe": "Carving",
    "yj.jiaQu": "Marriage",
    "yj.DingHun": "Engagement",
    "yj.naCai": "Proposing",
    "yj.wenMing": "Ask name",
    "yj.naXu": "Uxorilocal marriage",
    "yj.guiNing": "Visit parents",
    "yj.anChuang": "Bed placing",
    "yj.heZhang": "Make up accounts",
    "yj.guanJi": "Crowning adulthood",
    "yj.dingMeng": "Make alliance",
    "yj.jinRenKou": "Adopt",
    "yj.caiYi": "Dressmaking",
    "yj.wanMian": "Cosmeticsurgery",
    "yj.kaiRong": "Open face",
    "yj.xiuFen": "Grave repair",
    "yj.qiZuan": "Open coffin",
    "yj.poTu": "Break earth",
    "yj.anZang": "Burial",
    "yj.liBei": "Tombstone erecting",
    "yj.chengFu": "Formation of clothes",
    "yj.chuFu": "Mourning clothes removal",
    "yj.kaiShengFen": "Open grave",
    "yj.heShouMu": "Make coffin",
    "yj.ruLian": "Body placing",
    "yj.yiJiu": "Move coffin",
    "yj.puDu": "Save soul",
    "yj.ruZhai": "Enter house",
    "yj.anXiang": "Incenst placement",
    "yj.anMen": "Door placing",
    "yj.xiuZao": "Repair",
    "yj.qiJi": "Digging",
    "yj.dongTu": "Break ground",
    "yj.shangLiang": "Beam placing",
    "yj.shuZhu": "Erecting pillars",
    "yj.kaiJing": "Open pond and well",
    "yj.zuoBei": "Make pond and fill water",
    "yj.chaiXie": "Smash house",
    "yj.poWu": "Break house",
    "yj.huaiYuan": "Demolish",
    "yj.buYuan": "Mending",
    "yj.faMuZuoLiang": "Make beams",
    "yj.zuoZhao": "Make stove",
    "yj.jieChu": "Removal",
    "yj.kaiZhuYan": "Build beam",
    "yj.chuanPing": "Build door",
    "yj.gaiWuHeJi": "Cover house",
    "yj.kaiCe": "Open toilet",
    "yj.zaoCang": "Build depot",
    "yj.saiXue": "Block nest",
    "yj.pingZhi": "Repair roads",
    "yj.zaoQiao": "Build bridge",
    "yj.zuoCe": "Build toilet",
    "yj.zhuDi": "Fill",
    "yj.kaiChi": "Open pond",
    "yj.faMu": "Lumbering",
    "yj.kaiQu": "Canalization",
    "yj.jueJing": "Dig well",
    "yj.saoShe": "Sweep house",
    "yj.fangShui": "Drainage",
    "yj.zaoWu": "Build house",
    "yj.heJi": "Close ridge",
    "yj.zaoChuChou": "Livestock thickening",
    "yj.xiuMen": "Repair door",
    "yj.dingSang": "Fix stone",
    "yj.zuoLiang": "Beam construction",
    "yj.xiuShi": "Decorate wall",
    "yj.jiaMa": "Erect horse",
    "yj.kaiShi": "Opening",
    "yj.guaBian": "Hang plaque",
    "yj.naChai": "Accept wealth",
    "yj.qiuCai": "Seek wealth",
    "yj.kaiCang": "Open depot",
    "yj.maiChe": "Buy car",
    "yj.zhiChan": "Buy property",
    "yj.guYong": "Hire",
    "yj.chuHuoCai": "Delivery",
    "yj.anJiXie": "Build machine",
    "yj.zaoCheQi": "Build car",
    "yj.jingLuo": "Build loom",
    "yj.yunNiang": "Brew",
    "yj.zuoRan": "Dye",
    "yj.guZhu": "Cast",
    "yj.zaoChuan": "Build boat",
    "yj.geMi": "Harvest honey",
    "yj.zaiZhong": "Farming",
    "yj.quYu": "Fishing",
    "yj.jieWang": "Netting",
    "yj.muYang": "Graze",
    "yj.anDuiWei": "Build rub",
    "yj.xiYi": "Learn",
    "yj.ruXue": "Enter school",
    "yj.liFa": "Haircut",
    "yj.tanBing": "Visiting",
    "yj.jianGui": "Meet noble",
    "yj.chengChuan": "Ride boat",
    "yj.duShui": "Cross water",
    "yj.zhenJiu": "Acupuncture",
    "yj.chuXing": "Travel",
    "yj.yiXi": "Move",
    "yj.fenJu": "Live apart",
    "yj.TiTou": "Shave",
    "yj.zhengShou": "Manicure",
    "yj.naChu": "Feed livestock",
    "yj.buZhuo": "Catch",
    "yj.tianLie": "Hunt",
    "yj.jiaoNiuMa": "Train horse",
    "yj.huiQinYou": "Meet friends",
    "yj.fuRen": "Go post",
    "yj.qiuYi": "See doctor",
    "yj.zhiBing": "Treat",
    "yj.ciSong": "Litigation",
    "yj.qiJiDongTu": "Lay foundation",
    "yj.poWuHuaiYuan": "Demolish",
    "yj.gaiWu": "Build house",
    "yj.zaoCangKu": "Build depot",
    "yj.liQuanJiaoYi": "Covenant trade",
    "yj.jiaoYi": "Trade",
    "yj.liQuan": "Covenant",
    "yj.anJi": "Install machine",
    "yj.huiYou": "Meet friends",
    "yj.qiuYiLiaoBing": "Seek treatment",
    "yj.zhuShi": "Everything Sucks",
    "yj.yuShi": "Do nothing else",
    "yj.xingSang": "Funeral",
    "yj.duanYi": "Block ant hole",
    "yj.guiXiu": "Place beam",
    "xx.bi": "Finish",
    "xx.yi": "Wing",
    "xx.ji": "Sieve",
    "xx.kui": "Qui",
    "xx.gui": "Ghost",
    "xx.di": "Foundation",
    "xx.xu": "Virtual",
    "xx.wei": "Danger",
    "xx.zi": "Mouth",
    "xx.zhen": "Cross-bar",
    "xx.dou": "Fight",
    "xx.lou": "Weak",
    "xx.liu": "Willow",
    "xx.fang": "House",
    "xx.xin": "Heart",
    "xx.shi": "Room",
    "xx.can": "Join",
    "xx.jiao": "Horn",
    "xx.niu": "Ox",
    "xx.vei": "Stomach",
    "xx.xing": "Star",
    "xx.zhang": "Chang",
    "xx.tail": "Tail",
    "xx.qiang": "Wall",
    "xx.jing": "Well",
    "xx.kang": "Kang",
    "xx.nv": "Female",
    "xx.mao": "Mao",
    "sz.chun": "Spring",
    "sz.xia": "Summer",
    "sz.qiu": "Autumn",
    "sz.dong": "Winter",
    "yx.shuo": "New",
    "yx.eMeiXin": "New waxing",
    "yx.eMei": "Waxing",
    "yx.xi": "Evening",
    "yx.shangXian": "First quarter",
    "yx.jiuYe": "Nine night",
    "yx.night": "Night",
    "yx.jianYingTu": "Gibbous",
    "yx.xiaoWang": "Little full",
    "yx.wang": "Full",
    "yx.jianKuiTu": "Disseminating",
    "yx.xiaXian": "Third quarter",
    "yx.eMeiCan": "Waning waxing",
    "yx.can": "Waning",
    "yx.xiao": "Daybreak",
    "yx.hui": "Obscure",
    "ny.sangZhe": "Cudrania",
    "ny.baiLa": "Wax",
    "ny.yangLiu": "Willow",
    "ny.jinBo": "Foil",
    "ny.haiZhong": "Sea",
    "ny.daHai": "Ocean",
    "ny.shaZhong": "Sand",
    "ny.luZhong": "Stove",
    "ny.shanXia": "Piedmont",
    "ny.daLin": "Forest",
    "ny.pingDi": "Land",
    "ny.luPang": "Roadside",
    "ny.biShang": "Wall",
    "ny.jianFeng": "Blade",
    "ny.shanTou": "Hilltop",
    "ny.fuDeng": "Light",
    "ny.jianXia": "Valleyn",
    "ny.tianHe": "River",
    "ny.chengTou": "City",
    "ny.daYi": "Post",
    "ny.chaiChuan": "Ornaments",
    "ny.quanZhong": "Spring",
    "ny.daXi": "Stream",
    "ny.wuShang": "Roof",
    "ny.piLi": "Thunderbolt",
    "ny.tianShang": "Sky",
    "ny.songBo": "Coniferin",
    "ny.shiLiu": "Pomegranate",
    "ny.changLiu": "Flows"
  }
};
I18n._OBJ_STRING = {
  "LunarUtil": {
    "TIAN_SHEN_TYPE": LunarUtil2.TIAN_SHEN_TYPE,
    "TIAN_SHEN_TYPE_LUCK": LunarUtil2.TIAN_SHEN_TYPE_LUCK,
    "XIU_LUCK": LunarUtil2.XIU_LUCK,
    "LU": LunarUtil2.LU,
    "XIU": LunarUtil2.XIU,
    "SHA": LunarUtil2.SHA,
    "POSITION_DESC": LunarUtil2.POSITION_DESC,
    "NAYIN": LunarUtil2.NAYIN,
    "WU_XING_GAN": LunarUtil2.WU_XING_GAN,
    "WU_XING_ZHI": LunarUtil2.WU_XING_ZHI,
    "SHOU": LunarUtil2.SHOU,
    "GONG": LunarUtil2.GONG,
    "FESTIVAL": LunarUtil2.FESTIVAL,
    "ZHENG": LunarUtil2.ZHENG,
    "ANIMAL": LunarUtil2.ANIMAL,
    "SHI_SHEN": LunarUtil2.SHI_SHEN,
    "XIU_SONG": LunarUtil2.XIU_SONG
  },
  "SolarUtil": {
    "FESTIVAL": SolarUtil.FESTIVAL
  },
  "TaoUtil": {
    "BA_HUI": TaoUtil.BA_HUI,
    "BA_JIE": TaoUtil.BA_JIE
  }
};
I18n._DICT_STRING = {
  "LunarUtil": {
    "TIAN_SHEN_TYPE": {},
    "TIAN_SHEN_TYPE_LUCK": {},
    "XIU_LUCK": {},
    "LU": {},
    "XIU": {},
    "SHA": {},
    "POSITION_DESC": {},
    "NAYIN": {},
    "WU_XING_GAN": {},
    "WU_XING_ZHI": {},
    "SHOU": {},
    "GONG": {},
    "FESTIVAL": {},
    "ZHENG": {},
    "ANIMAL": {},
    "SHI_SHEN": {},
    "XIU_SONG": {}
  },
  "SolarUtil": {
    "FESTIVAL": {}
  },
  "TaoUtil": {
    "BA_HUI": {},
    "BA_JIE": {}
  }
};
I18n._DICT_NUMBER = {
  "LunarUtil": {
    "ZHI_TIAN_SHEN_OFFSET": {},
    "CHANG_SHENG_OFFSET": {}
  }
};
I18n._OBJ_NUMBER = {
  "LunarUtil": {
    "ZHI_TIAN_SHEN_OFFSET": LunarUtil2.ZHI_TIAN_SHEN_OFFSET,
    "CHANG_SHENG_OFFSET": LunarUtil2.CHANG_SHENG_OFFSET
  }
};
I18n._DICT_ARRAY = {
  "LunarUtil": {
    "ZHI_HIDE_GAN": {}
  }
};
I18n._OBJ_ARRAY = {
  "LunarUtil": {
    "ZHI_HIDE_GAN": LunarUtil2.ZHI_HIDE_GAN
  }
};
I18n._ARRAYS = {
  "LunarUtil": {
    "GAN": [],
    "ZHI": [],
    "JIA_ZI": [],
    "ZHI_XING": [],
    "XUN": [],
    "XUN_KONG": [],
    "CHONG": [],
    "CHONG_GAN": [],
    "CHONG_GAN_TIE": [],
    "HE_GAN_5": [],
    "HE_ZHI_6": [],
    "SHENGXIAO": [],
    "NUMBER": [],
    "POSITION_XI": [],
    "POSITION_YANG_GUI": [],
    "POSITION_YIN_GUI": [],
    "POSITION_FU": [],
    "POSITION_FU_2": [],
    "POSITION_CAI": [],
    "POSITION_TAI_SUI_YEAR": [],
    "POSITION_GAN": [],
    "POSITION_ZHI": [],
    "JIE_QI": [],
    "JIE_QI_IN_USE": [],
    "TIAN_SHEN": [],
    "SHEN_SHA": [],
    "PENGZU_GAN": [],
    "PENGZU_ZHI": [],
    "MONTH_ZHI": [],
    "CHANG_SHENG": [],
    "HOU": [],
    "WU_HOU": [],
    "POSITION_TAI_DAY": [],
    "POSITION_TAI_MONTH": [],
    "YI_JI": [],
    "LIU_YAO": [],
    "MONTH": [],
    "SEASON": [],
    "DAY": [],
    "YUE_XIANG": []
  },
  "SolarUtil": {
    "WEEK": [],
    "XINGZUO": []
  },
  "TaoUtil": {
    "AN_WU": []
  },
  "FotoUtil": {
    "XIU_27": []
  },
  "NineStarUtil": {
    "NUMBER": [],
    "WU_XING": [],
    "POSITION": [],
    "LUCK_XUAN_KONG": [],
    "YIN_YANG_QI_MEN": [],
    "COLOR": []
  }
};
I18n._OBJ_ARRAYS = {
  "LunarUtil": {
    "GAN": LunarUtil2.GAN,
    "ZHI": LunarUtil2.ZHI,
    "JIA_ZI": LunarUtil2.JIA_ZI,
    "ZHI_XING": LunarUtil2.ZHI_XING,
    "XUN": LunarUtil2.XUN,
    "XUN_KONG": LunarUtil2.XUN_KONG,
    "CHONG": LunarUtil2.CHONG,
    "CHONG_GAN": LunarUtil2.CHONG_GAN,
    "CHONG_GAN_TIE": LunarUtil2.CHONG_GAN_TIE,
    "HE_GAN_5": LunarUtil2.HE_GAN_5,
    "HE_ZHI_6": LunarUtil2.HE_ZHI_6,
    "SHENGXIAO": LunarUtil2.SHENGXIAO,
    "NUMBER": LunarUtil2.NUMBER,
    "POSITION_XI": LunarUtil2.POSITION_XI,
    "POSITION_YANG_GUI": LunarUtil2.POSITION_YANG_GUI,
    "POSITION_YIN_GUI": LunarUtil2.POSITION_YIN_GUI,
    "POSITION_FU": LunarUtil2.POSITION_FU,
    "POSITION_FU_2": LunarUtil2.POSITION_FU_2,
    "POSITION_CAI": LunarUtil2.POSITION_CAI,
    "POSITION_TAI_SUI_YEAR": LunarUtil2.POSITION_TAI_SUI_YEAR,
    "POSITION_GAN": LunarUtil2.POSITION_GAN,
    "POSITION_ZHI": LunarUtil2.POSITION_ZHI,
    "JIE_QI": LunarUtil2.JIE_QI,
    "JIE_QI_IN_USE": LunarUtil2.JIE_QI_IN_USE,
    "TIAN_SHEN": LunarUtil2.TIAN_SHEN,
    "SHEN_SHA": LunarUtil2.SHEN_SHA,
    "PENGZU_GAN": LunarUtil2.PENGZU_GAN,
    "PENGZU_ZHI": LunarUtil2.PENGZU_ZHI,
    "MONTH_ZHI": LunarUtil2.MONTH_ZHI,
    "CHANG_SHENG": LunarUtil2.CHANG_SHENG,
    "HOU": LunarUtil2.HOU,
    "WU_HOU": LunarUtil2.WU_HOU,
    "POSITION_TAI_DAY": LunarUtil2.POSITION_TAI_DAY,
    "POSITION_TAI_MONTH": LunarUtil2.POSITION_TAI_MONTH,
    "YI_JI": LunarUtil2.YI_JI,
    "LIU_YAO": LunarUtil2.LIU_YAO,
    "MONTH": LunarUtil2.MONTH,
    "SEASON": LunarUtil2.SEASON,
    "DAY": LunarUtil2.DAY,
    "YUE_XIANG": LunarUtil2.YUE_XIANG
  },
  "SolarUtil": {
    "WEEK": SolarUtil.WEEK,
    "XINGZUO": SolarUtil.XINGZUO
  },
  "TaoUtil": {
    "AN_WU": TaoUtil.AN_WU
  },
  "FotoUtil": {
    "XIU_27": FotoUtil.XIU_27
  },
  "NineStarUtil": {
    "NUMBER": NineStarUtil.NUMBER,
    "WU_XING": NineStarUtil.WU_XING,
    "POSITION": NineStarUtil.POSITION,
    "LUCK_XUAN_KONG": NineStarUtil.LUCK_XUAN_KONG,
    "YIN_YANG_QI_MEN": NineStarUtil.YIN_YANG_QI_MEN,
    "COLOR": NineStarUtil.COLOR
  }
};
var LiuNian = class {
  static {
    __name(this, "LiuNian");
  }
  constructor(daYun, index) {
    this._year = daYun.getStartYear() + index;
    this._age = daYun.getStartAge() + index;
    this._index = index;
    this._daYun = daYun;
    this._lunar = daYun.getLunar();
  }
  getYear() {
    return this._year;
  }
  getAge() {
    return this._age;
  }
  getIndex() {
    return this._index;
  }
  getLunar() {
    return this._lunar;
  }
  getGanZhi() {
    let offset = LunarUtil2.getJiaZiIndex(this._lunar.getJieQiTable()[I18n.getMessage("jq.liChun")].getLunar().getYearInGanZhiExact()) + this._index;
    if (this._daYun.getIndex() > 0) {
      offset += this._daYun.getStartAge() - 1;
    }
    offset %= LunarUtil2.JIA_ZI.length;
    return LunarUtil2.JIA_ZI[offset];
  }
  getXun() {
    return LunarUtil2.getXun(this.getGanZhi());
  }
  getXunKong() {
    return LunarUtil2.getXunKong(this.getGanZhi());
  }
  getLiuYue() {
    const l = [];
    for (let i = 0; i < 12; i++) {
      l.push(new LiuYue(this, i));
    }
    return l;
  }
};
var XiaoYun = class {
  static {
    __name(this, "XiaoYun");
  }
  constructor(daYun, index, forward) {
    this._year = daYun.getStartYear() + index;
    this._age = daYun.getStartAge() + index;
    this._index = index;
    this._daYun = daYun;
    this._lunar = daYun.getLunar();
    this._forward = forward;
  }
  getYear() {
    return this._year;
  }
  getAge() {
    return this._age;
  }
  getIndex() {
    return this._index;
  }
  getGanZhi() {
    let offset = LunarUtil2.getJiaZiIndex(this._lunar.getTimeInGanZhi());
    let add = this._index + 1;
    if (this._daYun.getIndex() > 0) {
      add += this._daYun.getStartAge() - 1;
    }
    offset += this._forward ? add : -add;
    const size = LunarUtil2.JIA_ZI.length;
    while (offset < 0) {
      offset += size;
    }
    offset %= size;
    return LunarUtil2.JIA_ZI[offset];
  }
  getXun() {
    return LunarUtil2.getXun(this.getGanZhi());
  }
  getXunKong() {
    return LunarUtil2.getXunKong(this.getGanZhi());
  }
};
var DaYun = class {
  static {
    __name(this, "DaYun");
  }
  constructor(yun, index) {
    const lunar = yun.getLunar();
    const birthYear = lunar.getSolar().getYear();
    const year = yun.getStartSolar().getYear();
    let startYear = birthYear;
    let startAge = 1;
    let endYear = year - 1;
    let endAge = year - birthYear;
    if (index >= 1) {
      startYear = year + (index - 1) * 10;
      startAge = startYear - birthYear + 1;
      endYear = startYear + 9;
      endAge = startAge + 9;
    }
    this._startYear = startYear;
    this._endYear = endYear;
    this._startAge = startAge;
    this._endAge = endAge;
    this._index = index;
    this._yun = yun;
    this._lunar = lunar;
  }
  getStartYear() {
    return this._startYear;
  }
  getEndYear() {
    return this._endYear;
  }
  getStartAge() {
    return this._startAge;
  }
  getEndAge() {
    return this._endAge;
  }
  getIndex() {
    return this._index;
  }
  getLunar() {
    return this._lunar;
  }
  getGanZhi() {
    if (this._index < 1) {
      return "";
    }
    let offset = LunarUtil2.getJiaZiIndex(this._lunar.getMonthInGanZhiExact());
    offset += this._yun.isForward() ? this._index : -this._index;
    const size = LunarUtil2.JIA_ZI.length;
    if (offset >= size) {
      offset -= size;
    }
    if (offset < 0) {
      offset += size;
    }
    return LunarUtil2.JIA_ZI[offset];
  }
  getXun() {
    return LunarUtil2.getXun(this.getGanZhi());
  }
  getXunKong() {
    return LunarUtil2.getXunKong(this.getGanZhi());
  }
  getLiuNian(n = 10) {
    if (this._index < 1) {
      n = this._endYear - this._startYear + 1;
    }
    const l = [];
    for (let i = 0; i < n; i++) {
      l.push(new LiuNian(this, i));
    }
    return l;
  }
  getXiaoYun(n = 10) {
    if (this._index < 1) {
      n = this._endYear - this._startYear + 1;
    }
    const l = [];
    for (let i = 0; i < n; i++) {
      l.push(new XiaoYun(this, i, this._yun.isForward()));
    }
    return l;
  }
};
var Yun = class {
  static {
    __name(this, "Yun");
  }
  constructor(lunar, gender, sect = 1) {
    this._gender = gender;
    this._lunar = lunar;
    const yang = 0 === lunar.getYearGanIndexExact() % 2;
    const man = 1 === gender;
    const forward = yang && man || !yang && !man;
    this._forward = forward;
    const prev = lunar.getPrevJie();
    const next = lunar.getNextJie();
    const current = lunar.getSolar();
    const start = forward ? current : prev.getSolar();
    const end = forward ? next.getSolar() : current;
    let hour = 0;
    if (2 === sect) {
      let minutes = end.subtractMinute(start);
      const year = Math.floor(minutes / 4320);
      minutes -= year * 4320;
      const month = Math.floor(minutes / 360);
      minutes -= month * 360;
      const day = Math.floor(minutes / 12);
      minutes -= day * 12;
      hour = minutes * 2;
      this._startYear = year;
      this._startMonth = month;
      this._startDay = day;
    } else {
      const endTimeZhiIndex = end.getHour() == 23 ? 11 : LunarUtil2.getTimeZhiIndex(end.toYmdHms().substring(11, 16));
      const startTimeZhiIndex = start.getHour() == 23 ? 11 : LunarUtil2.getTimeZhiIndex(start.toYmdHms().substring(11, 16));
      let hourDiff = endTimeZhiIndex - startTimeZhiIndex;
      let dayDiff = end.subtract(start);
      if (hourDiff < 0) {
        hourDiff += 12;
        dayDiff--;
      }
      const monthDiff = Math.floor(hourDiff * 10 / 30);
      const month = dayDiff * 4 + monthDiff;
      this._startDay = hourDiff * 10 - monthDiff * 30;
      const year = Math.floor(month / 12);
      this._startMonth = month - year * 12;
      this._startYear = year;
    }
    this._startHour = hour;
  }
  getGender() {
    return this._gender;
  }
  getStartYear() {
    return this._startYear;
  }
  getStartMonth() {
    return this._startMonth;
  }
  getStartDay() {
    return this._startDay;
  }
  getStartHour() {
    return this._startHour;
  }
  isForward() {
    return this._forward;
  }
  getLunar() {
    return this._lunar;
  }
  getStartSolar() {
    let solar = this._lunar.getSolar();
    solar = solar.nextYear(this._startYear);
    solar = solar.nextMonth(this._startMonth);
    solar = solar.next(this._startDay);
    return solar.nextHour(this._startHour);
  }
  getDaYun(n = 10) {
    const l = [];
    for (let i = 0; i < n; i++) {
      l.push(new DaYun(this, i));
    }
    return l;
  }
};
var EightChar2 = class _EightChar {
  static {
    __name(this, "EightChar");
  }
  constructor(lunar) {
    this._sect = 2;
    this._lunar = lunar;
  }
  static fromLunar(lunar) {
    return new _EightChar(lunar);
  }
  getSect() {
    return this._sect;
  }
  setSect(sect) {
    this._sect = 1 == sect ? 1 : 2;
  }
  getDayGanIndex() {
    return 2 === this._sect ? this._lunar.getDayGanIndexExact2() : this._lunar.getDayGanIndexExact();
  }
  getDayZhiIndex() {
    return 2 === this._sect ? this._lunar.getDayZhiIndexExact2() : this._lunar.getDayZhiIndexExact();
  }
  getYear() {
    return this._lunar.getYearInGanZhiExact();
  }
  getYearGan() {
    return this._lunar.getYearGanExact();
  }
  getYearZhi() {
    return this._lunar.getYearZhiExact();
  }
  getYearHideGan() {
    const v = LunarUtil2.ZHI_HIDE_GAN[this.getYearZhi()];
    return v ? v : [];
  }
  getYearWuXing() {
    const gan = LunarUtil2.WU_XING_GAN[this.getYearGan()];
    const zhi = LunarUtil2.WU_XING_ZHI[this.getYearZhi()];
    return gan && zhi ? gan + zhi : "";
  }
  getYearNaYin() {
    const v = LunarUtil2.NAYIN[this.getYear()];
    return v ? v : "";
  }
  getYearShiShenGan() {
    const v = LunarUtil2.SHI_SHEN[this.getDayGan() + this.getYearGan()];
    return v ? v : "";
  }
  getYearShiShenZhi() {
    const dayGan = this.getDayGan();
    const hideGan = LunarUtil2.ZHI_HIDE_GAN[this.getYearZhi()];
    const l = [];
    if (hideGan) {
      for (let i = 0, j = hideGan.length; i < j; i++) {
        const v = LunarUtil2.SHI_SHEN[dayGan + hideGan[i]];
        if (v) {
          l.push(v);
        }
      }
    }
    return l;
  }
  getDiShi(zhiIndex) {
    const offset = LunarUtil2.CHANG_SHENG_OFFSET[this.getDayGan()];
    if (offset == void 0) {
      return "";
    }
    let index = offset + (this.getDayGanIndex() % 2 == 0 ? zhiIndex : -zhiIndex);
    if (index >= 12) {
      index -= 12;
    }
    if (index < 0) {
      index += 12;
    }
    return LunarUtil2.CHANG_SHENG[index];
  }
  getYearDiShi() {
    return this.getDiShi(this._lunar.getYearZhiIndexExact());
  }
  getYearXun() {
    return this._lunar.getYearXunExact();
  }
  getYearXunKong() {
    return this._lunar.getYearXunKongExact();
  }
  getMonth() {
    return this._lunar.getMonthInGanZhiExact();
  }
  getMonthGan() {
    return this._lunar.getMonthGanExact();
  }
  getMonthZhi() {
    return this._lunar.getMonthZhiExact();
  }
  getMonthHideGan() {
    const v = LunarUtil2.ZHI_HIDE_GAN[this.getMonthZhi()];
    return v ? v : [];
  }
  getMonthWuXing() {
    const gan = LunarUtil2.WU_XING_GAN[this.getMonthGan()];
    const zhi = LunarUtil2.WU_XING_ZHI[this.getMonthZhi()];
    return gan && zhi ? gan + zhi : "";
  }
  getMonthNaYin() {
    const v = LunarUtil2.NAYIN[this.getMonth()];
    return v ? v : "";
  }
  getMonthShiShenGan() {
    const v = LunarUtil2.SHI_SHEN[this.getDayGan() + this.getMonthGan()];
    return v ? v : "";
  }
  getMonthShiShenZhi() {
    const dayGan = this.getDayGan();
    const hideGan = LunarUtil2.ZHI_HIDE_GAN[this.getMonthZhi()];
    const l = [];
    if (hideGan) {
      for (let i = 0, j = hideGan.length; i < j; i++) {
        const v = LunarUtil2.SHI_SHEN[dayGan + hideGan[i]];
        if (v) {
          l.push(v);
        }
      }
    }
    return l;
  }
  getMonthDiShi() {
    return this.getDiShi(this._lunar.getMonthZhiIndexExact());
  }
  getMonthXun() {
    return this._lunar.getMonthXunExact();
  }
  getMonthXunKong() {
    return this._lunar.getMonthXunKongExact();
  }
  getDay() {
    return 2 === this._sect ? this._lunar.getDayInGanZhiExact2() : this._lunar.getDayInGanZhiExact();
  }
  getDayGan() {
    return 2 === this._sect ? this._lunar.getDayGanExact2() : this._lunar.getDayGanExact();
  }
  getDayZhi() {
    return 2 === this._sect ? this._lunar.getDayZhiExact2() : this._lunar.getDayZhiExact();
  }
  getDayHideGan() {
    const v = LunarUtil2.ZHI_HIDE_GAN[this.getDayZhi()];
    return v ? v : [];
  }
  getDayWuXing() {
    const gan = LunarUtil2.WU_XING_GAN[this.getDayGan()];
    const zhi = LunarUtil2.WU_XING_ZHI[this.getDayZhi()];
    return gan && zhi ? gan + zhi : "";
  }
  getDayNaYin() {
    const v = LunarUtil2.NAYIN[this.getDay()];
    return v ? v : "";
  }
  getDayShiShenGan() {
    return "日主";
  }
  getDayShiShenZhi() {
    const dayGan = this.getDayGan();
    const hideGan = LunarUtil2.ZHI_HIDE_GAN[this.getDayZhi()];
    const l = [];
    if (hideGan) {
      for (let i = 0, j = hideGan.length; i < j; i++) {
        const v = LunarUtil2.SHI_SHEN[dayGan + hideGan[i]];
        if (v) {
          l.push(v);
        }
      }
    }
    return l;
  }
  getDayDiShi() {
    return this.getDiShi(this.getDayZhiIndex());
  }
  getDayXun() {
    return 2 === this._sect ? this._lunar.getDayXunExact2() : this._lunar.getDayXunExact();
  }
  getDayXunKong() {
    return 2 === this._sect ? this._lunar.getDayXunKongExact2() : this._lunar.getDayXunKongExact();
  }
  getTime() {
    return this._lunar.getTimeInGanZhi();
  }
  getTimeGan() {
    return this._lunar.getTimeGan();
  }
  getTimeZhi() {
    return this._lunar.getTimeZhi();
  }
  getTimeHideGan() {
    const v = LunarUtil2.ZHI_HIDE_GAN[this.getTimeZhi()];
    return v ? v : [];
  }
  getTimeWuXing() {
    const gan = LunarUtil2.WU_XING_GAN[this._lunar.getTimeGan()];
    const zhi = LunarUtil2.WU_XING_ZHI[this._lunar.getTimeZhi()];
    return gan && zhi ? gan + zhi : "";
  }
  getTimeNaYin() {
    const v = LunarUtil2.NAYIN[this.getTime()];
    return v ? v : "";
  }
  getTimeShiShenGan() {
    const v = LunarUtil2.SHI_SHEN[this.getDayGan() + this.getTimeGan()];
    return v ? v : "";
  }
  getTimeShiShenZhi() {
    const dayGan = this.getDayGan();
    const hideGan = LunarUtil2.ZHI_HIDE_GAN[this.getTimeZhi()];
    const l = [];
    if (hideGan) {
      for (let i = 0, j = hideGan.length; i < j; i++) {
        const v = LunarUtil2.SHI_SHEN[dayGan + hideGan[i]];
        if (v) {
          l.push(v);
        }
      }
    }
    return l;
  }
  getTimeDiShi() {
    return this.getDiShi(this._lunar.getTimeZhiIndex());
  }
  getTimeXun() {
    return this._lunar.getTimeXun();
  }
  getTimeXunKong() {
    return this._lunar.getTimeXunKong();
  }
  getTaiYuan() {
    let ganIndex = this._lunar.getMonthGanIndexExact() + 1;
    if (ganIndex >= 10) {
      ganIndex -= 10;
    }
    let zhiIndex = this._lunar.getMonthZhiIndexExact() + 3;
    if (zhiIndex >= 12) {
      zhiIndex -= 12;
    }
    return LunarUtil2.GAN[ganIndex + 1] + LunarUtil2.ZHI[zhiIndex + 1];
  }
  getTaiYuanNaYin() {
    const v = LunarUtil2.NAYIN[this.getTaiYuan()];
    return v ? v : "";
  }
  getTaiXi() {
    const ganIndex = 2 == this._sect ? this._lunar.getDayGanIndexExact2() : this._lunar.getDayGanIndexExact();
    const zhiIndex = 2 == this._sect ? this._lunar.getDayZhiIndexExact2() : this._lunar.getDayZhiIndexExact();
    return LunarUtil2.HE_GAN_5[ganIndex] + LunarUtil2.HE_ZHI_6[zhiIndex];
  }
  getTaiXiNaYin() {
    const v = LunarUtil2.NAYIN[this.getTaiXi()];
    return v ? v : "";
  }
  getMingGong() {
    const monthZhiIndex = LunarUtil2.find(this.getMonthZhi(), LunarUtil2.MONTH_ZHI).index;
    const timeZhiIndex = LunarUtil2.find(this.getTimeZhi(), LunarUtil2.MONTH_ZHI).index;
    let offset = monthZhiIndex + timeZhiIndex;
    offset = (offset >= 14 ? 26 : 14) - offset;
    let ganIndex = (this._lunar.getYearGanIndexExact() + 1) * 2 + offset;
    while (ganIndex > 10) {
      ganIndex -= 10;
    }
    return LunarUtil2.GAN[ganIndex] + LunarUtil2.MONTH_ZHI[offset];
  }
  getMingGongNaYin() {
    const v = LunarUtil2.NAYIN[this.getMingGong()];
    return v ? v : "";
  }
  getShenGong() {
    const monthZhiIndex = LunarUtil2.find(this.getMonthZhi(), LunarUtil2.MONTH_ZHI).index;
    const timeZhiIndex = LunarUtil2.find(this.getTimeZhi(), LunarUtil2.ZHI).index;
    let offset = monthZhiIndex + timeZhiIndex;
    if (offset > 12) {
      offset -= 12;
    }
    let ganIndex = (this._lunar.getYearGanIndexExact() + 1) * 2 + offset;
    while (ganIndex > 10) {
      ganIndex -= 10;
    }
    return LunarUtil2.GAN[ganIndex] + LunarUtil2.MONTH_ZHI[offset];
  }
  getShenGongNaYin() {
    const v = LunarUtil2.NAYIN[this.getShenGong()];
    return v ? v : "";
  }
  getLunar() {
    return this._lunar;
  }
  getYun(gender, sect = 1) {
    return new Yun(this._lunar, gender, sect);
  }
  toString() {
    return this.getYear() + " " + this.getMonth() + " " + this.getDay() + " " + this.getTime();
  }
};
var _NineStar = class {
  static {
    __name(this, "_NineStar");
  }
  static fromIndex(index) {
    return new _NineStar(index);
  }
  constructor(index) {
    this._index = index;
  }
  getNumber() {
    return NineStarUtil.NUMBER[this._index];
  }
  getColor() {
    return NineStarUtil.COLOR[this._index];
  }
  getWuXing() {
    return NineStarUtil.WU_XING[this._index];
  }
  getPosition() {
    return NineStarUtil.POSITION[this._index];
  }
  getPositionDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getPosition()];
    return v ? v : "";
  }
  getNameInXuanKong() {
    return _NineStar.NAME_XUAN_KONG[this._index];
  }
  getNameInBeiDou() {
    return _NineStar.NAME_BEI_DOU[this._index];
  }
  getNameInQiMen() {
    return _NineStar.NAME_QI_MEN[this._index];
  }
  getNameInTaiYi() {
    return _NineStar.NAME_TAI_YI[this._index];
  }
  getLuckInQiMen() {
    return _NineStar.LUCK_QI_MEN[this._index];
  }
  getLuckInXuanKong() {
    return NineStarUtil.LUCK_XUAN_KONG[this._index];
  }
  getYinYangInQiMen() {
    return NineStarUtil.YIN_YANG_QI_MEN[this._index];
  }
  getTypeInTaiYi() {
    return _NineStar.TYPE_TAI_YI[this._index];
  }
  getBaMenInQiMen() {
    return _NineStar.BA_MEN_QI_MEN[this._index];
  }
  getSongInTaiYi() {
    return _NineStar.SONG_TAI_YI[this._index];
  }
  getIndex() {
    return this._index;
  }
  toString() {
    return this.getNumber() + this.getColor() + this.getWuXing() + this.getNameInBeiDou();
  }
  toFullString() {
    let s = this.getNumber();
    s += this.getColor();
    s += this.getWuXing();
    s += " ";
    s += this.getPosition();
    s += "(";
    s += this.getPositionDesc();
    s += ") ";
    s += this.getNameInBeiDou();
    s += " 玄空[";
    s += this.getNameInXuanKong();
    s += " ";
    s += this.getLuckInXuanKong();
    s += "] 奇门[";
    s += this.getNameInQiMen();
    s += " ";
    s += this.getLuckInQiMen();
    if (this.getBaMenInQiMen().length > 0) {
      s += " ";
      s += this.getBaMenInQiMen();
      s += "门";
    }
    s += " ";
    s += this.getYinYangInQiMen();
    s += "] 太乙[";
    s += this.getNameInTaiYi();
    s += " ";
    s += this.getTypeInTaiYi();
    s += "]";
    return s;
  }
};
var NineStar2 = _NineStar;
NineStar2.NAME_BEI_DOU = ["天枢", "天璇", "天玑", "天权", "玉衡", "开阳", "摇光", "洞明", "隐元"];
NineStar2.NAME_XUAN_KONG = ["贪狼", "巨门", "禄存", "文曲", "廉贞", "武曲", "破军", "左辅", "右弼"];
NineStar2.NAME_QI_MEN = ["天蓬", "天芮", "天冲", "天辅", "天禽", "天心", "天柱", "天任", "天英"];
NineStar2.BA_MEN_QI_MEN = ["休", "死", "伤", "杜", "", "开", "惊", "生", "景"];
NineStar2.NAME_TAI_YI = ["太乙", "摄提", "轩辕", "招摇", "天符", "青龙", "咸池", "太阴", "天乙"];
NineStar2.TYPE_TAI_YI = ["吉神", "凶神", "安神", "安神", "凶神", "吉神", "凶神", "吉神", "吉神"];
NineStar2.SONG_TAI_YI = ["门中太乙明，星官号贪狼，赌彩财喜旺，婚姻大吉昌，出入无阻挡，参谒见贤良，此行三五里，黑衣别阴阳。", "门前见摄提，百事必忧疑，相生犹自可，相克祸必临，死门并相会，老妇哭悲啼，求谋并吉事，尽皆不相宜，只可藏隐遁，若动伤身疾。", "出入会轩辕，凡事必缠牵，相生全不美，相克更忧煎，远行多不利，博彩尽输钱，九天玄女法，句句不虚言。", "招摇号木星，当之事莫行，相克行人阻，阴人口舌迎，梦寐多惊惧，屋响斧自鸣，阴阳消息理，万法弗违情。", "五鬼为天符，当门阴女谋，相克无好事，行路阻中途，走失难寻觅，道逢有尼姑，此星当门值，万事有灾除。", "神光跃青龙，财气喜重重，投入有酒食，赌彩最兴隆，更逢相生旺，休言克破凶，见贵安营寨，万事总吉同。", "吾将为咸池，当之尽不宜，出入多不利，相克有灾情，赌彩全输尽，求财空手回，仙人真妙语，愚人莫与知，动用虚惊退，反复逆风吹。", "坐临太阴星，百祸不相侵，求谋悉成就，知交有觅寻，回风归来路，恐有殃伏起，密语中记取，慎乎莫轻行。", "迎来天乙星，相逢百事兴，运用和合庆，茶酒喜相迎，求谋并嫁娶，好合有天成，祸福如神验，吉凶甚分明。"];
NineStar2.LUCK_QI_MEN = ["大凶", "大凶", "小吉", "大吉", "大吉", "大吉", "小凶", "小吉", "小凶"];
var ShuJiu = class {
  static {
    __name(this, "ShuJiu");
  }
  constructor(name, index) {
    this._name = name;
    this._index = index;
  }
  getName() {
    return this._name;
  }
  setName(name) {
    this._name = name;
  }
  getIndex() {
    return this._index;
  }
  setIndex(index) {
    this._index = index;
  }
  toString() {
    return this.getName();
  }
  toFullString() {
    return this.getName() + "第" + this.getIndex() + "天";
  }
};
var Fu = class {
  static {
    __name(this, "Fu");
  }
  constructor(name, index) {
    this._name = name;
    this._index = index;
  }
  getName() {
    return this._name;
  }
  setName(name) {
    this._name = name;
  }
  getIndex() {
    return this._index;
  }
  setIndex(index) {
    this._index = index;
  }
  toString() {
    return this.getName();
  }
  toFullString() {
    return this.getName() + "第" + this.getIndex() + "天";
  }
};
var LunarMonth2 = class _LunarMonth {
  static {
    __name(this, "LunarMonth");
  }
  static fromYm(lunarYear, lunarMonth) {
    return LunarYear2.fromYear(lunarYear).getMonth(lunarMonth);
  }
  constructor(lunarYear, lunarMonth, dayCount, firstJulianDay, index) {
    this._year = lunarYear;
    this._month = lunarMonth;
    this._dayCount = dayCount;
    this._firstJulianDay = firstJulianDay;
    this._index = index;
    this._zhiIndex = (Math.abs(lunarMonth) - 1 + LunarUtil2.BASE_MONTH_ZHI_INDEX) % 12;
  }
  getYear() {
    return this._year;
  }
  getMonth() {
    return this._month;
  }
  getIndex() {
    return this._index;
  }
  getGanIndex() {
    const offset = (LunarYear2.fromYear(this._year).getGanIndex() + 1) % 5 * 2;
    return (Math.abs(this._month) - 1 + offset) % 10;
  }
  getZhiIndex() {
    return this._zhiIndex;
  }
  getGan() {
    return LunarUtil2.GAN[this.getGanIndex() + 1];
  }
  getZhi() {
    return LunarUtil2.ZHI[this._zhiIndex + 1];
  }
  getGanZhi() {
    return this.getGan() + this.getZhi();
  }
  isLeap() {
    return this._month < 0;
  }
  getDayCount() {
    return this._dayCount;
  }
  getFirstJulianDay() {
    return this._firstJulianDay;
  }
  getPositionXi() {
    return LunarUtil2.POSITION_XI[this.getGanIndex() + 1];
  }
  getPositionXiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionXi()];
  }
  getPositionYangGui() {
    return LunarUtil2.POSITION_YANG_GUI[this.getGanIndex() + 1];
  }
  getPositionYangGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYangGui()];
  }
  getPositionYinGui() {
    return LunarUtil2.POSITION_YIN_GUI[this.getGanIndex() + 1];
  }
  getPositionYinGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYinGui()];
  }
  getPositionFu(sect = 2) {
    return (1 == sect ? LunarUtil2.POSITION_FU : LunarUtil2.POSITION_FU_2)[this.getGanIndex() + 1];
  }
  getPositionFuDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getPositionFu(sect)];
  }
  getPositionCai() {
    return LunarUtil2.POSITION_CAI[this.getGanIndex() + 1];
  }
  getPositionCaiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionCai()];
  }
  getPositionTaiSui() {
    const m = Math.abs(this._month);
    switch (m) {
      case 1:
      case 5:
      case 9:
        return "艮";
      case 3:
      case 7:
      case 11:
        return "坤";
      case 4:
      case 8:
      case 12:
        return "巽";
    }
    return LunarUtil2.POSITION_GAN[Solar.fromJulianDay(this.getFirstJulianDay()).getLunar().getMonthGanIndex()];
  }
  getPositionTaiSuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionTaiSui()];
  }
  getNineStar() {
    const index = LunarYear2.fromYear(this._year).getZhiIndex() % 3;
    const m = Math.abs(this._month);
    const monthZhiIndex = (13 + m) % 12;
    let n = 27 - index * 3;
    if (monthZhiIndex < LunarUtil2.BASE_MONTH_ZHI_INDEX) {
      n -= 3;
    }
    const offset = (n - monthZhiIndex) % 9;
    return NineStar2.fromIndex(offset);
  }
  toString() {
    return `${this.getYear()}年${this.isLeap() ? "闰" : ""}${LunarUtil2.MONTH[Math.abs(this.getMonth())]}月(${this.getDayCount()})天`;
  }
  next(n) {
    if (0 == n) {
      return _LunarMonth.fromYm(this._year, this._month);
    } else {
      let rest = Math.abs(n);
      let ny = this._year;
      let iy = ny;
      let im = this._month;
      let index = 0;
      let months = LunarYear2.fromYear(ny).getMonths();
      if (n > 0) {
        while (true) {
          const size = months.length;
          for (let i = 0; i < size; i++) {
            const m = months[i];
            if (m.getYear() === iy && m.getMonth() === im) {
              index = i;
              break;
            }
          }
          const more = size - index - 1;
          if (rest < more) {
            break;
          }
          rest -= more;
          const lastMonth = months[size - 1];
          iy = lastMonth.getYear();
          im = lastMonth.getMonth();
          ny++;
          months = LunarYear2.fromYear(ny).getMonths();
        }
        return months[index + rest];
      } else {
        while (true) {
          const size = months.length;
          for (let i = 0; i < size; i++) {
            const m = months[i];
            if (m.getYear() === iy && m.getMonth() === im) {
              index = i;
              break;
            }
          }
          if (rest <= index) {
            break;
          }
          rest -= index;
          const firstMonth = months[0];
          iy = firstMonth.getYear();
          im = firstMonth.getMonth();
          ny--;
          months = LunarYear2.fromYear(ny).getMonths();
        }
        return months[index - rest];
      }
    }
  }
};
var _ShouXingUtil = class {
  static {
    __name(this, "_ShouXingUtil");
  }
  static decode(s) {
    const o = "0000000000";
    const o2 = o + o;
    s = s.replace(/J/g, "00");
    s = s.replace(/I/g, "000");
    s = s.replace(/H/g, "0000");
    s = s.replace(/G/g, "00000");
    s = s.replace(/t/g, "02");
    s = s.replace(/s/g, "002");
    s = s.replace(/r/g, "0002");
    s = s.replace(/q/g, "00002");
    s = s.replace(/p/g, "000002");
    s = s.replace(/o/g, "0000002");
    s = s.replace(/n/g, "00000002");
    s = s.replace(/m/g, "000000002");
    s = s.replace(/l/g, "0000000002");
    s = s.replace(/k/g, "01");
    s = s.replace(/j/g, "0101");
    s = s.replace(/i/g, "001");
    s = s.replace(/h/g, "001001");
    s = s.replace(/g/g, "0001");
    s = s.replace(/f/g, "00001");
    s = s.replace(/e/g, "000001");
    s = s.replace(/d/g, "0000001");
    s = s.replace(/c/g, "00000001");
    s = s.replace(/b/g, "000000001");
    s = s.replace(/a/g, "0000000001");
    s = s.replace(/A/g, o2 + o2 + o2);
    s = s.replace(/B/g, o2 + o2 + o);
    s = s.replace(/C/g, o2 + o2);
    s = s.replace(/D/g, o2 + o);
    s = s.replace(/E/g, o2);
    s = s.replace(/F/g, o);
    return s;
  }
  static nutationLon2(t) {
    let a = -1.742 * t;
    const t2 = t * t;
    let dl = 0;
    for (let i = 0, j = _ShouXingUtil.NUT_B.length; i < j; i += 5) {
      dl += (_ShouXingUtil.NUT_B[i + 3] + a) * Math.sin(_ShouXingUtil.NUT_B[i] + _ShouXingUtil.NUT_B[i + 1] * t + _ShouXingUtil.NUT_B[i + 2] * t2);
      a = 0;
    }
    return dl / 100 / _ShouXingUtil.SECOND_PER_RAD;
  }
  static eLon(t, n) {
    t /= 10;
    let v = 0, tn = 1;
    const pn = 1;
    const m0 = _ShouXingUtil.XL0[pn + 1] - _ShouXingUtil.XL0[pn];
    for (let i = 0; i < 6; i++, tn *= t) {
      const n1 = Math.floor(_ShouXingUtil.XL0[pn + i]);
      const n2 = Math.floor(_ShouXingUtil.XL0[pn + 1 + i]);
      const n0 = n2 - n1;
      if (n0 == 0) {
        continue;
      }
      let m = 0;
      if (n < 0) {
        m = n2;
      } else {
        m = Math.floor(3 * n * n0 / m0 + 0.5 + n1);
        if (i != 0) {
          m += 3;
        }
        if (m > n2) {
          m = n2;
        }
      }
      let c = 0;
      for (let j = n1; j < m; j += 3) {
        c += _ShouXingUtil.XL0[j] * Math.cos(_ShouXingUtil.XL0[j + 1] + t * _ShouXingUtil.XL0[j + 2]);
      }
      v += c * tn;
    }
    v /= _ShouXingUtil.XL0[0];
    const t2 = t * t;
    v += (-0.0728 - 2.7702 * t - 1.1019 * t2 - 0.0996 * t2 * t) / _ShouXingUtil.SECOND_PER_RAD;
    return v;
  }
  static mLon(t, n) {
    const ob = _ShouXingUtil.XL1;
    const obl = ob[0].length;
    let tn = 1;
    let v = 0;
    let t2 = t * t, t3 = t2 * t, t4 = t3 * t;
    const t5 = t4 * t;
    const tx = t - 10;
    v += (3.81034409 + 8399.684730072 * t - 3319e-8 * t2 + 311e-10 * t3 - 2033e-13 * t4) * _ShouXingUtil.SECOND_PER_RAD;
    v += 5028.792262 * t + 1.1124406 * t2 + 7699e-8 * t3 - 23479e-9 * t4 - 178e-10 * t5;
    if (tx > 0) {
      v += -0.866 + 1.43 * tx + 0.054 * tx * tx;
    }
    t2 /= 1e4;
    t3 /= 1e8;
    t4 /= 1e8;
    n *= 6;
    if (n < 0) {
      n = obl;
    }
    for (let i = 0, x = ob.length; i < x; i++, tn *= t) {
      const f = ob[i];
      const l = f.length;
      let m = Math.floor(n * l / obl + 0.5);
      if (i > 0) {
        m += 6;
      }
      if (m >= l) {
        m = l;
      }
      let c = 0;
      for (let j = 0; j < m; j += 6) {
        c += f[j] * Math.cos(f[j + 1] + t * f[j + 2] + t2 * f[j + 3] + t3 * f[j + 4] + t4 * f[j + 5]);
      }
      v += c * tn;
    }
    v /= _ShouXingUtil.SECOND_PER_RAD;
    return v;
  }
  static gxcSunLon(t) {
    const t2 = t * t;
    const v = -0.043126 + 628.301955 * t - 2732e-9 * t2;
    const e = 0.016708634 - 42037e-9 * t - 1267e-10 * t2;
    return -20.49552 * (1 + e * Math.cos(v)) / _ShouXingUtil.SECOND_PER_RAD;
  }
  static ev(t) {
    const f = 628.307585 * t;
    return 628.332 + 21 * Math.sin(1.527 + f) + 0.44 * Math.sin(1.48 + f * 2) + 0.129 * Math.sin(5.82 + f) * t + 55e-5 * Math.sin(4.21 + f) * t * t;
  }
  static saLon(t, n) {
    return _ShouXingUtil.eLon(t, n) + _ShouXingUtil.nutationLon2(t) + _ShouXingUtil.gxcSunLon(t) + Math.PI;
  }
  static dtExt(y, jsd) {
    const dy = (y - 1820) / 100;
    return -20 + jsd * dy * dy;
  }
  static dtCalc(y) {
    const size = _ShouXingUtil.DT_AT.length;
    const y0 = _ShouXingUtil.DT_AT[size - 2];
    const t0 = _ShouXingUtil.DT_AT[size - 1];
    if (y >= y0) {
      const jsd = 31;
      if (y > y0 + 100) {
        return _ShouXingUtil.dtExt(y, jsd);
      }
      return _ShouXingUtil.dtExt(y, jsd) - (_ShouXingUtil.dtExt(y0, jsd) - t0) * (y0 + 100 - y) / 100;
    }
    let i = 0;
    for (; i < size; i += 5) {
      if (y < _ShouXingUtil.DT_AT[i + 5]) {
        break;
      }
    }
    const t1 = (y - _ShouXingUtil.DT_AT[i]) / (_ShouXingUtil.DT_AT[i + 5] - _ShouXingUtil.DT_AT[i]) * 10;
    const t2 = t1 * t1;
    const t3 = t2 * t1;
    return _ShouXingUtil.DT_AT[i + 1] + _ShouXingUtil.DT_AT[i + 2] * t1 + _ShouXingUtil.DT_AT[i + 3] * t2 + _ShouXingUtil.DT_AT[i + 4] * t3;
  }
  static dtT(t) {
    return _ShouXingUtil.dtCalc(t / 365.2425 + 2e3) / _ShouXingUtil.SECOND_PER_DAY;
  }
  static mv(t) {
    let v = 8399.71 - 914 * Math.sin(0.7848 + 8328.691425 * t + 1523e-7 * t * t);
    v -= 179 * Math.sin(2.543 + 15542.7543 * t) + 160 * Math.sin(0.1874 + 7214.0629 * t) + 62 * Math.sin(3.14 + 16657.3828 * t) + 34 * Math.sin(4.827 + 16866.9323 * t) + 22 * Math.sin(4.9 + 23871.4457 * t) + 12 * Math.sin(2.59 + 14914.4523 * t) + 7 * Math.sin(0.23 + 6585.7609 * t) + 5 * Math.sin(0.9 + 25195.624 * t) + 5 * Math.sin(2.32 - 7700.3895 * t) + 5 * Math.sin(3.88 + 8956.9934 * t) + 5 * Math.sin(0.49 + 7771.3771 * t);
    return v;
  }
  static saLonT(w) {
    let v = 628.3319653318;
    let t = (w - 1.75347 - Math.PI) / v;
    v = _ShouXingUtil.ev(t);
    t += (w - _ShouXingUtil.saLon(t, 10)) / v;
    v = _ShouXingUtil.ev(t);
    t += (w - _ShouXingUtil.saLon(t, -1)) / v;
    return t;
  }
  static msaLon(t, mn, sn) {
    return _ShouXingUtil.mLon(t, mn) + -34e-7 - (_ShouXingUtil.eLon(t, sn) + _ShouXingUtil.gxcSunLon(t) + Math.PI);
  }
  static msaLonT(w) {
    let v = 7771.37714500204;
    let t = (w + 1.08472) / v;
    t += (w - _ShouXingUtil.msaLon(t, 3, 3)) / v;
    v = _ShouXingUtil.mv(t) - _ShouXingUtil.ev(t);
    t += (w - _ShouXingUtil.msaLon(t, 20, 10)) / v;
    t += (w - _ShouXingUtil.msaLon(t, -1, 60)) / v;
    return t;
  }
  static saLonT2(w) {
    const v = 628.3319653318;
    let t = (w - 1.75347 - Math.PI) / v;
    t -= (5297e-9 * t * t + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 2061e-7 * Math.cos(2.67823 + 628.307585 * t) * t) / v;
    t += (w - _ShouXingUtil.eLon(t, 8) - Math.PI + (20.5 + 17.2 * Math.sin(2.1824 - 33.75705 * t)) / _ShouXingUtil.SECOND_PER_RAD) / v;
    return t;
  }
  static msaLonT2(w) {
    let v = 7771.37714500204;
    let t = (w + 1.08472) / v;
    let t2 = t * t;
    t -= (-3309e-8 * t2 + 0.10976 * Math.cos(0.784758 + 8328.6914246 * t + 152292e-9 * t2) + 0.02224 * Math.cos(0.1874 + 7214.0628654 * t - 21848e-8 * t2) - 0.03342 * Math.cos(4.669257 + 628.307585 * t)) / v;
    t2 = t * t;
    const l = _ShouXingUtil.mLon(t, 20) - (4.8950632 + 628.3319653318 * t + 5297e-9 * t2 + 0.0334166 * Math.cos(4.669257 + 628.307585 * t) + 2061e-7 * Math.cos(2.67823 + 628.307585 * t) * t + 349e-6 * Math.cos(4.6261 + 1256.61517 * t) - 20.5 / _ShouXingUtil.SECOND_PER_RAD);
    v = 7771.38 - 914 * Math.sin(0.7848 + 8328.691425 * t + 1523e-7 * t2) - 179 * Math.sin(2.543 + 15542.7543 * t) - 160 * Math.sin(0.1874 + 7214.0629 * t);
    t += (w - l) / v;
    return t;
  }
  static qiHigh(w) {
    let t = _ShouXingUtil.saLonT2(w) * 36525;
    t = t - _ShouXingUtil.dtT(t) + _ShouXingUtil.ONE_THIRD;
    const v = (t + 0.5) % 1 * _ShouXingUtil.SECOND_PER_DAY;
    if (v < 1200 || v > _ShouXingUtil.SECOND_PER_DAY - 1200) {
      t = _ShouXingUtil.saLonT(w) * 36525 - _ShouXingUtil.dtT(t) + _ShouXingUtil.ONE_THIRD;
    }
    return t;
  }
  static shuoHigh(w) {
    let t = _ShouXingUtil.msaLonT2(w) * 36525;
    t = t - _ShouXingUtil.dtT(t) + _ShouXingUtil.ONE_THIRD;
    const v = (t + 0.5) % 1 * _ShouXingUtil.SECOND_PER_DAY;
    if (v < 1800 || v > _ShouXingUtil.SECOND_PER_DAY - 1800) {
      t = _ShouXingUtil.msaLonT(w) * 36525 - _ShouXingUtil.dtT(t) + _ShouXingUtil.ONE_THIRD;
    }
    return t;
  }
  static qiLow(w) {
    const v = 628.3319653318;
    let t = (w - 4.895062166) / v;
    t -= (53 * t * t + 334116 * Math.cos(4.67 + 628.307585 * t) + 2061 * Math.cos(2.678 + 628.3076 * t) * t) / v / 1e7;
    const n = 4895062166e-2 + 6283319653318e-3 * t + 53 * t * t + 334166 * Math.cos(4.669257 + 628.307585 * t) + 3489 * Math.cos(4.6261 + 1256.61517 * t) + 2060.6 * Math.cos(2.67823 + 628.307585 * t) * t - 994 - 834 * Math.sin(2.1824 - 33.75705 * t);
    t -= (n / 1e7 - w) / 628.332 + (32 * (t + 1.8) * (t + 1.8) - 20) / _ShouXingUtil.SECOND_PER_DAY / 36525;
    return t * 36525 + _ShouXingUtil.ONE_THIRD;
  }
  static shuoLow(w) {
    const v = 7771.37714500204;
    let t = (w + 1.08472) / v;
    t -= (-331e-7 * t * t + 0.10976 * Math.cos(0.785 + 8328.6914 * t) + 0.02224 * Math.cos(0.187 + 7214.0629 * t) - 0.03342 * Math.cos(4.669 + 628.3076 * t)) / v + (32 * (t + 1.8) * (t + 1.8) - 20) / _ShouXingUtil.SECOND_PER_DAY / 36525;
    return t * 36525 + _ShouXingUtil.ONE_THIRD;
  }
  static calcShuo(jd) {
    const size = _ShouXingUtil.SHUO_KB.length;
    let d = 0;
    const pc = 14;
    jd += Solar.J2000;
    const f1 = _ShouXingUtil.SHUO_KB[0] - pc;
    const f2 = _ShouXingUtil.SHUO_KB[size - 1] - pc;
    const f3 = 2436935;
    if (jd < f1 || jd >= f3) {
      d = Math.floor(_ShouXingUtil.shuoHigh(Math.floor((jd + pc - 2451551) / 29.5306) * Math.PI * 2) + 0.5);
    } else if (jd >= f1 && jd < f2) {
      let i = 0;
      for (; i < size; i += 2) {
        if (jd + pc < _ShouXingUtil.SHUO_KB[i + 2]) {
          break;
        }
      }
      d = _ShouXingUtil.SHUO_KB[i] + _ShouXingUtil.SHUO_KB[i + 1] * Math.floor((jd + pc - _ShouXingUtil.SHUO_KB[i]) / _ShouXingUtil.SHUO_KB[i + 1]);
      d = Math.floor(d + 0.5);
      if (d == 1683460) {
        d++;
      }
      d -= Solar.J2000;
    } else if (jd >= f2 && jd < f3) {
      d = Math.floor(_ShouXingUtil.shuoLow(Math.floor((jd + pc - 2451551) / 29.5306) * Math.PI * 2) + 0.5);
      const from = Math.floor((jd - f2) / 29.5306);
      const n = _ShouXingUtil.SB.substring(from, from + 1);
      if ("1" == n) {
        d += 1;
      } else if ("2" == n) {
        d -= 1;
      }
    }
    return d;
  }
  static calcQi(jd) {
    const size = _ShouXingUtil.QI_KB.length;
    let d = 0;
    const pc = 7;
    jd += Solar.J2000;
    const f1 = _ShouXingUtil.QI_KB[0] - pc;
    const f2 = _ShouXingUtil.QI_KB[size - 1] - pc;
    const f3 = 2436935;
    if (jd < f1 || jd >= f3) {
      d = Math.floor(_ShouXingUtil.qiHigh(Math.floor((jd + pc - 2451259) / 365.2422 * 24) * Math.PI / 12) + 0.5);
    } else if (jd >= f1 && jd < f2) {
      let i = 0;
      for (; i < size; i += 2) {
        if (jd + pc < _ShouXingUtil.QI_KB[i + 2]) {
          break;
        }
      }
      d = _ShouXingUtil.QI_KB[i] + _ShouXingUtil.QI_KB[i + 1] * Math.floor((jd + pc - _ShouXingUtil.QI_KB[i]) / _ShouXingUtil.QI_KB[i + 1]);
      d = Math.floor(d + 0.5);
      if (d == 1683460) {
        d++;
      }
      d -= Solar.J2000;
    } else if (jd >= f2 && jd < f3) {
      d = Math.floor(_ShouXingUtil.qiLow(Math.floor((jd + pc - 2451259) / 365.2422 * 24) * Math.PI / 12) + 0.5);
      const from = Math.floor((jd - f2) / 365.2422 * 24);
      const n = _ShouXingUtil.QB.substring(from, from + 1);
      if ("1" == n) {
        d += 1;
      } else if ("2" == n) {
        d -= 1;
      }
    }
    return d;
  }
  static qiAccurate(w) {
    const t = _ShouXingUtil.saLonT(w) * 36525;
    return t - _ShouXingUtil.dtT(t) + _ShouXingUtil.ONE_THIRD;
  }
  static qiAccurate2(jd) {
    const d = Math.PI / 12;
    const w = Math.floor((jd + 293) / 365.2422 * 24) * d;
    const a = _ShouXingUtil.qiAccurate(w);
    if (a - jd > 5) {
      return _ShouXingUtil.qiAccurate(w - d);
    }
    if (a - jd < -5) {
      return _ShouXingUtil.qiAccurate(w + d);
    }
    return a;
  }
};
var ShouXingUtil2 = _ShouXingUtil;
ShouXingUtil2.ONE_THIRD = 1 / 3;
ShouXingUtil2.SECOND_PER_DAY = 86400;
ShouXingUtil2.SECOND_PER_RAD = 648e3 / Math.PI;
ShouXingUtil2.NUT_B = [
  2.1824,
  -33.75705,
  36e-6,
  -1720,
  920,
  3.5069,
  1256.66393,
  11e-6,
  -132,
  57,
  1.3375,
  16799.4182,
  -51e-6,
  -23,
  10,
  4.3649,
  -67.5141,
  72e-6,
  21,
  -9,
  0.04,
  -628.302,
  0,
  -14,
  0,
  2.36,
  8328.691,
  0,
  7,
  0,
  3.46,
  1884.966,
  0,
  -5,
  2,
  5.44,
  16833.175,
  0,
  -4,
  2,
  3.69,
  25128.11,
  0,
  -3,
  0,
  3.55,
  628.362,
  0,
  2,
  0
];
ShouXingUtil2.DT_AT = [
  -4e3,
  108371.7,
  -13036.8,
  392,
  0,
  -500,
  17201,
  -627.82,
  16.17,
  -0.3413,
  -150,
  12200.6,
  -346.41,
  5.403,
  -0.1593,
  150,
  9113.8,
  -328.13,
  -1.647,
  0.0377,
  500,
  5707.5,
  -391.41,
  0.915,
  0.3145,
  900,
  2203.4,
  -283.45,
  13.034,
  -0.1778,
  1300,
  490.1,
  -57.35,
  2.085,
  -72e-4,
  1600,
  120,
  -9.81,
  -1.532,
  0.1403,
  1700,
  10.2,
  -0.91,
  0.51,
  -0.037,
  1800,
  13.4,
  -0.72,
  0.202,
  -0.0193,
  1830,
  7.8,
  -1.81,
  0.416,
  -0.0247,
  1860,
  8.3,
  -0.13,
  -0.406,
  0.0292,
  1880,
  -5.4,
  0.32,
  -0.183,
  0.0173,
  1900,
  -2.3,
  2.06,
  0.169,
  -0.0135,
  1920,
  21.2,
  1.69,
  -0.304,
  0.0167,
  1940,
  24.2,
  1.22,
  -0.064,
  31e-4,
  1960,
  33.2,
  0.51,
  0.231,
  -0.0109,
  1980,
  51,
  1.29,
  -0.026,
  32e-4,
  2e3,
  63.87,
  0.1,
  0,
  0,
  2005,
  64.7,
  0.21,
  0,
  0,
  2012,
  66.8,
  0.22,
  0,
  0,
  // 2018, 69.0, 0.36, 0, 0,
  // 使用skyfeild的DE440s△T预测数据拟合
  2016,
  68.1024,
  0.5456,
  -0.0542,
  -1172e-6,
  2020,
  69.3612,
  0.0422,
  -0.0502,
  6216e-6,
  2024,
  69.1752,
  -0.0335,
  -48e-4,
  811e-6,
  2028,
  69.0206,
  -0.0275,
  55e-4,
  -14e-6,
  2032,
  68.9981,
  0.0163,
  54e-4,
  6e-6,
  2036,
  69.1498,
  0.0599,
  53e-4,
  26e-6,
  2040,
  69.4751,
  0.1035,
  51e-4,
  46e-6,
  2044,
  69.9737,
  0.1469,
  5e-3,
  66e-6,
  2048,
  70.6451,
  0.1903,
  49e-4,
  85e-6,
  2050,
  71.0457
];
ShouXingUtil2.XL0 = [
  1e10,
  20,
  578,
  920,
  1100,
  1124,
  1136,
  1148,
  1217,
  1226,
  1229,
  1229,
  1229,
  1229,
  1937,
  2363,
  2618,
  2633,
  2660,
  2666,
  17534704567,
  0,
  0,
  334165646,
  4.669256804,
  6283.075849991,
  3489428,
  4.6261024,
  12566.1517,
  349706,
  2.744118,
  5753.384885,
  341757,
  2.828866,
  3.523118,
  313590,
  3.62767,
  77713.771468,
  267622,
  4.418084,
  7860.419392,
  234269,
  6.135162,
  3930.209696,
  132429,
  0.742464,
  11506.76977,
  127317,
  2.037097,
  529.690965,
  119917,
  1.109629,
  1577.343542,
  99025,
  5.23268,
  5884.92685,
  90186,
  2.04505,
  26.29832,
  85722,
  3.50849,
  398.149,
  77979,
  1.17883,
  5223.69392,
  75314,
  2.53339,
  5507.55324,
  50526,
  4.58293,
  18849.22755,
  49238,
  4.20507,
  775.52261,
  35666,
  2.91954,
  0.06731,
  31709,
  5.84902,
  11790.62909,
  28413,
  1.89869,
  796.29801,
  27104,
  0.31489,
  10977.0788,
  24281,
  0.34481,
  5486.77784,
  20616,
  4.80647,
  2544.31442,
  20539,
  1.86948,
  5573.1428,
  20226,
  2.45768,
  6069.77675,
  15552,
  0.83306,
  213.2991,
  13221,
  3.41118,
  2942.46342,
  12618,
  1.08303,
  20.7754,
  11513,
  0.64545,
  0.98032,
  10285,
  0.636,
  4694.00295,
  10190,
  0.97569,
  15720.83878,
  10172,
  4.2668,
  7.11355,
  9921,
  6.2099,
  2146.1654,
  9761,
  0.681,
  155.4204,
  8580,
  5.9832,
  161000.6857,
  8513,
  1.2987,
  6275.9623,
  8471,
  3.6708,
  71430.6956,
  7964,
  1.8079,
  17260.1547,
  7876,
  3.037,
  12036.4607,
  7465,
  1.7551,
  5088.6288,
  7387,
  3.5032,
  3154.6871,
  7355,
  4.6793,
  801.8209,
  6963,
  0.833,
  9437.7629,
  6245,
  3.9776,
  8827.3903,
  6115,
  1.8184,
  7084.8968,
  5696,
  2.7843,
  6286.599,
  5612,
  4.3869,
  14143.4952,
  5558,
  3.4701,
  6279.5527,
  5199,
  0.1891,
  12139.5535,
  5161,
  1.3328,
  1748.0164,
  5115,
  0.2831,
  5856.4777,
  4900,
  0.4874,
  1194.447,
  4104,
  5.3682,
  8429.2413,
  4094,
  2.3985,
  19651.0485,
  3920,
  6.1683,
  10447.3878,
  3677,
  6.0413,
  10213.2855,
  3660,
  2.5696,
  1059.3819,
  3595,
  1.7088,
  2352.8662,
  3557,
  1.776,
  6812.7668,
  3329,
  0.5931,
  17789.8456,
  3041,
  0.4429,
  83996.8473,
  3005,
  2.7398,
  1349.8674,
  2535,
  3.1647,
  4690.4798,
  2474,
  0.2148,
  3.5904,
  2366,
  0.4847,
  8031.0923,
  2357,
  2.0653,
  3340.6124,
  2282,
  5.222,
  4705.7323,
  2189,
  5.5559,
  553.5694,
  2142,
  1.4256,
  16730.4637,
  2109,
  4.1483,
  951.7184,
  2030,
  0.3713,
  283.8593,
  1992,
  5.2221,
  12168.0027,
  1986,
  5.7747,
  6309.3742,
  1912,
  3.8222,
  23581.2582,
  1889,
  5.3863,
  149854.4001,
  1790,
  2.2149,
  13367.9726,
  1748,
  4.5605,
  135.0651,
  1622,
  5.9884,
  11769.8537,
  1508,
  4.1957,
  6256.7775,
  1442,
  4.1932,
  242.7286,
  1435,
  3.7236,
  38.0277,
  1397,
  4.4014,
  6681.2249,
  1362,
  1.8893,
  7632.9433,
  1250,
  1.1305,
  5.5229,
  1205,
  2.6223,
  955.5997,
  1200,
  1.0035,
  632.7837,
  1129,
  0.1774,
  4164.312,
  1083,
  0.3273,
  103.0928,
  1052,
  0.9387,
  11926.2544,
  1050,
  5.3591,
  1592.596,
  1033,
  6.1998,
  6438.4962,
  1001,
  6.0291,
  5746.2713,
  980,
  0.999,
  11371.705,
  980,
  5.244,
  27511.468,
  938,
  2.624,
  5760.498,
  923,
  0.483,
  522.577,
  922,
  4.571,
  4292.331,
  905,
  5.337,
  6386.169,
  862,
  4.165,
  7058.598,
  841,
  3.299,
  7234.794,
  836,
  4.539,
  25132.303,
  813,
  6.112,
  4732.031,
  812,
  6.271,
  426.598,
  801,
  5.821,
  28.449,
  787,
  0.996,
  5643.179,
  776,
  2.957,
  23013.54,
  769,
  3.121,
  7238.676,
  758,
  3.974,
  11499.656,
  735,
  4.386,
  316.392,
  731,
  0.607,
  11513.883,
  719,
  3.998,
  74.782,
  706,
  0.323,
  263.084,
  676,
  5.911,
  90955.552,
  663,
  3.665,
  17298.182,
  653,
  5.791,
  18073.705,
  630,
  4.717,
  6836.645,
  615,
  1.458,
  233141.314,
  612,
  1.075,
  19804.827,
  596,
  3.321,
  6283.009,
  596,
  2.876,
  6283.143,
  555,
  2.452,
  12352.853,
  541,
  5.392,
  419.485,
  531,
  0.382,
  31441.678,
  519,
  4.065,
  6208.294,
  513,
  2.361,
  10973.556,
  494,
  5.737,
  9917.697,
  450,
  3.272,
  11015.106,
  449,
  3.653,
  206.186,
  447,
  2.064,
  7079.374,
  435,
  4.423,
  5216.58,
  421,
  1.906,
  245.832,
  413,
  0.921,
  3738.761,
  402,
  0.84,
  20.355,
  387,
  1.826,
  11856.219,
  379,
  2.344,
  3.881,
  374,
  2.954,
  3128.389,
  370,
  5.031,
  536.805,
  365,
  1.018,
  16200.773,
  365,
  1.083,
  88860.057,
  352,
  5.978,
  3894.182,
  352,
  2.056,
  244287.6,
  351,
  3.713,
  6290.189,
  340,
  1.106,
  14712.317,
  339,
  0.978,
  8635.942,
  339,
  3.202,
  5120.601,
  333,
  0.837,
  6496.375,
  325,
  3.479,
  6133.513,
  316,
  5.089,
  21228.392,
  316,
  1.328,
  10873.986,
  309,
  3.646,
  10.637,
  303,
  1.802,
  35371.887,
  296,
  3.397,
  9225.539,
  288,
  6.026,
  154717.61,
  281,
  2.585,
  14314.168,
  262,
  3.856,
  266.607,
  262,
  2.579,
  22483.849,
  257,
  1.561,
  23543.231,
  255,
  3.949,
  1990.745,
  251,
  3.744,
  10575.407,
  240,
  1.161,
  10984.192,
  238,
  0.106,
  7.046,
  236,
  4.272,
  6040.347,
  234,
  3.577,
  10969.965,
  211,
  3.714,
  65147.62,
  210,
  0.754,
  13521.751,
  207,
  4.228,
  5650.292,
  202,
  0.814,
  170.673,
  201,
  4.629,
  6037.244,
  200,
  0.381,
  6172.87,
  199,
  3.933,
  6206.81,
  199,
  5.197,
  6262.3,
  197,
  1.046,
  18209.33,
  195,
  1.07,
  5230.807,
  195,
  4.869,
  36.028,
  194,
  4.313,
  6244.943,
  192,
  1.229,
  709.933,
  192,
  5.595,
  6282.096,
  192,
  0.602,
  6284.056,
  189,
  3.744,
  23.878,
  188,
  1.904,
  15.252,
  188,
  0.867,
  22003.915,
  182,
  3.681,
  15110.466,
  181,
  0.491,
  1.484,
  179,
  3.222,
  39302.097,
  179,
  1.259,
  12559.038,
  62833196674749,
  0,
  0,
  20605886,
  2.67823456,
  6283.07584999,
  430343,
  2.635127,
  12566.1517,
  42526,
  1.59047,
  3.52312,
  11926,
  5.79557,
  26.29832,
  10898,
  2.96618,
  1577.34354,
  9348,
  2.5921,
  18849.2275,
  7212,
  1.1385,
  529.691,
  6777,
  1.8747,
  398.149,
  6733,
  4.4092,
  5507.5532,
  5903,
  2.888,
  5223.6939,
  5598,
  2.1747,
  155.4204,
  4541,
  0.398,
  796.298,
  3637,
  0.4662,
  775.5226,
  2896,
  2.6471,
  7.1135,
  2084,
  5.3414,
  0.9803,
  1910,
  1.8463,
  5486.7778,
  1851,
  4.9686,
  213.2991,
  1729,
  2.9912,
  6275.9623,
  1623,
  0.0322,
  2544.3144,
  1583,
  1.4305,
  2146.1654,
  1462,
  1.2053,
  10977.0788,
  1246,
  2.8343,
  1748.0164,
  1188,
  3.258,
  5088.6288,
  1181,
  5.2738,
  1194.447,
  1151,
  2.075,
  4694.003,
  1064,
  0.7661,
  553.5694,
  997,
  1.303,
  6286.599,
  972,
  4.239,
  1349.867,
  945,
  2.7,
  242.729,
  858,
  5.645,
  951.718,
  758,
  5.301,
  2352.866,
  639,
  2.65,
  9437.763,
  610,
  4.666,
  4690.48,
  583,
  1.766,
  1059.382,
  531,
  0.909,
  3154.687,
  522,
  5.661,
  71430.696,
  520,
  1.854,
  801.821,
  504,
  1.425,
  6438.496,
  433,
  0.241,
  6812.767,
  426,
  0.774,
  10447.388,
  413,
  5.24,
  7084.897,
  374,
  2.001,
  8031.092,
  356,
  2.429,
  14143.495,
  350,
  4.8,
  6279.553,
  337,
  0.888,
  12036.461,
  337,
  3.862,
  1592.596,
  325,
  3.4,
  7632.943,
  322,
  0.616,
  8429.241,
  318,
  3.188,
  4705.732,
  297,
  6.07,
  4292.331,
  295,
  1.431,
  5746.271,
  290,
  2.325,
  20.355,
  275,
  0.935,
  5760.498,
  270,
  4.804,
  7234.794,
  253,
  6.223,
  6836.645,
  228,
  5.003,
  17789.846,
  225,
  5.672,
  11499.656,
  215,
  5.202,
  11513.883,
  208,
  3.955,
  10213.286,
  208,
  2.268,
  522.577,
  206,
  2.224,
  5856.478,
  206,
  2.55,
  25132.303,
  203,
  0.91,
  6256.778,
  189,
  0.532,
  3340.612,
  188,
  4.735,
  83996.847,
  179,
  1.474,
  4164.312,
  178,
  3.025,
  5.523,
  177,
  3.026,
  5753.385,
  159,
  4.637,
  3.286,
  157,
  6.124,
  5216.58,
  155,
  3.077,
  6681.225,
  154,
  4.2,
  13367.973,
  143,
  1.191,
  3894.182,
  138,
  3.093,
  135.065,
  136,
  4.245,
  426.598,
  134,
  5.765,
  6040.347,
  128,
  3.085,
  5643.179,
  127,
  2.092,
  6290.189,
  125,
  3.077,
  11926.254,
  125,
  3.445,
  536.805,
  114,
  3.244,
  12168.003,
  112,
  2.318,
  16730.464,
  111,
  3.901,
  11506.77,
  111,
  5.32,
  23.878,
  105,
  3.75,
  7860.419,
  103,
  2.447,
  1990.745,
  96,
  0.82,
  3.88,
  96,
  4.08,
  6127.66,
  91,
  5.42,
  206.19,
  91,
  0.42,
  7079.37,
  88,
  5.17,
  11790.63,
  81,
  0.34,
  9917.7,
  80,
  3.89,
  10973.56,
  78,
  2.4,
  1589.07,
  78,
  2.58,
  11371.7,
  77,
  3.98,
  955.6,
  77,
  3.36,
  36.03,
  76,
  1.3,
  103.09,
  75,
  5.18,
  10969.97,
  75,
  4.96,
  6496.37,
  73,
  5.21,
  38.03,
  72,
  2.65,
  6309.37,
  70,
  5.61,
  3738.76,
  69,
  2.6,
  3496.03,
  69,
  0.39,
  15.25,
  69,
  2.78,
  20.78,
  65,
  1.13,
  7058.6,
  64,
  4.28,
  28.45,
  61,
  5.63,
  10984.19,
  60,
  0.73,
  419.48,
  60,
  5.28,
  10575.41,
  58,
  5.55,
  17298.18,
  58,
  3.19,
  4732.03,
  5291887,
  0,
  0,
  871984,
  1.072097,
  6283.07585,
  30913,
  0.86729,
  12566.1517,
  2734,
  0.053,
  3.5231,
  1633,
  5.1883,
  26.2983,
  1575,
  3.6846,
  155.4204,
  954,
  0.757,
  18849.228,
  894,
  2.057,
  77713.771,
  695,
  0.827,
  775.523,
  506,
  4.663,
  1577.344,
  406,
  1.031,
  7.114,
  381,
  3.441,
  5573.143,
  346,
  5.141,
  796.298,
  317,
  6.053,
  5507.553,
  302,
  1.192,
  242.729,
  289,
  6.117,
  529.691,
  271,
  0.306,
  398.149,
  254,
  2.28,
  553.569,
  237,
  4.381,
  5223.694,
  208,
  3.754,
  0.98,
  168,
  0.902,
  951.718,
  153,
  5.759,
  1349.867,
  145,
  4.364,
  1748.016,
  134,
  3.721,
  1194.447,
  125,
  2.948,
  6438.496,
  122,
  2.973,
  2146.165,
  110,
  1.271,
  161000.686,
  104,
  0.604,
  3154.687,
  100,
  5.986,
  6286.599,
  92,
  4.8,
  5088.63,
  89,
  5.23,
  7084.9,
  83,
  3.31,
  213.3,
  76,
  3.42,
  5486.78,
  71,
  6.19,
  4690.48,
  68,
  3.43,
  4694,
  65,
  1.6,
  2544.31,
  64,
  1.98,
  801.82,
  61,
  2.48,
  10977.08,
  50,
  1.44,
  6836.65,
  49,
  2.34,
  1592.6,
  46,
  1.31,
  4292.33,
  46,
  3.81,
  149854.4,
  43,
  0.04,
  7234.79,
  40,
  4.94,
  7632.94,
  39,
  1.57,
  71430.7,
  38,
  3.17,
  6309.37,
  35,
  0.99,
  6040.35,
  35,
  0.67,
  1059.38,
  31,
  3.18,
  2352.87,
  31,
  3.55,
  8031.09,
  30,
  1.92,
  10447.39,
  30,
  2.52,
  6127.66,
  28,
  4.42,
  9437.76,
  28,
  2.71,
  3894.18,
  27,
  0.67,
  25132.3,
  26,
  5.27,
  6812.77,
  25,
  0.55,
  6279.55,
  23,
  1.38,
  4705.73,
  22,
  0.64,
  6256.78,
  20,
  6.07,
  640.88,
  28923,
  5.84384,
  6283.07585,
  3496,
  0,
  0,
  1682,
  5.4877,
  12566.1517,
  296,
  5.196,
  155.42,
  129,
  4.722,
  3.523,
  71,
  5.3,
  18849.23,
  64,
  5.97,
  242.73,
  40,
  3.79,
  553.57,
  11408,
  3.14159,
  0,
  772,
  4.134,
  6283.076,
  77,
  3.84,
  12566.15,
  42,
  0.42,
  155.42,
  88,
  3.14,
  0,
  17,
  2.77,
  6283.08,
  5,
  2.01,
  155.42,
  3,
  2.21,
  12566.15,
  27962,
  3.1987,
  84334.66158,
  10164,
  5.42249,
  5507.55324,
  8045,
  3.8801,
  5223.6939,
  4381,
  3.7044,
  2352.8662,
  3193,
  4.0003,
  1577.3435,
  2272,
  3.9847,
  1047.7473,
  1814,
  4.9837,
  6283.0758,
  1639,
  3.5646,
  5856.4777,
  1444,
  3.7028,
  9437.7629,
  1430,
  3.4112,
  10213.2855,
  1125,
  4.8282,
  14143.4952,
  1090,
  2.0857,
  6812.7668,
  1037,
  4.0566,
  71092.8814,
  971,
  3.473,
  4694.003,
  915,
  1.142,
  6620.89,
  878,
  4.44,
  5753.385,
  837,
  4.993,
  7084.897,
  770,
  5.554,
  167621.576,
  719,
  3.602,
  529.691,
  692,
  4.326,
  6275.962,
  558,
  4.41,
  7860.419,
  529,
  2.484,
  4705.732,
  521,
  6.25,
  18073.705,
  903,
  3.897,
  5507.553,
  618,
  1.73,
  5223.694,
  380,
  5.244,
  2352.866,
  166,
  1.627,
  84334.662,
  10001398880,
  0,
  0,
  167069963,
  3.098463508,
  6283.075849991,
  1395602,
  3.0552461,
  12566.1517,
  308372,
  5.198467,
  77713.771468,
  162846,
  1.173877,
  5753.384885,
  157557,
  2.846852,
  7860.419392,
  92480,
  5.45292,
  11506.76977,
  54244,
  4.56409,
  3930.2097,
  47211,
  3.661,
  5884.92685,
  34598,
  0.96369,
  5507.55324,
  32878,
  5.89984,
  5223.69392,
  30678,
  0.29867,
  5573.1428,
  24319,
  4.2735,
  11790.62909,
  21183,
  5.84715,
  1577.34354,
  18575,
  5.02194,
  10977.0788,
  17484,
  3.01194,
  18849.22755,
  10984,
  5.05511,
  5486.77784,
  9832,
  0.8868,
  6069.7768,
  8650,
  5.6896,
  15720.8388,
  8583,
  1.2708,
  161000.6857,
  6490,
  0.2725,
  17260.1547,
  6292,
  0.9218,
  529.691,
  5706,
  2.0137,
  83996.8473,
  5574,
  5.2416,
  71430.6956,
  4938,
  3.245,
  2544.3144,
  4696,
  2.5781,
  775.5226,
  4466,
  5.5372,
  9437.7629,
  4252,
  6.0111,
  6275.9623,
  3897,
  5.3607,
  4694.003,
  3825,
  2.3926,
  8827.3903,
  3749,
  0.8295,
  19651.0485,
  3696,
  4.9011,
  12139.5535,
  3566,
  1.6747,
  12036.4607,
  3454,
  1.8427,
  2942.4634,
  3319,
  0.2437,
  7084.8968,
  3192,
  0.1837,
  5088.6288,
  3185,
  1.7778,
  398.149,
  2846,
  1.2134,
  6286.599,
  2779,
  1.8993,
  6279.5527,
  2628,
  4.589,
  10447.3878,
  2460,
  3.7866,
  8429.2413,
  2393,
  4.996,
  5856.4777,
  2359,
  0.2687,
  796.298,
  2329,
  2.8078,
  14143.4952,
  2210,
  1.95,
  3154.6871,
  2035,
  4.6527,
  2146.1654,
  1951,
  5.3823,
  2352.8662,
  1883,
  0.6731,
  149854.4001,
  1833,
  2.2535,
  23581.2582,
  1796,
  0.1987,
  6812.7668,
  1731,
  6.152,
  16730.4637,
  1717,
  4.4332,
  10213.2855,
  1619,
  5.2316,
  17789.8456,
  1381,
  5.1896,
  8031.0923,
  1364,
  3.6852,
  4705.7323,
  1314,
  0.6529,
  13367.9726,
  1041,
  4.3329,
  11769.8537,
  1017,
  1.5939,
  4690.4798,
  998,
  4.201,
  6309.374,
  966,
  3.676,
  27511.468,
  874,
  6.064,
  1748.016,
  779,
  3.674,
  12168.003,
  771,
  0.312,
  7632.943,
  756,
  2.626,
  6256.778,
  746,
  5.648,
  11926.254,
  693,
  2.924,
  6681.225,
  680,
  1.423,
  23013.54,
  674,
  0.563,
  3340.612,
  663,
  5.661,
  11371.705,
  659,
  3.136,
  801.821,
  648,
  2.65,
  19804.827,
  615,
  3.029,
  233141.314,
  612,
  5.134,
  1194.447,
  563,
  4.341,
  90955.552,
  552,
  2.091,
  17298.182,
  534,
  5.1,
  31441.678,
  531,
  2.407,
  11499.656,
  523,
  4.624,
  6438.496,
  513,
  5.324,
  11513.883,
  477,
  0.256,
  11856.219,
  461,
  1.722,
  7234.794,
  458,
  3.766,
  6386.169,
  458,
  4.466,
  5746.271,
  423,
  1.055,
  5760.498,
  422,
  1.557,
  7238.676,
  415,
  2.599,
  7058.598,
  401,
  3.03,
  1059.382,
  397,
  1.201,
  1349.867,
  379,
  4.907,
  4164.312,
  360,
  5.707,
  5643.179,
  352,
  3.626,
  244287.6,
  348,
  0.761,
  10973.556,
  342,
  3.001,
  4292.331,
  336,
  4.546,
  4732.031,
  334,
  3.138,
  6836.645,
  324,
  4.164,
  9917.697,
  316,
  1.691,
  11015.106,
  307,
  0.238,
  35371.887,
  298,
  1.306,
  6283.143,
  298,
  1.75,
  6283.009,
  293,
  5.738,
  16200.773,
  286,
  5.928,
  14712.317,
  281,
  3.515,
  21228.392,
  280,
  5.663,
  8635.942,
  277,
  0.513,
  26.298,
  268,
  4.207,
  18073.705,
  266,
  0.9,
  12352.853,
  260,
  2.962,
  25132.303,
  255,
  2.477,
  6208.294,
  242,
  2.8,
  709.933,
  231,
  1.054,
  22483.849,
  229,
  1.07,
  14314.168,
  216,
  1.314,
  154717.61,
  215,
  6.038,
  10873.986,
  200,
  0.561,
  7079.374,
  198,
  2.614,
  951.718,
  197,
  4.369,
  167283.762,
  186,
  2.861,
  5216.58,
  183,
  1.66,
  39302.097,
  183,
  5.912,
  3738.761,
  175,
  2.145,
  6290.189,
  173,
  2.168,
  10575.407,
  171,
  3.702,
  1592.596,
  171,
  1.343,
  3128.389,
  164,
  5.55,
  6496.375,
  164,
  5.856,
  10984.192,
  161,
  1.998,
  10969.965,
  161,
  1.909,
  6133.513,
  157,
  4.955,
  25158.602,
  154,
  6.216,
  23543.231,
  153,
  5.357,
  13521.751,
  150,
  5.77,
  18209.33,
  150,
  5.439,
  155.42,
  139,
  1.778,
  9225.539,
  139,
  1.626,
  5120.601,
  128,
  2.46,
  13916.019,
  123,
  0.717,
  143571.324,
  122,
  2.654,
  88860.057,
  121,
  4.414,
  3894.182,
  121,
  1.192,
  3.523,
  120,
  4.03,
  553.569,
  119,
  1.513,
  17654.781,
  117,
  3.117,
  14945.316,
  113,
  2.698,
  6040.347,
  110,
  3.085,
  43232.307,
  109,
  0.998,
  955.6,
  108,
  2.939,
  17256.632,
  107,
  5.285,
  65147.62,
  103,
  0.139,
  11712.955,
  103,
  5.85,
  213.299,
  102,
  3.046,
  6037.244,
  101,
  2.842,
  8662.24,
  100,
  3.626,
  6262.3,
  98,
  2.36,
  6206.81,
  98,
  5.11,
  6172.87,
  98,
  2,
  15110.47,
  97,
  2.67,
  5650.29,
  97,
  2.75,
  6244.94,
  96,
  4.02,
  6282.1,
  96,
  5.31,
  6284.06,
  92,
  0.1,
  29088.81,
  85,
  3.26,
  20426.57,
  84,
  2.6,
  28766.92,
  81,
  3.58,
  10177.26,
  80,
  5.81,
  5230.81,
  78,
  2.53,
  16496.36,
  77,
  4.06,
  6127.66,
  73,
  0.04,
  5481.25,
  72,
  5.96,
  12559.04,
  72,
  5.92,
  4136.91,
  71,
  5.49,
  22003.91,
  70,
  3.41,
  7.11,
  69,
  0.62,
  11403.68,
  69,
  3.9,
  1589.07,
  69,
  1.96,
  12416.59,
  69,
  4.51,
  426.6,
  67,
  1.61,
  11087.29,
  66,
  4.5,
  47162.52,
  66,
  5.08,
  283.86,
  66,
  4.32,
  16858.48,
  65,
  1.04,
  6062.66,
  64,
  1.59,
  18319.54,
  63,
  5.7,
  45892.73,
  63,
  4.6,
  66567.49,
  63,
  3.82,
  13517.87,
  62,
  2.62,
  11190.38,
  61,
  1.54,
  33019.02,
  60,
  5.58,
  10344.3,
  60,
  5.38,
  316428.23,
  60,
  5.78,
  632.78,
  59,
  6.12,
  9623.69,
  57,
  0.16,
  17267.27,
  57,
  3.86,
  6076.89,
  57,
  1.98,
  7668.64,
  56,
  4.78,
  20199.09,
  55,
  4.56,
  18875.53,
  55,
  3.51,
  17253.04,
  54,
  3.07,
  226858.24,
  54,
  4.83,
  18422.63,
  53,
  5.02,
  12132.44,
  52,
  3.63,
  5333.9,
  52,
  0.97,
  155427.54,
  51,
  3.36,
  20597.24,
  50,
  0.99,
  11609.86,
  50,
  2.21,
  1990.75,
  48,
  1.62,
  12146.67,
  48,
  1.17,
  12569.67,
  47,
  4.62,
  5436.99,
  47,
  1.81,
  12562.63,
  47,
  0.59,
  21954.16,
  47,
  0.76,
  7342.46,
  46,
  0.27,
  4590.91,
  46,
  3.77,
  156137.48,
  45,
  5.66,
  10454.5,
  44,
  5.84,
  3496.03,
  43,
  0.24,
  17996.03,
  41,
  5.93,
  51092.73,
  41,
  4.21,
  12592.45,
  40,
  5.14,
  1551.05,
  40,
  5.28,
  15671.08,
  39,
  3.69,
  18052.93,
  39,
  4.94,
  24356.78,
  38,
  2.72,
  11933.37,
  38,
  5.23,
  7477.52,
  38,
  4.99,
  9779.11,
  37,
  3.7,
  9388.01,
  37,
  4.44,
  4535.06,
  36,
  2.16,
  28237.23,
  36,
  2.54,
  242.73,
  36,
  0.22,
  5429.88,
  35,
  6.15,
  19800.95,
  35,
  2.92,
  36949.23,
  34,
  5.63,
  2379.16,
  34,
  5.73,
  16460.33,
  34,
  5.11,
  5849.36,
  33,
  6.19,
  6268.85,
  10301861,
  1.1074897,
  6283.07584999,
  172124,
  1.064423,
  12566.1517,
  70222,
  3.14159,
  0,
  3235,
  1.0217,
  18849.2275,
  3080,
  2.8435,
  5507.5532,
  2497,
  1.3191,
  5223.6939,
  1849,
  1.4243,
  1577.3435,
  1008,
  5.9138,
  10977.0788,
  865,
  1.42,
  6275.962,
  863,
  0.271,
  5486.778,
  507,
  1.686,
  5088.629,
  499,
  6.014,
  6286.599,
  467,
  5.987,
  529.691,
  440,
  0.518,
  4694.003,
  410,
  1.084,
  9437.763,
  387,
  4.75,
  2544.314,
  375,
  5.071,
  796.298,
  352,
  0.023,
  83996.847,
  344,
  0.949,
  71430.696,
  341,
  5.412,
  775.523,
  322,
  6.156,
  2146.165,
  286,
  5.484,
  10447.388,
  284,
  3.42,
  2352.866,
  255,
  6.132,
  6438.496,
  252,
  0.243,
  398.149,
  243,
  3.092,
  4690.48,
  225,
  3.689,
  7084.897,
  220,
  4.952,
  6812.767,
  219,
  0.42,
  8031.092,
  209,
  1.282,
  1748.016,
  193,
  5.314,
  8429.241,
  185,
  1.82,
  7632.943,
  175,
  3.229,
  6279.553,
  173,
  1.537,
  4705.732,
  158,
  4.097,
  11499.656,
  158,
  5.539,
  3154.687,
  150,
  3.633,
  11513.883,
  148,
  3.222,
  7234.794,
  147,
  3.653,
  1194.447,
  144,
  0.817,
  14143.495,
  135,
  6.151,
  5746.271,
  134,
  4.644,
  6836.645,
  128,
  2.693,
  1349.867,
  123,
  5.65,
  5760.498,
  118,
  2.577,
  13367.973,
  113,
  3.357,
  17789.846,
  110,
  4.497,
  4292.331,
  108,
  5.828,
  12036.461,
  102,
  5.621,
  6256.778,
  99,
  1.14,
  1059.38,
  98,
  0.66,
  5856.48,
  93,
  2.32,
  10213.29,
  92,
  0.77,
  16730.46,
  88,
  1.5,
  11926.25,
  86,
  1.42,
  5753.38,
  85,
  0.66,
  155.42,
  81,
  1.64,
  6681.22,
  80,
  4.11,
  951.72,
  66,
  4.55,
  5216.58,
  65,
  0.98,
  25132.3,
  64,
  4.19,
  6040.35,
  64,
  0.52,
  6290.19,
  63,
  1.51,
  5643.18,
  59,
  6.18,
  4164.31,
  57,
  2.3,
  10973.56,
  55,
  2.32,
  11506.77,
  55,
  2.2,
  1592.6,
  55,
  5.27,
  3340.61,
  54,
  5.54,
  553.57,
  53,
  5.04,
  9917.7,
  53,
  0.92,
  11371.7,
  52,
  3.98,
  17298.18,
  52,
  3.6,
  10969.97,
  49,
  5.91,
  3894.18,
  49,
  2.51,
  6127.66,
  48,
  1.67,
  12168,
  46,
  0.31,
  801.82,
  42,
  3.7,
  10575.41,
  42,
  4.05,
  10984.19,
  40,
  2.17,
  7860.42,
  40,
  4.17,
  26.3,
  38,
  5.82,
  7058.6,
  37,
  3.39,
  6496.37,
  36,
  1.08,
  6309.37,
  36,
  5.34,
  7079.37,
  34,
  3.62,
  11790.63,
  32,
  0.32,
  16200.77,
  31,
  4.24,
  3738.76,
  29,
  4.55,
  11856.22,
  29,
  1.26,
  8635.94,
  27,
  3.45,
  5884.93,
  26,
  5.08,
  10177.26,
  26,
  5.38,
  21228.39,
  24,
  2.26,
  11712.96,
  24,
  1.05,
  242.73,
  24,
  5.59,
  6069.78,
  23,
  3.63,
  6284.06,
  23,
  1.64,
  4732.03,
  22,
  3.46,
  213.3,
  21,
  1.05,
  3496.03,
  21,
  3.92,
  13916.02,
  21,
  4.01,
  5230.81,
  20,
  5.16,
  12352.85,
  20,
  0.69,
  1990.75,
  19,
  2.73,
  6062.66,
  19,
  5.01,
  11015.11,
  18,
  6.04,
  6283.01,
  18,
  2.85,
  7238.68,
  18,
  5.6,
  6283.14,
  18,
  5.16,
  17253.04,
  18,
  2.54,
  14314.17,
  17,
  1.58,
  7.11,
  17,
  0.98,
  3930.21,
  17,
  4.75,
  17267.27,
  16,
  2.19,
  6076.89,
  16,
  2.19,
  18073.7,
  16,
  6.12,
  3.52,
  16,
  4.61,
  9623.69,
  16,
  3.4,
  16496.36,
  15,
  0.19,
  9779.11,
  15,
  5.3,
  13517.87,
  15,
  4.26,
  3128.39,
  15,
  0.81,
  709.93,
  14,
  0.5,
  25158.6,
  14,
  4.38,
  4136.91,
  13,
  0.98,
  65147.62,
  13,
  3.31,
  154717.61,
  13,
  2.11,
  1589.07,
  13,
  1.92,
  22483.85,
  12,
  6.03,
  9225.54,
  12,
  1.53,
  12559.04,
  12,
  5.82,
  6282.1,
  12,
  5.61,
  5642.2,
  12,
  2.38,
  167283.76,
  12,
  0.39,
  12132.44,
  12,
  3.98,
  4686.89,
  12,
  5.81,
  12569.67,
  12,
  0.56,
  5849.36,
  11,
  0.45,
  6172.87,
  11,
  5.8,
  16858.48,
  11,
  6.22,
  12146.67,
  11,
  2.27,
  5429.88,
  435939,
  5.784551,
  6283.07585,
  12363,
  5.57935,
  12566.1517,
  1234,
  3.1416,
  0,
  879,
  3.628,
  77713.771,
  569,
  1.87,
  5573.143,
  330,
  5.47,
  18849.228,
  147,
  4.48,
  5507.553,
  110,
  2.842,
  161000.686,
  101,
  2.815,
  5223.694,
  85,
  3.11,
  1577.34,
  65,
  5.47,
  775.52,
  61,
  1.38,
  6438.5,
  50,
  4.42,
  6286.6,
  47,
  3.66,
  7084.9,
  46,
  5.39,
  149854.4,
  42,
  0.9,
  10977.08,
  40,
  3.2,
  5088.63,
  35,
  1.81,
  5486.78,
  32,
  5.35,
  3154.69,
  30,
  3.52,
  796.3,
  29,
  4.62,
  4690.48,
  28,
  1.84,
  4694,
  27,
  3.14,
  71430.7,
  27,
  6.17,
  6836.65,
  26,
  1.42,
  2146.17,
  25,
  2.81,
  1748.02,
  24,
  2.18,
  155.42,
  23,
  4.76,
  7234.79,
  21,
  3.38,
  7632.94,
  21,
  0.22,
  4705.73,
  20,
  4.22,
  1349.87,
  20,
  2.01,
  1194.45,
  20,
  4.58,
  529.69,
  19,
  1.59,
  6309.37,
  18,
  5.7,
  6040.35,
  18,
  6.03,
  4292.33,
  17,
  2.9,
  9437.76,
  17,
  2,
  8031.09,
  17,
  5.78,
  83996.85,
  16,
  0.05,
  2544.31,
  15,
  0.95,
  6127.66,
  14,
  0.36,
  10447.39,
  14,
  1.48,
  2352.87,
  13,
  0.77,
  553.57,
  13,
  5.48,
  951.72,
  13,
  5.27,
  6279.55,
  13,
  3.76,
  6812.77,
  11,
  5.41,
  6256.78,
  10,
  0.68,
  1592.6,
  10,
  4.95,
  398.15,
  10,
  1.15,
  3894.18,
  10,
  5.2,
  244287.6,
  10,
  1.94,
  11856.22,
  9,
  5.39,
  25132.3,
  8,
  6.18,
  1059.38,
  8,
  0.69,
  8429.24,
  8,
  5.85,
  242.73,
  7,
  5.26,
  14143.5,
  7,
  0.52,
  801.82,
  6,
  2.24,
  8635.94,
  6,
  4,
  13367.97,
  6,
  2.77,
  90955.55,
  6,
  5.17,
  7058.6,
  5,
  1.46,
  233141.31,
  5,
  4.13,
  7860.42,
  5,
  3.91,
  26.3,
  5,
  3.89,
  12036.46,
  5,
  5.58,
  6290.19,
  5,
  5.54,
  1990.75,
  5,
  0.83,
  11506.77,
  5,
  6.22,
  6681.22,
  4,
  5.26,
  10575.41,
  4,
  1.91,
  7477.52,
  4,
  0.43,
  10213.29,
  4,
  1.09,
  709.93,
  4,
  5.09,
  11015.11,
  4,
  4.22,
  88860.06,
  4,
  3.57,
  7079.37,
  4,
  1.98,
  6284.06,
  4,
  3.93,
  10973.56,
  4,
  6.18,
  9917.7,
  4,
  0.36,
  10177.26,
  4,
  2.75,
  3738.76,
  4,
  3.33,
  5643.18,
  4,
  5.36,
  25158.6,
  14459,
  4.27319,
  6283.07585,
  673,
  3.917,
  12566.152,
  77,
  0,
  0,
  25,
  3.73,
  18849.23,
  4,
  2.8,
  6286.6,
  386,
  2.564,
  6283.076,
  31,
  2.27,
  12566.15,
  5,
  3.44,
  5573.14,
  2,
  2.05,
  18849.23,
  1,
  2.06,
  77713.77,
  1,
  4.41,
  161000.69,
  1,
  3.82,
  149854.4,
  1,
  4.08,
  6127.66,
  1,
  5.26,
  6438.5,
  9,
  1.22,
  6283.08,
  1,
  0.66,
  12566.15
];
ShouXingUtil2.XL1 = [
  [22639.586, 0.78475822, 8328.691424623, 1.5229241, 25.0719, -0.123598, 4586.438, 0.1873974, 7214.06286536, -2.184756, -18.86, 0.0828, 2369.914, 2.542952, 15542.75428998, -0.661832, 6.212, -0.0408, 769.026, 3.140313, 16657.38284925, 3.04585, 50.144, -0.2472, 666.418, 1.527671, 628.30195521, -0.02664, 0.062, -54e-4, 411.596, 4.826607, 16866.932315, -1.28012, -1.07, -59e-4, 211.656, 4.115028, -1114.6285593, -3.70768, -43.93, 0.2064, 205.436, 0.230523, 6585.7609101, -2.15812, -18.92, 0.0882, 191.956, 4.898507, 23871.4457146, 0.86109, 31.28, -0.164, 164.729, 2.586078, 14914.4523348, -0.6352, 6.15, -0.035, 147.321, 5.4553, -7700.3894694, -1.5496, -25.01, 0.118, 124.988, 0.48608, 7771.377145, -0.3309, 3.11, -0.02, 109.38, 3.88323, 8956.9933798, 1.4963, 25.13, -0.129, 55.177, 5.57033, -1324.178025, 0.6183, 7.3, -0.035, 45.1, 0.89898, 25195.62374, 0.2428, 24, -0.129, 39.533, 3.81213, -8538.24089, 2.803, 26.1, -0.118, 38.43, 4.30115, 22756.817155, -2.8466, -12.6, 0.042, 36.124, 5.49587, 24986.074274, 4.5688, 75.2, -0.371, 30.773, 1.94559, 14428.125731, -4.3695, -37.7, 0.166, 28.397, 3.28586, 7842.364821, -2.2114, -18.8, 0.077, 24.358, 5.64142, 16171.056245, -0.6885, 6.3, -0.046, 18.585, 4.41371, -557.31428, -1.8538, -22, 0.1, 17.954, 3.58454, 8399.6791, -0.3576, 3.2, -0.03, 14.53, 4.9416, 23243.143759, 0.888, 31.2, -0.16, 14.38, 0.9709, 32200.137139, 2.384, 56.4, -0.29, 14.251, 5.7641, -2.3012, 1.523, 25.1, -0.12, 13.899, 0.3735, 31085.50858, -1.324, 12.4, -0.08, 13.194, 1.7595, -9443.319984, -5.231, -69, 0.33, 9.679, 3.0997, -16029.080894, -3.072, -50.1, 0.24, 9.366, 0.3016, 24080.99518, -3.465, -19.9, 0.08, 8.606, 4.1582, -1742.930514, -3.681, -44, 0.21, 8.453, 2.8416, 16100.06857, 1.192, 28.2, -0.14, 8.05, 2.6292, 14286.15038, -0.609, 6.1, -0.03, 7.63, 6.2388, 17285.684804, 3.019, 50.2, -0.25, 7.447, 1.4845, 1256.60391, -0.053, 0.1, -0.01, 7.371, 0.2736, 5957.458955, -2.131, -19, 0.09, 7.063, 5.6715, 33.757047, -0.308, -3.6, 0.02, 6.383, 4.7843, 7004.5134, 2.141, 32.4, -0.16, 5.742, 2.6572, 32409.686605, -1.942, 5, -0.05, 4.374, 4.3443, 22128.5152, -2.82, -13, 0.05, 3.998, 3.2545, 33524.31516, 1.766, 49, -0.25, 3.21, 2.2443, 14985.44001, -2.516, -16, 0.06, 2.915, 1.7138, 24499.74767, 0.834, 31, -0.17, 2.732, 1.9887, 13799.82378, -4.343, -38, 0.17, 2.568, 5.4122, -7072.08751, -1.576, -25, 0.11, 2.521, 3.2427, 8470.66678, -2.238, -19, 0.07, 2.489, 4.0719, -486.3266, -3.734, -44, 0.2, 2.146, 5.6135, -1952.47998, 0.645, 7, -0.03, 1.978, 2.7291, 39414.2, 0.199, 37, -0.21, 1.934, 1.5682, 33314.7657, 6.092, 100, -0.5, 1.871, 0.4166, 30457.20662, -1.297, 12, -0.1, 1.753, 2.0582, -8886.0057, -3.38, -47, 0.2, 1.437, 2.386, -695.87607, 0.59, 7, 0, 1.373, 3.026, -209.54947, 4.33, 51, -0.2, 1.262, 5.94, 16728.37052, 1.17, 28, -0.1, 1.224, 6.172, 6656.74859, -4.04, -41, 0.2, 1.187, 5.873, 6099.43431, -5.89, -63, 0.3, 1.177, 1.014, 31571.83518, 2.41, 56, -0.3, 1.162, 3.84, 9585.29534, 1.47, 25, -0.1, 1.143, 5.639, 8364.73984, -2.18, -19, 0.1, 1.078, 1.229, 70.98768, -1.88, -22, 0.1, 1.059, 3.326, 40528.82856, 3.91, 81, -0.4, 0.99, 5.013, 40738.37803, -0.42, 30, -0.2, 0.948, 5.687, -17772.01141, -6.75, -94, 0.5, 0.876, 0.298, -0.35232, 0, 0, 0, 0.822, 2.994, 393.02097, 0, 0, 0, 0.788, 1.836, 8326.39022, 3.05, 50, -0.2, 0.752, 4.985, 22614.8418, 0.91, 31, -0.2, 0.74, 2.875, 8330.99262, 0, 0, 0, 0.669, 0.744, -24357.77232, -4.6, -75, 0.4, 0.644, 1.314, 8393.12577, -2.18, -19, 0.1, 0.639, 5.888, 575.33849, 0, 0, 0, 0.635, 1.116, 23385.11911, -2.87, -13, 0, 0.584, 5.197, 24428.75999, 2.71, 53, -0.3, 0.583, 3.513, -9095.55517, 0.95, 4, 0, 0.572, 6.059, 29970.88002, -5.03, -32, 0.1, 0.565, 2.96, 0.32863, 1.52, 25, -0.1, 0.561, 4.001, -17981.56087, -2.43, -43, 0.2, 0.557, 0.529, 7143.07519, -0.3, 3, 0, 0.546, 2.311, 25614.37623, 4.54, 75, -0.4, 0.536, 4.229, 15752.30376, -4.99, -45, 0.2, 0.493, 3.316, -8294.9344, -1.83, -29, 0.1, 0.491, 1.744, 8362.4485, 1.21, 21, -0.1, 0.478, 1.803, -10071.6219, -5.2, -69, 0.3, 0.454, 0.857, 15333.2048, 3.66, 57, -0.3, 0.445, 2.071, 8311.7707, -2.18, -19, 0.1, 0.426, 0.345, 23452.6932, -3.44, -20, 0.1, 0.42, 4.941, 33733.8646, -2.56, -2, 0, 0.413, 1.642, 17495.2343, -1.31, -1, 0, 0.404, 1.458, 23314.1314, -0.99, 9, -0.1, 0.395, 2.132, 38299.5714, -3.51, -6, 0, 0.382, 2.7, 31781.3846, -1.92, 5, 0, 0.375, 4.827, 6376.2114, 2.17, 32, -0.2, 0.361, 3.867, 16833.1753, -0.97, 3, 0, 0.358, 5.044, 15056.4277, -4.4, -38, 0.2, 0.35, 5.157, -8257.7037, -3.4, -47, 0.2, 0.344, 4.233, 157.7344, 0, 0, 0, 0.34, 2.672, 13657.8484, -0.58, 6, 0, 0.329, 5.61, 41853.0066, 3.29, 74, -0.4, 0.325, 5.895, -39.8149, 0, 0, 0, 0.309, 4.387, 21500.2132, -2.79, -13, 0.1, 0.302, 1.278, 786.0419, 0, 0, 0, 0.302, 5.341, -24567.3218, -0.27, -24, 0.1, 0.301, 1.045, 5889.8848, -1.57, -12, 0, 0.294, 4.201, -2371.2325, -3.65, -44, 0.2, 0.293, 3.704, 21642.1886, -6.55, -57, 0.2, 0.29, 4.069, 32828.4391, 2.36, 56, -0.3, 0.289, 3.472, 31713.8105, -1.35, 12, -0.1, 0.285, 5.407, -33.7814, 0.31, 4, 0, 0.283, 5.998, -16.9207, -3.71, -44, 0.2, 0.283, 2.772, 38785.898, 0.23, 37, -0.2, 0.274, 5.343, 15613.742, -2.54, -16, 0.1, 0.263, 3.997, 25823.9257, 0.22, 24, -0.1, 0.254, 0.6, 24638.3095, -1.61, 2, 0, 0.253, 1.344, 6447.1991, 0.29, 10, -0.1, 0.25, 0.887, 141.9754, -3.76, -44, 0.2, 0.247, 0.317, 5329.157, -2.1, -19, 0.1, 0.245, 0.141, 36.0484, -3.71, -44, 0.2, 0.231, 2.287, 14357.1381, -2.49, -16, 0.1, 0.227, 5.158, 2.6298, 0, 0, 0, 0.219, 5.085, 47742.8914, 1.72, 63, -0.3, 0.211, 2.145, 6638.7244, -2.18, -19, 0.1, 0.201, 4.415, 39623.7495, -4.13, -14, 0, 0.194, 2.091, 588.4927, 0, 0, 0, 0.193, 3.057, -15400.7789, -3.1, -50, 0, 0.186, 5.598, 16799.3582, -0.72, 6, 0, 0.185, 3.886, 1150.677, 0, 0, 0, 0.183, 1.619, 7178.0144, 1.52, 25, 0, 0.181, 2.635, 8328.3391, 1.52, 25, 0, 0.181, 2.077, 8329.0437, 1.52, 25, 0, 0.179, 3.215, -9652.8694, -0.9, -18, 0, 0.176, 1.716, -8815.018, -5.26, -69, 0, 0.175, 5.673, 550.7553, 0, 0, 0, 0.17, 2.06, 31295.058, -5.6, -39, 0, 0.167, 1.239, 7211.7617, -0.7, 6, 0, 0.165, 4.499, 14967.4158, -0.7, 6, 0, 0.164, 3.595, 15540.4531, 0.9, 31, 0, 0.164, 4.237, 522.3694, 0, 0, 0, 0.163, 4.633, 15545.0555, -2.2, -19, 0, 0.161, 0.478, 6428.0209, -2.2, -19, 0, 0.158, 2.03, 13171.5218, -4.3, -38, 0, 0.157, 2.28, 7216.3641, -3.7, -44, 0, 0.154, 5.65, 7935.6705, 1.5, 25, 0, 0.152, 0.46, 29828.9047, -1.3, 12, 0, 0.151, 1.19, -0.7113, 0, 0, 0, 0.15, 1.42, 23942.4334, -1, 9, 0, 0.144, 2.75, 7753.3529, 1.5, 25, 0, 0.137, 2.08, 7213.7105, -2.2, -19, 0, 0.137, 1.44, 7214.4152, -2.2, -19, 0, 0.136, 4.46, -1185.6162, -1.8, -22, 0, 0.136, 3.03, 8000.1048, -2.2, -19, 0, 0.134, 2.83, 14756.7124, -0.7, 6, 0, 0.131, 5.05, 6821.0419, -2.2, -19, 0, 0.128, 5.99, -17214.6971, -4.9, -72, 0, 0.127, 5.35, 8721.7124, 1.5, 25, 0, 0.126, 4.49, 46628.2629, -2, 19, 0, 0.125, 5.94, 7149.6285, 1.5, 25, 0, 0.124, 1.09, 49067.0695, 1.1, 55, 0, 0.121, 2.88, 15471.7666, 1.2, 28, 0, 0.111, 3.92, 41643.4571, 7.6, 125, -1, 0.11, 1.96, 8904.0299, 1.5, 25, 0, 0.106, 3.3, -18.0489, -2.2, -19, 0, 0.105, 2.3, -4.931, 1.5, 25, 0, 0.104, 2.22, -6.559, -1.9, -22, 0, 0.101, 1.44, 1884.9059, -0.1, 0, 0, 0.1, 5.92, 5471.1324, -5.9, -63, 0, 0.099, 1.12, 15149.7333, -0.7, 6, 0, 0.096, 4.73, 15508.9972, -0.4, 10, 0, 0.095, 5.18, 7230.9835, 1.5, 25, 0, 0.093, 3.37, 39900.5266, 3.9, 81, 0, 0.092, 2.01, 25057.0619, 2.7, 53, 0, 0.092, 1.21, -79.6298, 0, 0, 0, 0.092, 1.65, -26310.2523, -4, -68, 0, 0.091, 1.01, 42062.5561, -1, 23, 0, 0.09, 6.1, 29342.5781, -5, -32, 0, 0.09, 4.43, 15542.402, -0.7, 6, 0, 0.09, 3.8, 15543.1066, -0.7, 6, 0, 0.089, 4.15, 6063.3859, -2.2, -19, 0, 0.086, 4.03, 52.9691, 0, 0, 0, 0.085, 0.49, 47952.4409, -2.6, 11, 0, 0.085, 1.6, 7632.8154, 2.1, 32, 0, 0.084, 0.22, 14392.0773, -0.7, 6, 0, 0.083, 6.22, 6028.4466, -4, -41, 0, 0.083, 0.63, -7909.9389, 2.8, 26, 0, 0.083, 5.2, -77.5523, 0, 0, 0, 0.082, 2.74, 8786.1467, -2.2, -19, 0, 0.08, 2.43, 9166.5428, -2.8, -26, 0, 0.08, 3.7, -25405.1732, 4.1, 27, 0, 0.078, 5.68, 48857.52, 5.4, 106, -1, 0.077, 1.85, 8315.5735, -2.2, -19, 0, 0.075, 5.46, -18191.1103, 1.9, 8, 0, 0.075, 1.41, -16238.6304, 1.3, 1, 0, 0.074, 5.06, 40110.0761, -0.4, 30, 0, 0.072, 2.1, 64.4343, -3.7, -44, 0, 0.071, 2.17, 37671.2695, -3.5, -6, 0, 0.069, 1.71, 16693.4313, -0.7, 6, 0, 0.069, 3.33, -26100.7028, -8.3, -119, 1, 0.068, 1.09, 8329.4028, 1.5, 25, 0, 0.068, 3.62, 8327.9801, 1.5, 25, 0, 0.068, 2.41, 16833.1509, -1, 3, 0, 0.067, 3.4, 24709.2971, -3.5, -20, 0, 0.067, 1.65, 8346.7156, -0.3, 3, 0, 0.066, 2.61, 22547.2677, 1.5, 39, 0, 0.066, 3.5, 15576.5113, -1, 3, 0, 0.065, 5.76, 33037.9886, -2, 5, 0, 0.065, 4.58, 8322.1325, -0.3, 3, 0, 0.065, 6.2, 17913.9868, 3, 50, 0, 0.065, 1.5, 22685.8295, -1, 9, 0, 0.065, 2.37, 7180.3058, -1.9, -15, 0, 0.064, 1.06, 30943.5332, 2.4, 56, 0, 0.064, 1.89, 8288.8765, 1.5, 25, 0, 0.064, 4.7, 6.0335, 0.3, 4, 0, 0.063, 2.83, 8368.5063, 1.5, 25, 0, 0.063, 5.66, -2580.7819, 0.7, 7, 0, 0.062, 3.78, 7056.3285, -2.2, -19, 0, 0.061, 1.49, 8294.91, 1.8, 29, 0, 0.061, 0.12, -10281.1714, -0.9, -18, 0, 0.061, 3.06, -8362.4729, -1.2, -21, 0, 0.061, 4.43, 8170.9571, 1.5, 25, 0, 0.059, 5.78, -13.1179, -3.7, -44, 0, 0.059, 5.97, 6625.5702, -2.2, -19, 0, 0.058, 5.01, -0.508, -0.3, 0, 0, 0.058, 2.73, 7161.0938, -2.2, -19, 0, 0.057, 0.19, 7214.0629, -2.2, -19, 0, 0.057, 4, 22199.5029, -4.7, -35, 0, 0.057, 5.38, 8119.142, 5.8, 76, 0, 0.056, 1.07, 7542.6495, 1.5, 25, 0, 0.056, 0.28, 8486.4258, 1.5, 25, 0, 0.054, 4.19, 16655.0816, 4.6, 75, 0, 0.053, 0.72, 7267.032, -2.2, -19, 0, 0.053, 3.12, 12.6192, 0.6, 7, 0, 0.052, 2.99, -32896.013, -1.8, -49, 0, 0.052, 3.46, 1097.708, 0, 0, 0, 0.051, 5.37, -6443.786, -1.6, -25, 0, 0.051, 1.35, 7789.401, -2.2, -19, 0, 0.051, 5.83, 40042.502, 0.2, 38, 0, 0.051, 3.63, 9114.733, 1.5, 25, 0, 0.05, 1.51, 8504.484, -2.5, -22, 0, 0.05, 5.23, 16659.684, 1.5, 25, 0, 0.05, 1.15, 7247.82, -2.5, -23, 0, 0.047, 0.25, -1290.421, 0.3, 0, 0, 0.047, 4.67, -32686.464, -6.1, -100, 0, 0.047, 3.49, 548.678, 0, 0, 0, 0.047, 2.37, 6663.308, -2.2, -19, 0, 0.046, 0.98, 1572.084, 0, 0, 0, 0.046, 2.04, 14954.262, -0.7, 6, 0, 0.046, 3.72, 6691.693, -2.2, -19, 0, 0.045, 6.19, -235.287, 0, 0, 0, 0.044, 2.96, 32967.001, -0.1, 27, 0, 0.044, 3.82, -1671.943, -5.6, -66, 0, 0.043, 5.82, 1179.063, 0, 0, 0, 0.043, 0.07, 34152.617, 1.7, 49, 0, 0.043, 3.71, 6514.773, -0.3, 0, 0, 0.043, 5.62, 15.732, -2.5, -23, 0, 0.043, 5.8, 8351.233, -2.2, -19, 0, 0.042, 0.27, 7740.199, 1.5, 25, 0, 0.042, 6.14, 15385.02, -0.7, 6, 0, 0.042, 6.13, 7285.051, -4.1, -41, 0, 0.041, 1.27, 32757.451, 4.2, 78, 0, 0.041, 4.46, 8275.722, 1.5, 25, 0, 0.04, 0.23, 8381.661, 1.5, 25, 0, 0.04, 5.87, -766.864, 2.5, 29, 0, 0.04, 1.66, 254.431, 0, 0, 0, 0.04, 0.4, 9027.981, -0.4, 0, 0, 0.04, 2.96, 7777.936, 1.5, 25, 0, 0.039, 4.67, 33943.068, 6.1, 100, 0, 0.039, 3.52, 8326.062, 1.5, 25, 0, 0.039, 3.75, 21013.887, -6.5, -57, 0, 0.039, 5.6, 606.978, 0, 0, 0, 0.039, 1.19, 8331.321, 1.5, 25, 0, 0.039, 2.84, 7211.433, -2.2, -19, 0, 0.038, 0.67, 7216.693, -2.2, -19, 0, 0.038, 6.22, 25161.867, 0.6, 28, 0, 0.038, 4.4, 7806.322, 1.5, 25, 0, 0.038, 4.16, 9179.168, -2.2, -19, 0, 0.037, 4.73, 14991.999, -0.7, 6, 0, 0.036, 0.35, 67.514, -0.6, -7, 0, 0.036, 3.7, 25266.611, -1.6, 0, 0, 0.036, 5.39, 16328.796, -0.7, 6, 0, 0.035, 1.44, 7174.248, -2.2, -19, 0, 0.035, 5, 15684.73, -4.4, -38, 0, 0.035, 0.39, -15.419, -2.2, -19, 0, 0.035, 6.07, 15020.385, -0.7, 6, 0, 0.034, 6.01, 7371.797, -2.2, -19, 0, 0.034, 0.96, -16623.626, -3.4, -54, 0, 0.033, 6.24, 9479.368, 1.5, 25, 0, 0.033, 3.21, 23661.896, 5.2, 82, 0, 0.033, 4.06, 8311.418, -2.2, -19, 0, 0.033, 2.4, 1965.105, 0, 0, 0, 0.033, 5.17, 15489.785, -0.7, 6, 0, 0.033, 5.03, 21986.54, 0.9, 31, 0, 0.033, 4.1, 16691.14, 2.7, 46, 0, 0.033, 5.13, 47114.589, 1.7, 63, 0, 0.033, 4.45, 8917.184, 1.5, 25, 0, 0.033, 4.23, 2.078, 0, 0, 0, 0.032, 2.33, 75.251, 1.5, 25, 0, 0.032, 2.1, 7253.878, -2.2, -19, 0, 0.032, 3.11, -0.224, 1.5, 25, 0, 0.032, 4.43, 16640.462, -0.7, 6, 0, 0.032, 5.68, 8328.363, 0, 0, 0, 0.031, 5.32, 8329.02, 3, 50, 0, 0.031, 3.7, 16118.093, -0.7, 6, 0, 0.03, 3.67, 16721.817, -0.7, 6, 0, 0.03, 5.27, -1881.492, -1.2, -15, 0, 0.03, 5.72, 8157.839, -2.2, -19, 0, 0.029, 5.73, -18400.313, -6.7, -94, 0, 0.029, 2.76, 16, -2.2, -19, 0, 0.029, 1.75, 8879.447, 1.5, 25, 0, 0.029, 0.32, 8851.061, 1.5, 25, 0, 0.029, 0.9, 14704.903, 3.7, 57, 0, 0.028, 2.9, 15595.723, -0.7, 6, 0, 0.028, 5.88, 16864.631, 0.2, 24, 0, 0.028, 0.63, 16869.234, -2.8, -26, 0, 0.028, 4.04, -18609.863, -2.4, -43, 0, 0.027, 5.83, 6727.736, -5.9, -63, 0, 0.027, 6.12, 418.752, 4.3, 51, 0, 0.027, 0.14, 41157.131, 3.9, 81, 0, 0.026, 3.8, 15.542, 0, 0, 0, 0.026, 1.68, 50181.698, 4.8, 99, -1, 0.026, 0.32, 315.469, 0, 0, 0, 0.025, 5.67, 19.188, 0.3, 0, 0, 0.025, 3.16, 62.133, -2.2, -19, 0, 0.025, 3.76, 15502.939, -0.7, 6, 0, 0.025, 4.53, 45999.961, -2, 19, 0, 0.024, 3.21, 837.851, -4.4, -51, 0, 0.024, 2.82, 38157.596, 0.3, 37, 0, 0.024, 5.21, 15540.124, -0.7, 6, 0, 0.024, 0.26, 14218.576, 0, 13, 0, 0.024, 3.01, 15545.384, -0.7, 6, 0, 0.024, 1.16, -17424.247, -0.6, -21, 0, 0.023, 2.34, -67.574, 0.6, 7, 0, 0.023, 2.44, 18.024, -1.9, -22, 0, 0.023, 3.7, 469.4, 0, 0, 0, 0.023, 0.72, 7136.511, -2.2, -19, 0, 0.023, 4.5, 15582.569, -0.7, 6, 0, 0.023, 2.8, -16586.395, -4.9, -72, 0, 0.023, 1.51, 80.182, 0, 0, 0, 0.023, 1.09, 5261.583, -1.5, -12, 0, 0.023, 0.56, 54956.954, -0.5, 44, 0, 0.023, 4.01, 8550.86, -2.2, -19, 0, 0.023, 4.46, 38995.448, -4.1, -14, 0, 0.023, 3.82, 2358.126, 0, 0, 0, 0.022, 3.77, 32271.125, 0.5, 34, 0, 0.022, 0.82, 15935.775, -0.7, 6, 0, 0.022, 1.07, 24013.421, -2.9, -13, 0, 0.022, 0.4, 8940.078, -2.2, -19, 0, 0.022, 2.06, 15700.489, -0.7, 6, 0, 0.022, 4.27, 15124.002, -5, -45, 0, 0.021, 1.16, 56071.583, 3.2, 88, 0, 0.021, 5.58, 9572.189, -2.2, -19, 0, 0.02, 1.7, -17.273, -3.7, -44, 0, 0.02, 3.05, 214.617, 0, 0, 0, 0.02, 4.41, 8391.048, -2.2, -19, 0, 0.02, 5.95, 23869.145, 2.4, 56, 0, 0.02, 0.42, 40947.927, -4.7, -21, 0, 0.019, 1.39, 5818.897, 0.3, 10, 0, 0.019, 0.71, 23873.747, -0.7, 6, 0, 0.019, 2.81, 7291.615, -2.2, -19, 0, 0.019, 5.09, 8428.018, -2.2, -19, 0, 0.019, 4.14, 6518.187, -1.6, -12, 0, 0.019, 3.85, 21.33, 0, 0, 0, 0.018, 0.66, 14445.046, -0.7, 6, 0, 0.018, 1.65, 0.966, -4, -48, 0, 0.018, 5.64, -17143.709, -6.8, -94, 0, 0.018, 6.01, 7736.432, -2.2, -19, 0, 0.018, 2.74, 31153.083, -1.9, 5, 0, 0.018, 4.58, 6116.355, -2.2, -19, 0, 0.018, 2.28, 46.401, 0.3, 0, 0, 0.018, 3.8, 10213.597, 1.4, 25, 0, 0.018, 2.84, 56281.132, -1.1, 36, 0, 0.018, 3.53, 8249.062, 1.5, 25, 0, 0.017, 4.43, 20871.911, -3, -13, 0, 0.017, 4.44, 627.596, 0, 0, 0, 0.017, 1.85, 628.308, 0, 0, 0, 0.017, 1.19, 8408.321, 2, 25, 0, 0.017, 1.95, 7214.056, -2, -19, 0, 0.017, 1.57, 7214.07, -2, -19, 0, 0.017, 1.65, 13870.811, -6, -60, 0, 0.017, 0.3, 22.542, -4, -44, 0, 0.017, 2.62, -119.445, 0, 0, 0, 0.016, 4.87, 5747.909, 2, 32, 0, 0.016, 4.45, 14339.108, -1, 6, 0, 0.016, 1.83, 41366.68, 0, 30, 0, 0.016, 4.53, 16309.618, -3, -23, 0, 0.016, 2.54, 15542.754, -1, 6, 0, 0.016, 6.05, 1203.646, 0, 0, 0, 0.015, 5.2, 2751.147, 0, 0, 0, 0.015, 1.8, -10699.924, -5, -69, 0, 0.015, 0.4, 22824.391, -3, -20, 0, 0.015, 2.1, 30666.756, -6, -39, 0, 0.015, 2.1, 6010.417, -2, -19, 0, 0.015, 0.7, -23729.47, -5, -75, 0, 0.015, 1.4, 14363.691, -1, 6, 0, 0.015, 5.8, 16900.689, -2, 0, 0, 0.015, 5.2, 23800.458, 3, 53, 0, 0.015, 5.3, 6035, -2, -19, 0, 0.015, 1.2, 8251.139, 2, 25, 0, 0.015, 3.6, -8.86, 0, 0, 0, 0.015, 0.8, 882.739, 0, 0, 0, 0.015, 3, 1021.329, 0, 0, 0, 0.015, 0.6, 23296.107, 1, 31, 0, 0.014, 5.4, 7227.181, 2, 25, 0, 0.014, 0.1, 7213.352, -2, -19, 0, 0.014, 4, 15506.706, 3, 50, 0, 0.014, 3.4, 7214.774, -2, -19, 0, 0.014, 4.6, 6665.385, -2, -19, 0, 0.014, 0.1, -8.636, -2, -22, 0, 0.014, 3.1, 15465.202, -1, 6, 0, 0.014, 4.9, 508.863, 0, 0, 0, 0.014, 3.5, 8406.244, 2, 25, 0, 0.014, 1.3, 13313.497, -8, -82, 0, 0.014, 2.8, 49276.619, -3, 0, 0, 0.014, 0.1, 30528.194, -3, -10, 0, 0.013, 1.7, 25128.05, 1, 31, 0, 0.013, 2.9, 14128.405, -1, 6, 0, 0.013, 3.4, 57395.761, 3, 80, 0, 0.013, 2.7, 13029.546, -1, 6, 0, 0.013, 3.9, 7802.556, -2, -19, 0, 0.013, 1.6, 8258.802, -2, -19, 0, 0.013, 2.2, 8417.709, -2, -19, 0, 0.013, 0.7, 9965.21, -2, -19, 0, 0.013, 3.4, 50391.247, 0, 48, 0, 0.013, 3, 7134.433, -2, -19, 0, 0.013, 2.9, 30599.182, -5, -31, 0, 0.013, 3.6, -9723.857, 1, 0, 0, 0.013, 4.8, 7607.084, -2, -19, 0, 0.012, 0.8, 23837.689, 1, 35, 0, 0.012, 3.6, 4.409, -4, -44, 0, 0.012, 5, 16657.031, 3, 50, 0, 0.012, 4.4, 16657.735, 3, 50, 0, 0.012, 1.1, 15578.803, -4, -38, 0, 0.012, 6, -11.49, 0, 0, 0, 0.012, 1.9, 8164.398, 0, 0, 0, 0.012, 2.4, 31852.372, -4, -17, 0, 0.012, 2.4, 6607.085, -2, -19, 0, 0.012, 4.2, 8359.87, 0, 0, 0, 0.012, 0.5, 5799.713, -2, -19, 0, 0.012, 2.7, 7220.622, 0, 0, 0, 0.012, 4.3, -139.72, 0, 0, 0, 0.012, 2.3, 13728.836, -2, -16, 0, 0.011, 3.6, 14912.146, 1, 31, 0, 0.011, 4.7, 14916.748, -2, -19, 0],
  [1.6768, 4.66926, 628.301955, -0.0266, 0.1, -5e-3, 0.51642, 3.3721, 6585.76091, -2.158, -18.9, 0.09, 0.41383, 5.7277, 14914.452335, -0.635, 6.2, -0.04, 0.37115, 3.9695, 7700.389469, 1.55, 25, -0.12, 0.2756, 0.7416, 8956.99338, 1.496, 25.1, -0.13, 0.24599, 4.2253, -2.3012, 1.523, 25.1, -0.12, 0.07118, 0.1443, 7842.36482, -2.211, -19, 0.08, 0.06128, 2.4998, 16171.05625, -0.688, 6, 0, 0.04516, 0.443, 8399.6791, -0.36, 3, 0, 0.04048, 5.771, 14286.15038, -0.61, 6, 0, 0.03747, 4.626, 1256.60391, -0.05, 0, 0, 0.03707, 3.415, 5957.45895, -2.13, -19, 0.1, 0.03649, 1.8, 23243.14376, 0.89, 31, -0.2, 0.02438, 0.042, 16029.08089, 3.07, 50, -0.2, 0.02165, 1.017, -1742.93051, -3.68, -44, 0.2, 0.01923, 3.097, 17285.6848, 3.02, 50, -0.3, 0.01692, 1.28, 0.3286, 1.52, 25, -0.1, 0.01361, 0.298, 8326.3902, 3.05, 50, -0.2, 0.01293, 4.013, 7072.0875, 1.58, 25, -0.1, 0.01276, 4.413, 8330.9926, 0, 0, 0, 0.0127, 0.101, 8470.6668, -2.24, -19, 0.1, 0.01097, 1.203, 22128.5152, -2.82, -13, 0, 0.01088, 2.545, 15542.7543, -0.66, 6, 0, 835e-5, 0.19, 7214.0629, -2.18, -19, 0.1, 734e-5, 4.855, 24499.7477, 0.83, 31, -0.2, 686e-5, 5.13, 13799.8238, -4.34, -38, 0.2, 631e-5, 0.93, -486.3266, -3.73, -44, 0, 585e-5, 0.699, 9585.2953, 1.5, 25, 0, 566e-5, 4.073, 8328.3391, 1.5, 25, 0, 566e-5, 0.638, 8329.0437, 1.5, 25, 0, 539e-5, 2.472, -1952.48, 0.6, 7, 0, 509e-5, 2.88, -0.7113, 0, 0, 0, 469e-5, 3.56, 30457.2066, -1.3, 12, 0, 387e-5, 0.78, -0.3523, 0, 0, 0, 378e-5, 1.84, 22614.8418, 0.9, 31, 0, 362e-5, 5.53, -695.8761, 0.6, 7, 0, 317e-5, 2.8, 16728.3705, 1.2, 28, 0, 303e-5, 6.07, 157.7344, 0, 0, 0, 3e-3, 2.53, 33.757, -0.3, -4, 0, 295e-5, 4.16, 31571.8352, 2.4, 56, 0, 289e-5, 5.98, 7211.7617, -0.7, 6, 0, 285e-5, 2.06, 15540.4531, 0.9, 31, 0, 283e-5, 2.65, 2.6298, 0, 0, 0, 282e-5, 6.17, 15545.0555, -2.2, -19, 0, 278e-5, 1.23, -39.8149, 0, 0, 0, 272e-5, 3.82, 7216.3641, -3.7, -44, 0, 27e-4, 4.37, 70.9877, -1.9, -22, 0, 256e-5, 5.81, 13657.8484, -0.6, 6, 0, 244e-5, 5.64, -0.2237, 1.5, 25, 0, 24e-4, 2.96, 8311.7707, -2.2, -19, 0, 239e-5, 0.87, -33.7814, 0.3, 4, 0, 216e-5, 2.31, 15.9995, -2.2, -19, 0, 186e-5, 3.46, 5329.157, -2.1, -19, 0, 169e-5, 2.4, 24357.772, 4.6, 75, 0, 161e-5, 5.8, 8329.403, 1.5, 25, 0, 161e-5, 5.2, 8327.98, 1.5, 25, 0, 16e-4, 4.26, 23385.119, -2.9, -13, 0, 156e-5, 1.26, 550.755, 0, 0, 0, 155e-5, 1.25, 21500.213, -2.8, -13, 0, 152e-5, 0.6, -16.921, -3.7, -44, 0, 15e-4, 2.71, -79.63, 0, 0, 0, 15e-4, 5.29, 15.542, 0, 0, 0, 148e-5, 1.06, -2371.232, -3.7, -44, 0, 141e-5, 0.77, 8328.691, 1.5, 25, 0, 141e-5, 3.67, 7143.075, -0.3, 0, 0, 138e-5, 5.45, 25614.376, 4.5, 75, 0, 129e-5, 4.9, 23871.446, 0.9, 31, 0, 126e-5, 4.03, 141.975, -3.8, -44, 0, 124e-5, 6.01, 522.369, 0, 0, 0, 12e-4, 4.94, -10071.622, -5.2, -69, 0, 118e-5, 5.07, -15.419, -2.2, -19, 0, 107e-5, 3.49, 23452.693, -3.4, -20, 0, 104e-5, 4.78, 17495.234, -1.3, 0, 0, 103e-5, 1.44, -18.049, -2.2, -19, 0, 102e-5, 5.63, 15542.402, -0.7, 6, 0, 102e-5, 2.59, 15543.107, -0.7, 6, 0, 1e-3, 4.11, -6.559, -1.9, -22, 0, 97e-5, 0.08, 15400.779, 3.1, 50, 0, 96e-5, 5.84, 31781.385, -1.9, 5, 0, 94e-5, 1.08, 8328.363, 0, 0, 0, 94e-5, 2.46, 16799.358, -0.7, 6, 0, 94e-5, 1.69, 6376.211, 2.2, 32, 0, 93e-5, 3.64, 8329.02, 3, 50, 0, 93e-5, 2.65, 16655.082, 4.6, 75, 0, 9e-4, 1.9, 15056.428, -4.4, -38, 0, 89e-5, 1.59, 52.969, 0, 0, 0, 88e-5, 2.02, -8257.704, -3.4, -47, 0, 88e-5, 3.02, 7213.711, -2.2, -19, 0, 87e-5, 0.5, 7214.415, -2.2, -19, 0, 87e-5, 0.49, 16659.684, 1.5, 25, 0, 82e-5, 5.64, -4.931, 1.5, 25, 0, 79e-5, 5.17, 13171.522, -4.3, -38, 0, 76e-5, 3.6, 29828.905, -1.3, 12, 0, 76e-5, 4.08, 24567.322, 0.3, 24, 0, 76e-5, 4.58, 1884.906, -0.1, 0, 0, 73e-5, 0.33, 31713.811, -1.4, 12, 0, 73e-5, 0.93, 32828.439, 2.4, 56, 0, 71e-5, 5.91, 38785.898, 0.2, 37, 0, 69e-5, 2.2, 15613.742, -2.5, -16, 0, 66e-5, 3.87, 15.732, -2.5, -23, 0, 66e-5, 0.86, 25823.926, 0.2, 24, 0, 65e-5, 2.52, 8170.957, 1.5, 25, 0, 63e-5, 0.18, 8322.132, -0.3, 0, 0, 6e-4, 5.84, 8326.062, 1.5, 25, 0, 6e-4, 5.15, 8331.321, 1.5, 25, 0, 6e-4, 2.18, 8486.426, 1.5, 25, 0, 58e-5, 2.3, -1.731, -4, -44, 0, 58e-5, 5.43, 14357.138, -2, -16, 0, 57e-5, 3.09, 8294.91, 2, 29, 0, 57e-5, 4.67, -8362.473, -1, -21, 0, 56e-5, 4.15, 16833.151, -1, 0, 0, 54e-5, 1.93, 7056.329, -2, -19, 0, 54e-5, 5.27, 8315.574, -2, -19, 0, 52e-5, 5.6, 8311.418, -2, -19, 0, 52e-5, 2.7, -77.552, 0, 0, 0, 51e-5, 4.3, 7230.984, 2, 25, 0, 5e-4, 0.4, -0.508, 0, 0, 0, 49e-5, 5.4, 7211.433, -2, -19, 0, 49e-5, 4.4, 7216.693, -2, -19, 0, 49e-5, 4.3, 16864.631, 0, 24, 0, 49e-5, 2.2, 16869.234, -3, -26, 0, 47e-5, 6.1, 627.596, 0, 0, 0, 47e-5, 5, 12.619, 1, 7, 0, 45e-5, 4.9, -8815.018, -5, -69, 0, 44e-5, 1.6, 62.133, -2, -19, 0, 42e-5, 2.9, -13.118, -4, -44, 0, 42e-5, 4.1, -119.445, 0, 0, 0, 41e-5, 4.3, 22756.817, -3, -13, 0, 41e-5, 3.6, 8288.877, 2, 25, 0, 4e-4, 0.5, 6663.308, -2, -19, 0, 4e-4, 1.1, 8368.506, 2, 25, 0, 39e-5, 4.1, 6443.786, 2, 25, 0, 39e-5, 3.1, 16657.383, 3, 50, 0, 38e-5, 0.1, 16657.031, 3, 50, 0, 38e-5, 3, 16657.735, 3, 50, 0, 38e-5, 4.6, 23942.433, -1, 9, 0, 37e-5, 4.3, 15385.02, -1, 6, 0, 37e-5, 5, 548.678, 0, 0, 0, 36e-5, 1.8, 7213.352, -2, -19, 0, 36e-5, 1.7, 7214.774, -2, -19, 0, 35e-5, 1.1, 7777.936, 2, 25, 0, 35e-5, 1.6, -8.86, 0, 0, 0, 35e-5, 4.4, 23869.145, 2, 56, 0, 35e-5, 2, 6691.693, -2, -19, 0, 34e-5, 1.3, -1185.616, -2, -22, 0, 34e-5, 2.2, 23873.747, -1, 6, 0, 33e-5, 2, -235.287, 0, 0, 0, 33e-5, 3.1, 17913.987, 3, 50, 0, 33e-5, 1, 8351.233, -2, -19, 0],
  [487e-5, 4.6693, 628.30196, -0.027, 0, -0.01, 228e-5, 2.6746, -2.3012, 1.523, 25, -0.12, 15e-4, 3.372, 6585.76091, -2.16, -19, 0.1, 12e-4, 5.728, 14914.45233, -0.64, 6, 0, 108e-5, 3.969, 7700.38947, 1.55, 25, -0.1, 8e-4, 0.742, 8956.99338, 1.5, 25, -0.1, 254e-6, 6.002, 0.3286, 1.52, 25, -0.1, 21e-5, 0.144, 7842.3648, -2.21, -19, 0, 18e-5, 2.5, 16171.0562, -0.7, 6, 0, 13e-5, 0.44, 8399.6791, -0.4, 3, 0, 126e-6, 5.03, 8326.3902, 3, 50, 0, 12e-5, 5.77, 14286.1504, -0.6, 6, 0, 118e-6, 5.96, 8330.9926, 0, 0, 0, 11e-5, 1.8, 23243.1438, 0.9, 31, 0, 11e-5, 3.42, 5957.459, -2.1, -19, 0, 11e-5, 4.63, 1256.6039, -0.1, 0, 0, 99e-6, 4.7, -0.7113, 0, 0, 0, 7e-5, 0.04, 16029.0809, 3.1, 50, 0, 7e-5, 5.14, 8328.3391, 1.5, 25, 0, 7e-5, 5.85, 8329.0437, 1.5, 25, 0, 6e-5, 1.02, -1742.9305, -3.7, -44, 0, 6e-5, 3.1, 17285.6848, 3, 50, 0, 54e-6, 5.69, -0.352, 0, 0, 0, 43e-6, 0.52, 15.542, 0, 0, 0, 41e-6, 2.03, 2.63, 0, 0, 0, 4e-5, 0.1, 8470.667, -2.2, -19, 0, 4e-5, 4.01, 7072.088, 1.6, 25, 0, 36e-6, 2.93, -8.86, -0.3, 0, 0, 3e-5, 1.2, 22128.515, -2.8, -13, 0, 3e-5, 2.54, 15542.754, -0.7, 6, 0, 27e-6, 4.43, 7211.762, -0.7, 6, 0, 26e-6, 0.51, 15540.453, 0.9, 31, 0, 26e-6, 1.44, 15545.055, -2.2, -19, 0, 25e-6, 5.37, 7216.364, -3.7, -44, 0],
  [12e-6, 1.041, -2.3012, 1.52, 25, -0.1, 17e-7, 0.31, -0.711, 0, 0, 0]
];
ShouXingUtil2.QI_KB = [
  1640650479938e-6,
  15.218425,
  1642476703182e-6,
  15.21874996,
  1683430515601e-6,
  15.218750011,
  1752157640664e-6,
  15.218749978,
  1807675003759e-6,
  15.218620279,
  1883627765182e-6,
  15.218612292,
  19073691281e-4,
  15.218449176,
  1936603140413e-6,
  15.218425,
  193914552418e-5,
  15.218466998,
  19471807983e-4,
  15.218524844,
  1964362041824e-6,
  15.218533526,
  1987372340971e-6,
  15.218513908,
  1999653819126e-6,
  15.218530782,
  2007445469786e-6,
  15.218535181,
  2021324917146e-6,
  15.218526248,
  2047257232342e-6,
  15.218519654,
  2070282898213e-6,
  15.218425,
  207320487285e-5,
  15.218515221,
  2080144500926e-6,
  15.218530782,
  2086703688963e-6,
  15.218523776,
  2110033182763e-6,
  15.218425,
  2111190300888e-6,
  15.218425,
  2113731271005e-6,
  15.218515671,
  2120670840263e-6,
  15.218425,
  2123973309063e-6,
  15.218425,
  2125068997336e-6,
  15.218477932,
  2136026312633e-6,
  15.218472436,
  2156099495538e-6,
  15.218425,
  2159021324663e-6,
  15.218425,
  2162308575254e-6,
  15.218461742,
  2178485706538e-6,
  15.218425,
  2178759662849e-6,
  15.218445786,
  21853340208e-4,
  15.218425,
  2187525481425e-6,
  15.218425,
  2188621191481e-6,
  15.218437494,
  232214776e-2
];
ShouXingUtil2.QB = _ShouXingUtil.decode("FrcFs22AFsckF2tsDtFqEtF1posFdFgiFseFtmelpsEfhkF2anmelpFlF1ikrotcnEqEq2FfqmcDsrFor22FgFrcgDscFs22FgEeFtE2sfFs22sCoEsaF2tsD1FpeE2eFsssEciFsFnmelpFcFhkF2tcnEqEpFgkrotcnEqrEtFermcDsrE222FgBmcmr22DaEfnaF222sD1FpeForeF2tssEfiFpEoeFssD1iFstEqFppDgFstcnEqEpFg11FscnEqrAoAF2ClAEsDmDtCtBaDlAFbAEpAAAAAD2FgBiBqoBbnBaBoAAAAAAAEgDqAdBqAFrBaBoACdAAf1AACgAAAeBbCamDgEifAE2AABa1C1BgFdiAAACoCeE1ADiEifDaAEqAAFe1AcFbcAAAAAF1iFaAAACpACmFmAAAAAAAACrDaAAADG0");
ShouXingUtil2.SHUO_KB = [1457698231017e-6, 29.53067166, 1546082512234e-6, 29.53085106, 16406407353e-4, 29.5306, 1642472151543e-6, 29.53085439, 16834305093e-4, 29.53086148, 1752148041079e-6, 29.53085097, 1807665420323e-6, 29.53059851, 18836181141e-4, 29.5306, 19073607047e-4, 29.5306, 19365962249e-4, 29.5306, 19391356753e-4, 29.5306, 1947168];
ShouXingUtil2.SB = _ShouXingUtil.decode("EqoFscDcrFpmEsF2DfFideFelFpFfFfFiaipqti1ksttikptikqckstekqttgkqttgkqteksttikptikq2fjstgjqttjkqttgkqtekstfkptikq2tijstgjiFkirFsAeACoFsiDaDiADc1AFbBfgdfikijFifegF1FhaikgFag1E2btaieeibggiffdeigFfqDfaiBkF1kEaikhkigeidhhdiegcFfakF1ggkidbiaedksaFffckekidhhdhdikcikiakicjF1deedFhFccgicdekgiFbiaikcfi1kbFibefgEgFdcFkFeFkdcfkF1kfkcickEiFkDacFiEfbiaejcFfffkhkdgkaiei1ehigikhdFikfckF1dhhdikcfgjikhfjicjicgiehdikcikggcifgiejF1jkieFhegikggcikFegiegkfjebhigikggcikdgkaFkijcfkcikfkcifikiggkaeeigefkcdfcfkhkdgkegieidhijcFfakhfgeidieidiegikhfkfckfcjbdehdikggikgkfkicjicjF1dbidikFiggcifgiejkiegkigcdiegfggcikdbgfgefjF1kfegikggcikdgFkeeijcfkcikfkekcikdgkabhkFikaffcfkhkdgkegbiaekfkiakicjhfgqdq2fkiakgkfkhfkfcjiekgFebicggbedF1jikejbbbiakgbgkacgiejkijjgigfiakggfggcibFifjefjF1kfekdgjcibFeFkijcfkfhkfkeaieigekgbhkfikidfcjeaibgekgdkiffiffkiakF1jhbakgdki1dj1ikfkicjicjieeFkgdkicggkighdF1jfgkgfgbdkicggfggkidFkiekgijkeigfiskiggfaidheigF1jekijcikickiggkidhhdbgcfkFikikhkigeidieFikggikhkffaffijhidhhakgdkhkijF1kiakF1kfheakgdkifiggkigicjiejkieedikgdfcggkigieeiejfgkgkigbgikicggkiaideeijkefjeijikhkiggkiaidheigcikaikffikijgkiahi1hhdikgjfifaakekighie1hiaikggikhkffakicjhiahaikggikhkijF1kfejfeFhidikggiffiggkigicjiekgieeigikggiffiggkidheigkgfjkeigiegikifiggkidhedeijcfkFikikhkiggkidhh1ehigcikaffkhkiggkidhh1hhigikekfiFkFikcidhh1hitcikggikhkfkicjicghiediaikggikhkijbjfejfeFhaikggifikiggkigiejkikgkgieeigikggiffiggkigieeigekijcijikggifikiggkideedeijkefkfckikhkiggkidhh1ehijcikaffkhkiggkidhh1hhigikhkikFikfckcidhh1hiaikgjikhfjicjicgiehdikcikggifikigiejfejkieFhegikggifikiggfghigkfjeijkhigikggifikiggkigieeijcijcikfksikifikiggkidehdeijcfdckikhkiggkhghh1ehijikifffffkhsFngErD1pAfBoDd1BlEtFqA2AqoEpDqElAEsEeB2BmADlDkqBtC1FnEpDqnEmFsFsAFnllBbFmDsDiCtDmAB2BmtCgpEplCpAEiBiEoFqFtEqsDcCnFtADnFlEgdkEgmEtEsCtDmADqFtAFrAtEcCqAE1BoFqC1F1DrFtBmFtAC2ACnFaoCgADcADcCcFfoFtDlAFgmFqBq2bpEoAEmkqnEeCtAE1bAEqgDfFfCrgEcBrACfAAABqAAB1AAClEnFeCtCgAADqDoBmtAAACbFiAAADsEtBqAB2FsDqpFqEmFsCeDtFlCeDtoEpClEqAAFrAFoCgFmFsFqEnAEcCqFeCtFtEnAEeFtAAEkFnErAABbFkADnAAeCtFeAfBoAEpFtAABtFqAApDcCGJ");
var _LunarYear = class {
  static {
    __name(this, "_LunarYear");
  }
  static fromYear(lunarYear) {
    let y;
    if (!_LunarYear._CACHE_YEAR || _LunarYear._CACHE_YEAR.getYear() != lunarYear) {
      y = new _LunarYear(lunarYear);
      _LunarYear._CACHE_YEAR = y;
    } else {
      y = _LunarYear._CACHE_YEAR;
    }
    return y;
  }
  constructor(lunarYear) {
    this._year = lunarYear;
    this._months = [];
    this._jieQiJulianDays = [];
    const offset = lunarYear - 4;
    let yearGanIndex = offset % 10;
    let yearZhiIndex = offset % 12;
    if (yearGanIndex < 0) {
      yearGanIndex += 10;
    }
    if (yearZhiIndex < 0) {
      yearZhiIndex += 12;
    }
    this._ganIndex = yearGanIndex;
    this._zhiIndex = yearZhiIndex;
    this.compute();
  }
  compute() {
    const jq = [];
    const hs = [];
    const dayCounts = [];
    const months = [];
    let i, j;
    const currentYear = this._year;
    let jd = Math.floor((currentYear - 2e3) * 365.2422 + 180);
    let w = Math.floor((jd - 355 + 183) / 365.2422) * 365.2422 + 355;
    if (ShouXingUtil2.calcQi(w) > jd) {
      w -= 365.2422;
    }
    for (i = 0; i < 26; i++) {
      jq.push(ShouXingUtil2.calcQi(w + 15.2184 * i));
    }
    for (i = 0, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i++) {
      if (i === 0) {
        jd = ShouXingUtil2.qiAccurate2(jq[0] - 15.2184);
      } else if (i <= 26) {
        jd = ShouXingUtil2.qiAccurate2(jq[i - 1]);
      } else {
        jd = ShouXingUtil2.qiAccurate2(jq[25] + 15.2184 * (i - 26));
      }
      this._jieQiJulianDays.push(jd + Solar.J2000);
    }
    w = ShouXingUtil2.calcShuo(jq[0]);
    if (w > jq[0]) {
      w -= 29.53;
    }
    for (i = 0; i < 16; i++) {
      hs.push(ShouXingUtil2.calcShuo(w + 29.5306 * i));
    }
    for (i = 0; i < 15; i++) {
      dayCounts.push(Math.floor(hs[i + 1] - hs[i]));
      months.push(i);
    }
    const prevYear = currentYear - 1;
    let leapIndex = 16;
    if (_LunarYear._LEAP_11.indexOf(currentYear) > -1) {
      leapIndex = 13;
    } else if (_LunarYear._LEAP_12.indexOf(currentYear) > -1) {
      leapIndex = 14;
    } else if (hs[13] <= jq[24]) {
      i = 1;
      while (hs[i + 1] > jq[2 * i] && i < 13) {
        i++;
      }
      leapIndex = i;
    }
    for (j = leapIndex; j < 15; j++) {
      months[j] -= 1;
    }
    const ymc = [11, 12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    let fm = -1;
    let index = -1;
    let y = prevYear;
    for (i = 0; i < 15; i++) {
      const dm = hs[i] + Solar.J2000;
      const v2 = months[i];
      let mc = ymc[v2 % 12];
      if (1724360 <= dm && dm < 1729794) {
        mc = ymc[(v2 + 1) % 12];
      } else if (1807724 <= dm && dm < 1808699) {
        mc = ymc[(v2 + 1) % 12];
      } else if (dm == 1729794 || dm == 1808699) {
        mc = 12;
      }
      if (fm == -1) {
        fm = mc;
        index = mc;
      }
      if (mc < fm) {
        y += 1;
        index = 1;
      }
      fm = mc;
      if (i == leapIndex) {
        mc = -mc;
      } else if (dm == 1729794 || dm == 1808699) {
        mc = -11;
      }
      this._months.push(new LunarMonth2(y, mc, dayCounts[i], hs[i] + Solar.J2000, index));
      index++;
    }
  }
  getYear() {
    return this._year;
  }
  getGanIndex() {
    return this._ganIndex;
  }
  getZhiIndex() {
    return this._zhiIndex;
  }
  getGan() {
    return LunarUtil2.GAN[this._ganIndex + 1];
  }
  getZhi() {
    return LunarUtil2.ZHI[this._zhiIndex + 1];
  }
  getGanZhi() {
    return this.getGan() + this.getZhi();
  }
  getJieQiJulianDays() {
    return this._jieQiJulianDays;
  }
  getDayCount() {
    let n = 0;
    for (let i = 0, j = this._months.length; i < j; i++) {
      const m = this._months[i];
      if (m.getYear() == this._year) {
        n += m.getDayCount();
      }
    }
    return n;
  }
  getMonths() {
    return this._months;
  }
  getMonthsInYear() {
    const l = [];
    for (let i = 0, j = this._months.length; i < j; i++) {
      const m = this._months[i];
      if (m.getYear() == this._year) {
        l.push(m);
      }
    }
    return l;
  }
  getMonth(lunarMonth) {
    for (let i = 0, j = this._months.length; i < j; i++) {
      const m = this._months[i];
      if (m.getYear() == this._year && m.getMonth() == lunarMonth) {
        return m;
      }
    }
    return null;
  }
  getLeapMonth() {
    for (let i = 0, j = this._months.length; i < j; i++) {
      const m = this._months[i];
      if (m.getYear() == this._year && m.isLeap()) {
        return Math.abs(m.getMonth());
      }
    }
    return 0;
  }
  toString() {
    return `${this.getYear()}`;
  }
  toFullString() {
    return `${this.getYear()}年`;
  }
  _getZaoByGan(index, name) {
    const month = this.getMonth(1);
    if (null == month) {
      return "";
    }
    let offset = index - Solar.fromJulianDay(month.getFirstJulianDay()).getLunar().getDayGanIndex();
    if (offset < 0) {
      offset += 10;
    }
    return name.replace("几", LunarUtil2.NUMBER[offset + 1]);
  }
  _getZaoByZhi(index, name) {
    const month = this.getMonth(1);
    if (null == month) {
      return "";
    }
    let offset = index - Solar.fromJulianDay(month.getFirstJulianDay()).getLunar().getDayZhiIndex();
    if (offset < 0) {
      offset += 12;
    }
    return name.replace("几", LunarUtil2.NUMBER[offset + 1]);
  }
  getTouLiang() {
    return this._getZaoByZhi(0, "几鼠偷粮");
  }
  getCaoZi() {
    return this._getZaoByZhi(0, "草子几分");
  }
  getGengTian() {
    return this._getZaoByZhi(1, "几牛耕田");
  }
  getHuaShou() {
    return this._getZaoByZhi(3, "花收几分");
  }
  getZhiShui() {
    return this._getZaoByZhi(4, "几龙治水");
  }
  getTuoGu() {
    return this._getZaoByZhi(6, "几马驮谷");
  }
  getQiangMi() {
    return this._getZaoByZhi(9, "几鸡抢米");
  }
  getKanCan() {
    return this._getZaoByZhi(9, "几姑看蚕");
  }
  getGongZhu() {
    return this._getZaoByZhi(11, "几屠共猪");
  }
  getJiaTian() {
    return this._getZaoByGan(0, "甲田几分");
  }
  getFenBing() {
    return this._getZaoByGan(2, "几人分饼");
  }
  getDeJin() {
    return this._getZaoByGan(7, "几日得金");
  }
  getRenBing() {
    return this._getZaoByGan(2, this._getZaoByZhi(2, "几人几丙"));
  }
  getRenChu() {
    return this._getZaoByGan(3, this._getZaoByZhi(2, "几人几锄"));
  }
  getYuan() {
    return _LunarYear.YUAN[Math.floor((this._year + 2696) / 60) % 3] + "元";
  }
  getYun() {
    return _LunarYear.YUN[Math.floor((this._year + 2696) / 20) % 9] + "运";
  }
  getNineStar() {
    const index = LunarUtil2.getJiaZiIndex(this.getGanZhi()) + 1;
    const yuan = Math.floor(this._year + 2696) / 60 % 3;
    let offset = (62 + yuan * 3 - index) % 9;
    if (0 == offset) {
      offset = 9;
    }
    return NineStar2.fromIndex(offset - 1);
  }
  getPositionXi() {
    return LunarUtil2.POSITION_XI[this._ganIndex + 1];
  }
  getPositionXiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionXi()];
  }
  getPositionYangGui() {
    return LunarUtil2.POSITION_YANG_GUI[this._ganIndex + 1];
  }
  getPositionYangGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYangGui()];
  }
  getPositionYinGui() {
    return LunarUtil2.POSITION_YIN_GUI[this._ganIndex + 1];
  }
  getPositionYinGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYinGui()];
  }
  getPositionFu(sect = 2) {
    return (1 == sect ? LunarUtil2.POSITION_FU : LunarUtil2.POSITION_FU_2)[this._ganIndex + 1];
  }
  getPositionFuDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getPositionFu(sect)];
  }
  getPositionCai() {
    return LunarUtil2.POSITION_CAI[this._ganIndex + 1];
  }
  getPositionCaiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionCai()];
  }
  getPositionTaiSui() {
    return LunarUtil2.POSITION_TAI_SUI_YEAR[this._zhiIndex];
  }
  getPositionTaiSuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionTaiSui()];
  }
  next(n) {
    return _LunarYear.fromYear(this._year + n);
  }
};
var LunarYear2 = _LunarYear;
LunarYear2.YUAN = ["下", "上", "中"];
LunarYear2.YUN = ["七", "八", "九", "一", "二", "三", "四", "五", "六"];
LunarYear2._LEAP_11 = [75, 94, 170, 265, 322, 398, 469, 553, 583, 610, 678, 735, 754, 773, 849, 887, 936, 1050, 1069, 1126, 1145, 1164, 1183, 1259, 1278, 1308, 1373, 1403, 1441, 1460, 1498, 1555, 1593, 1612, 1631, 1642, 2033, 2128, 2147, 2242, 2614, 2728, 2910, 3062, 3244, 3339, 3616, 3711, 3730, 3825, 4007, 4159, 4197, 4322, 4341, 4379, 4417, 4531, 4599, 4694, 4713, 4789, 4808, 4971, 5085, 5104, 5161, 5180, 5199, 5294, 5305, 5476, 5677, 5696, 5772, 5791, 5848, 5886, 6049, 6068, 6144, 6163, 6258, 6402, 6440, 6497, 6516, 6630, 6641, 6660, 6679, 6736, 6774, 6850, 6869, 6899, 6918, 6994, 7013, 7032, 7051, 7070, 7089, 7108, 7127, 7146, 7222, 7271, 7290, 7309, 7366, 7385, 7404, 7442, 7461, 7480, 7491, 7499, 7594, 7624, 7643, 7662, 7681, 7719, 7738, 7814, 7863, 7882, 7901, 7939, 7958, 7977, 7996, 8034, 8053, 8072, 8091, 8121, 8159, 8186, 8216, 8235, 8254, 8273, 8311, 8330, 8341, 8349, 8368, 8444, 8463, 8474, 8493, 8531, 8569, 8588, 8626, 8664, 8683, 8694, 8702, 8713, 8721, 8751, 8789, 8808, 8816, 8827, 8846, 8884, 8903, 8922, 8941, 8971, 9036, 9066, 9085, 9104, 9123, 9142, 9161, 9180, 9199, 9218, 9256, 9294, 9313, 9324, 9343, 9362, 9381, 9419, 9438, 9476, 9514, 9533, 9544, 9552, 9563, 9571, 9582, 9601, 9639, 9658, 9666, 9677, 9696, 9734, 9753, 9772, 9791, 9802, 9821, 9886, 9897, 9916, 9935, 9954, 9973, 9992];
LunarYear2._LEAP_12 = [37, 56, 113, 132, 151, 189, 208, 227, 246, 284, 303, 341, 360, 379, 417, 436, 458, 477, 496, 515, 534, 572, 591, 629, 648, 667, 697, 716, 792, 811, 830, 868, 906, 925, 944, 963, 982, 1001, 1020, 1039, 1058, 1088, 1153, 1202, 1221, 1240, 1297, 1335, 1392, 1411, 1422, 1430, 1517, 1525, 1536, 1574, 3358, 3472, 3806, 3988, 4751, 4941, 5066, 5123, 5275, 5343, 5438, 5457, 5495, 5533, 5552, 5715, 5810, 5829, 5905, 5924, 6421, 6535, 6793, 6812, 6888, 6907, 7002, 7184, 7260, 7279, 7374, 7556, 7746, 7757, 7776, 7833, 7852, 7871, 7966, 8015, 8110, 8129, 8148, 8224, 8243, 8338, 8406, 8425, 8482, 8501, 8520, 8558, 8596, 8607, 8615, 8645, 8740, 8778, 8835, 8865, 8930, 8960, 8979, 8998, 9017, 9055, 9074, 9093, 9112, 9150, 9188, 9237, 9275, 9332, 9351, 9370, 9408, 9427, 9446, 9457, 9465, 9495, 9560, 9590, 9628, 9647, 9685, 9715, 9742, 9780, 9810, 9818, 9829, 9848, 9867, 9905, 9924, 9943, 9962, 1e4];
LunarYear2._CACHE_YEAR = null;
var LunarTime = class _LunarTime {
  static {
    __name(this, "LunarTime");
  }
  static fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second) {
    return new _LunarTime(lunarYear, lunarMonth, lunarDay, hour, minute, second);
  }
  constructor(lunarYear, lunarMonth, lunarDay, hour, minute, second) {
    this._lunar = Lunar.fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second);
    this._zhiIndex = LunarUtil2.getTimeZhiIndex([(hour < 10 ? "0" : "") + hour, (minute < 10 ? "0" : "") + minute].join(":"));
    this._ganIndex = (this._lunar.getDayGanIndexExact() % 5 * 2 + this._zhiIndex) % 10;
  }
  getGanIndex() {
    return this._ganIndex;
  }
  getZhiIndex() {
    return this._zhiIndex;
  }
  getGan() {
    return LunarUtil2.GAN[this._ganIndex + 1];
  }
  getZhi() {
    return LunarUtil2.ZHI[this._zhiIndex + 1];
  }
  getGanZhi() {
    return this.getGan() + this.getZhi();
  }
  getShengXiao() {
    return LunarUtil2.SHENGXIAO[this._zhiIndex + 1];
  }
  getPositionXi() {
    return LunarUtil2.POSITION_XI[this._ganIndex + 1];
  }
  getPositionXiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionXi()];
  }
  getPositionYangGui() {
    return LunarUtil2.POSITION_YANG_GUI[this._ganIndex + 1];
  }
  getPositionYangGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYangGui()];
  }
  getPositionYinGui() {
    return LunarUtil2.POSITION_YIN_GUI[this._ganIndex + 1];
  }
  getPositionYinGuiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionYinGui()];
  }
  getPositionFu(sect = 2) {
    return (1 === sect ? LunarUtil2.POSITION_FU : LunarUtil2.POSITION_FU_2)[this._ganIndex + 1];
  }
  getPositionFuDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getPositionFu(sect)];
  }
  getPositionCai() {
    return LunarUtil2.POSITION_CAI[this._ganIndex + 1];
  }
  getPositionCaiDesc() {
    return LunarUtil2.POSITION_DESC[this.getPositionCai()];
  }
  getNaYin() {
    return LunarUtil2.NAYIN[this.getGanZhi()];
  }
  getTianShen() {
    return LunarUtil2.TIAN_SHEN[(this._zhiIndex + LunarUtil2.ZHI_TIAN_SHEN_OFFSET[this._lunar.getDayZhiExact()]) % 12 + 1];
  }
  getTianShenType() {
    return LunarUtil2.TIAN_SHEN_TYPE[this.getTianShen()];
  }
  getTianShenLuck() {
    return LunarUtil2.TIAN_SHEN_TYPE_LUCK[this.getTianShenType()];
  }
  getChong() {
    return LunarUtil2.CHONG[this._zhiIndex];
  }
  getSha() {
    return LunarUtil2.SHA[this.getZhi()];
  }
  getChongShengXiao() {
    const chong = this.getChong();
    for (let i = 0, j = LunarUtil2.ZHI.length; i < j; i++) {
      if (LunarUtil2.ZHI[i] === chong) {
        return LunarUtil2.SHENGXIAO[i];
      }
    }
    return "";
  }
  getChongDesc() {
    return "(" + this.getChongGan() + this.getChong() + ")" + this.getChongShengXiao();
  }
  getChongGan() {
    return LunarUtil2.CHONG_GAN[this._ganIndex];
  }
  getChongGanTie() {
    return LunarUtil2.CHONG_GAN_TIE[this._ganIndex];
  }
  getYi() {
    return LunarUtil2.getTimeYi(this._lunar.getDayInGanZhiExact(), this.getGanZhi());
  }
  getJi() {
    return LunarUtil2.getTimeJi(this._lunar.getDayInGanZhiExact(), this.getGanZhi());
  }
  getNineStar() {
    const solarYmd = this._lunar.getSolar().toYmd();
    const jieQi = this._lunar.getJieQiTable();
    let asc = false;
    if (solarYmd >= jieQi[I18n.getMessage("jq.dongZhi")].toYmd() && solarYmd < jieQi[I18n.getMessage("jq.xiaZhi")].toYmd()) {
      asc = true;
    }
    const offset = asc ? [0, 3, 6] : [8, 5, 2];
    const start = offset[this._lunar.getDayZhiIndex() % 3];
    const index = asc ? start + this._zhiIndex : start + 9 - this._zhiIndex;
    return NineStar2.fromIndex(index % 9);
  }
  getXun() {
    return LunarUtil2.getXun(this.getGanZhi());
  }
  getXunKong() {
    return LunarUtil2.getXunKong(this.getGanZhi());
  }
  getMinHm() {
    let hour = this._lunar.getHour();
    if (hour < 1) {
      return "00:00";
    } else if (hour > 22) {
      return "23:00";
    }
    if (hour % 2 === 0) {
      hour -= 1;
    }
    return (hour < 10 ? "0" : "") + hour + ":00";
  }
  getMaxHm() {
    let hour = this._lunar.getHour();
    if (hour < 1) {
      return "00:59";
    } else if (hour > 22) {
      return "23:59";
    }
    if (hour % 2 !== 0) {
      hour += 1;
    }
    return (hour < 10 ? "0" : "") + hour + ":59";
  }
  toString() {
    return this.getGanZhi();
  }
};
var _Foto = class {
  static {
    __name(this, "_Foto");
  }
  constructor(lunar) {
    this._lunar = lunar;
  }
  static fromLunar(lunar) {
    return new _Foto(lunar);
  }
  static fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second) {
    return _Foto.fromLunar(Lunar.fromYmdHms(lunarYear + _Foto.DEAD_YEAR - 1, lunarMonth, lunarDay, hour, minute, second));
  }
  static fromYmd(lunarYear, lunarMonth, lunarDay) {
    return _Foto.fromYmdHms(lunarYear, lunarMonth, lunarDay, 0, 0, 0);
  }
  getLunar() {
    return this._lunar;
  }
  getYear() {
    const sy = this._lunar.getSolar().getYear();
    let y = sy - _Foto.DEAD_YEAR;
    if (sy === this._lunar.getYear()) {
      y++;
    }
    return y;
  }
  getMonth() {
    return this._lunar.getMonth();
  }
  getDay() {
    return this._lunar.getDay();
  }
  getYearInChinese() {
    const y = this.getYear() + "";
    let s = "";
    const zero = "0".charCodeAt(0);
    for (let i = 0, j = y.length; i < j; i++) {
      s += LunarUtil2.NUMBER[y.charCodeAt(i) - zero];
    }
    return s;
  }
  getMonthInChinese() {
    return this._lunar.getMonthInChinese();
  }
  getDayInChinese() {
    return this._lunar.getDayInChinese();
  }
  getFestivals() {
    const l = FotoUtil.FESTIVAL[this.getMonth() + "-" + this.getDay()];
    return l ? l : [];
  }
  getOtherFestivals() {
    const l = [];
    const fs = FotoUtil.OTHER_FESTIVAL[this.getMonth() + "-" + this.getDay()];
    if (fs) {
      fs.forEach((f) => {
        l.push(f);
      });
    }
    return l;
  }
  isMonthZhai() {
    const m = this.getMonth();
    return 1 === m || 5 === m || 9 === m;
  }
  isDayYangGong() {
    const l = this.getFestivals();
    for (let i = 0, j = l.length; i < j; i++) {
      if ("杨公忌" === l[i].getName()) {
        return true;
      }
    }
    return false;
  }
  isDayZhaiShuoWang() {
    const d = this.getDay();
    return 1 === d || 15 === d;
  }
  isDayZhaiSix() {
    const d = this.getDay();
    if (8 === d || 14 === d || 15 === d || 23 === d || 29 === d || 30 === d) {
      return true;
    } else if (28 === d) {
      const m = LunarMonth2.fromYm(this._lunar.getYear(), this.getMonth());
      if (null != m && 30 !== m.getDayCount()) {
        return true;
      }
    }
    return false;
  }
  isDayZhaiTen() {
    const d = this.getDay();
    return 1 === d || 8 === d || 14 === d || 15 === d || 18 === d || 23 === d || 24 === d || 28 === d || 29 === d || 30 === d;
  }
  isDayZhaiGuanYin() {
    const k = this.getMonth() + "-" + this.getDay();
    for (let i = 0, j = FotoUtil.DAY_ZHAI_GUAN_YIN.length; i < j; i++) {
      if (k === FotoUtil.DAY_ZHAI_GUAN_YIN[i]) {
        return true;
      }
    }
    return false;
  }
  getXiu() {
    return FotoUtil.getXiu(this.getMonth(), this.getDay());
  }
  getXiuLuck() {
    return LunarUtil2.XIU_LUCK[this.getXiu()];
  }
  getXiuSong() {
    return LunarUtil2.XIU_SONG[this.getXiu()];
  }
  getZheng() {
    return LunarUtil2.ZHENG[this.getXiu()];
  }
  getAnimal() {
    return LunarUtil2.ANIMAL[this.getXiu()];
  }
  getGong() {
    return LunarUtil2.GONG[this.getXiu()];
  }
  getShou() {
    return LunarUtil2.SHOU[this.getGong()];
  }
  toString() {
    return this.getYearInChinese() + "年" + this.getMonthInChinese() + "月" + this.getDayInChinese();
  }
  toFullString() {
    let s = this.toString();
    const festivals = this.getFestivals();
    for (let i = 0, j = festivals.length; i < j; i++) {
      s += " (" + festivals[i] + ")";
    }
    return s;
  }
};
var Foto = _Foto;
Foto.DEAD_YEAR = -543;
var _Tao = class {
  static {
    __name(this, "_Tao");
  }
  constructor(lunar) {
    this._lunar = lunar;
  }
  static fromLunar(lunar) {
    return new _Tao(lunar);
  }
  static fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second) {
    return _Tao.fromLunar(Lunar.fromYmdHms(lunarYear + _Tao.BIRTH_YEAR, lunarMonth, lunarDay, hour, minute, second));
  }
  static fromYmd(lunarYear, lunarMonth, lunarDay) {
    return _Tao.fromYmdHms(lunarYear, lunarMonth, lunarDay, 0, 0, 0);
  }
  getLunar() {
    return this._lunar;
  }
  getYear() {
    return this._lunar.getYear() - _Tao.BIRTH_YEAR;
  }
  getMonth() {
    return this._lunar.getMonth();
  }
  getDay() {
    return this._lunar.getDay();
  }
  getYearInChinese() {
    const y = this.getYear() + "";
    let s = "";
    const zero = "0".charCodeAt(0);
    for (let i = 0, j = y.length; i < j; i++) {
      s += LunarUtil2.NUMBER[y.charCodeAt(i) - zero];
    }
    return s;
  }
  getMonthInChinese() {
    return this._lunar.getMonthInChinese();
  }
  getDayInChinese() {
    return this._lunar.getDayInChinese();
  }
  getFestivals() {
    const l = [];
    const fs = TaoUtil.FESTIVAL[this.getMonth() + "-" + this.getDay()];
    if (fs) {
      fs.forEach((f2) => {
        l.push(f2);
      });
    }
    const jq = this._lunar.getJieQi();
    if (I18n.getMessage("jq.dongZhi") === jq) {
      l.push(new TaoFestival("元始天尊圣诞"));
    } else if (I18n.getMessage("jq.xiaZhi") === jq) {
      l.push(new TaoFestival("灵宝天尊圣诞"));
    }
    let f = TaoUtil.BA_JIE[jq];
    if (f) {
      l.push(new TaoFestival(f));
    }
    f = TaoUtil.BA_HUI[this._lunar.getDayInGanZhi()];
    if (f) {
      l.push(new TaoFestival(f));
    }
    return l;
  }
  _isDayIn(days) {
    const md = this.getMonth() + "-" + this.getDay();
    for (let i = 0, j = days.length; i < j; i++) {
      if (md === days[i]) {
        return true;
      }
    }
    return false;
  }
  isDaySanHui() {
    return this._isDayIn(TaoUtil.SAN_HUI);
  }
  isDaySanYuan() {
    return this._isDayIn(TaoUtil.SAN_YUAN);
  }
  isDayBaJie() {
    return !!TaoUtil.BA_JIE[this._lunar.getJieQi()];
  }
  isDayWuLa() {
    return this._isDayIn(TaoUtil.WU_LA);
  }
  isDayBaHui() {
    return !!TaoUtil.BA_HUI[this._lunar.getDayInGanZhi()];
  }
  isDayMingWu() {
    return I18n.getMessage("tg.wu") === this._lunar.getDayGan();
  }
  isDayAnWu() {
    return this._lunar.getDayZhi() === TaoUtil.AN_WU[Math.abs(this.getMonth()) - 1];
  }
  isDayWu() {
    return this.isDayMingWu() || this.isDayAnWu();
  }
  isDayTianShe() {
    let ret = false;
    const mz = this._lunar.getMonthZhi();
    const dgz = this._lunar.getDayInGanZhi();
    if ([I18n.getMessage("dz.yin"), I18n.getMessage("dz.mao"), I18n.getMessage("dz.chen")].join(",").indexOf(mz) > -1) {
      if (I18n.getMessage("jz.wuYin") === dgz) {
        ret = true;
      }
    } else if ([I18n.getMessage("dz.si"), I18n.getMessage("dz.wu"), I18n.getMessage("dz.wei")].join(",").indexOf(mz) > -1) {
      if (I18n.getMessage("jz.jiaWu") === dgz) {
        ret = true;
      }
    } else if ([I18n.getMessage("dz.shen"), I18n.getMessage("dz.you"), I18n.getMessage("dz.xu")].join(",").indexOf(mz) > -1) {
      if (I18n.getMessage("jz.wuShen") === dgz) {
        ret = true;
      }
    } else if ([I18n.getMessage("dz.hai"), I18n.getMessage("dz.zi"), I18n.getMessage("dz.chou")].join(",").indexOf(mz) > -1) {
      if (I18n.getMessage("jz.jiaZi") === dgz) {
        ret = true;
      }
    }
    return ret;
  }
  toString() {
    return this.getYearInChinese() + "年" + this.getMonthInChinese() + "月" + this.getDayInChinese();
  }
  toFullString() {
    return "道歷" + this.getYearInChinese() + "年，天運" + this._lunar.getYearInGanZhi() + "年，" + this._lunar.getMonthInGanZhi() + "月，" + this._lunar.getDayInGanZhi() + "日。" + this.getMonthInChinese() + "月" + this.getDayInChinese() + "日，" + this._lunar.getTimeZhi() + "時。";
  }
};
var Tao = _Tao;
Tao.BIRTH_YEAR = -2697;
var Lunar = class _Lunar {
  static {
    __name(this, "Lunar");
  }
  static fromYmd(lunarYear, lunarMonth, lunarDay) {
    return _Lunar.fromYmdHms(lunarYear, lunarMonth, lunarDay, 0, 0, 0);
  }
  static fromYmdHms(lunarYear, lunarMonth, lunarDay, hour, minute, second) {
    let y = LunarYear2.fromYear(lunarYear);
    const m = y.getMonth(lunarMonth);
    if (null == m) {
      throw new Error(`wrong lunar year ${lunarYear} month ${lunarMonth}`);
    }
    if (lunarDay < 1) {
      throw new Error("lunar day must bigger than 0");
    }
    const days = m.getDayCount();
    if (lunarDay > days) {
      throw new Error(`only ${days} days in lunar year ${lunarYear} month ${lunarMonth}`);
    }
    const noon = Solar.fromJulianDay(m.getFirstJulianDay() + lunarDay - 1);
    const solar = Solar.fromYmdHms(noon.getYear(), noon.getMonth(), noon.getDay(), hour, minute, second);
    if (noon.getYear() !== lunarYear) {
      y = LunarYear2.fromYear(noon.getYear());
    }
    return new _Lunar(lunarYear, lunarMonth, lunarDay, hour, minute, second, solar, y);
  }
  static fromSolar(solar) {
    let lunarYear = 0;
    let lunarMonth = 0;
    let lunarDay = 0;
    const ly = LunarYear2.fromYear(solar.getYear());
    const lms = ly.getMonths();
    for (let i = 0, j = lms.length; i < j; i++) {
      const m = lms[i];
      const days = solar.subtract(Solar.fromJulianDay(m.getFirstJulianDay()));
      if (days < m.getDayCount()) {
        lunarYear = m.getYear();
        lunarMonth = m.getMonth();
        lunarDay = days + 1;
        break;
      }
    }
    return new _Lunar(lunarYear, lunarMonth, lunarDay, solar.getHour(), solar.getMinute(), solar.getSecond(), solar, ly);
  }
  static fromDate(date) {
    return _Lunar.fromSolar(Solar.fromDate(date));
  }
  static _computeJieQi(o, ly) {
    const julianDays = ly.getJieQiJulianDays();
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i++) {
      const key = LunarUtil2.JIE_QI_IN_USE[i];
      o.jieQiList.push(key);
      o.jieQi[key] = Solar.fromJulianDay(julianDays[i]);
    }
  }
  static _computeYear(o, solar, year) {
    const offset = year - 4;
    let yearGanIndex = offset % 10;
    let yearZhiIndex = offset % 12;
    if (yearGanIndex < 0) {
      yearGanIndex += 10;
    }
    if (yearZhiIndex < 0) {
      yearZhiIndex += 12;
    }
    let g = yearGanIndex;
    let z = yearZhiIndex;
    let gExact = yearGanIndex;
    let zExact = yearZhiIndex;
    const solarYear = solar.getYear();
    const solarYmd = solar.toYmd();
    const solarYmdHms = solar.toYmdHms();
    let liChun = o.jieQi[I18n.getMessage("jq.liChun")];
    if (liChun.getYear() != solarYear) {
      liChun = o.jieQi["LI_CHUN"];
    }
    const liChunYmd = liChun.toYmd();
    const liChunYmdHms = liChun.toYmdHms();
    if (year === solarYear) {
      if (solarYmd < liChunYmd) {
        g--;
        z--;
      }
      if (solarYmdHms < liChunYmdHms) {
        gExact--;
        zExact--;
      }
    } else if (year < solarYear) {
      if (solarYmd >= liChunYmd) {
        g++;
        z++;
      }
      if (solarYmdHms >= liChunYmdHms) {
        gExact++;
        zExact++;
      }
    }
    o.yearGanIndex = yearGanIndex;
    o.yearZhiIndex = yearZhiIndex;
    o.yearGanIndexByLiChun = (g < 0 ? g + 10 : g) % 10;
    o.yearZhiIndexByLiChun = (z < 0 ? z + 12 : z) % 12;
    o.yearGanIndexExact = (gExact < 0 ? gExact + 10 : gExact) % 10;
    o.yearZhiIndexExact = (zExact < 0 ? zExact + 12 : zExact) % 12;
  }
  static _computeMonth(o, solar) {
    let start = null;
    let end = null;
    const ymd = solar.toYmd();
    const time = solar.toYmdHms();
    const size = LunarUtil2.JIE_QI_IN_USE.length;
    let index = -3;
    for (let i = 0; i < size; i += 2) {
      end = o.jieQi[LunarUtil2.JIE_QI_IN_USE[i]];
      const symd = null == start ? ymd : start.toYmd();
      if (ymd >= symd && ymd < end.toYmd()) {
        break;
      }
      start = end;
      index++;
    }
    let offset = ((o.yearGanIndexByLiChun + (index < 0 ? 1 : 0)) % 5 + 1) * 2 % 10;
    o.monthGanIndex = ((index < 0 ? index + 10 : index) + offset) % 10;
    o.monthZhiIndex = ((index < 0 ? index + 12 : index) + LunarUtil2.BASE_MONTH_ZHI_INDEX) % 12;
    start = null;
    index = -3;
    for (let i = 0; i < size; i += 2) {
      end = o.jieQi[LunarUtil2.JIE_QI_IN_USE[i]];
      const stime = null == start ? time : start.toYmdHms();
      if (time >= stime && time < end.toYmdHms()) {
        break;
      }
      start = end;
      index++;
    }
    offset = ((o.yearGanIndexExact + (index < 0 ? 1 : 0)) % 5 + 1) * 2 % 10;
    o.monthGanIndexExact = ((index < 0 ? index + 10 : index) + offset) % 10;
    o.monthZhiIndexExact = ((index < 0 ? index + 12 : index) + LunarUtil2.BASE_MONTH_ZHI_INDEX) % 12;
  }
  static _computeDay(o, solar, hour, minute) {
    const noon = Solar.fromYmdHms(solar.getYear(), solar.getMonth(), solar.getDay(), 12, 0, 0);
    const offset = Math.floor(noon.getJulianDay()) - 11;
    const dayGanIndex = offset % 10;
    const dayZhiIndex = offset % 12;
    o.dayGanIndex = dayGanIndex;
    o.dayZhiIndex = dayZhiIndex;
    let dayGanExact = dayGanIndex;
    let dayZhiExact = dayZhiIndex;
    o.dayGanIndexExact2 = dayGanExact;
    o.dayZhiIndexExact2 = dayZhiExact;
    const hm = (hour < 10 ? "0" : "") + hour + ":" + (minute < 10 ? "0" : "") + minute;
    if (hm >= "23:00" && hm <= "23:59") {
      dayGanExact++;
      if (dayGanExact >= 10) {
        dayGanExact -= 10;
      }
      dayZhiExact++;
      if (dayZhiExact >= 12) {
        dayZhiExact -= 12;
      }
    }
    o.dayGanIndexExact = dayGanExact;
    o.dayZhiIndexExact = dayZhiExact;
  }
  static _computeTime(o, hour, minute) {
    const timeZhiIndex = LunarUtil2.getTimeZhiIndex((hour < 10 ? "0" : "") + hour + ":" + (minute < 10 ? "0" : "") + minute);
    o.timeZhiIndex = timeZhiIndex;
    o.timeGanIndex = (o.dayGanIndexExact % 5 * 2 + timeZhiIndex) % 10;
  }
  static _computeWeek(o, solar) {
    o.weekIndex = solar.getWeek();
  }
  static _compute(year, hour, minute, solar, ly) {
    const o = {
      timeGanIndex: 0,
      timeZhiIndex: 0,
      dayGanIndex: 0,
      dayZhiIndex: 0,
      dayGanIndexExact: 0,
      dayZhiIndexExact: 0,
      dayGanIndexExact2: 0,
      dayZhiIndexExact2: 0,
      monthGanIndex: 0,
      monthZhiIndex: 0,
      monthGanIndexExact: 0,
      monthZhiIndexExact: 0,
      yearGanIndex: 0,
      yearZhiIndex: 0,
      yearGanIndexByLiChun: 0,
      yearZhiIndexByLiChun: 0,
      yearGanIndexExact: 0,
      yearZhiIndexExact: 0,
      weekIndex: 0,
      jieQi: {},
      jieQiList: []
    };
    _Lunar._computeJieQi(o, ly);
    _Lunar._computeYear(o, solar, year);
    _Lunar._computeMonth(o, solar);
    _Lunar._computeDay(o, solar, hour, minute);
    _Lunar._computeTime(o, hour, minute);
    _Lunar._computeWeek(o, solar);
    return o;
  }
  constructor(year, month, day, hour, minute, second, solar, ly) {
    const info = _Lunar._compute(year, hour, minute, solar, ly);
    this._year = year;
    this._month = month;
    this._day = day;
    this._hour = hour;
    this._minute = minute;
    this._second = second;
    this._timeGanIndex = info.timeGanIndex;
    this._timeZhiIndex = info.timeZhiIndex;
    this._dayGanIndex = info.dayGanIndex;
    this._dayZhiIndex = info.dayZhiIndex;
    this._dayGanIndexExact = info.dayGanIndexExact;
    this._dayZhiIndexExact = info.dayZhiIndexExact;
    this._dayGanIndexExact2 = info.dayGanIndexExact2;
    this._dayZhiIndexExact2 = info.dayZhiIndexExact2;
    this._monthGanIndex = info.monthGanIndex;
    this._monthZhiIndex = info.monthZhiIndex;
    this._monthGanIndexExact = info.monthGanIndexExact;
    this._monthZhiIndexExact = info.monthZhiIndexExact;
    this._yearGanIndex = info.yearGanIndex;
    this._yearZhiIndex = info.yearZhiIndex;
    this._yearGanIndexByLiChun = info.yearGanIndexByLiChun;
    this._yearZhiIndexByLiChun = info.yearZhiIndexByLiChun;
    this._yearGanIndexExact = info.yearGanIndexExact;
    this._yearZhiIndexExact = info.yearZhiIndexExact;
    this._weekIndex = info.weekIndex;
    this._jieQi = info.jieQi;
    this._jieQiList = info.jieQiList;
    this._solar = solar;
    this._eightChar = new EightChar2(this);
    this._lang = I18n.getLanguage();
  }
  getYear() {
    return this._year;
  }
  getMonth() {
    return this._month;
  }
  getDay() {
    return this._day;
  }
  getHour() {
    return this._hour;
  }
  getMinute() {
    return this._minute;
  }
  getSecond() {
    return this._second;
  }
  getTimeGanIndex() {
    return this._timeGanIndex;
  }
  getTimeZhiIndex() {
    return this._timeZhiIndex;
  }
  getDayGanIndex() {
    return this._dayGanIndex;
  }
  getDayZhiIndex() {
    return this._dayZhiIndex;
  }
  getMonthGanIndex() {
    return this._monthGanIndex;
  }
  getMonthZhiIndex() {
    return this._monthZhiIndex;
  }
  getYearGanIndex() {
    return this._yearGanIndex;
  }
  getYearZhiIndex() {
    return this._yearZhiIndex;
  }
  getYearGanIndexByLiChun() {
    return this._yearGanIndexByLiChun;
  }
  getYearZhiIndexByLiChun() {
    return this._yearZhiIndexByLiChun;
  }
  getDayGanIndexExact() {
    return this._dayGanIndexExact;
  }
  getDayZhiIndexExact() {
    return this._dayZhiIndexExact;
  }
  getDayGanIndexExact2() {
    return this._dayGanIndexExact2;
  }
  getDayZhiIndexExact2() {
    return this._dayZhiIndexExact2;
  }
  getMonthGanIndexExact() {
    return this._monthGanIndexExact;
  }
  getMonthZhiIndexExact() {
    return this._monthZhiIndexExact;
  }
  getYearGanIndexExact() {
    return this._yearGanIndexExact;
  }
  getYearZhiIndexExact() {
    return this._yearZhiIndexExact;
  }
  getGan() {
    return this.getYearGan();
  }
  getZhi() {
    return this.getYearZhi();
  }
  getYearGan() {
    return LunarUtil2.GAN[this._yearGanIndex + 1];
  }
  getYearGanByLiChun() {
    return LunarUtil2.GAN[this._yearGanIndexByLiChun + 1];
  }
  getYearGanExact() {
    return LunarUtil2.GAN[this._yearGanIndexExact + 1];
  }
  getYearZhi() {
    return LunarUtil2.ZHI[this._yearZhiIndex + 1];
  }
  getYearZhiByLiChun() {
    return LunarUtil2.ZHI[this._yearZhiIndexByLiChun + 1];
  }
  getYearZhiExact() {
    return LunarUtil2.ZHI[this._yearZhiIndexExact + 1];
  }
  getYearInGanZhi() {
    return this.getYearGan() + this.getYearZhi();
  }
  getYearInGanZhiByLiChun() {
    return this.getYearGanByLiChun() + this.getYearZhiByLiChun();
  }
  getYearInGanZhiExact() {
    return this.getYearGanExact() + this.getYearZhiExact();
  }
  getMonthGan() {
    return LunarUtil2.GAN[this._monthGanIndex + 1];
  }
  getMonthGanExact() {
    return LunarUtil2.GAN[this._monthGanIndexExact + 1];
  }
  getMonthZhi() {
    return LunarUtil2.ZHI[this._monthZhiIndex + 1];
  }
  getMonthZhiExact() {
    return LunarUtil2.ZHI[this._monthZhiIndexExact + 1];
  }
  getMonthInGanZhi() {
    return this.getMonthGan() + this.getMonthZhi();
  }
  getMonthInGanZhiExact() {
    return this.getMonthGanExact() + this.getMonthZhiExact();
  }
  getDayGan() {
    return LunarUtil2.GAN[this._dayGanIndex + 1];
  }
  getDayGanExact() {
    return LunarUtil2.GAN[this._dayGanIndexExact + 1];
  }
  getDayGanExact2() {
    return LunarUtil2.GAN[this._dayGanIndexExact2 + 1];
  }
  getDayZhi() {
    return LunarUtil2.ZHI[this._dayZhiIndex + 1];
  }
  getDayZhiExact() {
    return LunarUtil2.ZHI[this._dayZhiIndexExact + 1];
  }
  getDayZhiExact2() {
    return LunarUtil2.ZHI[this._dayZhiIndexExact2 + 1];
  }
  getDayInGanZhi() {
    return this.getDayGan() + this.getDayZhi();
  }
  getDayInGanZhiExact() {
    return this.getDayGanExact() + this.getDayZhiExact();
  }
  getDayInGanZhiExact2() {
    return this.getDayGanExact2() + this.getDayZhiExact2();
  }
  getTimeGan() {
    return LunarUtil2.GAN[this._timeGanIndex + 1];
  }
  getTimeZhi() {
    return LunarUtil2.ZHI[this._timeZhiIndex + 1];
  }
  getTimeInGanZhi() {
    return this.getTimeGan() + this.getTimeZhi();
  }
  getShengxiao() {
    return this.getYearShengXiao();
  }
  getYearShengXiao() {
    return LunarUtil2.SHENGXIAO[this._yearZhiIndex + 1];
  }
  getYearShengXiaoByLiChun() {
    return LunarUtil2.SHENGXIAO[this._yearZhiIndexByLiChun + 1];
  }
  getYearShengXiaoExact() {
    return LunarUtil2.SHENGXIAO[this._yearZhiIndexExact + 1];
  }
  getMonthShengXiao() {
    return LunarUtil2.SHENGXIAO[this._monthZhiIndex + 1];
  }
  getMonthShengXiaoExact() {
    return LunarUtil2.SHENGXIAO[this._monthZhiIndexExact + 1];
  }
  getDayShengXiao() {
    return LunarUtil2.SHENGXIAO[this._dayZhiIndex + 1];
  }
  getTimeShengXiao() {
    return LunarUtil2.SHENGXIAO[this._timeZhiIndex + 1];
  }
  getYearInChinese() {
    const y = this._year + "";
    let s = "";
    const zero = "0".charCodeAt(0);
    for (let i = 0, j = y.length; i < j; i++) {
      const n = y.charCodeAt(i);
      s += LunarUtil2.NUMBER[n - zero];
    }
    return s;
  }
  getMonthInChinese() {
    return (this._month < 0 ? "闰" : "") + LunarUtil2.MONTH[Math.abs(this._month)];
  }
  getDayInChinese() {
    return LunarUtil2.DAY[this._day];
  }
  getPengZuGan() {
    return LunarUtil2.PENGZU_GAN[this._dayGanIndex + 1];
  }
  getPengZuZhi() {
    return LunarUtil2.PENGZU_ZHI[this._dayZhiIndex + 1];
  }
  getPositionXi() {
    return this.getDayPositionXi();
  }
  getPositionXiDesc() {
    return this.getDayPositionXiDesc();
  }
  getPositionYangGui() {
    return this.getDayPositionYangGui();
  }
  getPositionYangGuiDesc() {
    return this.getDayPositionYangGuiDesc();
  }
  getPositionYinGui() {
    return this.getDayPositionYinGui();
  }
  getPositionYinGuiDesc() {
    return this.getDayPositionYinGuiDesc();
  }
  getPositionFu() {
    return this.getDayPositionFu();
  }
  getPositionFuDesc() {
    return this.getDayPositionFuDesc();
  }
  getPositionCai() {
    return this.getDayPositionCai();
  }
  getPositionCaiDesc() {
    return this.getDayPositionCaiDesc();
  }
  getDayPositionXi() {
    return LunarUtil2.POSITION_XI[this._dayGanIndex + 1];
  }
  getDayPositionXiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getDayPositionXi()];
    return v ? v : "";
  }
  getDayPositionYangGui() {
    return LunarUtil2.POSITION_YANG_GUI[this._dayGanIndex + 1];
  }
  getDayPositionYangGuiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getDayPositionYangGui()];
    return v ? v : "";
  }
  getDayPositionYinGui() {
    return LunarUtil2.POSITION_YIN_GUI[this._dayGanIndex + 1];
  }
  getDayPositionYinGuiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getDayPositionYinGui()];
    return v ? v : "";
  }
  getDayPositionFu(sect = 2) {
    return (1 === sect ? LunarUtil2.POSITION_FU : LunarUtil2.POSITION_FU_2)[this._dayGanIndex + 1];
  }
  getDayPositionFuDesc(sect = 2) {
    const v = LunarUtil2.POSITION_DESC[this.getDayPositionFu(sect)];
    return v ? v : "";
  }
  getDayPositionCai() {
    return LunarUtil2.POSITION_CAI[this._dayGanIndex + 1];
  }
  getDayPositionCaiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getDayPositionCai()];
    return v ? v : "";
  }
  getTimePositionXi() {
    return LunarUtil2.POSITION_XI[this._timeGanIndex + 1];
  }
  getTimePositionXiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getTimePositionXi()];
    return v ? v : "";
  }
  getTimePositionYangGui() {
    return LunarUtil2.POSITION_YANG_GUI[this._timeGanIndex + 1];
  }
  getTimePositionYangGuiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getTimePositionYangGui()];
    return v ? v : "";
  }
  getTimePositionYinGui() {
    return LunarUtil2.POSITION_YIN_GUI[this._timeGanIndex + 1];
  }
  getTimePositionYinGuiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getTimePositionYinGui()];
    return v ? v : "";
  }
  getTimePositionFu(sect = 2) {
    return (1 === sect ? LunarUtil2.POSITION_FU : LunarUtil2.POSITION_FU_2)[this._timeGanIndex + 1];
  }
  getTimePositionFuDesc(sect = 2) {
    const v = LunarUtil2.POSITION_DESC[this.getTimePositionFu(sect)];
    return v ? v : "";
  }
  getTimePositionCai() {
    return LunarUtil2.POSITION_CAI[this._timeGanIndex + 1];
  }
  getTimePositionCaiDesc() {
    const v = LunarUtil2.POSITION_DESC[this.getTimePositionCai()];
    return v ? v : "";
  }
  getYearPositionTaiSui(sect = 2) {
    let yearZhiIndex = this._yearZhiIndexByLiChun;
    switch (sect) {
      case 1:
        yearZhiIndex = this._yearZhiIndex;
        break;
      case 3:
        yearZhiIndex = this._yearZhiIndexExact;
        break;
    }
    return LunarUtil2.POSITION_TAI_SUI_YEAR[yearZhiIndex];
  }
  getYearPositionTaiSuiDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getYearPositionTaiSui(sect)];
  }
  getMonthPositionTaiSui(sect = 2) {
    let monthZhiIndex = this._monthZhiIndex;
    let monthGanIndex = this._monthGanIndex;
    if (3 === sect) {
      monthZhiIndex = this._monthZhiIndexExact;
      monthGanIndex = this._monthGanIndexExact;
    }
    let m = monthZhiIndex - LunarUtil2.BASE_MONTH_ZHI_INDEX;
    if (m < 0) {
      m += 12;
    }
    return [I18n.getMessage("bg.gen"), LunarUtil2.POSITION_GAN[monthGanIndex], I18n.getMessage("bg.kun"), I18n.getMessage("bg.xun")][m % 4];
  }
  getMonthPositionTaiSuiDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getMonthPositionTaiSui(sect)];
  }
  getDayPositionTaiSui(sect = 2) {
    let dayInGanZhi = this.getDayInGanZhiExact2();
    let yearZhiIndex = this._yearZhiIndexByLiChun;
    switch (sect) {
      case 1:
        dayInGanZhi = this.getDayInGanZhi();
        yearZhiIndex = this._yearZhiIndex;
        break;
      case 3:
        dayInGanZhi = this.getDayInGanZhi();
        yearZhiIndex = this._yearZhiIndexExact;
        break;
    }
    if ([I18n.getMessage("jz.jiaZi"), I18n.getMessage("jz.yiChou"), I18n.getMessage("jz.bingYin"), I18n.getMessage("jz.dingMao"), I18n.getMessage("jz.wuChen"), I18n.getMessage("jz.jiSi")].join(",").indexOf(dayInGanZhi) > -1) {
      return I18n.getMessage("bg.zhen");
    } else if ([I18n.getMessage("jz.bingZi"), I18n.getMessage("jz.dingChou"), I18n.getMessage("jz.wuYin"), I18n.getMessage("jz.jiMao"), I18n.getMessage("jz.gengChen"), I18n.getMessage("jz.xinSi")].join(",").indexOf(dayInGanZhi) > -1) {
      return I18n.getMessage("bg.li");
    } else if ([I18n.getMessage("jz.wuZi"), I18n.getMessage("jz.jiChou"), I18n.getMessage("jz.gengYin"), I18n.getMessage("jz.xinMao"), I18n.getMessage("jz.renChen"), I18n.getMessage("jz.guiSi")].join(",").indexOf(dayInGanZhi) > -1) {
      return I18n.getMessage("ps.center");
    } else if ([I18n.getMessage("jz.gengZi"), I18n.getMessage("jz.xinChou"), I18n.getMessage("jz.renYin"), I18n.getMessage("jz.guiMao"), I18n.getMessage("jz.jiaChen"), I18n.getMessage("jz.yiSi")].join(",").indexOf(dayInGanZhi) > -1) {
      return I18n.getMessage("bg.dui");
    } else if ([I18n.getMessage("jz.renZi"), I18n.getMessage("jz.guiChou"), I18n.getMessage("jz.jiaYin"), I18n.getMessage("jz.yiMao"), I18n.getMessage("jz.bingChen"), I18n.getMessage("jz.dingSi")].join(",").indexOf(dayInGanZhi) > -1) {
      return I18n.getMessage("bg.kan");
    }
    return LunarUtil2.POSITION_TAI_SUI_YEAR[yearZhiIndex];
  }
  getDayPositionTaiSuiDesc(sect = 2) {
    return LunarUtil2.POSITION_DESC[this.getDayPositionTaiSui(sect)];
  }
  getChong() {
    return this.getDayChong();
  }
  getChongGan() {
    return this.getDayChongGan();
  }
  getChongGanTie() {
    return this.getDayChongGanTie();
  }
  getChongShengXiao() {
    return this.getDayChongShengXiao();
  }
  getChongDesc() {
    return this.getDayChongDesc();
  }
  getSha() {
    return this.getDaySha();
  }
  getDayChong() {
    return LunarUtil2.CHONG[this._dayZhiIndex];
  }
  getDayChongGan() {
    return LunarUtil2.CHONG_GAN[this._dayGanIndex];
  }
  getDayChongGanTie() {
    return LunarUtil2.CHONG_GAN_TIE[this._dayGanIndex];
  }
  getDayChongShengXiao() {
    const chong = this.getChong();
    for (let i = 0, j = LunarUtil2.ZHI.length; i < j; i++) {
      if (LunarUtil2.ZHI[i] === chong) {
        return LunarUtil2.SHENGXIAO[i];
      }
    }
    return "";
  }
  getDayChongDesc() {
    return "(" + this.getDayChongGan() + this.getDayChong() + ")" + this.getDayChongShengXiao();
  }
  getDaySha() {
    const v = LunarUtil2.SHA[this.getDayZhi()];
    return v ? v : "";
  }
  getTimeChong() {
    return LunarUtil2.CHONG[this._timeZhiIndex];
  }
  getTimeChongGan() {
    return LunarUtil2.CHONG_GAN[this._timeGanIndex];
  }
  getTimeChongGanTie() {
    return LunarUtil2.CHONG_GAN_TIE[this._timeGanIndex];
  }
  getTimeChongShengXiao() {
    const chong = this.getTimeChong();
    for (let i = 0, j = LunarUtil2.ZHI.length; i < j; i++) {
      if (LunarUtil2.ZHI[i] === chong) {
        return LunarUtil2.SHENGXIAO[i];
      }
    }
    return "";
  }
  getTimeChongDesc() {
    return "(" + this.getTimeChongGan() + this.getTimeChong() + ")" + this.getTimeChongShengXiao();
  }
  getTimeSha() {
    const v = LunarUtil2.SHA[this.getTimeZhi()];
    return v ? v : "";
  }
  getYearNaYin() {
    const v = LunarUtil2.NAYIN[this.getYearInGanZhi()];
    return v ? v : "";
  }
  getMonthNaYin() {
    const v = LunarUtil2.NAYIN[this.getMonthInGanZhi()];
    return v ? v : "";
  }
  getDayNaYin() {
    const v = LunarUtil2.NAYIN[this.getDayInGanZhi()];
    return v ? v : "";
  }
  getTimeNaYin() {
    const v = LunarUtil2.NAYIN[this.getTimeInGanZhi()];
    return v ? v : "";
  }
  getSeason() {
    return LunarUtil2.SEASON[Math.abs(this._month)];
  }
  static _convertJieQi(name) {
    let jq = name;
    if ("DONG_ZHI" === jq) {
      jq = I18n.getMessage("jq.dongZhi");
    } else if ("DA_HAN" === jq) {
      jq = I18n.getMessage("jq.daHan");
    } else if ("XIAO_HAN" === jq) {
      jq = I18n.getMessage("jq.xiaoHan");
    } else if ("LI_CHUN" === jq) {
      jq = I18n.getMessage("jq.liChun");
    } else if ("DA_XUE" === jq) {
      jq = I18n.getMessage("jq.daXue");
    } else if ("YU_SHUI" === jq) {
      jq = I18n.getMessage("jq.yuShui");
    } else if ("JING_ZHE" === jq) {
      jq = I18n.getMessage("jq.jingZhe");
    }
    return jq;
  }
  checkLang() {
    const lang = I18n.getLanguage();
    if (this._lang != lang) {
      for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i++) {
        const newKey = LunarUtil2.JIE_QI_IN_USE[i];
        const oldKey = this._jieQiList[i];
        const value = this._jieQi[oldKey];
        this._jieQiList[i] = newKey;
        this._jieQi[newKey] = value;
      }
      this._lang = lang;
    }
  }
  getJie() {
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i += 2) {
      const key = LunarUtil2.JIE_QI_IN_USE[i];
      const d = this.getJieQiSolar(key);
      if (d && d.getYear() === this._solar.getYear() && d.getMonth() === this._solar.getMonth() && d.getDay() === this._solar.getDay()) {
        return _Lunar._convertJieQi(key);
      }
    }
    return "";
  }
  getQi() {
    for (let i = 1, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i += 2) {
      const key = LunarUtil2.JIE_QI_IN_USE[i];
      const d = this.getJieQiSolar(key);
      if (d && d.getYear() === this._solar.getYear() && d.getMonth() === this._solar.getMonth() && d.getDay() === this._solar.getDay()) {
        return _Lunar._convertJieQi(key);
      }
    }
    return "";
  }
  getJieQi() {
    let name = "";
    const keys = Object.keys(this._jieQi);
    for (let i = 0, j = keys.length; i < j; i++) {
      const k = keys[i];
      const d = this._jieQi[k];
      if (d.getYear() == this._solar.getYear() && d.getMonth() == this._solar.getMonth() && d.getDay() == this._solar.getDay()) {
        name = k;
        break;
      }
    }
    return _Lunar._convertJieQi(name);
  }
  getWeek() {
    return this._weekIndex;
  }
  getWeekInChinese() {
    return SolarUtil.WEEK[this.getWeek()];
  }
  getXiu() {
    const v = LunarUtil2.XIU[this.getDayZhi() + this.getWeek()];
    return v ? v : "";
  }
  getXiuLuck() {
    const v = LunarUtil2.XIU_LUCK[this.getXiu()];
    return v ? v : "";
  }
  getXiuSong() {
    const v = LunarUtil2.XIU_SONG[this.getXiu()];
    return v ? v : "";
  }
  getZheng() {
    const v = LunarUtil2.ZHENG[this.getXiu()];
    return v ? v : "";
  }
  getAnimal() {
    const v = LunarUtil2.ANIMAL[this.getXiu()];
    return v ? v : "";
  }
  getGong() {
    const v = LunarUtil2.GONG[this.getXiu()];
    return v ? v : "";
  }
  getShou() {
    const v = LunarUtil2.SHOU[this.getGong()];
    return v ? v : "";
  }
  getFestivals() {
    const l = [];
    const f = LunarUtil2.FESTIVAL[this._month + "-" + this._day];
    if (f) {
      l.push(f);
    }
    if (Math.abs(this._month) == 12 && this._day >= 29 && this._year != this.next(1).getYear()) {
      l.push(I18n.getMessage("jr.chuXi"));
    }
    return l;
  }
  getOtherFestivals() {
    const l = [];
    const fs = LunarUtil2.OTHER_FESTIVAL[this._month + "-" + this._day];
    if (fs) {
      fs.forEach((f) => {
        l.push(f);
      });
    }
    let jq = this.getJieQiSolar(I18n.getMessage("jq.qingMing"));
    const solarYmd = this._solar.toYmd();
    if (solarYmd === jq.next(-1).toYmd()) {
      l.push("寒食节");
    }
    jq = this.getJieQiSolar(I18n.getMessage("jq.liChun"));
    let offset = 4 - jq.getLunar().getDayGanIndex();
    if (offset < 0) {
      offset += 10;
    }
    if (solarYmd === jq.next(offset + 40).toYmd()) {
      l.push("春社");
    }
    jq = this.getJieQiSolar(I18n.getMessage("jq.liQiu"));
    offset = 4 - jq.getLunar().getDayGanIndex();
    if (offset < 0) {
      offset += 10;
    }
    if (solarYmd === jq.next(offset + 40).toYmd()) {
      l.push("秋社");
    }
    return l;
  }
  getBaZi() {
    const bz = this.getEightChar();
    const l = [];
    l.push(bz.getYear());
    l.push(bz.getMonth());
    l.push(bz.getDay());
    l.push(bz.getTime());
    return l;
  }
  getBaZiWuXing() {
    const bz = this.getEightChar();
    const l = [];
    l.push(bz.getYearWuXing());
    l.push(bz.getMonthWuXing());
    l.push(bz.getDayWuXing());
    l.push(bz.getTimeWuXing());
    return l;
  }
  getBaZiNaYin() {
    const bz = this.getEightChar();
    const l = [];
    l.push(bz.getYearNaYin());
    l.push(bz.getMonthNaYin());
    l.push(bz.getDayNaYin());
    l.push(bz.getTimeNaYin());
    return l;
  }
  getBaZiShiShenGan() {
    const bz = this.getEightChar();
    const l = [];
    l.push(bz.getYearShiShenGan());
    l.push(bz.getMonthShiShenGan());
    l.push(bz.getDayShiShenGan());
    l.push(bz.getTimeShiShenGan());
    return l;
  }
  getBaZiShiShenZhi() {
    const bz = this.getEightChar();
    const l = [];
    l.push(bz.getYearShiShenZhi()[0]);
    l.push(bz.getMonthShiShenZhi()[0]);
    l.push(bz.getDayShiShenZhi()[0]);
    l.push(bz.getTimeShiShenZhi()[0]);
    return l;
  }
  getBaZiShiShenYearZhi() {
    return this.getEightChar().getYearShiShenZhi();
  }
  getBaZiShiShenMonthZhi() {
    return this.getEightChar().getMonthShiShenZhi();
  }
  getBaZiShiShenDayZhi() {
    return this.getEightChar().getDayShiShenZhi();
  }
  getBaZiShiShenTimeZhi() {
    return this.getEightChar().getTimeShiShenZhi();
  }
  getZhiXing() {
    let offset = this._dayZhiIndex - this._monthZhiIndex;
    if (offset < 0) {
      offset += 12;
    }
    return LunarUtil2.ZHI_XING[offset + 1];
  }
  getDayTianShen() {
    const monthZhi = this.getMonthZhi();
    const offset = LunarUtil2.ZHI_TIAN_SHEN_OFFSET[monthZhi];
    if (offset == void 0) {
      return "";
    }
    return LunarUtil2.TIAN_SHEN[(this._dayZhiIndex + offset) % 12 + 1];
  }
  getTimeTianShen() {
    const dayZhi = this.getDayZhiExact();
    const offset = LunarUtil2.ZHI_TIAN_SHEN_OFFSET[dayZhi];
    if (offset == void 0) {
      return "";
    }
    return LunarUtil2.TIAN_SHEN[(this._timeZhiIndex + offset) % 12 + 1];
  }
  getDayTianShenType() {
    const v = LunarUtil2.TIAN_SHEN_TYPE[this.getDayTianShen()];
    return v ? v : "";
  }
  getTimeTianShenType() {
    const v = LunarUtil2.TIAN_SHEN_TYPE[this.getTimeTianShen()];
    return v ? v : "";
  }
  getDayTianShenLuck() {
    const v = LunarUtil2.TIAN_SHEN_TYPE_LUCK[this.getDayTianShenType()];
    return v ? v : "";
  }
  getTimeTianShenLuck() {
    const v = LunarUtil2.TIAN_SHEN_TYPE_LUCK[this.getTimeTianShenType()];
    return v ? v : "";
  }
  getDayPositionTai() {
    return LunarUtil2.POSITION_TAI_DAY[LunarUtil2.getJiaZiIndex(this.getDayInGanZhi())];
  }
  getMonthPositionTai() {
    const m = this._month;
    if (m < 0) {
      return "";
    }
    return LunarUtil2.POSITION_TAI_MONTH[m - 1];
  }
  getDayYi(sect = 1) {
    return LunarUtil2.getDayYi(2 == sect ? this.getMonthInGanZhiExact() : this.getMonthInGanZhi(), this.getDayInGanZhi());
  }
  getDayJi(sect = 1) {
    return LunarUtil2.getDayJi(2 == sect ? this.getMonthInGanZhiExact() : this.getMonthInGanZhi(), this.getDayInGanZhi());
  }
  getDayJiShen() {
    return LunarUtil2.getDayJiShen(this.getMonthZhiIndex(), this.getDayInGanZhi());
  }
  getDayXiongSha() {
    return LunarUtil2.getDayXiongSha(this.getMonthZhiIndex(), this.getDayInGanZhi());
  }
  getTimeYi() {
    return LunarUtil2.getTimeYi(this.getDayInGanZhiExact(), this.getTimeInGanZhi());
  }
  getTimeJi() {
    return LunarUtil2.getTimeJi(this.getDayInGanZhiExact(), this.getTimeInGanZhi());
  }
  getYueXiang() {
    return LunarUtil2.YUE_XIANG[this._day];
  }
  _getYearNineStar(yearInGanZhi) {
    const indexExact = LunarUtil2.getJiaZiIndex(yearInGanZhi) + 1;
    const index = LunarUtil2.getJiaZiIndex(this.getYearInGanZhi()) + 1;
    let yearOffset = indexExact - index;
    if (yearOffset > 1) {
      yearOffset -= 60;
    } else if (yearOffset < -1) {
      yearOffset += 60;
    }
    const yuan = Math.floor((this._year + yearOffset + 2696) / 60) % 3;
    let offset = (62 + yuan * 3 - indexExact) % 9;
    if (0 === offset) {
      offset = 9;
    }
    return NineStar2.fromIndex(offset - 1);
  }
  getYearNineStar(sect = 2) {
    switch (sect) {
      case 1:
        return this._getYearNineStar(this.getYearInGanZhi());
      case 3:
        return this._getYearNineStar(this.getYearInGanZhiExact());
    }
    return this._getYearNineStar(this.getYearInGanZhiByLiChun());
  }
  getMonthNineStar(sect = 2) {
    let yearZhiIndex = this._yearZhiIndexByLiChun;
    let monthZhiIndex = this._monthZhiIndex;
    switch (sect) {
      case 1:
        yearZhiIndex = this._yearZhiIndex;
        monthZhiIndex = this._monthZhiIndex;
        break;
      case 3:
        yearZhiIndex = this._yearZhiIndexExact;
        monthZhiIndex = this._monthZhiIndexExact;
        break;
    }
    let n = 27 - yearZhiIndex % 3 * 3;
    if (monthZhiIndex < LunarUtil2.BASE_MONTH_ZHI_INDEX) {
      n -= 3;
    }
    return NineStar2.fromIndex((n - monthZhiIndex) % 9);
  }
  getJieQiSolar(name) {
    this.checkLang();
    return this._jieQi[name];
  }
  getDayNineStar() {
    const solarYmd = this._solar.toYmd();
    const dongZhi = this.getJieQiSolar(I18n.getMessage("jq.dongZhi"));
    const dongZhi2 = this.getJieQiSolar("DONG_ZHI");
    const xiaZhi = this.getJieQiSolar(I18n.getMessage("jq.xiaZhi"));
    const dongZhiIndex = LunarUtil2.getJiaZiIndex(dongZhi.getLunar().getDayInGanZhi());
    const dongZhiIndex2 = LunarUtil2.getJiaZiIndex(dongZhi2.getLunar().getDayInGanZhi());
    const xiaZhiIndex = LunarUtil2.getJiaZiIndex(xiaZhi.getLunar().getDayInGanZhi());
    const solarShunBai = dongZhi.next(dongZhiIndex > 29 ? 60 - dongZhiIndex : -dongZhiIndex);
    const solarShunBai2 = dongZhi2.next(dongZhiIndex2 > 29 ? 60 - dongZhiIndex2 : -dongZhiIndex2);
    const solarNiZi = xiaZhi.next(xiaZhiIndex > 29 ? 60 - xiaZhiIndex : -xiaZhiIndex);
    const solarShunBaiYmd = solarShunBai.toYmd();
    const solarShunBaiYmd2 = solarShunBai2.toYmd();
    const solarNiZiYmd = solarNiZi.toYmd();
    let offset = 0;
    if (solarYmd >= solarShunBaiYmd && solarYmd < solarNiZiYmd) {
      offset = this._solar.subtract(solarShunBai) % 9;
    } else if (solarYmd >= solarNiZiYmd && solarYmd < solarShunBaiYmd2) {
      offset = 8 - this._solar.subtract(solarNiZi) % 9;
    } else if (solarYmd >= solarShunBaiYmd2) {
      offset = this._solar.subtract(solarShunBai2) % 9;
    } else if (solarYmd < solarShunBaiYmd) {
      offset = (8 + solarShunBai.subtract(this._solar)) % 9;
    }
    return NineStar2.fromIndex(offset);
  }
  getTimeNineStar() {
    const solarYmd = this._solar.toYmd();
    let asc = false;
    if (solarYmd >= this.getJieQiSolar(I18n.getMessage("jq.dongZhi")).toYmd() && solarYmd < this.getJieQiSolar(I18n.getMessage("jq.xiaZhi")).toYmd()) {
      asc = true;
    } else if (solarYmd >= this.getJieQiSolar("DONG_ZHI").toYmd()) {
      asc = true;
    }
    const offset = asc ? [0, 3, 6] : [8, 5, 2];
    const start = offset[this.getDayZhiIndex() % 3];
    const index = asc ? start + this._timeZhiIndex : start + 9 - this._timeZhiIndex;
    return NineStar2.fromIndex(index % 9);
  }
  getSolar() {
    return this._solar;
  }
  getJieQiTable() {
    this.checkLang();
    return this._jieQi;
  }
  getJieQiList() {
    return this._jieQiList;
  }
  getNextJie(wholeDay = false) {
    const conditions = [];
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length / 2; i < j; i++) {
      conditions.push(LunarUtil2.JIE_QI_IN_USE[i * 2]);
    }
    return this.getNearJieQi(true, conditions, wholeDay);
  }
  getPrevJie(wholeDay = false) {
    const conditions = [];
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length / 2; i < j; i++) {
      conditions.push(LunarUtil2.JIE_QI_IN_USE[i * 2]);
    }
    return this.getNearJieQi(false, conditions, wholeDay);
  }
  getNextQi(wholeDay = false) {
    const conditions = [];
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length / 2; i < j; i++) {
      conditions.push(LunarUtil2.JIE_QI_IN_USE[i * 2 + 1]);
    }
    return this.getNearJieQi(true, conditions, wholeDay);
  }
  getPrevQi(wholeDay = false) {
    const conditions = [];
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length / 2; i < j; i++) {
      conditions.push(LunarUtil2.JIE_QI_IN_USE[i * 2 + 1]);
    }
    return this.getNearJieQi(false, conditions, wholeDay);
  }
  getNextJieQi(wholeDay = false) {
    return this.getNearJieQi(true, [], wholeDay);
  }
  getPrevJieQi(wholeDay = false) {
    return this.getNearJieQi(false, [], wholeDay);
  }
  getNearJieQi(forward, conditions, wholeDay) {
    let name = "";
    let near = null;
    const filters = {};
    let filter = false;
    if (conditions) {
      for (let i = 0, j = conditions.length; i < j; i++) {
        filters[conditions[i]] = true;
        filter = true;
      }
    }
    const today = wholeDay ? this._solar.toYmd() : this._solar.toYmdHms();
    const keys = Object.keys(this._jieQi);
    for (let i = 0, j = keys.length; i < j; i++) {
      const key = keys[i];
      const solar = this._jieQi[key];
      const jq = _Lunar._convertJieQi(key);
      if (filter) {
        if (!filters[jq]) {
          continue;
        }
      }
      const day = wholeDay ? solar.toYmd() : solar.toYmdHms();
      if (forward) {
        if (day <= today) {
          continue;
        }
        if (null == near) {
          name = jq;
          near = solar;
        } else {
          const nearDay = wholeDay ? near.toYmd() : near.toYmdHms();
          if (day < nearDay) {
            name = jq;
            near = solar;
          }
        }
      } else {
        if (day > today) {
          continue;
        }
        if (null == near) {
          name = jq;
          near = solar;
        } else {
          const nearDay = wholeDay ? near.toYmd() : near.toYmdHms();
          if (day > nearDay) {
            name = jq;
            near = solar;
          }
        }
      }
    }
    return new JieQi(name, near);
  }
  getCurrentJieQi() {
    const keys = Object.keys(this._jieQi);
    for (let i = 0, j = keys.length; i < j; i++) {
      const k = keys[i];
      const d = this._jieQi[k];
      if (d.getYear() == this._solar.getYear() && d.getMonth() == this._solar.getMonth() && d.getDay() == this._solar.getDay()) {
        return new JieQi(_Lunar._convertJieQi(k), d);
      }
    }
    return null;
  }
  getCurrentJie() {
    for (let i = 0, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i += 2) {
      const key = LunarUtil2.JIE_QI_IN_USE[i];
      const d = this.getJieQiSolar(key);
      if (d && d.getYear() === this._solar.getYear() && d.getMonth() === this._solar.getMonth() && d.getDay() === this._solar.getDay()) {
        return new JieQi(_Lunar._convertJieQi(key), d);
      }
    }
    return null;
  }
  getCurrentQi() {
    for (let i = 1, j = LunarUtil2.JIE_QI_IN_USE.length; i < j; i += 2) {
      const key = LunarUtil2.JIE_QI_IN_USE[i];
      const d = this.getJieQiSolar(key);
      if (d && d.getYear() === this._solar.getYear() && d.getMonth() === this._solar.getMonth() && d.getDay() === this._solar.getDay()) {
        return new JieQi(_Lunar._convertJieQi(key), d);
      }
    }
    return null;
  }
  getEightChar() {
    return this._eightChar;
  }
  next(days) {
    return this._solar.next(days).getLunar();
  }
  getYearXun() {
    return LunarUtil2.getXun(this.getYearInGanZhi());
  }
  getMonthXun() {
    return LunarUtil2.getXun(this.getMonthInGanZhi());
  }
  getDayXun() {
    return LunarUtil2.getXun(this.getDayInGanZhi());
  }
  getTimeXun() {
    return LunarUtil2.getXun(this.getTimeInGanZhi());
  }
  getYearXunByLiChun() {
    return LunarUtil2.getXun(this.getYearInGanZhiByLiChun());
  }
  getYearXunExact() {
    return LunarUtil2.getXun(this.getYearInGanZhiExact());
  }
  getMonthXunExact() {
    return LunarUtil2.getXun(this.getMonthInGanZhiExact());
  }
  getDayXunExact() {
    return LunarUtil2.getXun(this.getDayInGanZhiExact());
  }
  getDayXunExact2() {
    return LunarUtil2.getXun(this.getDayInGanZhiExact2());
  }
  getYearXunKong() {
    return LunarUtil2.getXunKong(this.getYearInGanZhi());
  }
  getMonthXunKong() {
    return LunarUtil2.getXunKong(this.getMonthInGanZhi());
  }
  getDayXunKong() {
    return LunarUtil2.getXunKong(this.getDayInGanZhi());
  }
  getTimeXunKong() {
    return LunarUtil2.getXunKong(this.getTimeInGanZhi());
  }
  getYearXunKongByLiChun() {
    return LunarUtil2.getXunKong(this.getYearInGanZhiByLiChun());
  }
  getYearXunKongExact() {
    return LunarUtil2.getXunKong(this.getYearInGanZhiExact());
  }
  getMonthXunKongExact() {
    return LunarUtil2.getXunKong(this.getMonthInGanZhiExact());
  }
  getDayXunKongExact() {
    return LunarUtil2.getXunKong(this.getDayInGanZhiExact());
  }
  getDayXunKongExact2() {
    return LunarUtil2.getXunKong(this.getDayInGanZhiExact2());
  }
  toString() {
    return this.getYearInChinese() + "年" + this.getMonthInChinese() + "月" + this.getDayInChinese();
  }
  toFullString() {
    let s = this.toString();
    s += " " + this.getYearInGanZhi() + "(" + this.getYearShengXiao() + ")年";
    s += " " + this.getMonthInGanZhi() + "(" + this.getMonthShengXiao() + ")月";
    s += " " + this.getDayInGanZhi() + "(" + this.getDayShengXiao() + ")日";
    s += " " + this.getTimeZhi() + "(" + this.getTimeShengXiao() + ")时";
    s += " 纳音[" + this.getYearNaYin() + " " + this.getMonthNaYin() + " " + this.getDayNaYin() + " " + this.getTimeNaYin() + "]";
    s += " 星期" + this.getWeekInChinese();
    this.getFestivals().forEach((f) => {
      s += " (" + f + ")";
    });
    this.getOtherFestivals().forEach((f) => {
      s += " (" + f + ")";
    });
    const jq = this.getJieQi();
    if (jq.length > 0) {
      s += " [" + jq + "]";
    }
    s += " " + this.getGong() + "方" + this.getShou();
    s += " 星宿[" + this.getXiu() + this.getZheng() + this.getAnimal() + "](" + this.getXiuLuck() + ")";
    s += " 彭祖百忌[" + this.getPengZuGan() + " " + this.getPengZuZhi() + "]";
    s += " 喜神方位[" + this.getDayPositionXi() + "](" + this.getDayPositionXiDesc() + ")";
    s += " 阳贵神方位[" + this.getDayPositionYangGui() + "](" + this.getDayPositionYangGuiDesc() + ")";
    s += " 阴贵神方位[" + this.getDayPositionYinGui() + "](" + this.getDayPositionYinGuiDesc() + ")";
    s += " 福神方位[" + this.getDayPositionFu() + "](" + this.getDayPositionFuDesc() + ")";
    s += " 财神方位[" + this.getDayPositionCai() + "](" + this.getDayPositionCaiDesc() + ")";
    s += " 冲[" + this.getDayChongDesc() + "]";
    s += " 煞[" + this.getDaySha() + "]";
    return s;
  }
  getShuJiu() {
    const currentDay = Solar.fromYmd(this._solar.getYear(), this._solar.getMonth(), this._solar.getDay());
    let start = this.getJieQiSolar("DONG_ZHI");
    let startDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay());
    if (currentDay.isBefore(startDay)) {
      start = this.getJieQiSolar(I18n.getMessage("jq.dongZhi"));
      startDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay());
    }
    const endDay = Solar.fromYmd(start.getYear(), start.getMonth(), start.getDay()).next(81);
    if (currentDay.isBefore(startDay) || !currentDay.isBefore(endDay)) {
      return null;
    }
    const days = currentDay.subtract(startDay);
    return new ShuJiu(LunarUtil2.NUMBER[Math.floor(days / 9) + 1] + "九", days % 9 + 1);
  }
  getFu() {
    const currentDay = Solar.fromYmd(this._solar.getYear(), this._solar.getMonth(), this._solar.getDay());
    const xiaZhi = this.getJieQiSolar(I18n.getMessage("jq.xiaZhi"));
    const liQiu = this.getJieQiSolar(I18n.getMessage("jq.liQiu"));
    let startDay = Solar.fromYmd(xiaZhi.getYear(), xiaZhi.getMonth(), xiaZhi.getDay());
    let add = 6 - xiaZhi.getLunar().getDayGanIndex();
    if (add < 0) {
      add += 10;
    }
    add += 20;
    startDay = startDay.next(add);
    if (currentDay.isBefore(startDay)) {
      return null;
    }
    let days = currentDay.subtract(startDay);
    if (days < 10) {
      return new Fu("初伏", days + 1);
    }
    startDay = startDay.next(10);
    days = currentDay.subtract(startDay);
    if (days < 10) {
      return new Fu("中伏", days + 1);
    }
    startDay = startDay.next(10);
    const liQiuDay = Solar.fromYmd(liQiu.getYear(), liQiu.getMonth(), liQiu.getDay());
    days = currentDay.subtract(startDay);
    if (liQiuDay.isAfter(startDay)) {
      if (days < 10) {
        return new Fu("中伏", days + 11);
      }
      startDay = startDay.next(10);
      days = currentDay.subtract(startDay);
    }
    if (days < 10) {
      return new Fu("末伏", days + 1);
    }
    return null;
  }
  getLiuYao() {
    return LunarUtil2.LIU_YAO[(Math.abs(this._month) + this._day - 2) % 6];
  }
  getWuHou() {
    const jieQi = this.getPrevJieQi(true);
    const jq = LunarUtil2.find(jieQi.getName(), LunarUtil2.JIE_QI);
    let index = Math.floor(this._solar.subtract(jieQi.getSolar()) / 5);
    if (index > 2) {
      index = 2;
    }
    return LunarUtil2.WU_HOU[(jq.index * 3 + index) % LunarUtil2.WU_HOU.length];
  }
  getHou() {
    const jieQi = this.getPrevJieQi(true);
    const days = this._solar.subtract(jieQi.getSolar());
    const max = LunarUtil2.HOU.length - 1;
    let offset = Math.floor(days / 5);
    if (offset > max) {
      offset = max;
    }
    return jieQi.getName() + " " + LunarUtil2.HOU[offset];
  }
  getDayLu() {
    const gan = LunarUtil2.LU[this.getDayGan()];
    const zhi = LunarUtil2.LU[this.getDayZhi()];
    let lu = gan + "命互禄";
    if (zhi) {
      lu += " " + zhi + "命进禄";
    }
    return lu;
  }
  getTime() {
    return LunarTime.fromYmdHms(this._year, this._month, this._day, this._hour, this._minute, this._second);
  }
  getTimes() {
    const l = [];
    l.push(LunarTime.fromYmdHms(this._year, this._month, this._day, 0, 0, 0));
    for (let i = 0; i < 12; i++) {
      l.push(LunarTime.fromYmdHms(this._year, this._month, this._day, (i + 1) * 2 - 1, 0, 0));
    }
    return l;
  }
  getFoto() {
    return Foto.fromLunar(this);
  }
  getTao() {
    return Tao.fromLunar(this);
  }
};
var SolarMonth2 = class _SolarMonth {
  static {
    __name(this, "SolarMonth");
  }
  static fromYm(year, month) {
    return new _SolarMonth(year, month);
  }
  static fromDate(date) {
    return _SolarMonth.fromYm(date.getFullYear(), date.getMonth() + 1);
  }
  constructor(year, month) {
    this._year = year;
    this._month = month;
  }
  getYear() {
    return this._year;
  }
  getMonth() {
    return this._month;
  }
  next(months) {
    const n = months < 0 ? -1 : 1;
    let m = Math.abs(months);
    let y = this._year + Math.floor(m / 12) * n;
    m = this._month + m % 12 * n;
    if (m > 12) {
      m -= 12;
      y++;
    } else if (m < 1) {
      m += 12;
      y--;
    }
    return _SolarMonth.fromYm(y, m);
  }
  getDays() {
    const l = [];
    const d = Solar.fromYmd(this._year, this._month, 1);
    l.push(d);
    const days = SolarUtil.getDaysOfMonth(this._year, this._month);
    for (let i = 1; i < days; i++) {
      l.push(d.next(i));
    }
    return l;
  }
  getWeeks(start) {
    const l = [];
    let week = SolarWeek2.fromYmd(this._year, this._month, 1, start);
    while (true) {
      l.push(week);
      week = week.next(1, false);
      const firstDay = week.getFirstDay();
      if (firstDay.getYear() > this._year || firstDay.getMonth() > this._month) {
        break;
      }
    }
    return l;
  }
  toString() {
    return `${this.getYear()}-${this.getMonth()}`;
  }
  toFullString() {
    return `${this.getYear()}年${this.getMonth()}月`;
  }
};
var _Solar = class {
  static {
    __name(this, "_Solar");
  }
  static fromYmd(year, month, day) {
    return _Solar.fromYmdHms(year, month, day, 0, 0, 0);
  }
  static fromYmdHms(year, month, day, hour, minute, second) {
    return new _Solar(year, month, day, hour, minute, second);
  }
  static fromDate(date) {
    return _Solar.fromYmdHms(date.getFullYear(), date.getMonth() + 1, date.getDate(), date.getHours(), date.getMinutes(), date.getSeconds());
  }
  static fromJulianDay(julianDay) {
    let d = Math.floor(julianDay + 0.5);
    let f = julianDay + 0.5 - d;
    if (d >= 2299161) {
      const c = Math.floor((d - 186721625e-2) / 36524.25);
      d += 1 + c - Math.floor(c / 4);
    }
    d += 1524;
    let year = Math.floor((d - 122.1) / 365.25);
    d -= Math.floor(365.25 * year);
    let month = Math.floor(d / 30.601);
    d -= Math.floor(30.601 * month);
    let day = d;
    if (month > 13) {
      month -= 13;
      year -= 4715;
    } else {
      month -= 1;
      year -= 4716;
    }
    f *= 24;
    let hour = Math.floor(f);
    f -= hour;
    f *= 60;
    let minute = Math.floor(f);
    f -= minute;
    f *= 60;
    let second = Math.round(f);
    if (second > 59) {
      second -= 60;
      minute++;
    }
    if (minute > 59) {
      minute -= 60;
      hour++;
    }
    if (hour > 23) {
      hour -= 24;
      day += 1;
    }
    return _Solar.fromYmdHms(year, month, day, hour, minute, second);
  }
  static fromBaZi(yearGanZhi, monthGanZhi, dayGanZhi, timeGanZhi, sect = 2, baseYear = 1900) {
    sect = 1 == sect ? 1 : 2;
    const l = [];
    let m = LunarUtil2.index(monthGanZhi.substring(1), LunarUtil2.ZHI, -1) - 2;
    if (m < 0) {
      m += 12;
    }
    if (((LunarUtil2.index(yearGanZhi.substring(0, 1), LunarUtil2.GAN, -1) + 1) * 2 + m) % 10 !== LunarUtil2.index(monthGanZhi.substring(0, 1), LunarUtil2.GAN, -1)) {
      return l;
    }
    let y = LunarUtil2.getJiaZiIndex(yearGanZhi) - 57;
    if (y < 0) {
      y += 60;
    }
    y++;
    m *= 2;
    const h = LunarUtil2.index(timeGanZhi.substring(1), LunarUtil2.ZHI, -1) * 2;
    let hours = [h];
    if (0 == h && 2 == sect) {
      hours = [0, 23];
    }
    const startYear = baseYear - 1;
    const endYear = (/* @__PURE__ */ new Date()).getFullYear();
    while (y <= endYear) {
      if (y >= startYear) {
        const jieQiLunar = Lunar.fromYmd(y, 1, 1);
        const jieQiList = jieQiLunar.getJieQiList();
        const jieQiTable = jieQiLunar.getJieQiTable();
        let solarTime = jieQiTable[jieQiList[4 + m]];
        if (solarTime.getYear() >= baseYear) {
          let d = LunarUtil2.getJiaZiIndex(dayGanZhi) - LunarUtil2.getJiaZiIndex(solarTime.getLunar().getDayInGanZhiExact2());
          if (d < 0) {
            d += 60;
          }
          if (d > 0) {
            solarTime = solarTime.next(d);
          }
          hours.forEach((hour) => {
            let mi = 0;
            let s = 0;
            if (d == 0 && hour === solarTime.getHour()) {
              mi = solarTime.getMinute();
              s = solarTime.getSecond();
            }
            let solar = _Solar.fromYmdHms(solarTime.getYear(), solarTime.getMonth(), solarTime.getDay(), hour, mi, s);
            if (d === 30) {
              solar = solar.nextHour(-1);
            }
            const lunar = solar.getLunar();
            const dgz = 2 === sect ? lunar.getDayInGanZhiExact2() : lunar.getDayInGanZhiExact();
            if (lunar.getYearInGanZhiExact() === yearGanZhi && lunar.getMonthInGanZhiExact() === monthGanZhi && dgz === dayGanZhi && lunar.getTimeInGanZhi() === timeGanZhi) {
              l.push(solar);
            }
          });
        }
      }
      y += 60;
    }
    return l;
  }
  constructor(year, month, day, hour, minute, second) {
    if (1582 === year && 10 === month) {
      if (day > 4 && day < 15) {
        throw new Error(`wrong solar year ${year} month ${month} day ${day}`);
      }
    }
    if (month < 1 || month > 12) {
      throw new Error(`wrong month ${month}`);
    }
    if (day < 1 || day > 31) {
      throw new Error(`wrong day ${day}`);
    }
    if (hour < 0 || hour > 23) {
      throw new Error(`wrong hour ${hour}`);
    }
    if (minute < 0 || minute > 59) {
      throw new Error(`wrong minute ${minute}`);
    }
    if (second < 0 || second > 59) {
      throw new Error(`wrong second ${second}`);
    }
    this._year = year;
    this._month = month;
    this._day = day;
    this._hour = hour;
    this._minute = minute;
    this._second = second;
  }
  getYear() {
    return this._year;
  }
  getMonth() {
    return this._month;
  }
  getDay() {
    return this._day;
  }
  getHour() {
    return this._hour;
  }
  getMinute() {
    return this._minute;
  }
  getSecond() {
    return this._second;
  }
  getWeek() {
    return (Math.floor(this.getJulianDay() + 0.5) + 7000001) % 7;
  }
  getWeekInChinese() {
    return SolarUtil.WEEK[this.getWeek()];
  }
  getSolarWeek(start) {
    return SolarWeek2.fromYmd(this._year, this._month, this._day, start);
  }
  isLeapYear() {
    return SolarUtil.isLeapYear(this._year);
  }
  getFestivals() {
    const l = [];
    let f = SolarUtil.FESTIVAL[this._month + "-" + this._day];
    if (f) {
      l.push(f);
    }
    const weeks = Math.ceil(this._day / 7);
    const week = this.getWeek();
    f = SolarUtil.WEEK_FESTIVAL[this._month + "-" + weeks + "-" + week];
    if (f) {
      l.push(f);
    }
    if (this._day + 7 > SolarUtil.getDaysOfMonth(this._year, this._month)) {
      f = SolarUtil.WEEK_FESTIVAL[this._month + "-0-" + week];
      if (f) {
        l.push(f);
      }
    }
    return l;
  }
  getOtherFestivals() {
    const l = [];
    const fs = SolarUtil.OTHER_FESTIVAL[this._month + "-" + this._day];
    if (fs) {
      fs.forEach((f) => {
        l.push(f);
      });
    }
    return l;
  }
  getXingzuo() {
    return this.getXingZuo();
  }
  getXingZuo() {
    let index = 11;
    const y = this._month * 100 + this._day;
    if (y >= 321 && y <= 419) {
      index = 0;
    } else if (y >= 420 && y <= 520) {
      index = 1;
    } else if (y >= 521 && y <= 621) {
      index = 2;
    } else if (y >= 622 && y <= 722) {
      index = 3;
    } else if (y >= 723 && y <= 822) {
      index = 4;
    } else if (y >= 823 && y <= 922) {
      index = 5;
    } else if (y >= 923 && y <= 1023) {
      index = 6;
    } else if (y >= 1024 && y <= 1122) {
      index = 7;
    } else if (y >= 1123 && y <= 1221) {
      index = 8;
    } else if (y >= 1222 || y <= 119) {
      index = 9;
    } else if (y <= 218) {
      index = 10;
    }
    return SolarUtil.XINGZUO[index];
  }
  /**
   * 获取薪资比例(感谢 https://gitee.com/smr1987)
   * @returns 1 | 2 | 3 薪资比例
   */
  getSalaryRate() {
    if (this._month === 1 && this._day === 1) {
      return 3;
    }
    if (this._month === 5 && this._day === 1) {
      return 3;
    }
    if (this._month === 10 && this._day >= 1 && this._day <= 3) {
      return 3;
    }
    const lunar = this.getLunar();
    if (lunar.getMonth() === 1 && lunar.getDay() >= 1 && lunar.getDay() <= 3) {
      return 3;
    }
    if (lunar.getMonth() === 5 && lunar.getDay() === 5) {
      return 3;
    }
    if (lunar.getMonth() === 8 && lunar.getDay() === 15) {
      return 3;
    }
    if ("清明" === lunar.getJieQi()) {
      return 3;
    }
    const holiday = HolidayUtil.getHoliday(this._year, this._month, this._day);
    if (holiday) {
      if (!holiday.isWork()) {
        return 2;
      }
    } else {
      const week = this.getWeek();
      if (week === 6 || week === 0) {
        return 2;
      }
    }
    return 1;
  }
  toYmd() {
    let y = this._year + "";
    while (y.length < 4) {
      y = "0" + y;
    }
    return [y, (this._month < 10 ? "0" : "") + this._month, (this._day < 10 ? "0" : "") + this._day].join("-");
  }
  toYmdHms() {
    return this.toYmd() + " " + [(this._hour < 10 ? "0" : "") + this._hour, (this._minute < 10 ? "0" : "") + this._minute, (this._second < 10 ? "0" : "") + this._second].join(":");
  }
  toString() {
    return this.toYmd();
  }
  toFullString() {
    let s = this.toYmdHms();
    if (this.isLeapYear()) {
      s += " 闰年";
    }
    s += " 星期" + this.getWeekInChinese();
    const festivals = this.getFestivals();
    festivals.forEach((f) => {
      s += " (" + f + ")";
    });
    s += " " + this.getXingZuo() + "座";
    return s;
  }
  nextYear(years) {
    const y = this._year + years;
    const m = this._month;
    let d = this._day;
    if (1582 === y && 10 === m) {
      if (d > 4 && d < 15) {
        d += 10;
      }
    } else if (2 === m) {
      if (d > 28) {
        if (!SolarUtil.isLeapYear(y)) {
          d = 28;
        }
      }
    }
    return _Solar.fromYmdHms(y, m, d, this._hour, this._minute, this._second);
  }
  nextMonth(months) {
    const month = SolarMonth2.fromYm(this._year, this._month).next(months);
    const y = month.getYear();
    const m = month.getMonth();
    let d = this._day;
    if (1582 === y && 10 === m) {
      if (d > 4 && d < 15) {
        d += 10;
      }
    } else {
      const maxDay = SolarUtil.getDaysOfMonth(y, m);
      if (d > maxDay) {
        d = maxDay;
      }
    }
    return _Solar.fromYmdHms(y, m, d, this._hour, this._minute, this._second);
  }
  nextDay(days) {
    let y = this._year;
    let m = this._month;
    let d = this._day;
    if (1582 === y && 10 === m) {
      if (d > 4) {
        d -= 10;
      }
    }
    if (days > 0) {
      d += days;
      let daysInMonth = SolarUtil.getDaysOfMonth(y, m);
      while (d > daysInMonth) {
        d -= daysInMonth;
        m++;
        if (m > 12) {
          m = 1;
          y++;
        }
        daysInMonth = SolarUtil.getDaysOfMonth(y, m);
      }
    } else if (days < 0) {
      while (d + days <= 0) {
        m--;
        if (m < 1) {
          m = 12;
          y--;
        }
        d += SolarUtil.getDaysOfMonth(y, m);
      }
      d += days;
    }
    if (1582 === y && 10 === m) {
      if (d > 4) {
        d += 10;
      }
    }
    return _Solar.fromYmdHms(y, m, d, this._hour, this._minute, this._second);
  }
  next(days, onlyWorkday = false) {
    if (onlyWorkday) {
      let solar = _Solar.fromYmdHms(this._year, this._month, this._day, this._hour, this._minute, this._second);
      if (days !== 0) {
        let rest = Math.abs(days);
        const add = days < 1 ? -1 : 1;
        while (rest > 0) {
          solar = solar.next(add);
          let work = true;
          const holiday = HolidayUtil.getHoliday(solar.getYear(), solar.getMonth(), solar.getDay());
          if (!holiday) {
            const week = solar.getWeek();
            if (0 === week || 6 === week) {
              work = false;
            }
          } else {
            work = holiday.isWork();
          }
          if (work) {
            rest -= 1;
          }
        }
      }
      return solar;
    } else {
      return this.nextDay(days);
    }
  }
  nextHour(hours) {
    const h = this._hour + hours;
    const n = h < 0 ? -1 : 1;
    let hour = Math.abs(h);
    let days = Math.floor(hour / 24) * n;
    hour = hour % 24 * n;
    if (hour < 0) {
      hour += 24;
      days--;
    }
    const solar = this.next(days);
    return _Solar.fromYmdHms(solar.getYear(), solar.getMonth(), solar.getDay(), hour, solar.getMinute(), solar.getSecond());
  }
  getLunar() {
    return Lunar.fromSolar(this);
  }
  getJulianDay() {
    let y = this._year;
    let m = this._month;
    const d = this._day + ((this._second / 60 + this._minute) / 60 + this._hour) / 24;
    let n = 0;
    let g = false;
    if (y * 372 + m * 31 + Math.floor(d) >= 588829) {
      g = true;
    }
    if (m <= 2) {
      m += 12;
      y--;
    }
    if (g) {
      n = Math.floor(y / 100);
      n = 2 - n + Math.floor(n / 4);
    }
    return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + n - 1524.5;
  }
  isBefore(solar) {
    if (this._year > solar.getYear()) {
      return false;
    }
    if (this._year < solar.getYear()) {
      return true;
    }
    if (this._month > solar.getMonth()) {
      return false;
    }
    if (this._month < solar.getMonth()) {
      return true;
    }
    if (this._day > solar.getDay()) {
      return false;
    }
    if (this._day < solar.getDay()) {
      return true;
    }
    if (this._hour > solar.getHour()) {
      return false;
    }
    if (this._hour < solar.getHour()) {
      return true;
    }
    if (this._minute > solar.getMinute()) {
      return false;
    }
    if (this._minute < solar.getMinute()) {
      return true;
    }
    return this._second < solar.getSecond();
  }
  isAfter(solar) {
    if (this._year > solar.getYear()) {
      return true;
    }
    if (this._year < solar.getYear()) {
      return false;
    }
    if (this._month > solar.getMonth()) {
      return true;
    }
    if (this._month < solar.getMonth()) {
      return false;
    }
    if (this._day > solar.getDay()) {
      return true;
    }
    if (this._day < solar.getDay()) {
      return false;
    }
    if (this._hour > solar.getHour()) {
      return true;
    }
    if (this._hour < solar.getHour()) {
      return false;
    }
    if (this._minute > solar.getMinute()) {
      return true;
    }
    if (this._minute < solar.getMinute()) {
      return false;
    }
    return this._second > solar.getSecond();
  }
  subtract(solar) {
    return SolarUtil.getDaysBetween(solar.getYear(), solar.getMonth(), solar.getDay(), this._year, this._month, this._day);
  }
  subtractMinute(solar) {
    let days = this.subtract(solar);
    const cm = this._hour * 60 + this._minute;
    const sm = solar.getHour() * 60 + solar.getMinute();
    let m = cm - sm;
    if (m < 0) {
      m += 1440;
      days--;
    }
    m += days * 1440;
    return m;
  }
};
var Solar = _Solar;
Solar.J2000 = 2451545;
I18n.init();

// scripts/node_modules/@aceworld/liuyao-algorithm/dist/index.js
var LIUYAO_ALGORITHM_VERSION = "0.1.1";
var LIUYAO_ENGINE_VERSION = "mingyu-core@0.1.22";
var BRANCHES = ["子", "丑", "寅", "卯", "辰", "巳", "午", "未", "申", "酉", "戌", "亥"];
var TRIGRAM_LINES = {
  1: [1, 1, 1],
  2: [1, 1, 0],
  3: [1, 0, 1],
  4: [1, 0, 0],
  5: [0, 1, 1],
  6: [0, 1, 0],
  7: [0, 0, 1],
  8: [0, 0, 0]
};
var HEXAGRAM_NAMES = {
  1: { 1: "乾为天", 2: "天泽履", 3: "天火同人", 4: "天雷无妄", 5: "天风姤", 6: "天水讼", 7: "天山遁", 8: "天地否" },
  2: { 1: "泽天夬", 2: "兑为泽", 3: "泽火革", 4: "泽雷随", 5: "泽风大过", 6: "泽水困", 7: "泽山咸", 8: "泽地萃" },
  3: { 1: "火天大有", 2: "火泽睽", 3: "离为火", 4: "火雷噬嗑", 5: "火风鼎", 6: "火水未济", 7: "火山旅", 8: "火地晋" },
  4: { 1: "雷天大壮", 2: "雷泽归妹", 3: "雷火丰", 4: "震为雷", 5: "雷风恒", 6: "雷水解", 7: "雷山小过", 8: "雷地豫" },
  5: { 1: "风天小畜", 2: "风泽中孚", 3: "风火家人", 4: "风雷益", 5: "巽为风", 6: "风水涣", 7: "风山渐", 8: "风地观" },
  6: { 1: "水天需", 2: "水泽节", 3: "水火既济", 4: "水雷屯", 5: "水风井", 6: "坎为水", 7: "水山蹇", 8: "水地比" },
  7: { 1: "山天大畜", 2: "山泽损", 3: "山火贲", 4: "山雷颐", 5: "山风蛊", 6: "山水蒙", 7: "艮为山", 8: "山地剥" },
  8: { 1: "地天泰", 2: "地泽临", 3: "地火明夷", 4: "地雷复", 5: "地风升", 6: "地水师", 7: "地山谦", 8: "坤为地" }
};
var CATEGORIES = /* @__PURE__ */ new Set([
  "general",
  "relationship",
  "career",
  "wealth",
  "health",
  "legal",
  "study",
  "travel",
  "property"
]);
var USEFUL_GODS = /* @__PURE__ */ new Set(["父母", "官鬼", "妻财", "子孙", "兄弟"]);
function moduloOne(value, divisor) {
  const remainder = value % divisor;
  return remainder === 0 ? divisor : remainder;
}
__name(moduloOne, "moduloOne");
function assertPositiveInteger(value, label) {
  if (!Number.isSafeInteger(value) || value <= 0)
    throw new Error(`${label}必须是正整数`);
}
__name(assertPositiveInteger, "assertPositiveInteger");
function validateInput(input) {
  if (!input || typeof input !== "object")
    throw new Error("六爻输入必须是对象");
  if (typeof input.question !== "string" || input.question.trim().length < 2 || input.question.trim().length > 160) {
    throw new Error("所测事项必须是 2 到 160 字的具体问题");
  }
  if (!CATEGORIES.has(input.category))
    throw new Error(`不支持的事项类别: ${input.category}`);
  if (input.method !== "time" && input.method !== "numbers" && input.method !== "coins")
    throw new Error("起卦方式只能是 time、numbers 或 coins");
  if (input.method === "coins") {
    if (!Array.isArray(input.numbers) || input.numbers.length !== 6 || input.numbers.some(n => ![6,7,8,9].includes(n)))
      throw new Error("三钱起卦需要自下而上的六个爻值");
  } else if (input.method === "numbers") {
    if (!Array.isArray(input.numbers) || input.numbers.length !== 3)
      throw new Error("报数起卦必须提供三个正整数");
    input.numbers.forEach((value, index) => assertPositiveInteger(value, `第 ${index + 1} 个数`));
  } else if (input.numbers !== void 0) {
    throw new Error("时间起卦不得同时提供报数");
  }
  if (input.usefulGodRelative && !USEFUL_GODS.has(input.usefulGodRelative)) {
    throw new Error(`无法识别指定用神: ${input.usefulGodRelative}`);
  }
}
__name(validateInput, "validateInput");
function resolveDate(castTime) {
  if (!castTime) {
    const date2 = /* @__PURE__ */ new Date();
    const timeZone2 = -date2.getTimezoneOffset() / 60;
    return { date: date2, timeZone: timeZone2, localDateTime: formatLocalDateTime(date2, timeZone2) };
  }
  const { year, month, day, hour, minute, timeZone } = castTime;
  for (const [value, label] of [[year, "年"], [month, "月"], [day, "日"], [hour, "时"], [minute, "分"], [timeZone, "时区"]]) {
    if (!Number.isFinite(value))
      throw new Error(`${label}必须是有效数字`);
  }
  if (!Number.isInteger(year) || year < 1900 || year > 2200)
    throw new Error("起卦年份超出 1900-2200");
  if (!Number.isInteger(month) || month < 1 || month > 12)
    throw new Error("起卦月份必须是 1-12");
  if (!Number.isInteger(day) || day < 1 || day > 31)
    throw new Error("起卦日期必须是 1-31");
  if (!Number.isInteger(hour) || hour < 0 || hour > 23)
    throw new Error("起卦小时必须是 0-23");
  if (!Number.isInteger(minute) || minute < 0 || minute > 59)
    throw new Error("起卦分钟必须是 0-59");
  if (timeZone < -12 || timeZone > 14 || !Number.isInteger(timeZone * 60))
    throw new Error("时区必须是 -12 到 14 的分钟整数偏移");
  const timestamp = Date.UTC(year, month - 1, day, hour, minute) - timeZone * 60 * 60 * 1e3;
  const date = new Date(timestamp);
  const shifted = new Date(timestamp + timeZone * 60 * 60 * 1e3);
  if (shifted.getUTCFullYear() !== year || shifted.getUTCMonth() + 1 !== month || shifted.getUTCDate() !== day) {
    throw new Error("起卦日期不存在");
  }
  return { date, timeZone, localDateTime: `${pad(year, 4)}-${pad(month)}-${pad(day)} ${pad(hour)}:${pad(minute)}` };
}
__name(resolveDate, "resolveDate");
function pad(value, size = 2) {
  return String(value).padStart(size, "0");
}
__name(pad, "pad");
function formatLocalDateTime(date, timeZone) {
  const shifted = new Date(date.getTime() + timeZone * 60 * 60 * 1e3);
  return `${pad(shifted.getUTCFullYear(), 4)}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())} ${pad(shifted.getUTCHours())}:${pad(shifted.getUTCMinutes())}`;
}
__name(formatLocalDateTime, "formatLocalDateTime");
function branchNumber(branch, label) {
  const index = BRANCHES.indexOf(branch);
  if (index === -1)
    throw new Error(`${label}地支无法识别: ${branch}`);
  return index + 1;
}
__name(branchNumber, "branchNumber");
function getWallClockParts(date, timeZone) {
  const shifted = new Date(date.getTime() + timeZone * 60 * 60 * 1e3);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
    hour: shifted.getUTCHours(),
    minute: shifted.getUTCMinutes()
  };
}
__name(getWallClockParts, "getWallClockParts");
function deriveCast(input, date, timeZone) {
  // Six validated three-coin totals, bottom first. Keep every moving line.
  if (input.method === "coins") return { lines: [...input.numbers], formula: "三钱六掷，初爻至上爻，六九动" };
  if (input.method === "numbers") {
    const numbers = [...input.numbers];
    const upper2 = moduloOne(numbers[0], 8);
    const lower2 = moduloOne(numbers[1], 8);
    const moving2 = moduloOne(numbers[2], 6);
    return {
      numbers,
      formula: "三数依次除八、除八、除六取余；余零分别作八、八、六",
      upper: upper2,
      lower: lower2,
      moving: moving2,
      lines: buildLines(upper2, lower2, moving2)
    };
  }
  const wallClock = getWallClockParts(date, timeZone);
  const lunar = Solar.fromYmdHms(wallClock.year, wallClock.month, wallClock.day, wallClock.hour, wallClock.minute, 0).getLunar();
  const year = branchNumber(lunar.getYearZhi(), "农历年");
  const hour = branchNumber(lunar.getTimeZhi(), "起卦时");
  const month = Math.abs(lunar.getMonth());
  const day = lunar.getDay();
  const upperBase = year + month + day;
  const total = upperBase + hour;
  const upper = moduloOne(upperBase, 8);
  const lower = moduloOne(total, 8);
  const moving = moduloOne(total, 6);
  return {
    formula: `年支数${year}+农历月${month}+农历日${day}取上卦；再加时支数${hour}取下卦与动爻`,
    upper,
    lower,
    moving,
    lines: buildLines(upper, lower, moving)
  };
}
__name(deriveCast, "deriveCast");
function buildLines(upper, lower, moving) {
  const upperTrigram = TRIGRAM_LINES[upper];
  const lowerTrigram = TRIGRAM_LINES[lower];
  if (!upperTrigram || !lowerTrigram)
    throw new Error("上下卦编号无效");
  const bits = [...lowerTrigram, ...upperTrigram];
  return bits.map((bit, index) => {
    const value = bit === 1 ? 7 : 8;
    if (index + 1 !== moving)
      return value;
    return bit === 1 ? 9 : 6;
  });
}
__name(buildLines, "buildLines");
function hexagramNameFromLines(lines, changed = false) {
  const bits = lines.map((value) => {
    if (![6, 7, 8, 9].includes(value))
      throw new Error(`爻值超出 6、7、8、9: ${lines.join("、")}`);
    const primaryYang = value === 7 || value === 9;
    return changed && (value === 6 || value === 9) ? primaryYang ? 0 : 1 : primaryYang ? 1 : 0;
  });
  const findTrigram = /* @__PURE__ */ __name((values) => Number(Object.entries(TRIGRAM_LINES).find(([, pattern]) => pattern.every((value, index) => value === values[index]))?.[0]), "findTrigram");
  const lower = findTrigram(bits.slice(0, 3));
  const upper = findTrigram(bits.slice(3, 6));
  const name = HEXAGRAM_NAMES[upper]?.[lower];
  if (!name)
    throw new Error(`无法从爻序识别六十四卦: ${lines.join("、")}`);
  return name;
}
__name(hexagramNameFromLines, "hexagramNameFromLines");
function toEngineLineOrder(lines) {
  const primaryName = hexagramNameFromLines(lines);
  const data = getHexagramData(primaryName);
  const engineLines = data.binarySymbol.split("").reverse().map((bit) => bit === "1" ? 7 : 8);
  lines.forEach((value,i)=>{
    if (value !== 6 && value !== 9) return;
    const enginePosition = i < 3 ? 2 - i : 8 - i;
    engineLines[enginePosition] = engineLines[enginePosition] === 7 ? 9 : 6;
  });
  return engineLines;
}
__name(toEngineLineOrder, "toEngineLineOrder");
function branchWuxing(branch) {
  const entry = Object.entries(wuxing).find(([, branches]) => branches.includes(branch));
  if (!entry)
    throw new Error(`无法识别地支五行: ${branch}`);
  return entry[0];
}
__name(branchWuxing, "branchWuxing");
function changeRelation(originalWuxing, changedWuxing, originalBranch, changedBranch, changedIsVoid) {
  if (changedIsVoid)
    return "化空";
  if (isLiuchong(originalBranch, changedBranch))
    return "回头冲";
  if (isSheng(changedWuxing, originalWuxing))
    return "回头生";
  if (isKe(changedWuxing, originalWuxing))
    return "回头克";
  if (originalWuxing === changedWuxing)
    return "比和";
  if (isSheng(originalWuxing, changedWuxing))
    return "化泄";
  if (isKe(originalWuxing, changedWuxing))
    return "化耗";
  return null;
}
__name(changeRelation, "changeRelation");
function normalizeEngineLines(raw, lines) {
  const changedBranches = hexagramNaJia[raw.changedName ?? raw.originalName];
  if (!changedBranches || changedBranches.length !== 6)
    throw new Error(`缺少变卦纳甲资料: ${raw.changedName}`);
  const palaceElement = raw.palace.wuxing;
  const relations = liuqinRelations[palaceElement];
  raw.yaoArray = [...lines];
  raw.changingYaos = lines.map((value, index) => ({
    position: index + 1,
    isChanging: value === 6 || value === 9,
    type: value === 6 ? "老阴" : value === 9 ? "老阳" : "静爻"
  })).filter((item) => item.isChanging);
  raw.yaosDetail = raw.yaosDetail.map((detail, index) => {
    const value = lines[index];
    const isChanging = value === 6 || value === 9;
    if (!isChanging) {
      return {
        ...detail,
        rawValue: value,
        yaoType: value === 7 ? "阳" : "阴",
        isChanging: false,
        changeType: "静爻",
        changeDirection: null,
        changeRelation: null,
        changedYao: null
      };
    }
    const changedBranch = changedBranches[index];
    const changedElement = branchWuxing(changedBranch);
    const changedIsVoid = raw.voidBranches.includes(changedBranch);
    return {
      ...detail,
      rawValue: value,
      yaoType: value === 9 ? "阳" : "阴",
      isChanging: true,
      changeType: value === 6 ? "老阴" : "老阳",
      changeDirection: getLiuyaoChangeDirection(detail.najiaDizhi, changedBranch),
      changeRelation: changeRelation(detail.wuxing, changedElement, detail.najiaDizhi, changedBranch, changedIsVoid),
      changedYao: {
        dizhi: changedBranch,
        wuxing: changedElement,
        liuqin: relations[changedElement],
        isVoid: changedIsVoid
      }
    };
  });
  return raw;
}
__name(normalizeEngineLines, "normalizeEngineLines");
function normalizeHexagramNames(raw, lines) {
  const originalName = hexagramNameFromLines(lines);
  const changedName = hexagramNameFromLines(lines, true);
  if (raw.originalName !== originalName) {
    throw new Error(`六爻引擎本卦校验失败: 期望${originalName}，实际${raw.originalName}`);
  }
  raw.changedName = changedName;
  const moving = lines.some(v=>v===6||v===9);
  raw.hexagramRelations = getLiuyaoHexagramRelations(originalName, changedName, moving);
  raw.fanfuRelations = getLiuyaoFanFuRelations(originalName, changedName, moving);
  return raw;
}
__name(normalizeHexagramNames, "normalizeHexagramNames");
function mapCategory(category) {
  if (category === "relationship")
    return "ganqing";
  if (category === "career")
    return "shiye";
  if (category === "wealth")
    return "caifu";
  return "general";
}
__name(mapCategory, "mapCategory");
function getHexagramData(name) {
  const data = hexagramsData.find((item) => item.name === name);
  if (!data)
    throw new Error(`缺少六十四卦资料: ${name}`);
  return data;
}
__name(getHexagramData, "getHexagramData");
function getHexagramText(name) {
  const data = getHexagramData(name);
  return {
    id: data.id,
    name: data.name,
    symbol: String.fromCodePoint(19904 + data.id - 1),
    trigramSymbol: data.symbol,
    upper: data.upper,
    lower: data.lower,
    guaCi: data.description,
    yaoCi: [...data.yaoCi ?? []],
    yongCi: data.yongCi
  };
}
__name(getHexagramText, "getHexagramText");
function normalizeTextualEvidence(primary, changed, movingLines) {
  const output = [
    { id: "liuyao-text-primary-gua", kind: "本卦卦辞", text: primary.guaCi, source: primary.name },
    { id: "liuyao-text-changed-gua", kind: "变卦卦辞", text: changed.guaCi, source: changed.name }
  ];
  for (const position of movingLines) {
    const primaryText = primary.yaoCi[position - 1];
    const changedText = changed.yaoCi[position - 1];
    if (primaryText)
      output.push({ id: `liuyao-text-primary-line-${position}`, kind: "本卦动爻爻辞", text: primaryText, source: `${primary.name}第${position}爻` });
    if (changedText)
      output.push({ id: `liuyao-text-changed-line-${position}`, kind: "变卦对应爻辞", text: changedText, source: `${changed.name}第${position}爻` });
  }
  return output;
}
__name(normalizeTextualEvidence, "normalizeTextualEvidence");
function normalizeStructuralEvidence(analysis) {
  const output = [];
  output.push({ id: analysis.selectionFact.key, kind: "用神", text: analysis.selectionFact.promptText, source: "用神候选与盘面匹配" });
  for (const item of analysis.lineFacts)
    output.push({ id: item.key, kind: "逐爻", text: item.promptText, source: `第${item.position}爻` });
  for (const item of analysis.hiddenSpiritFacts)
    output.push({ id: item.key, kind: "伏神", text: item.promptText, source: `第${item.position}爻伏神` });
  for (const item of analysis.structureFacts)
    output.push({ id: item.key, kind: item.kind, text: item.promptText, source: item.originalText });
  for (const item of analysis.counterEvidenceFacts)
    output.push({ id: item.key, kind: "反证", text: item.promptText, source: item.candidateLabel });
  for (const item of analysis.timingFacts)
    output.push({ id: item.key, kind: "应期条件", text: item.promptText, source: item.type });
  return output;
}
__name(normalizeStructuralEvidence, "normalizeStructuralEvidence");
function yaoGlyph(value, changed = false) {
  const yang = value === 7 || value === 9;
  const resolvedYang = changed && (value === 6 || value === 9) ? !yang : yang;
  return resolvedYang ? "━━━━━━" : "━━  ━━";
}
__name(yaoGlyph, "yaoGlyph");
function renderDiagram(chart, primary, changed) {
  const labels = ["初爻", "二爻", "三爻", "四爻", "五爻", "上爻"];
  const lines = [
    `本卦 ${primary.symbol} ${primary.name}　→　变卦 ${changed.symbol} ${changed.name}`,
    "",
    "| 六神 | 爻位 | 六亲纳甲 | 世应 | 本卦爻象 | 动 | 变卦爻象 | 变爻 / 伏神 |",
    "|:---:|:---:|:---:|:---:|:---:|:---:|:---:|:---|"
  ];
  for (let index = 5; index >= 0; index -= 1) {
    const detail = chart.yaosDetail[index];
    const value = chart.yaoArray[index];
    const marker = value === 9 ? "○" : value === 6 ? "×" : "";
    const role = detail.isWorld ? "世" : detail.isResponse ? "应" : "";
    const hidden = chart.hiddenSpirits?.find((item) => item.position === index + 1);
    const notes = [];
    if (detail.changedYao)
      notes.push(`化${detail.changedYao.liuqin}${detail.changedYao.dizhi}${detail.changedYao.wuxing}`);
    if (hidden)
      notes.push(`伏${hidden.sixRelative}${hidden.najiaDizhi}${hidden.wuxing}`);
    lines.push(`| ${detail.sixGod} | ${labels[index]} | ${detail.sixRelative}${detail.najiaDizhi}${detail.wuxing} | ${role} | \`${yaoGlyph(value)}\` | ${marker} | \`${yaoGlyph(value, true)}\` | ${notes.join("<br>")} |`);
  }
  return lines.join("\n");
}
__name(renderDiagram, "renderDiagram");
function calculateLiuyao(input) {
  validateInput(input);
  const resolvedTime = resolveDate(input.castTime);
  const derived = deriveCast(input, resolvedTime.date, resolvedTime.timeZone);
  const engineDate = new Date(resolvedTime.date.getTime() + (resolvedTime.timeZone - 8) * 60 * 60 * 1e3);
  const raw = normalizeEngineLines(normalizeHexagramNames(generateLiuyao(engineDate, { method: "manual", yaos: toEngineLineOrder(derived.lines) }), derived.lines), derived.lines);
  const analysis = analyzeLiuyaoEvidence(raw, {
    topic: mapCategory(input.category),
    usefulGodRelative: input.usefulGodRelative
  });
  const movingLines = raw.changingYaos.filter((item) => item.isChanging).map((item) => item.position);
  const primary = getHexagramText(raw.originalName);
  const changed = getHexagramText(raw.changedName ?? raw.originalName);
  return {
    schemaVersion: "aceworld-liuyao-chart.v1",
    engineVersions: { wrapper: LIUYAO_ALGORITHM_VERSION, engine: LIUYAO_ENGINE_VERSION },
    question: {
      text: input.question.trim(),
      category: input.category,
      usefulGodRelative: input.usefulGodRelative
    },
    cast: {
      method: input.method,
      numbers: derived.numbers,
      formula: derived.formula,
      upperTrigramNumber: derived.upper,
      lowerTrigramNumber: derived.lower,
      movingLine: derived.moving,
      lines: [...raw.yaoArray],
      localDateTime: resolvedTime.localDateTime,
      timeZone: resolvedTime.timeZone,
      timestamp: resolvedTime.date.getTime()
    },
    calendar: { ganzhi: raw.ganzhi, voidBranches: raw.voidBranches },
    hexagrams: { primary, changed, movingLines },
    lines: raw.yaosDetail,
    hiddenSpirits: raw.hiddenSpirits ?? [],
    structures: {
      palace: raw.palace,
      palaceStage: raw.palaceStage,
      hexagramRelations: raw.hexagramRelations,
      fanfuRelations: raw.fanfuRelations,
      specialPattern: raw.specialPattern,
      specialAdvice: raw.specialAdvice,
      sanheWithDay: raw.sanheWithDay,
      sanheWithMonth: raw.sanheWithMonth
    },
    interpretation: {
      weights: { texts: 0.3, structure: 0.7 },
      textualEvidence: normalizeTextualEvidence(primary, changed, movingLines),
      structuralEvidence: normalizeStructuralEvidence(analysis),
      analysis
    },
    diagram: renderDiagram(raw, primary, changed)
  };
}
__name(calculateLiuyao, "calculateLiuyao");
export {
  LIUYAO_ALGORITHM_VERSION,
  LIUYAO_ENGINE_VERSION,
  calculateLiuyao
};
