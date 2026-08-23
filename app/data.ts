export type MuseumCard = {
  slug: string;
  name: string;
  area: string;
  score: number;
  tags: string[];
  note: string;
  visitLabel: string;
  accent: "bronze" | "jade" | "ink";
  category: "历史艺术" | "自然科学" | "现当代艺术" | "城市文化";
  free: boolean;
  familyFriendly: boolean;
};

export type ExhibitionCard = {
  slug: string;
  closingDate: string;
  startsAt: string;
  endsAt: string;
  title: string;
  museum: string;
  museumSlug: string;
  status: string;
  venue: string;
  summary: string;
  ticket: string;
  sourceUrl: string;
};

export const featuredMuseums: MuseumCard[] = [
  {
    slug: "shanghai-museum-east",
    name: "上海博物馆东馆",
    area: "浦东新区",
    score: 9.3,
    tags: ["古代艺术", "值得专程", "免费"],
    note: "青铜、书画与陶瓷馆藏尤其出色，适合第一次系统了解中国古代艺术。",
    visitLabel: "建议 3–4 小时",
    accent: "bronze",
    category: "历史艺术",
    free: true,
    familyFriendly: true,
  },
  {
    slug: "shanghai-natural-history-museum",
    name: "上海自然博物馆",
    area: "静安区",
    score: 9.1,
    tags: ["亲子首选", "自然科学", "需预约"],
    note: "展陈互动丰富，从生命演化到上海生态，孩子和大人都能找到兴趣点。",
    visitLabel: "建议半天",
    accent: "jade",
    category: "自然科学",
    free: false,
    familyFriendly: true,
  },
  {
    slug: "west-bund-museum",
    name: "西岸美术馆",
    area: "徐汇滨江",
    score: 8.8,
    tags: ["当代艺术", "建筑空间", "特展"],
    note: "适合把看展与滨江散步安排在一起，出发前建议先确认当期展览。",
    visitLabel: "建议 2–3 小时",
    accent: "ink",
    category: "现当代艺术",
    free: false,
    familyFriendly: false,
  },
  {
    slug: "shanghai-history-museum",
    name: "上海市历史博物馆",
    area: "黄浦区",
    score: 8.7,
    tags: ["城市历史", "建筑", "免费"],
    note: "从城市变迁切入上海历史，叙事清晰，建筑本身也值得细看。",
    visitLabel: "建议 2–3 小时",
    accent: "bronze",
    category: "城市文化",
    free: true,
    familyFriendly: true,
  },
  {
    slug: "power-station-of-art",
    name: "上海当代艺术博物馆",
    area: "黄浦区",
    score: 8.5,
    tags: ["当代艺术", "工业建筑", "免费常设"],
    note: "由老电厂改造的艺术空间，展览尺度开阔，适合关注建筑与当代文化的人。",
    visitLabel: "建议 2 小时",
    accent: "ink",
    category: "现当代艺术",
    free: true,
    familyFriendly: false,
  },
  {
    slug: "shanghai-astronomy-museum",
    name: "上海天文馆",
    area: "浦东新区",
    score: 9.0,
    tags: ["亲子热门", "天文科学", "需抢票"],
    note: "沉浸式理解宇宙尺度与天文探索，内容密度高，建议预留完整半天。",
    visitLabel: "建议半天",
    accent: "jade",
    category: "自然科学",
    free: false,
    familyFriendly: true,
  },
];

