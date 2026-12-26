// Yunnan route: editorial preview; dates, package price and reservations are not confirmed.
// Keep route facts, localized copy, city and experience photography in this single Trip.
// The shared page, gallery, registry cards and application filtering consume this record.
import type { Trip, EditorialPhoto, ExperienceItem, ExperienceCategory, ItineraryDay, Landmark, RouteIntroPanel, CityGuide, HighlightCard } from '../types';
import { SEASON_YEAR, summerRoute } from '../season';

const photos: Record<string, EditorialPhoto> = {
  "city-kunming": {
    "src": "/images/places/yunnan-city-kunming.jpg",
    "alt": "Golden Horse and Jade Rooster archways in Kunming, with people crossing the plaza",
    "altZh": "昆明金马碧鸡坊与广场上的行人",
    "credit": "Zhangzhugang · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kunming_Jinma_Biji_Fang_20250813_183853.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "city-lijiang": {
    "src": "/images/places/yunnan-city-lijiang.jpg",
    "alt": "Illuminated rooftops of the Old Town of Lijiang at night",
    "altZh": "夜幕下灯火点点的丽江古城屋顶",
    "credit": "chensiyuan · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:1_lijiang_old_town_night.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "city-dali": {
    "src": "/images/places/yunnan-city-dali.jpg",
    "alt": "Dali Old Town streets and Bai-style rooftops beneath the mountains",
    "altZh": "苍山脚下的大理古城街巷与白族风格屋顶",
    "credit": "chensiyuan · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:1_dali_old_town_yunnan_2012.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "eat-noodles": {
    "src": "/images/places/yunnan-eat-noodles.jpg",
    "alt": "A restaurant table with Kunming crossing-the-bridge rice noodles and sides",
    "altZh": "昆明餐桌上的过桥米线与各式配菜",
    "credit": "Baycrest · CC BY-SA 2.5 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Crossing_the_Bridge_Noodle_at_Qian_Xiang_Yuan.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.5",
    "position": "50% 50%"
  },
  "eat-mushrooms": {
    "src": "/images/places/yunnan-eat-mushrooms.jpg",
    "alt": "Yunnan mushroom hotpot ingredients laid out beside the cooking pot",
    "altZh": "云南菌菇火锅餐桌，锅旁摆满各种菌菇食材",
    "credit": "Hhhlx · CC BY 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mushroom_hot_pot_in_Yunnan.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "position": "50% 50%"
  },
  "eat-rushan": {
    "src": "/images/places/yunnan-eat-rushan.jpg",
    "alt": "A Dali Old Town street stall serving grilled rushan cheese and rice cakes",
    "altZh": "大理古城街头摊位的烤乳扇和烧饵块",
    "credit": "David Hall · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E5%8F%A4%E5%9F%8E%E7%83%A7%E9%A5%B5%E5%9D%97%E3%80%81%E7%83%A4%E4%B9%B3%E6%89%87.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "eat-flowercake": {
    "src": "/images/places/yunnan-eat-flowercake.jpg",
    "alt": "Fresh rose flower cakes lined up on a tray at a Dali Old Town shop",
    "altZh": "大理古城店家托盘中摆好的玫瑰鲜花饼",
    "credit": "Liuxingy · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E5%8F%A4%E5%9F%8E%E7%8E%AB%E7%91%B0%E9%B2%9C%E8%8A%B1%E9%A5%BC.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "see-greenlake": {
    "src": "/images/places/yunnan-see-greenlake.jpg",
    "alt": "Willow-lined Green Lake Park in Kunming with small boats and a bridge",
    "altZh": "昆明翠湖公园，柳树、桥与水上的小船",
    "credit": "Daderot · Public domain (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Green_Lake_Park,_Kunming,_China_-_DSC01583.JPG",
    "licenseUrl": "https://creativecommons.org/publicdomain/mark/1.0/",
    "position": "50% 50%"
  },
  "see-canals": {
    "src": "/images/places/yunnan-see-canals.jpg",
    "alt": "People strolling beside the canal and stone bridge in Lijiang Old Town",
    "altZh": "丽江古城科贡坊附近水渠、石桥与行人",
    "credit": "BrokenSphere · CC BY-SA 3.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kegong_Square_canal_1.JPG",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "position": "50% 50%"
  },
  "see-snowmountain": {
    "src": "/images/places/yunnan-see-snowmountain.jpg",
    "alt": "Jade Dragon Snow Mountain as seen from Lijiang city",
    "altZh": "从丽江市区远眺玉龙雪山",
    "credit": "CEphoto, Uwe Aranas · CC BY-SA 3.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Lijiang_Yunnan_China_Jade-Dragon-Snow-Mountain-01.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "position": "50% 50%"
  },
  "see-erhai": {
    "src": "/images/places/yunnan-see-erhai.jpg",
    "alt": "Fishing and leisure boats along Erhai Lake beneath the mountains",
    "altZh": "苍山与洱海岸边的小船",
    "credit": "Tommy Wong · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E6%B4%B1%E6%B5%B7_-_8337383147.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "try-tea": {
    "src": "/images/places/yunnan-try-tea.jpg",
    "alt": "Shelves of locally sold tea in a Kunming tea shop",
    "altZh": "昆明茶叶店里陈列的各式茶叶",
    "credit": "Lucas Bergstrom · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tea_shop_Kunming.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "try-tiedye": {
    "src": "/images/places/yunnan-try-tiedye.jpg",
    "alt": "Bai tie-dye fabric being tied before dyeing, Xizhou, Dali",
    "altZh": "大理喜洲扎染，染色前扎结的布料",
    "credit": "Kcx36 · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E5%96%9C%E6%B4%B2%E6%89%8E%E6%9F%93.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "try-dongba": {
    "src": "/images/places/yunnan-try-dongba.jpg",
    "alt": "A Dongba practitioner writing traditional Naxi pictographs near Lijiang",
    "altZh": "丽江附近东巴传承者书写纳西东巴文字",
    "credit": "Popolon · CC BY-SA 3.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dongba_oracle_calligraphiant.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "position": "50% 50%"
  },
  "try-cycle": {
    "src": "/images/places/yunnan-try-cycle.jpg",
    "alt": "Bicycles beside Erhai Ecological Corridor in Dali",
    "altZh": "大理洱海生态廊道边停放的自行车",
    "credit": "Kcx36 · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E6%B4%B1%E6%B5%B7%E7%94%9F%E6%80%81%E5%BB%8A%E9%81%93%E8%87%AA%E8%A1%8C%E8%BD%A6_01.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "go-kunming": {
    "src": "/images/places/yunnan-go-kunming.jpg",
    "alt": "Street food vendors working on a Kunming pavement",
    "altZh": "昆明街边正在经营的小吃摊",
    "credit": "David Stanley from Nanaimo, Canada · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chinese_Food_Vendors_(48599394157).jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "go-lijiang": {
    "src": "/images/places/yunnan-go-lijiang.jpg",
    "alt": "Warmly lit Lijiang canal and old-town buildings at night",
    "altZh": "丽江古城夜晚的暖色灯光与水渠",
    "credit": "ShuQizhe · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Old_Town_of_Lijiang_at_night_20260221-3.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "go-dali": {
    "src": "/images/places/yunnan-go-dali.jpg",
    "alt": "A vegetable stall and lively shoppers at a Dali market",
    "altZh": "大理菜市场里的菜摊与往来顾客",
    "credit": "Richard Weil · CC BY-SA 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E5%A4%A7%E7%90%86%E4%B8%80%E8%8F%9C%E5%B8%82%E5%9C%BA.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "position": "50% 50%"
  },
  "go-freeday": {
    "src": "/images/places/yunnan-go-freeday.jpg",
    "alt": "A quiet square with Bai architecture in Xizhou Old Town",
    "altZh": "大理喜洲古镇街边安静广场与白族建筑",
    "credit": "Mx. Granger · CC0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xizhou_Old_Town.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "position": "50% 50%"
  }
};
const photo = (key: string): EditorialPhoto => {
  const result = photos[key];
  if (!result) throw new Error('Missing Yunnan photo: ' + key);
  return result;
};
const experienceItem = (key: string, label: string, labelZh: string): ExperienceItem => ({ label, labelZh, photo: photo(key) });
const experience: ExperienceCategory[] = [
  {
    key: 'eat', title: 'Eat', titleZh: '吃 · Eat',
    tagline: 'A province you can taste, one shared table at a time.', taglineZh: '一张桌、一碗粉，吃出云南的山野与日常。',
    more: 'Local bakeries, seasonal ingredients and market snacks along the way.', moreZh: '还有街巷里的小吃、应季食材与本地小店。',
    items: [
      experienceItem('eat-noodles','Crossing-the-bridge rice noodles','过桥米线'),
      experienceItem('eat-mushrooms','Seasonal mushrooms at a local restaurant','尝尝当地餐厅的应季菌菇'),
      experienceItem('eat-rushan','Dali’s Bai-style rushan cheese','大理白族乳扇'),
      experienceItem('eat-flowercake','Yunnan fresh-flower cakes','云南鲜花饼'),
    ],
  },
  {
    key: 'see', title: 'See', titleZh: '看 · See',
    tagline: 'From the Spring City to snow-capped peaks and a lake that looks like a sea.', taglineZh: '春城的绿、丽江的雪山、大理的海。',
    more: 'Look closely at courtyards, markets and water systems, not just the landmarks.', moreZh: '不只看地标，也看看院落、水系和当地人的生活。',
    items: [
      experienceItem('see-greenlake','Green Lake, Kunming','昆明翠湖'),
      experienceItem('see-canals','Lijiang Old Town canals','丽江古城水巷'),
      experienceItem('see-snowmountain','Jade Dragon Snow Mountain landscape','玉龙雪山风光'),
      experienceItem('see-erhai','Erhai Lake and the Cangshan backdrop','苍山洱海'),
    ],
  },
  {
    key: 'try', title: 'Try', titleZh: '试 · Try',
    tagline: 'A few things you can actually do, not just watch.', taglineZh: '真正走进生活，动手体验，而不只是旁观。',
    more: 'Craft visits and outdoor activities depend on local availability and weather.', moreZh: '手作体验和户外活动根据当地接待及天气灵活调整。',
    items: [
      experienceItem('try-tea','Taste Yunnan tea and learn about its origins','品尝云南茶，了解茶文化'),
      experienceItem('try-tiedye','Bai indigo tie-dye craft','白族扎染手作'),
      experienceItem('try-dongba','Discover Naxi Dongba heritage','了解纳西族东巴文化'),
      experienceItem('try-cycle','An easy lakeside walk or cycle','洱海边轻松骑行或散步'),
    ],
  },
  {
    key: 'goOut', title: 'Go out', titleZh: '玩 · Go out',
    tagline: 'The best evenings are usually the ones we did not overplan.', taglineZh: '有些夜晚，不用安排得满满当当才好玩。',
    more: 'Meet the crew for dinner or take a little time to explore at your own pace.', moreZh: '一起吃顿饭，也为自己的探索留出时间。',
    items: [
      experienceItem('go-kunming','Kunming street-food stalls','昆明街头的美食小摊'),
      experienceItem('go-lijiang','Lijiang old-town evenings','丽江古城的夜晚'),
      experienceItem('go-dali','Dali markets and neighborhood cafés','大理市集和小咖啡馆'),
      experienceItem('go-freeday','A free afternoon to wander','自由探索的午后'),
    ],
  },
];

