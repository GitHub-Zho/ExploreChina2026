// Yunnan route: editorial preview; dates, package price and reservations are not confirmed.
// Keep route facts, localized copy, city and experience photography in this single Trip.
// The shared page, gallery, registry cards and application filtering consume this record.
import type { Trip, EditorialPhoto, ExperienceItem, ExperienceCategory, ItineraryDay, Landmark, RouteIntroPanel, CityGuide, HighlightCard } from '../types';
import { SEASON_YEAR, summerRoute } from '../season';
import { tangquanExperience } from '../shared-experiences';

const photos: Record<string, EditorialPhoto> = {
  "city-kunming": {
    "src": "/images/places/yunnan-city-kunming-editorial.jpg",
    "alt": "Summer evening crowds passing glowing traditional shopfronts on Kunming’s Nanping Street",
    "altZh": "昆明南屏街夏日夜晚，行人穿过灯火通明的老店",
    "credit": "骆 佳琦 · Unsplash License",
    "sourceUrl": "https://unsplash.com/photos/people-walking-on-a-busy-street-at-night-oU6edKzXQIk",
    "licenseUrl": "https://unsplash.com/license",
    "position": "50% 50%"
  },
  "city-lijiang": {
    "src": "/images/places/yunnan-city-lijiang-editorial.jpg",
    "alt": "Jade Dragon Snow Mountain catching warm light above Lijiang’s tiled rooftops",
    "altZh": "暖色天光落在玉龙雪山与丽江古城层层瓦屋上",
    "credit": "Pic Kaca · Unsplash License",
    "sourceUrl": "https://unsplash.com/photos/snow-capped-mountain-peak-above-traditional-tiled-rooftops-PmIVvFTuB1E",
    "licenseUrl": "https://unsplash.com/license",
    "position": "50% 48%"
  },
  "city-dali": {
    "src": "/images/places/yunnan-city-dali-editorial.jpg",
    "alt": "White lakeside houses mirrored in blue Erhai, with mountains in the distance",
    "altZh": "大理洱海边白色民居倒映在蓝色湖水里，远处山影层叠",
    "credit": "Wenhao Ruan · Unsplash License",
    "sourceUrl": "https://unsplash.com/photos/a-town-on-a-lake-with-mountains-in-the-background-7TQeEZDG_Dk",
    "licenseUrl": "https://unsplash.com/license",
    "position": "50% 50%"
  },
  "eat-noodles": {
    "src": "/images/places/yunnan-eat-noodles-signature.jpg",
    "alt": "Mengzi crossing-the-bridge rice noodles: a large bowl of piping-hot broth, noodles and separate dishes of greens, meat and eggs arranged on a small wooden bridge",
    "altZh": "蒙自过桥米线：青花大汤碗、单独的米线，以及桥形木托上分装的肉片、蔬菜、鹌鹑蛋",
    "credit": "瑞丽江的河水 · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E8%92%99%E8%87%AA%E8%BF%87%E6%A1%A5%E7%B1%B3%E7%BA%BF_-_%E6%9D%A8%E7%A6%8F%E5%8F%8B%E8%80%81%E9%A5%AD%E5%BA%84_-_2023-07-01.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "eat-mushrooms": {
    "src": "/images/places/yunnan-eat-mushrooms-fullpot.jpg",
    "alt": "A Yunnan mushroom hotpot filled with richly colored mushrooms of different shapes in broth, with scallions",
    "altZh": "云南菌菇火锅里满满是不同颜色与形状的菌菇和葱段，需充分煮熟后食用",
    "credit": "Hyuki · CC0 (cropped/resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E9%87%8E%E7%94%9F%E8%8F%8C%E7%81%AB%E9%94%85-1813888.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "position": "50% 50%"
  },
  "eat-rushan": {
    "src": "/images/places/yunnan-eat-rushan-signature.jpg",
    "alt": "A Dali street vendor roasting a thin rushan cheese sheet filled with brown sugar over charcoal, with ungrilled milk sheets beside it",
    "altZh": "大理街边，摊主在炭火上烤夹红糖的薄乳扇，旁边摆着尚未烤制的乳扇",
    "credit": "rduta · CC BY 2.0 (cropped)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Dali_Rushan.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "eat-flowercake": {
    "src": "/images/places/yunnan-eat-flowercake-signature.jpg",
    "alt": "Golden flaky Yunnan flower cakes, one broken open to show the distinctive rose-petal filling",
    "altZh": "云南鲜花饼：金黄酥皮掰开后露出玫瑰花瓣馅",
    "credit": "Hyuki · CC0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E4%BA%91%E5%8D%97%E7%8E%AB%E7%91%B0%E9%B2%9C%E8%8A%B1%E9%A5%BC-2164122.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "position": "50% 50%"
  },
  "see-greenlake": {
    "src": "/images/places/yunnan-see-greenlake-signature.jpg",
    "alt": "A small boat on Kunming’s Green Lake, framed by drooping willow branches and green reflections",
    "altZh": "昆明翠湖：小船驶过垂柳掩映的水面，绿意倒映湖中",
    "credit": "xiquinhosilva · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:55408-Kunming-Green-Lake-Park.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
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
    "src": "/images/places/yunnan-see-snowmountain-editorial.jpg",
    "alt": "Jade Dragon Snow Mountain beyond Black Dragon Pool and its traditional pavilions in Lijiang",
    "altZh": "丽江黑龙潭的亭桥与远处玉龙雪山",
    "credit": "Noppon Meenuch · Unsplash License",
    "sourceUrl": "https://unsplash.com/photos/a-bridge-over-a-lake-with-mountains-in-the-background-tu11CNXjE94",
    "licenseUrl": "https://unsplash.com/license",
    "position": "50% 50%"
  },
  "see-erhai": {
    "src": "/images/places/yunnan-see-erhai-scenic.jpg",
    "alt": "White lakeside homes beside Erhai’s blue waters against a sweeping mountain backdrop",
    "altZh": "苍山洱海：白色湖岸民居、广阔蓝色湖面与绵延山影",
    "credit": "Doing Be · Pexels License",
    "sourceUrl": "https://www.pexels.com/photo/scenic-view-of-erhai-lake-and-dali-architecture-36552433/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "try-tea": {
    "src": "/images/places/yunnan-try-tea-editorial.jpg",
    "alt": "Bai women in Dali preparing the traditional three-course tea ceremony",
    "altZh": "大理白族女性在户外准备传统三道茶",
    "credit": "Mcx8202229 · CC0 (downloaded preview)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Three-Course_Tea.jpg",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
    "position": "50% 50%"
  },
  "try-tiedye": {
    "src": "/images/places/yunnan-try-tiedye-courtyard.jpg",
    "alt": "Blue-and-white patterned indigo tie-dye fabrics hang over a sunlit Dali courtyard where a traveler walks among the shops",
    "altZh": "大理阳光下的院落挂满蓝白扎染织物和传统花纹，游客穿行在店铺间",
    "credit": "LayG Traveller · Pexels License (video frame)",
    "sourceUrl": "https://www.pexels.com/video/colorful-street-market-in-dali-yunnan-40479510/",
    "licenseUrl": "https://www.pexels.com/license/",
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
    "src": "/images/places/yunnan-try-cycle-editorial.jpg",
    "alt": "Visitors cycling and strolling along the Erhai lakeside path in Dali",
    "altZh": "游人沿着大理洱海边的步道骑行与散步",
    "credit": "LayG Traveller · Pexels License (video frame)",
    "sourceUrl": "https://www.pexels.com/video/explore-scenic-dali-by-bicycle-along-erhai-lake-40479316/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "go-kunming": {
    "src": "/images/places/yunnan-go-kunming-skewers.jpg",
    "alt": "A food-stall cook brushes sauce on grilled skewers while diners eat in the Kunming market behind the counter",
    "altZh": "昆明街头市场，摊主正给炭烤串刷酱，身后的食客坐在桌边用餐",
    "credit": "LayG Traveller · Pexels License (video frame)",
    "sourceUrl": "https://www.pexels.com/video/grilling-skewers-at-kunming-street-food-market-40793637/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "go-lijiang": {
    "src": "/images/places/yunnan-go-lijiang-editorial.jpg",
    "alt": "Warm light spilling from a plant-filled Lijiang restaurant at night",
    "altZh": "夜晚丽江街巷，绿植环绕的餐厅透出暖光",
    "credit": "Hieu Do Quang · Unsplash License",
    "sourceUrl": "https://unsplash.com/photos/warmly-lit-restaurant-exterior-with-abundant-plants-at-night-SPc9FDqV9Bo",
    "licenseUrl": "https://unsplash.com/license",
    "position": "50% 50%"
  },
  "go-dali": {
    "src": "/images/places/yunnan-go-dali-editorial.jpg",
    "alt": "Locals and visitors exploring a Dali Old Town night market",
    "altZh": "当地人和游客在大理古城夜市小摊间闲逛",
    "credit": "LayG Traveller · Pexels License (video frame)",
    "sourceUrl": "https://www.pexels.com/video/explore-dali-night-market-in-yunnan-china-40286200/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "go-freeday": {
    "src": "/images/places/yunnan-go-freeday-editorial.jpg",
    "alt": "Travelers stopping for Xizhou baba at a local bakery in Dali",
    "altZh": "游客在大理喜洲粑粑的小店前排队买点心",
    "credit": "LayG Traveller · Pexels License (video frame)",
    "sourceUrl": "https://www.pexels.com/video/exploring-dali-s-local-food-market-40479507/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "itinerary-dali-oldtown": {
    "src": "/images/places/yunnan-city-dali.jpg",
    "alt": "Dali Old Town streets and Bai-style rooftops beneath the mountains",
    "altZh": "苍山脚下的大理古城街巷与白族风格屋顶",
    "credit": "chensiyuan · CC BY-SA 4.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:1_dali_old_town_yunnan_2012.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "position": "50% 50%"
  },
  "itinerary-kunming-teashop": {
    "src": "/images/places/yunnan-try-tea.jpg",
    "alt": "Shelves of locally sold tea in a Kunming tea shop",
    "altZh": "昆明茶叶店里陈列的各式茶叶",
    "credit": "Lucas Bergstrom · CC BY 2.0 (resized)",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Tea_shop_Kunming.jpg",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "position": "50% 50%"
  },
  "itinerary-tiedye-process": {
    "src": "/images/places/yunnan-itinerary-tiedye-process-signature.jpg",
    "alt": "Two Bai women in Dali stitch pattern-resist knots into white fabric (Zahua), with finished indigo cloth beside their hands",
    "altZh": "大理两位白族手艺人正在缝扎布料（扎花），桌旁可见蓝白扎染成品",
    "credit": "Fan et al. (2018), Fig. 3 · CC BY 4.0",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6262949/#Fig3",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "position": "50% 50%"
  },
  "see-stoneforest": {
    "src": "/images/places/yunnan-see-stoneforest-scenic.jpg",
    "alt": "Tall limestone pinnacles rising from green woodland in the Stone Forest near Kunming",
    "altZh": "昆明石林：灰白色喀斯特石峰从翠绿林地拔地而起",
    "credit": "pierre matile · Pexels License",
    "sourceUrl": "https://www.pexels.com/photo/stunning-karst-landscapes-of-stone-forest-36907620/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "see-bluemoon": {
    "src": "/images/places/yunnan-see-bluemoon-scenic.jpg",
    "alt": "Blue Moon Valley’s pale terraced cascades and turquoise water beneath forested slopes",
    "altZh": "蓝月谷：碧蓝水面、白色层叠水台与浓绿山林",
    "credit": "fei wang · Pexels License",
    "sourceUrl": "https://www.pexels.com/photo/waterfall-beside-the-green-mountain-14320994/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "see-bluemoon-mountain": {
    "src": "/images/places/yunnan-see-bluemoon-mountain-scenic.jpg",
    "alt": "Blue Moon Valley’s blue lake, cascading water and the towering Jade Dragon Snow Mountain range",
    "altZh": "蓝月谷碧蓝湖面、层叠水瀑与高耸的玉龙雪山",
    "credit": "Richard L · Pexels License",
    "sourceUrl": "https://www.pexels.com/photo/stunning-view-of-jade-dragon-snow-mountain-and-blue-moon-valley-38718349/",
    "licenseUrl": "https://www.pexels.com/license/",
    "position": "50% 50%"
  },
  "see-sprucemeadow": {
    "src": "/images/places/yunnan-see-sprucemeadow-scenic.jpg",
    "alt": "A winter clearing at Spruce Meadow framed by spruce forest and the rocky peaks of Jade Dragon Snow Mountain",
    "altZh": "云杉坪开阔的高山草甸、环绕的云杉林与玉龙雪山岩峰（冬季实景）",
    "credit": "Caitriana Nicholson · CC BY-SA 2.0 (downloaded preview)",
    "sourceUrl": "https://www.flickr.com/photos/caitriana/28602035427/",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/",
    "position": "50% 60%"
  },
  "see-erhai-boat": {
    "src": "/images/places/yunnan-see-erhai-boat-scenic.jpg",
    "alt": "A boat crosses the vast blue waters of Erhai, with a wide mountain ridge beyond",
    "altZh": "一艘船划过苍山下广阔的蓝色洱海",
    "credit": "Doing Be · Pexels License",
    "sourceUrl": "https://www.pexels.com/photo/scenic-view-of-erhai-lake-and-mountains-in-dali-36552383/",
    "licenseUrl": "https://www.pexels.com/license/",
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
    more: 'Local bakeries, market snacks and seasonal ingredients; mushrooms must be cooked thoroughly by reputable restaurants.', moreZh: '还有街巷里的小吃、应季食材与本地小店；菌菇选择可靠餐厅并充分煮熟。',
    items: [
      experienceItem('eat-noodles','Crossing-the-bridge rice noodles','过桥米线'),
      experienceItem('eat-mushrooms','Seasonal Yunnan mushroom hotpot','云南应季菌菇火锅'),
      experienceItem('eat-rushan','Dali’s Bai-style rushan cheese','大理白族乳扇'),
      experienceItem('eat-flowercake','Yunnan fresh-flower cakes','云南鲜花饼'),
    ],
  },
  {
    key: 'see', title: 'See', titleZh: '看 · See',
    tagline: 'Snow peaks, turquoise pools, alpine meadows and a lake that feels like a sea.', taglineZh: '雪山、碧蓝的湖水、高山草甸与苍山洱海。',
    more: 'Stone Forest, ancient canals and village courtyards are part of the journey too. Mountain visits depend on weather and ticket availability.', moreZh: '还有石林、古城水巷与白族院落。雪山景区活动依天气与票务灵活安排。',
    items: [
      experienceItem('see-snowmountain','Jade Dragon Snow Mountain','玉龙雪山'),
      experienceItem('see-bluemoon','Blue Moon Valley','蓝月谷'),
      experienceItem('see-sprucemeadow','Spruce Meadow, alpine trails','云杉坪高山草甸'),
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
      tangquanExperience('yunnan'),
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
    prose: 'Start where Yunnan comes together. Around Green Lake, people walk, chat and spend unhurried mornings in the park. In the old streets and flower markets, you can see how a modern provincial capital keeps its own rhythm. Beyond the city, the limestone spires of the Stone Forest reveal another side of Yunnan.',
    proseZh: '从云南的日常开始。翠湖边散步的人、老街里的米线铺、鲜花市场的热闹，构成了这座现代省会自己的生活节奏。走出市区，石林的喀斯特岩峰则是另一番天地。',
  },
  {
    city: 'Lijiang', cityZh: '丽江',
    tagline: 'Stone lanes, flowing water, distant snow', taglineZh: '丽江：水巷、古镇与远处的雪山',
    photo: photo('city-lijiang'),
    prose: 'Lijiang is where the old Tea Horse Road leaves its traces in the stone lanes, wooden courtyards and canals. We will explore the Naxi cultural heritage of the town and its quieter surrounding settlements, then head toward Jade Dragon Snow Mountain: turquoise pools in Blue Moon Valley, forest boardwalks and the open alpine meadow at Yunshanping. There is more to it than the postcard.',
    proseZh: '丽江的石板路、木构院落和流动的水巷，都留下了茶马古道的痕迹。走进纳西文化与周边更安静的村镇，再走向玉龙雪山，看看蓝月谷的碧水、云杉林间的木栈道与开阔的高山草甸，让这里不只是一张明信片。',
  },
  {
    city: 'Dali', cityZh: '大理',
    tagline: 'Between the mountains and the water', taglineZh: '大理：苍山与洱海之间的生活',
    photo: photo('city-dali'),
    prose: 'Dali is a place to slow down. Discover Bai architecture in the old town, the blue-and-white cloth of local tie-dye workshops, and market food around Xizhou. Walk or ride the lakeside greenway past Bai villages, take in the vast expanse of Erhai and the Cangshan ridge, find a café, and spend an afternoon making the trip your own.',
    proseZh: '在大理慢下来：古城里的白族建筑、扎染作坊的蓝白布匹、喜洲的市集和小吃，再沿洱海生态廊道散步或骑车，经过湖边白族村落，望向苍山与水天相接的湖面。找一家小咖啡馆，把一个下午留给自己。',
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
  day(2,'Kunming','昆明','Stone Forest and Kunming old streets','石林奇景与昆明老街',
    'A proposed half-day at the Stone Forest to walk among towering karst limestone formations. Return to Kunming for crossing-the-bridge noodles and an evening old-street walk. Green Lake or a market is an alternative if weather or transport changes the plan.',
    '拟前往石林半日游，在喀斯特岩峰间漫步。返回昆明品尝过桥米线，傍晚逛老街。如天气或交通影响安排，可改为翠湖或市场的城市漫步。',
    [landmark('Stone Forest (Shilin)','石林','see-stoneforest','Part of the South China Karst World Heritage property; walk on designated paths among distinctive limestone pinnacles.','中国南方喀斯特世界遗产的一部分，沿指定步道欣赏形态独特的石灰岩峰林。'),
     landmark('Green Lake and old streets','翠湖与老街','see-greenlake','An alternative lower-effort city visit with local cafés, gardens and public life.','轻松的城市备选，绿荫、园林、老街与市民日常。')]),
  day(3,'Lijiang','丽江','Into the mountains','乘火车走向雪山',
    'Travel to Lijiang by rail, subject to the final timetable. Check in, explore the old town’s canals and stone lanes, and enjoy a relaxed evening together.',
    '拟乘火车前往丽江（以最终车次为准），入住后探索古城水巷与石板路，傍晚一起漫步、用餐。',
    [landmark('Lijiang Old Town','丽江古城','see-canals','A UNESCO World Heritage site, the old town developed along trading routes, with canals and traditional courtyard architecture.','丽江古城是世界文化遗产，沿古代商贸路线发展，保存着独特的水系与传统院落。')]),
  day(4,'Lijiang','丽江','Black Dragon Pool and Naxi villages','黑龙潭、白沙与纳西文化',
    'Take a gentle morning walk at Black Dragon Pool, with its iconic snow-mountain view when the skies are clear. Continue to Baisha or Shuhe for courtyards, Dongba heritage and tea. Keep the pace easy before the highland day.',
    '早上轻松漫步黑龙潭，晴天时可远眺经典的玉龙雪山倒影。再走访白沙或束河，了解院落、东巴文化并喝茶。保持轻松节奏，为高原观景日做好准备。',
    [landmark('Black Dragon Pool','黑龙潭','see-snowmountain','Traditional bridges and pavilions frame the Jade Dragon range on clear days.','晴朗时可从传统亭桥与水面远眺玉龙雪山。'),
     landmark('Baisha or Shuhe and Dongba heritage','白沙或束河与东巴文化','try-dongba','These historic settlements are part of Lijiang’s World Heritage site, with a focus on living Naxi culture.','白沙、束河是丽江世界文化遗产的组成部分，重点了解在地纳西文化与东巴文字。')]),
  day(5,'Lijiang','丽江','Jade Dragon Snow Mountain, Spruce Meadow and Blue Moon Valley','玉龙雪山、云杉坪与蓝月谷',
    'Proposed mountain day: take the Spruce Meadow cableway if tickets, weather and individual altitude tolerance allow. Walk the forest boardwalks and open alpine meadow at around 3,200 metres, then descend to Blue Moon Valley for turquoise pools and cascades. Blue Moon Valley alone is the lower-altitude alternative; no glacier-platform or summit ascent is required. Days 4 and 5 may be swapped for weather.',
    '拟安排雪山风光一日：在票务、天气及个人高原适应允许的情况下，乘云杉坪小索道，在约3200米海拔的森林栈道与高山草甸轻松漫步；随后下到蓝月谷看碧蓝湖水和层叠瀑布。仅游蓝月谷可作为较低海拔备选，不要求上冰川观景平台或登顶。第4、5天可根据天气调整顺序。',
    [landmark('Spruce Meadow (Yunshanping)','云杉坪','see-sprucemeadow','An alpine clearing surrounded by spruce forest with views of the mountain in clear weather; still a high-altitude site.','雪山脚下环绕云杉林的高山草甸，晴天可望见山峰；仍属高海拔景区。'),
     landmark('Blue Moon Valley','蓝月谷','see-bluemoon','A series of blue-green pools and pale stepped cascades on the eastern slopes of Jade Dragon Snow Mountain; water colour and visibility vary with weather.','玉龙雪山东麓的碧蓝水潭与白色层叠水台，湖水颜色与观景效果随天气变化。')]),
  day(6,'Dali','大理','From mountain lanes to lake life','前往大理，慢下来的第一天',
    'Travel to Dali, settle in, and explore its old-town streets beneath Cangshan. Try Bai-style local food and leave the evening for cafés or a group walk.',
    '前往大理入住，沿苍山脚下的古城街巷探索，品尝白族特色食物。晚上可一起散步或找家咖啡馆坐坐。',
    [landmark('Dali Old Town','大理古城','itinerary-dali-oldtown','The old town lies between Cangshan and Erhai, with local architecture, shops and residential streets.','大理古城位于苍山与洱海之间，传统建筑、商铺和居民街巷构成当地生活。')]),
  day(7,'Dali','大理','A Bai craft and village day','喜洲、周城与白族扎染',
    'Visit Xizhou, wander around its market and courtyards, and head toward Zhoucheng to explore Bai indigo tie-dye. A hands-on session is proposed, subject to workshop availability.',
    '走访喜洲市集与传统院落，再前往周城了解白族扎染工艺。拟安排动手体验，具体以作坊接待及最终行程为准。',
    [landmark('Xizhou','喜洲古镇','go-freeday','Xizhou offers historic Bai residential architecture, markets and local food such as Xizhou baba.','喜洲有白族传统民居、集市与喜洲粑粑等本地小吃。'),
     landmark('Bai tie-dye','白族扎染','itinerary-tiedye-process','Indigo tie-dye remains a living craft in the Dali region, with workshop production and contemporary applications.','蓝靛扎染在大理地区延续至今，从传统布艺到现代生活用品都能见到。')]),
  day(8,'Dali','大理','Erhai at your own pace','洱海边的自由与慢生活',
    'Follow a section of the Erhai ecological corridor around Caicun or Panxi for lake and Cangshan views, with an optional easy ride where conditions permit. Pause in lakeside Bai villages for lunch, cafés and photos; leave part of the afternoon unplanned.',
    '沿才村或磻溪一带的洱海生态廊道慢走，天气与安全条件允许时可轻松骑行，欣赏苍山洱海。在湖边白族村落吃午饭、喝咖啡、拍照，将部分下午留给自由探索。',
    [landmark('Erhai Lake','洱海','see-erhai','The lake and mountain backdrop are central to Dali’s landscape. Respect protected shoreline areas and local traffic rules.','苍山洱海构成大理的核心自然景观，活动遵守湖岸保护与当地交通规定。')]),
  day(9,'Kunming','昆明','Back to Kunming and a final evening','返回昆明，旅程的最后一晚',
    'Return to Kunming by rail. Depending on the timetable, explore Green Lake, the flower market or old streets, then share a closing dinner and reflect on what surprised us most.',
    '乘火车返回昆明。根据车次安排，探访翠湖、鲜花市场或昆明老街，晚上一起吃告别晚餐，分享这十天改变了什么想法。',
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
 ['see-stoneforest','see-canals','see-snowmountain','see-sprucemeadow','see-bluemoon-mountain','see-bluemoon','see-erhai','see-erhai-boat'],
 ['eat-noodles','eat-mushrooms','try-tea','try-tiedye','itinerary-tiedye-process','go-kunming','go-lijiang','go-dali'],
];
const highlights = (zh: boolean): HighlightCard[][] => highlightRows.map(row => row.map(key => {
  const p = photo(key);
  const caption = (zh?p.altZh:p.alt) + (key === 'itinerary-tiedye-process' || key === 'see-sprucemeadow' ? ' · '+p.credit : '');
  return {src:p.src, alt:zh?p.altZh:p.alt, caption};
}));
const hero = photo('city-lijiang');
const routeName = 'Kunming → Lijiang → Dali → Kunming';
const routeNameZh = '昆明 → 丽江 → 大理 → 昆明';
const summary = 'Ten days across the highlands: limestone forests, turquoise mountain pools, Erhai’s lakeside villages, old Tea Horse Road towns and Bai and Naxi everyday culture. A slower side of China, shared with people who want to explore it together.';
const summaryZh = '十天穿行在云南高原：石林奇峰、雪山草甸与蓝月谷的碧蓝湖水、苍山洱海、茶马古道与白族、纳西族的日常。和一群愿意慢下来探索的人，一起认识中国的另一面。';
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
    title:'Yunnan 10-Day Cultural Exploration ' + SEASON_YEAR + ' | Explore China',
    titleZh:'云南10天文化探索 ' + SEASON_YEAR + ' | 探索中国',
    description:'Preview a proposed ten-day Yunnan trip from Kunming to Lijiang and Dali, with local food, cultural heritage, and Erhai Lake. Dates and registration pending.',
    descriptionZh:'探索拟定的云南十天旅行：昆明、丽江、大理、在地美食、纳西与白族文化、苍山洱海。出发时间及报名尚待公布。',
  },
};