export const museumDetails: Record<string, {
  address: string;
  hours: string;
  ticket: string;
  verdict: string;
  reservationUrl?: string;
  sourceUrl: string;
  sourceLabel: string;
  verifiedAt: string;
  phone?: string;
  transport: string;
  tips: string[];
  scores: { label: string; value: number }[];
  highlights: { name: string; period: string; intro: string }[];
}> = {
  "shanghai-museum-east": {
    address: "上海市浦东新区世纪大道1952号",
    hours: "10:00–18:00，17:00停止入场；周二闭馆（国定节假日除外）",
    ticket: "基本陈列免费，散客免预约；数字馆、古代文明探索宫等互动空间仍需专项预约，收费特展另行购票",
    verdict: "古代艺术门类完整、展陈规模大，第一次去应优先安排青铜、书画和陶瓷馆。",
    reservationUrl: "https://www.shanghaimuseum.cn/mu/frontend/pg/service/visit-east",
    sourceUrl: "https://www.shanghaimuseum.cn/mu/frontend/pg/service/visit-east",
    sourceLabel: "上海博物馆官方参观须知",
    verifiedAt: "2026-08-23",
    phone: "021-60226699",
    transport: "地铁2号线上海科技馆站附近；散客从B1层东门（近丁香路）刷有效身份证件入馆。",
    tips: ["散客基本陈列免预约", "数字馆与古代文明探索宫需专项预约", "未满12周岁须由成年人全程陪同", "客流达到承载量时可能临时限流"],
    scores: [{ label: "馆藏", value: 9.6 }, { label: "展览", value: 9.2 }, { label: "体验", value: 9.0 }, { label: "亲子", value: 8.8 }, { label: "专程价值", value: 9.5 }],
    highlights: [
      { name: "中国古代青铜馆", period: "常设展", intro: "东馆首个开放的核心展馆，以中国青铜文明的发展脉络组织馆藏。" },
      { name: "中国历代书画馆", period: "常设展", intro: "书画展品对光照敏感，常有轮换；到馆当天应先确认当前展出名录。" },
    ],
  },
  "shanghai-natural-history-museum": {
    address: "上海市静安区北京西路510号（静安雕塑公园内）",
    hours: "9:00–17:00，16:00停止入馆；周二闭馆（国定假日除外）",
    ticket: "成人30元、60–69岁老人25元、学生12元；实行线上实名购票和身份证检票，可提前7日预约",
    verdict: "十个常设主题展区信息量很大，亲子家庭不要贪多，围绕孩子感兴趣的两三个主题参观效果更好。",
    reservationUrl: "https://ticket.sstm.org.cn/portal/index.html",
    sourceUrl: "https://www.snhm.org.cn/cgfw/cgzx.htm",
    sourceLabel: "上海自然博物馆官方参观咨询",
    verifiedAt: "2026-08-23",
    phone: "021-62620116",
    transport: "地铁13号线自然博物馆站可达；馆内无公众停车场，官方建议搭乘公共交通。",
    tips: ["实行线上实名制购票", "所有观众可提前7日购票或预约", "入馆须携带购票使用的有效证件原件", "剧场和探索中心活动需要另行预约"],
    scores: [{ label: "馆藏", value: 9.2 }, { label: "展览", value: 9.0 }, { label: "体验", value: 9.1 }, { label: "亲子", value: 9.7 }, { label: "专程价值", value: 9.2 }],
    highlights: [
      { name: "马门溪龙与黄河古象", period: "明星标本", intro: "官方文旅资料列出的代表性展品，是理解大型古生物展陈的第一站。" },
      { name: "宇宙大爆炸剧场", period: "需另预约", intro: "位于二楼起源之谜展区，场次和预约规则需在参观当日再次确认。" },
    ],
  },
  "west-bund-museum": {
    address: "上海市徐汇区龙腾大道2600号",
    hours: "周二至周日11:00–18:00，17:00停止入场；周一闭馆，法定节假日开馆",
    ticket: "按当期展览购票；免费公众导览须通过官方微信公众号或小程序预约，并持当日展览门票参加",
    reservationUrl: "https://wbmshanghai.com/zh-hans/page/visit",
    sourceUrl: "https://wbmshanghai.com/zh-hans/page/visit",
    sourceLabel: "西岸美术馆官方参观指南",
    verifiedAt: "2026-08-23",
    phone: "021-31011015",
    transport: "地铁11号线云锦路站步行约10分钟；设滨江和龙腾大道两个入口。",
    tips: ["票价随当期展览变化", "免费公众导览也需预约", "参加导览须同时持有当日展览门票", "馆内提供寄存、语音导览和无障碍设施"],
    scores: [{ label: "馆藏", value: 8.2 }, { label: "展览", value: 9.1 }, { label: "体验", value: 9.2 }, { label: "亲子", value: 7.5 }, { label: "专程价值", value: 8.8 }],
    highlights: [{ name: "当期主题展", period: "展览轮换", intro: "这里的参观价值取决于当期展览，购票前应先查看官方展览列表。" }, { name: "滨江与建筑空间", period: "观展延伸", intro: "馆内参观可与徐汇滨江步行组合，建议避开闭馆前匆忙到访。" }],
  },
  "shanghai-history-museum": {
    address: "上海市黄浦区南京西路325号",
    hours: "周二至周日9:00–17:00，16:00停止入馆；周一闭馆（法定节假日除外）",
    ticket: "免费开放，无需预约；收费特展以官方公告为准",
    sourceUrl: "https://www.shanghai.gov.cn/huangpu/index.html",
    sourceLabel: "上海市人民政府黄浦区文博信息",
    verifiedAt: "2026-08-23",
    transport: "地铁1、2、8号线人民广场站步行可达，场馆位于南京西路325号原跑马总会大楼。",
    tips: ["基本陈列无需预约", "东楼与西楼内容侧重不同", "建筑本身是重要参观对象", "收费特展以临时公告为准"],
    verdict: "以六千多年上海历史为主线，适合作为理解这座城市的第一堂现场课。",
    scores: [{ label: "馆藏", value: 8.7 }, { label: "展览", value: 8.5 }, { label: "体验", value: 8.8 }, { label: "亲子", value: 8.6 }, { label: "专程价值", value: 8.5 }],
    highlights: [{ name: "上海古代历史陈列", period: "基本陈列", intro: "从区域早期文明出发，建立上海历史的长时段视角。" }, { name: "上海近代历史陈列", period: "基本陈列", intro: "以城市变迁和社会生活为线索，是第一次了解近代上海的重点。" }],
  },
  "power-station-of-art": {
    address: "上海市黄浦区苗江路678号",
    hours: "周二至周日11:00–19:00，18:00停止入场；周一闭馆（法定节假日除外）",
    ticket: "特展收费，具体票价以当期展览公告为准",
    sourceUrl: "https://whlyj.sh.gov.cn/msg/20250928/db0cbc0a1edf478f99c4900522a56e3b.html",
    sourceLabel: "上海市文化和旅游局美术馆名录",
    verifiedAt: "2026-08-23",
    transport: "地铁4号线南浦大桥站后步行前往；滨江区域适合与南外滩步行组合。",
    tips: ["是否收费取决于当期展览", "大型空间参观步行量较大", "出发前先确认当期展览", "周一闭馆"],
    verdict: "大型工业空间适合尺度较大的当代艺术项目，是否专程前往应先看当期展览。",
    scores: [{ label: "馆藏", value: 7.8 }, { label: "展览", value: 8.9 }, { label: "体验", value: 8.6 }, { label: "亲子", value: 7.2 }, { label: "专程价值", value: 8.4 }],
    highlights: [{ name: "当期大型特展", period: "展览轮换", intro: "PSA以展览项目见长，出发前先确认当前展览是否符合兴趣。" }, { name: "原南市发电厂建筑", period: "建筑空间", intro: "高挑工业空间与烟囱是参观体验的重要组成部分。" }],
  },
  "shanghai-astronomy-museum": {
    address: "上海市浦东新区临港大道380号",
    hours: "9:30–17:00，16:00停止入馆；周一闭馆（国定节假日除外）",
    ticket: "成人30元、学生15元、60–69岁老人及现役军人家属25元；通过官方购票小程序实名购票",
    reservationUrl: "https://ticket.sstm.org.cn/portal/index.html",
    sourceUrl: "https://www.sstm-sam.org.cn/education/",
    sourceLabel: "上海天文馆官方网站",
    verifiedAt: "2026-08-23",
    phone: "021-50908563",
    transport: "地铁16号线滴水湖站后换乘公交或短途交通；从市中心出发应预留较长通勤时间。",
    tips: ["热门日期建议提前抢票", "入馆与临展可能需要分别购票", "球幕影院等项目有独立场次", "建议预留半天并控制展区取舍"],
    verdict: "位置较远但内容与建筑都具备专程价值，热门日期应把抢票和交通时间一起纳入计划。",
    scores: [{ label: "馆藏", value: 8.8 }, { label: "展览", value: 9.2 }, { label: "体验", value: 9.3 }, { label: "亲子", value: 9.6 }, { label: "专程价值", value: 9.3 }],
    highlights: [{ name: "家园、宇宙、征程", period: "三大主题展区", intro: "从太阳系环境延伸到宇宙结构与人类探索，构成完整参观主线。" }, { name: "圆洞天窗、倒转穹顶、球幕影院", period: "建筑与体验", intro: "三个圆形元素共同表达天体运行，是展览之外不能错过的空间体验。" }],
  },
};