const panels: RouteIntroPanel[] = [
  {
    city: 'Kunming', cityZh: '昆明',
    tagline: 'Spring City, everyday Yunnan', taglineZh: '春城：云南日常的第一眼',
    photo: photo('city-kunming'),
    prose: 'Start where Yunnan comes together. Around Green Lake, people walk, chat and spend unhurried mornings in the park. In the old streets and flower markets, you can see how a modern provincial capital keeps its own rhythm. It is the perfect introduction before we head up into the mountains.',
    proseZh: '从云南的日常开始。翠湖边散步的人、老街里的米线铺、鲜花市场的热闹，构成了这座现代省会自己的生活节奏。在走向雪山和古镇之前，先认识一座真实的昆明。',
  },
  {
    city: 'Lijiang', cityZh: '丽江',
    tagline: 'Stone lanes, flowing water, distant snow', taglineZh: '丽江：水巷、古镇与远处的雪山',
    photo: photo('city-lijiang'),
    prose: 'Lijiang is where the old Tea Horse Road leaves its traces in the stone lanes, wooden courtyards and canals. We will explore the Naxi cultural heritage of the town and its quieter surrounding settlements, then take in the mountain landscape near Jade Dragon Snow Mountain. There is more to it than the postcard.',
    proseZh: '丽江的石板路、木构院落和流动的水巷，都留下了茶马古道的痕迹。走进纳西文化与周边更安静的村镇，再抬头看看玉龙雪山，让这里不只是一张明信片。',
  },
  {
    city: 'Dali', cityZh: '大理',
    tagline: 'Between the mountains and the water', taglineZh: '大理：苍山与洱海之间的生活',
    photo: photo('city-dali'),
    prose: 'Dali is a place to slow down. Discover Bai architecture in the old town, the blue-and-white cloth of local tie-dye workshops, and market food around Xizhou. Walk or ride beside Erhai, find a café, and spend an afternoon making the trip your own.',
    proseZh: '在大理慢下来：古城里的白族建筑、扎染作坊的蓝白布匹、喜洲的市集和小吃，再沿着洱海散步或骑车。找一家小咖啡馆，把一个下午留给自己。',
  },
];

const landmark = (name: string, nameZh: string, key: string, background: string, backgroundZh: string): Landmark => ({
  name, nameZh, image: photo(key).src, background, backgroundZh,
});
const day = (n: number, city: string, cityZh: string, title: string, titleZh: string, plan: string, planZh: string, landmarks: Landmark[]): ItineraryDay => ({
  day: 'Day ' + n, dayZh: '第' + n + '天', city, cityZh, title, titleZh, plan, planZh, landmarks,
});

const itinerary: ItineraryDay[] = [
  day(1,'Kunming','昆明','Arrive in the Spring City','抵达春城，认识同行伙伴',
    'Arrive in Kunming, settle in, go through the practical arrival and safety briefing, and meet the group over an informal local dinner. Keep the first evening easy.',
    '抵达昆明，入住后进行行前安全及生活便利介绍，和伙伴们一起吃顿本地晚餐。第一晚不赶行程，适应高原环境。',
    [landmark('Kunming food streets','昆明美食街巷','go-kunming','The provincial capital has a lively street-food culture. Start with something familiar or try a regional dish together.','云南的省会拥有丰富的街头饮食文化，从一顿简单的本地饭开始认识彼此。')]),
  day(2,'Kunming','昆明','Green Lake and a market day','翠湖、老街与鲜花市场',
    'Walk around Green Lake and nearby old streets. Try a local rice-noodle lunch, then browse a tea or flower market (timing depends on opening). Plenty of time to notice everyday city life.',
    '沿翠湖与周边老街散步，午餐尝试米线；随后探访茶叶或鲜花市场（按营业时间安排），感受昆明真实的日常。',
    [landmark('Green Lake Park','翠湖公园','see-greenlake','Green Lake is a popular urban meeting place around gardens, water and walking paths.','翠湖是昆明市区的公共休闲空间，湖边花木、步道和居民的日常活动相伴。'),
     landmark('Yunnan tea and flower markets','云南茶叶与鲜花市场','try-tea','The markets show the everyday trade and hospitality behind Yunnan’s regional products.','市场里能看到云南地方物产如何进入日常交易与待客文化。')]),
  day(3,'Lijiang','丽江','Into the mountains','乘火车走向雪山',
    'Travel to Lijiang by rail, subject to the final timetable. Check in, explore the old town’s canals and stone lanes, and enjoy a relaxed evening together.',
    '拟乘火车前往丽江（以最终车次为准），入住后探索古城水巷与石板路，傍晚一起漫步、用餐。',
    [landmark('Lijiang Old Town','丽江古城','see-canals','A UNESCO World Heritage site, the old town developed along trading routes, with canals and traditional courtyard architecture.','丽江古城是世界文化遗产，沿古代商贸路线发展，保存着独特的水系与传统院落。')]),
  day(4,'Lijiang','丽江','Beyond the old town','去白沙与束河，读懂纳西文化',
    'Explore the quieter Baisha or Shuhe area and learn about Naxi heritage and Dongba writing through locally available cultural sites. Leave time for tea, photography and an unhurried walk.',
    '走访白沙或束河，结合当地开放的文化场所了解纳西族历史与东巴文字，留时间喝茶、拍照、在古村漫步。',
    [landmark('Baisha and Shuhe','白沙与束河','try-dongba','These historic settlement areas form part of the Lijiang World Heritage site. The visit focuses on living culture, not staged performances.','白沙、束河是丽江世界文化遗产的组成部分，重点了解正在延续的在地文化，而非刻意摆拍。'),
     landmark('Dongba heritage','东巴文化','try-dongba','Dongba writing and cultural traditions are part of Naxi heritage. Interpret them respectfully through a local site or guide when available.','东巴文字与文化传统是纳西族文化的重要组成部分，视当地接待安排参观或讲解。')]),
  day(5,'Lijiang','丽江','Snow mountain scenery','玉龙雪山脚下的高原风光',
    'A mountain landscape day near Jade Dragon Snow Mountain, with a gentle scenic walk and possible Blue Moon Valley visit, subject to weather, tickets and personal comfort at altitude. No summit ascent is planned.',
    '玉龙雪山周边观景，安排轻松步行及视情况探访蓝月谷。以天气、景区票务和个人高原适应状况为准，不安排登顶。',
    [landmark('Jade Dragon Snow Mountain area','玉龙雪山景区周边','see-snowmountain','The mountain range dominates the Lijiang landscape. Weather and altitude call for a flexible, low-exertion visit.','玉龙雪山是丽江的标志性山地景观，天气和海拔决定实际活动安排，以低强度观景为主。')]),
  day(6,'Dali','大理','From mountain lanes to lake life','前往大理，慢下来的第一天',
    'Travel to Dali, settle in, and explore its old-town streets beneath Cangshan. Try Bai-style local food and leave the evening for cafés or a group walk.',
    '前往大理入住，沿苍山脚下的古城街巷探索，品尝白族特色食物。晚上可一起散步或找家咖啡馆坐坐。',
    [landmark('Dali Old Town','大理古城','city-dali','The old town lies between Cangshan and Erhai, with local architecture, shops and residential streets.','大理古城位于苍山与洱海之间，传统建筑、商铺和居民街巷构成当地生活。')]),
  day(7,'Dali','大理','A Bai craft and village day','喜洲、周城与白族扎染',
    'Visit Xizhou, wander around its market and courtyards, and head toward Zhoucheng to explore Bai indigo tie-dye. A hands-on session is proposed, subject to workshop availability.',
    '走访喜洲市集与传统院落，再前往周城了解白族扎染工艺。拟安排动手体验，具体以作坊接待及最终行程为准。',
    [landmark('Xizhou','喜洲古镇','go-freeday','Xizhou offers historic Bai residential architecture, markets and local food such as Xizhou baba.','喜洲有白族传统民居、集市与喜洲粑粑等本地小吃。'),
     landmark('Bai tie-dye','白族扎染','try-tiedye','Indigo tie-dye remains a living craft in the Dali region, with workshop production and contemporary applications.','蓝靛扎染在大理地区延续至今，从传统布艺到现代生活用品都能见到。')]),
  day(8,'Dali','大理','Erhai at your own pace','洱海边的自由与慢生活',
    'A relaxed lakeside walk or optional easy cycling on a suitable route, weather and safety permitting. Enjoy lunch, visit small cafés and leave part of the afternoon unplanned.',
    '在洱海边散步，或在天气与安全条件允许时体验轻松骑行。一起吃午饭、逛小店，将部分下午留给自由探索。',
    [landmark('Erhai Lake','洱海','see-erhai','The lake and mountain backdrop are central to Dali’s landscape. Respect protected shoreline areas and local traffic rules.','苍山洱海构成大理的核心自然景观，活动遵守湖岸保护与当地交通规定。')]),
  day(9,'Kunming','昆明','Back to Kunming and a final evening','返回昆明，旅程的最后一晚',
    'Return to Kunming by rail. Depending on the timetable, enjoy free time for snacks, souvenirs or a last market walk, then share a closing dinner and reflect on what surprised us most.',
    '乘火车返回昆明。根据车次安排自由活动，买小吃伴手礼或逛市场，晚上一起吃告别晚餐，分享这十天改变了什么想法。',
    [landmark('Kunming free time','昆明自由活动','go-kunming','A final afternoon to revisit everyday life, buy a locally made snack and say goodbye to the group.','最后一个下午再看看城市日常、买一点本地小吃，与伙伴们好好告别。')]),
  day(10,'Kunming','昆明','Departure','从昆明返程',
    'Check out and depart from Kunming Changshui International Airport according to individual flights. Final airport transfer arrangements will be confirmed with the route.',
    '退房，按各自航班从昆明长水国际机场返程。送机方式随最终行程确认。',
    []),
];