export const featuredExhibitions: ExhibitionCard[] = [
  { slug: "on-top-of-the-world-tree", startsAt: "2026-07-09", endsAt: "2027-11-14", closingDate: "11.14", title: "世界树之巅：美洲古代文明大展", museum: "上海博物馆人民广场馆", museumSlug: "shanghai-museum-peoples-square", status: "全馆大展 · 须购票", venue: "一至三楼展厅", summary: "人民广场馆在整个展期内仅展出本展，以墨西哥、秘鲁等地古代文明为主线；想看上博中国古代艺术常设展应前往东馆。", ticket: "须通过上博官方微信小程序、携程或现场售票处预约购票", sourceUrl: "https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/I00005037" },
  { slug: "only-trees-know", startsAt: "2026-05-01", endsAt: "2026-08-31", closingDate: "08.31", title: "只有树知道", museum: "上海自然博物馆", museumSlug: "shanghai-natural-history-museum", status: "即将闭幕", venue: "B1临展厅", summary: "12位国内外艺术家的22组作品，以当代艺术连接自然科学与人文思考，重新理解树木、森林及其生态网络。", ticket: "须购买上海自然博物馆参观票", sourceUrl: "https://www.snhm.org.cn/lzdy/lzIndex.htm" },
  { slug: "rise-of-qin", startsAt: "2026-06-10", endsAt: "2026-09-07", closingDate: "09.07", title: "肇兴中国：秦·大一统之路", museum: "上海博物馆东馆", museumSlug: "shanghai-museum-east", status: "本季重点", venue: "一楼第一特展厅", summary: "汇聚甘肃、陕西最新秦文化考古成果及上博馆藏，系统呈现秦从西周附庸走向大一统国家的历程。", ticket: "票务以官方展览页面和小程序为准", sourceUrl: "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/E00004236" },
  { slug: "pearls-returned-home-ii", startsAt: "2026-06-26", endsAt: "2026-10-07", closingDate: "10.07", title: "珠还合浦：静观楼藏画（第二期）", museum: "上海博物馆东馆", museumSlug: "shanghai-museum-east", status: "书画轮展", venue: "二楼中国历代书画馆", summary: "静观楼藏中国书画专题第二期。书画类展品对光照敏感，建议在轮换展期内安排参观。", ticket: "基本陈列免费，散客免预约", sourceUrl: "https://www.shanghaimuseum.net/mu/frontend/pg/en/exhibition" },
  { slug: "suzhou-creek-history", startsAt: "2026-07-18", endsAt: "2026-10-07", closingDate: "10.07", title: "从元代水闸到外白渡桥", museum: "上海市历史博物馆", museumSlug: "shanghai-history-museum", status: "城市历史", venue: "东楼一楼", summary: "以近200件文物、影像和数字互动呈现苏州河从史前文明、工业发展到当代治理的城市长卷。", ticket: "免费，无需预约", sourceUrl: "https://shpt.gov.cn/wlj-zfbm/xwdt-wlj/20260716/971502.html" },
  { slug: "qing-imperial-costume", startsAt: "2026-07-07", endsAt: "2026-10-07", closingDate: "10.07", title: "国采：故宫藏清代帝后服饰展", museum: "上海世博会博物馆", museumSlug: "world-expo-museum", status: "故宫服饰特展", venue: "1、2、3号临展厅", summary: "以故宫博物院藏清代帝后服饰为核心，结合制度、工艺和宫廷生活理解服饰背后的等级与礼仪。", ticket: "特展需单独购票，基本陈列仍免费", sourceUrl: "https://www.expo-museum.org/" },
  { slug: "shanghai-jiangnan-photography", startsAt: "2026-06-25", endsAt: "2026-09-27", closingDate: "09.27", title: "镜揽沪韵・影绘江南", museum: "上海城市规划展示馆", museumSlug: "urban-planning-exhibition-center", status: "当期展览", venue: "具体展厅以现场导览为准", summary: "从影像视角观察上海城市风貌与江南文化关系，可与馆内城市规划常设展对照观看。", ticket: "场馆免费实名预约", sourceUrl: "https://www.supec.org.cn/index.html?header=index" },
  { slug: "reshaping-landscapes", startsAt: "2025-04-29", endsAt: "2026-10-18", closingDate: "10.18", title: "重塑景观：蓬皮杜中心典藏展（四）", museum: "西岸美术馆", museumSlug: "west-bund-museum", status: "正在展出", venue: "展厅1、2", summary: "西岸美术馆与蓬皮杜中心合作项目的典藏展第四期，以现当代艺术重新审视景观及其文化含义。", ticket: "按官方当期票价购票", sourceUrl: "https://wbmshanghai.com/zh-hans/exhibition" },
  { slug: "astronomy-in-chinese-poetry", startsAt: "2026-07-18", endsAt: "2027-01-17", closingDate: "01.17", title: "天地星语：中国诗文里的天文", museum: "上海天文馆", museumSlug: "shanghai-astronomy-museum", status: "人文 × 科学", venue: "B1临展厅", summary: "以日、月、星三个篇章连接经典诗文与古天文知识，并设置“神游东方宇宙”MR沉浸体验。", ticket: "临展20元；临展与MR套票68元，最终以场馆为准", sourceUrl: "https://www.meet-in-shanghai.net/cn/museum/heaven-earth-and-star-language%E2%80%94astronomy-in-chinese-poetry-and-prose-891885/" },
  { slug: "transient-possession-lasting-delight", startsAt: "2026-06-17", endsAt: "2027-02-22", closingDate: "02.22", title: "暂得于己，快然自足：暂得楼捐赠明清瓷器", museum: "上海博物馆东馆", museumSlug: "shanghai-museum-east", status: "馆藏专题", venue: "三楼中国古代陶瓷馆尾厅", summary: "以上海博物馆获赠的暂得楼明清瓷器为核心，呈现私人收藏转化为公共文化资源的过程。", ticket: "基本陈列免费，散客免预约", sourceUrl: "https://www.shanghaimuseum.net/mu/frontend/pg/en/exhibition" },
  { slug: "computing-worlds", startsAt: "2026-09-24", endsAt: "2027-02-14", closingDate: "02.14", title: "计算万千世界", museum: "西岸美术馆", museumSlug: "west-bund-museum", status: "即将开展", venue: "展厅3", summary: "西岸美术馆与蓬皮杜中心五年展陈合作项目的特展单元，将于9月24日开放。", ticket: "票务信息待官方进一步发布", sourceUrl: "https://wbmshanghai.com/zh-hans/exhibition" },
];

export const featuredRoute = {
  slug: "peoples-square-three-museums",
  title: "人民广场三馆漫游",
  summary: "历史、城市与艺术，一条适合第一次来上海的文化路线。",
  stops: [
    { time: "09:30", museum: "上海博物馆人民广场馆" },
    { time: "13:30", museum: "上海市历史博物馆" },
    { time: "16:00", museum: "上海当代艺术博物馆" },
  ],
};