const cityGuides: CityGuide[] = panels.map(panel => ({
  city: panel.city, cityZh: panel.cityZh, heroImage: panel.photo!.src, heroAlt: panel.photo!.alt,
  intro: panel.tagline!, introZh: panel.taglineZh!, context: panel.prose, contextZh: panel.proseZh,
  feeling: panel.tagline!, feelingZh: panel.taglineZh!,
  explore: itinerary.filter(d => d.city === panel.city).flatMap(d => d.landmarks).map(lm => ({
    title: lm.name, titleZh: lm.nameZh, image: lm.image, description: lm.background, descriptionZh: lm.backgroundZh,
  })),
  foodHighlight: panel.city === 'Kunming'
    ? {title:'Rice noodles and flower cakes',titleZh:'米线与鲜花饼',description:'Local everyday food and snacks.',descriptionZh:'昆明日常美食与小吃。'}
    : panel.city === 'Lijiang'
    ? {title:'Yunnan tea and shared local dishes',titleZh:'云南茶与本地菜',description:'Tea and regional meals in the old town.',descriptionZh:'古城里的茶饮和地方菜。'}
    : {title:'Rushan and village snacks',titleZh:'乳扇与古镇小吃',description:'Bai-style food and market bites.',descriptionZh:'白族风味与古镇市集小吃。'},
}));

const highlightRows = [
 ['city-kunming','see-canals','see-snowmountain','city-dali','see-erhai'],
 ['eat-noodles','try-tea','try-tiedye','go-lijiang','go-dali'],
];
const highlights = (zh: boolean): HighlightCard[][] => highlightRows.map(row => row.map(key => {
  const p = photo(key);
  return {src:p.src, alt:zh?p.altZh:p.alt, caption:zh?p.altZh:p.alt};
}));
const hero = photo('city-lijiang');
const routeName = 'Kunming → Lijiang → Dali → Kunming';
const routeNameZh = '昆明 → 丽江 → 大理 → 昆明';
const summary = 'Ten days across the highlands: city markets, old Tea Horse Road towns, mountain landscapes and Bai and Naxi everyday culture. A slower side of China, shared with people who want to explore it together.';
const summaryZh = '十天穿行在云南高原：春城的市集、茶马古道的古镇、雪山洱海与白族、纳西族的日常。和一群愿意慢下来探索的人，一起认识中国的另一面。';
export const yunnanTrip: Trip = {
  kind:'trip', ...summerRoute('yunnan'),
  title:'South of the Clouds', titleZh:'彩云之南',
  subtitle:'Kunming · Lijiang · Dali · Kunming', subtitleZh:'昆明 · 丽江 · 大理 · 昆明',
  routeName, routeNameZh, status:'coming-soon',
  heroImage:hero.src, heroImageAlt:hero.alt, heroImageAltZh:hero.altZh,
  tagline:'Mountain towns, local meals and the Tea Horse Road.', taglineZh:'山地古镇、本地风味与茶马古道。',
  duration:'10 days', durationZh:'10天',
  priceCad:null, priceDisplay:'To be announced', priceDisplayZh:'待公布',
  groupSize:'Up to 20 (planned)', groupSizeZh:'拟最多20人',
  departureWindow:'Summer 2027 · dates pending', departureWindowZh:'2027年夏季 · 日期待定',
  applicationDeadline:'Not open yet', applicationDeadlineZh:'暂未开放报名',
  summary, summaryZh, dates:[],
  highlights:experience.flatMap(c=>c.items.map(i=>i.label)),
  highlightsZh:experience.flatMap(c=>c.items.map(i=>i.labelZh)),
  includes:[], includesZh:[], excludes:[], excludesZh:[],
  faq:[
    {q:'Can I register for Yunnan now?',a:'Not yet. This is a proposed route for review. Confirmed dates, package pricing, inclusions and registration will follow before bookings open.'},
    {q:'Where does the route start and end?',a:'The proposed loop begins and ends at Kunming; do not book flights until the dates and transfer arrangements are confirmed.'},
    {q:'Do I need to be an experienced hiker?',a:'No summit ascent is planned. The itinerary emphasizes city walks, local culture and flexible low-exertion scenic activities. Altitude, weather and individual health may require adjustments.'},
    {q:'Are the activities and visits guaranteed?',a:'This is an itinerary concept. Local workshop availability, weather, transport timetables, tickets, accessibility and safety arrangements must be confirmed before launch.'},
  ],
  faqZh:[
    {q:'现在可以报名云南线路吗？',a:'暂时不可以。这是供大家参考的拟定行程，出发日期、费用、包含项目和报名安排将在确认后公布。'},
    {q:'在哪里集合和返程？',a:'拟从昆明出发并返回昆明。请等待出发日期和接送安排确认后再购买机票。'},
    {q:'需要有登山经验吗？',a:'不安排登顶。行程以城市漫步、在地文化、灵活的低强度观景活动为主；可能根据海拔、天气及个人身体状况调整。'},
    {q:'行程中的所有体验都确定了吗？',a:'这是行程方案，手作活动、天气、交通车次、景区票务、无障碍及安全安排需要在正式上线前落实。'},
  ],
  videos:[], itinerary, cityGuides, experience,
  highlightStrip:{en:highlights(false),zh:highlights(true)},
  routeIntro:{
    headline:'Another kind of China. One you feel slowly.',
    headlineZh:'有些地方，慢下来才能真正看见。',
    body:'In Yunnan, the story is different. A city wakes around a lake, old trading roads wind through stone villages, and a mountain comes into view when the clouds move. From Kunming to Lijiang and Dali, we will explore not just where people live, but how they live.',
    bodyZh:'云南的故事，不太一样。城市在湖边醒来，古道穿过石板街巷，云散开的时候，雪山就在远处。由昆明到丽江，再到大理，我们不只是去看风景，也想认识生活在风景里的人。',
    colophonHtml:'Three cities · four stops · a mountain-and-lake loop',
    colophonHtmlZh:'三座城市 · 四段停留 · 山水之间',
    panels,
  },
  priceBreakdown:null,
  card:{
    subtitle:'Kunming · Lijiang · Dali · Kunming',subtitleZh:'昆明 · 丽江 · 大理 · 昆明',
    image:hero.src,imageAlt:hero.alt,imageAltZh:hero.altZh,
    description:summary, descriptionZh:summaryZh,
    duration:'10 Days',durationZh:'10 天',cities:'3 Cities',citiesZh:'3 座城市',
    sealChar:'山',arcTitle:'Mountain & Frontier',arcTitleZh:'山 · 边疆之路',
    culturalFocus:'Bai heritage · Naxi culture · Tea Horse Road · Alpine landscapes',
    culturalFocusZh:'白族 · 纳西族 · 茶马古道 · 高原自然',
  },
  form:null,
  seo:{
    title:'Yunnan 10-Day Student Trip ' + SEASON_YEAR + ' | Explore China',
    titleZh:'云南10天学生旅行 ' + SEASON_YEAR + ' | 探索中国',
    description:'Preview a proposed ten-day Yunnan trip from Kunming to Lijiang and Dali, with local food, cultural heritage, and Erhai Lake. Dates and registration pending.',
    descriptionZh:'探索拟定的云南十天旅行：昆明、丽江、大理、在地美食、纳西与白族文化、苍山洱海。出发时间及报名尚待公布。',
  },
};
