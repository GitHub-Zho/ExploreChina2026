// ─────────────────────────────────────────────────────────────
// South China Route — the single source of truth for this trip.
// Cities: Xiamen → Quanzhou → Chaoshan → Shenzhen
//
// Everything the site knows about this trip lives here.
// The registry (src/data/registry.ts) re-exports it; pages and
// the apply form consume it from there.
//
// NOTE: highlightStrip.en and .zh intentionally hold DIFFERENT
// card sets — the ZH page ships its own selection (incl. remote
// Unsplash images). Do not "sync" them without a content decision.
// ─────────────────────────────────────────────────────────────
import type { Trip, CityGuide, ItineraryDay } from '../types';
import { SOUTH_CHINA_PRICE_CAD, POLICY } from '../constants';
import { SEASON_YEAR, summerRoute, summerSchedule } from '../season';
import { tourismEntry } from '../entry';
import { tangquanExperience } from '../shared-experiences';

export const southChinaItinerary: ItineraryDay[] = [
  {
    day: 'Day 1', dayZh: '第1天',
    city: 'Xiamen', cityZh: '厦门',
    title: 'Arrival and first breath of sea air',
    titleZh: '抵达厦门，感受海边节奏',
    plan: 'Arrive in Xiamen. Airport or railway station meeting details will be confirmed before departure. Hotel check-in, SIM card and Alipay/WeChat Pay setup. If energy allows, a relaxed evening orientation walk along Zhongshan Road — the century-old pedestrian street — and first local dinner. An optional local bathhouse visit can be considered subject to availability.',
    planZh: '抵达厦门，出发前确认机场或高铁站集合细节，入住酒店、办理SIM卡与支付设置。视抵达时间及体力，傍晚轻松漫步中山路百年步行街，享用本地特色晚餐。如当地接待条件允许，可自选汤泉休息体验。',
    landmarks: [
      {
        name: 'Zhongshan Road',
        nameZh: '中山路',
        image: '/images/places/xiamen-zhongshan-itin-1.jpg',
        background: "Zhongshan Road is Xiamen's oldest commercial street, built in the 1920s in the Amoy Deco style — a hybrid of Southern Fujian shophouse architecture and European colonial facades. The covered colonnaded walkways (qilou) were designed to shelter pedestrians from tropical rain. The street was constructed after the city began reclaiming land from the sea and is now a pedestrian-only zone. Most of the original early-20th-century facades remain intact.",
        backgroundZh: '中山路是厦门最古老的商业街，建于1920年代，融合了闽南骑楼与欧式殖民立面，廊柱设计最初是为了遮蔽热带雨季。这条街建于海岸填海区之上，如今已是全步行商业区，大部分民国时期建筑立面至今保存完好。',
      },
    ],
  },
  {
    day: 'Day 2', dayZh: '第2天',
    city: 'Xiamen', cityZh: '厦门',
    title: 'Gulangyu Island — the piano island',
    titleZh: '鼓浪屿全天',
    plan: 'Full day on Gulangyu Island by ferry. UNESCO World Heritage colonial architecture, piano museum, sunken gardens, and the narrow lanes that once housed consulates from 13 nations. Evening return to Xiamen for seafood dinner at the port.',
    planZh: '乘轮渡前往鼓浪屿，游览世界文化遗产的殖民地建筑群、钢琴博物馆与菽庄花园。在迷宫般的小巷中穿行，傍晚返回厦门港，享用海鲜晚餐。',
    landmarks: [
      {
        name: 'Gulangyu Island',
        nameZh: '鼓浪屿',
        image: '/images/places/xiamen-gulangyu-itin-1.jpg',
        background: 'Gulangyu was designated a treaty port concession in 1903, and for four decades 13 nations operated consulates on this small island just 600 metres offshore from Xiamen. The resulting architecture — German consulate, British American Tobacco headquarters, Hokkien clan temples, and traditional courtyard houses all within walking distance — is now a UNESCO World Heritage Site. No motorized vehicles are permitted on the island. It is also known as Piano Island: at its peak, Gulangyu had more pianos per capita than anywhere else in China.',
        backgroundZh: '1903年鼓浪屿被辟为公共租界，此后四十年间13国在此设立领事馆。德国领事馆、英美烟草公司旧址、闽南宗祠与传统院落建筑共处步行可达的范围之内，现已列入UNESCO世界文化遗产。岛上禁止机动车进入。这里还有另一个称号——钢琴岛：鼎盛时期，鼓浪屿的人均钢琴拥有量为全国之最。',
      },
    ],
  },
  {
    day: 'Day 3', dayZh: '第3天',
    city: 'Xiamen', cityZh: '厦门',
    title: 'South Putuo Temple and the university shore',
    titleZh: '南普陀寺与厦大海岸',
    plan: "Morning at South Putuo Temple (Nanputuo) — a thousand-year Buddhist complex built into the granite hills above the sea. Walk through Xiamen University campus, widely considered the most beautiful in China. Afternoon free for Zengcuo'an village — an artist enclave by the water.",
    planZh: '上午游览南普陀寺，千年佛寺依山傍海，晨光中格外静谧。穿越厦门大学校园——被誉为中国最美大学。下午自由活动，可前往曾厝垵渔村艺术聚落漫逛。',
    landmarks: [
      {
        name: 'South Putuo Temple',
        nameZh: '南普陀寺',
        image: '/images/places/xiamen-south-putuo-itin-1.jpg',
        background: 'South Putuo Temple was originally built during the Tang Dynasty (618–907 AD) and rebuilt in its current form during the Qing Dynasty. The temple is dedicated to Guanyin, the Buddhist bodhisattva of mercy, and takes its name from the sacred Mount Putuo in Zhejiang Province — the earthly home of Guanyin. The complex climbs the granite face of Wulao Mountain directly behind Xiamen University, its pavilions stepping upward through incense smoke and stone carvings. It remains an active place of worship visited by tens of thousands of pilgrims annually.',
        backgroundZh: '南普陀寺始建于唐代，现存建筑群重建于清朝。寺庙供奉观音菩萨，得名于浙江普陀山——观音的道场。建筑群依五老山花岗岩山势层叠而上，香烟缭绕，石雕精美。至今仍是香火鼎盛的佛教圣地，每年吸引数以万计的信众朝拜。',
      },
      {
        name: 'Xiamen University',
        nameZh: '厦门大学',
        image: '/images/places/xiamen-university-itin-1.jpg',
        background: 'Xiamen University was founded in 1921 by Tan Kah Kee, a rubber and pineapple magnate from Singapore whose family had emigrated from Fujian Province. It was one of the first modern universities in China to be established entirely by private, overseas-Chinese funding. The campus design — white neoclassical buildings arranged around a cove, with a sea wall looking out toward Taiwan — reflects both the Western education model Tan admired and the coastal Fujian identity he never abandoned. The university is consistently voted the most beautiful campus in China.',
        backgroundZh: '厦门大学于1921年由新加坡华商陈嘉庚创办——其家族从福建移民南洋，后在橡胶与菠萝种植业积累财富。这是中国最早完全由海外华人私人捐资创办的现代大学之一。校园规划以西式新古典建筑环抱海湾，海堤远眺台湾，既体现了陈嘉庚对西式教育的推崇，也映射出他对闽南故土的眷恋。该校长期被评为中国最美大学。',
      },
    ],
  },
  {
    day: 'Day 4', dayZh: '第4天',
    city: 'Quanzhou', cityZh: '泉州',
    title: 'Quanzhou — maritime Silk Road and everyday life',
    titleZh: '泉州：海上丝路与古城日常',
    plan: 'Travel from Xiamen to Quanzhou. Explore West Street, Kaiyuan Temple and Qingjing Mosque, subject to opening hours. Discover how maritime trade brought different faiths and communities together. Overnight in Quanzhou.',
    planZh: '从厦门前往泉州，探索西街、开元寺和清净寺（视开放时间安排）。了解海上贸易如何让不同信仰与族群在同一座城市相遇。夜宿泉州。',
    landmarks: [{
      name: 'Kaiyuan Temple and East Pagoda', nameZh: '开元寺与东塔',
      image: '/images/places/south-china-tower-forest.jpg',
      background: 'Quanzhou was a major maritime trading hub during the Song and Yuan dynasties. Its UNESCO-listed monuments document historic trading networks and cultural exchange.',
      backgroundZh: '泉州是宋元时期重要的海上贸易枢纽，列入世界文化遗产的古城遗迹见证了港口的贸易网络与文化交流。',
    }],
  },
  {
    day: 'Day 5', dayZh: '第5天',
    city: 'Chaoshan', cityZh: '潮汕',
    title: 'Transfer to Chaozhou — entering the ancient city',
    titleZh: '前往潮州，走进古城',
    plan: 'High-speed train from Quanzhou to Chaoshan. Check in, then afternoon exploration of Chaozhou Ancient City: the stone pailou archways, the East Gate Tower, and the old streets lined with Qing-era merchant houses. First Gongfu tea ceremony in the evening.',
    planZh: '乘高铁从泉州前往潮汕。入住后下午探索潮州古城：牌坊街、东门楼与清代商业街区。傍晚体验第一次功夫茶。',
    landmarks: [
      {
        name: 'Chaozhou Ancient City',
        nameZh: '潮州古城',
        image: '/images/places/chaoshan-ancient-city-itin-1.jpg',
        background: 'Chaozhou has been continuously inhabited for over 2,600 years. Its historic centre — anchored by the East Gate Tower and the stone pailou archways of Pai Fang Street — preserves one of the densest concentrations of intact Ming and Qing dynasty architecture in southern China. The city gave its name to the Teochew (Chaozhou) people and their diaspora: an estimated 15 million ethnic Teochew live outside China, primarily across Southeast Asia, where their language, cuisine, and temple customs remain largely intact across multiple generations.',
        backgroundZh: '潮州有着超过2600年的连续居住史。以东门楼与牌坊街为核心的历史街区，保存了中国华南地区最密集的明清建筑群之一。"潮州"即是潮汕人（潮州人）及其海外侨民群体的名称来源：估计有1500万潮汕人侨居海外，主要分布于东南亚各地，其语言、饮食与宗教习俗历经数代而基本保持完整。',
      },
      {
        name: 'Gongfu Tea Ceremony',
        nameZh: '功夫茶',
        image: '/images/places/chaoshan-gongfu-itin-1.jpg',
        background: 'Chaoshan Gongfu tea is considered the origin of Chinese tea ceremony culture. The ritual uses extremely small clay teapots (Yixing or local Chaozhou clay) and tiny cups, brewing high-grade oolong — typically Dan Cong from the Phoenix Mountain — in rapid infusions of 10 to 20 seconds. A formal session involves 18 specific steps. The practice developed in the Chaoshan region during the Ming Dynasty and spread globally with the Teochew diaspora. In Chaoshan, a tea session is a form of hospitality: a host who offers you tea is beginning a conversation that may last several hours.',
        backgroundZh: '潮汕功夫茶被视为中国茶道文化的源头之一。仪式使用极小的紫砂或潮州朱泥茶壶与微型茶杯，冲泡高端乌龙茶——通常是凤凰山单丛，每泡时间仅10至20秒。正式茶道分18道程序。这一习俗形成于明代潮汕地区，随潮州移民扩散至全球。在潮汕，奉茶是一种待客之道：主人为你泡茶，意味着一段可能持续数小时的对话正在开始。',
      },
    ],
  },
  {
    day: 'Day 6', dayZh: '第6天',
    city: 'Chaoshan', cityZh: '潮汕',
    title: 'Guangji Bridge, Kaiyuan Temple, and the art of slow tea',
    titleZh: '广济桥、开元寺与潮汕茶道',
    plan: 'Morning at Guangji Bridge — the Song-dynasty floating pontoon bridge, one of the most unusual ancient bridges in China. Kaiyuan Temple before noon. Afternoon: a guided Teochew Gongfu tea session learning the 18-step ritual. Dinner: Chaoshan beef hotpot — paper-thin cuts cooked in seconds.',
    planZh: '上午游览广济桥，这座宋代浮桥是中国最独特的古桥之一。参观开元寺。下午参加潮州功夫茶体验，学习18道茶艺程序。晚餐：潮汕牛肉火锅。',
    landmarks: [
      {
        name: 'Guangji Bridge',
        nameZh: '广济桥',
        image: '/images/places/chaoshan-guangji-itin-1.jpg',
        background: "Guangji Bridge spans the Han River in Chaozhou and was first completed in 1170 AD during the Southern Song Dynasty. It is one of China's four great ancient bridges. Its most distinctive feature is a central section of 18 pontoon boats that can be untethered and floated aside to allow river traffic to pass — a functional engineering solution that has been in operation, in various forms, for over 850 years. The bridge has been destroyed and rebuilt multiple times by floods and wars; significant restoration work was completed in 2007.",
        backgroundZh: '广济桥横跨潮州韩江，始建于南宋1170年，是中国四大古桥之一。其最独特之处在于中间18只梭船构成的浮动桥段，可以解开浮锚让船只通过——这一功能性工程设计已以各种形式沿用逾850年。该桥历经洪水与战火多次损毁重建，2007年完成了重要的修复工程。',
      },
      {
        name: 'Kaiyuan Temple',
        nameZh: '开元寺',
        image: '/images/places/chaoshan-kaiyuan-itin-1.jpg',
        background: 'Kaiyuan Temple was founded in 738 AD during the Tang Dynasty by imperial decree — Emperor Xuanzong ordered a Kaiyuan Temple built in every prefecture of the empire. The Chaozhou version survived where many others were destroyed, and its current structure preserves Tang and Song dynasty architectural elements within a Qing-period renovation. The temple complex includes a central hall, two flanking pagodas, and a courtyard of ancient banyan trees that are estimated to be several hundred years old.',
        backgroundZh: '开元寺建于唐玄宗开元二十六年（738年），奉皇帝御旨在全国各州府各建一座开元寺。潮州开元寺在历史上屡遭破坏却幸存至今，现存建筑保留了唐宋结构与清代修缮的痕迹。寺内主殿、双塔与庭院中数棵树龄数百年的古榕树共同构成了这一建筑群。',
      },
    ],
  },
  {
    day: 'Day 7', dayZh: '第7天',
    city: 'Chaoshan', cityZh: '潮汕',
    title: 'Shantou old bund and transfer prep',
    titleZh: '汕头老埠头与出发前准备',
    plan: 'Morning transfer to Shantou (30 min by taxi or bus). Walk the Shantou Old Bund — the 1860s treaty port waterfront along the Han River estuary. Visit the Zhongshan Park area and the covered walkway arcades (qi lou) of the old commercial district. Evening: train or bus prep for Shenzhen.',
    planZh: '上午前往汕头（约30分钟）。漫步汕头老埠头，这段1860年代的条约港岸线如今静静伫立在韩江入海口。游览骑楼老街区。傍晚准备前往深圳的交通。',
    landmarks: [
      {
        name: 'Shantou Old Bund',
        nameZh: '汕头老埠头',
        image: '/images/places/chaoshan-shantou-itin-1.jpg',
        background: 'Shantou was forced open as a treaty port in 1860 under the Convention of Peking following the Second Opium War. At its peak in the early 20th century, it was one of the busiest ports in southern China, processing the emigration of millions of Teochew-speaking Fujianese to Southeast Asia. The Old Bund waterfront along the Han River estuary preserves the 1920s-era customs house, merchant warehouses, and qilou (covered arcade) commercial streets that defined the treaty port era.',
        backgroundZh: '汕头于1860年《北京条约》签订后被迫开辟为通商口岸。20世纪初鼎盛时期，这里是华南最繁忙的港口之一，数以百万计的潮州移民从此出发前往东南亚。老埠头沿韩江入海口的岸线保留了1920年代的海关大楼、商行仓库与骑楼商业街，是条约口岸时代的历史见证。',
      },
    ],
  },
  {
    day: 'Day 8', dayZh: '第8天',
    city: 'Shenzhen', cityZh: '深圳',
    title: 'Into the city that invented itself',
    titleZh: '抵达深圳，感受速度',
    plan: 'Travel from Chaoshan to Shenzhen by high-speed train (approx. 2 hours). Hotel check-in near Nanshan or Futian. Afternoon: OCT Loft Creative Zone — converted factory buildings now housing galleries, design studios, and independent cafés. Evening: rooftop drinks at Hou Hai bar district with bay views.',
    planZh: '乘高铁从潮汕抵达深圳（约2小时）。入住南山或福田附近酒店。下午：华侨城创意文化园（OCT LOFT）——废旧工厂改造的艺术区，画廊与独立咖啡馆云集。傍晚在后海酒吧区享用海湾夜景。',
    landmarks: [
      {
        name: 'OCT Loft Creative Zone',
        nameZh: '华侨城创意文化园',
        image: '/images/places/shenzhen-oct-itin-1.jpg',
        background: "OCT Loft was developed in the early 2000s by the state-owned Overseas Chinese Town corporation, converting a former industrial compound into an arts and creative district. Shenzhen, built from scratch after 1980, had no inherited cultural infrastructure — its museums, galleries, and creative districts all had to be deliberately constructed. OCT Loft became the centre of this effort: its converted factory buildings now house independent galleries, design studios, record shops, and a concentration of independently-owned cafés that is unusually high for mainland China. It represents Shenzhen's characteristic approach: take any given problem and solve it with speed and design.",
        backgroundZh: 'OCT LOFT由国有企业华侨城集团于2000年代初开发，将旧工业厂区改造为艺术创意园区。深圳是1980年后从零开始建起的城市，没有任何既有的文化基础设施——博物馆、画廊、创意区全部需要主动建造。OCT LOFT成为这一努力的核心：改建后的厂房建筑群现已入驻独立画廊、设计工作室、唱片店与密集程度在内地罕见的独立咖啡馆。这正是深圳一贯的做法：任何问题，用速度和设计来解决。',
      },
    ],
  },
  {
    day: 'Day 9', dayZh: '第9天',
    city: 'Shenzhen', cityZh: '深圳',
    title: 'Huaqiangbei, creative Shenzhen and farewell',
    titleZh: '华强北、创意深圳与结营',
    plan: "Morning: explore Huaqiangbei electronics markets and observe how hardware moves from components to consumer products. Afternoon: Dafen Oil Painting Village or Shenzhen Bay Park, depending on group pace. Evening: final group meal and reflection.",
    planZh: '上午探索华强北电子市场，观察电子元件如何成为日常科技产品。下午根据团队节奏安排大芬油画村或深圳湾公园。傍晚结营聚餐与交流。',
    landmarks: [
      {
        name: 'Dafen Oil Painting Village',
        nameZh: '大芬油画村',
        image: '/images/places/shenzhen-dafen-itin-1.jpg',
        background: "In 1989, an art dealer named Huang Jiang relocated his reproduction painting operation to the Dafen neighbourhood of Shenzhen, hiring local painters to produce oil painting copies at scale. The industry grew rapidly: at its peak, Dafen employed over 8,000 painters and produced an estimated 60% of the world's commercially reproduced oil paintings. Works range from Van Gogh and Monet reproductions to custom portraits and hotel lobby art. The village has since developed a parallel original art scene, with painters who settled here for the reproduction trade and stayed to develop their own practice.",
        backgroundZh: '1989年，艺术商人黄江将其复制油画业务迁至深圳大芬村，雇用本地画师批量生产。产业迅速壮大：鼎盛时期大芬共有8000余名职业画师，据估计产出了全球60%的商业复制油画，从梵高、莫奈名作到定制肖像与酒店装饰画一应俱全。如今村内也发展出了原创艺术生态——许多最初为复制画而来的画师留下来，逐渐开拓出了自己的创作方向。',
      },
      {
        name: 'Shenzhen Bay Park',
        nameZh: '深圳湾公园',
        image: '/images/places/shenzhen-bay-itin-1.jpg',
        background: "Shenzhen Bay Park is a 15-kilometre coastal greenway built on reclaimed land along the coast. The bay is a major stopover point for migratory birds on the East Asian-Australasian Flyway, and the park includes wetland areas that attract flocks of egrets, black-faced spoonbills, and dunlins during migration season.",
        backgroundZh: '深圳湾公园是一条沿填海地带修建的15公里海滨绿道。深圳湾是东亚—澳大利西亚候鸟迁徙路线上的重要中转站，公园内的湿地区域每年吸引白鹭、黑脸琵鹭等珍稀候鸟栖息。',
      },
    ],
  },
  {
    day: 'Day 10', dayZh: '第10天',
    city: 'Shenzhen', cityZh: '深圳',
    title: 'Farewell from Shenzhen', titleZh: '深圳告别与返程',
    plan: 'Breakfast, hotel checkout and departure from Shenzhen. Confirm flight timing and airport transfer arrangements with the team before booking.',
    planZh: '早餐后办理退房，从深圳返程。购票前与团队确认航班时间及送机安排。',
    landmarks: [],
  },

];

// ─────────────────────────────────────
// PART C: City guides
// ─────────────────────────────────────

export const southChinaCityGuides: CityGuide[] = [
  {
    city: 'Xiamen',
    cityZh: '厦门',
    heroImage: '/images/places/xiamen-hero-1.jpg',
    heroAlt: 'Gulangyu Island coastline and colonial buildings in Xiamen',
    intro: "Xiamen feels like China turned down to a more livable frequency. The sea is always there — in the smell of the morning air, in the ferry horn's echo across the channel. It's the city where China's diaspora story begins, and where you realize that \"leaving\" and \"belonging\" can mean the same thing.",
    introZh: '厦门像是把中国的频率调低了几格——节奏放慢，空气里带着海盐气息，轮渡的汽笛声穿过海峡传来。这里是闽南海外移民故事的起点，也是一座让你意识到"离开"与"归属"可以是同一件事的城市。',
    context: "Xiamen sits at the mouth of the Jiulong River, looking out toward Taiwan across the strait. It was forced open as a treaty port in 1842, and for nearly a century Gulangyu Island housed consulates from 13 nations — a compressed world city floating offshore. Today that layering shows in the architecture: Amoy deco shophouses, Hokkien clan temples, and modernist university buildings all occupying the same neighborhood.",
    contextZh: '厦门坐落于九龙江入海口，隔海峡与台湾相望。1842年被迫开埠，鼓浪屿上曾驻扎13国领事馆，形成一座浓缩的国际社区。这段历史至今仍写在建筑上：闽南骑楼、宗祠庙宇与民国风大学建筑共处一隅。',
    feeling: "You notice it first at the port — the ferry horn, the salt air, the old men playing erhu in the shade. Gulangyu is small enough to feel intimate, strange enough to feel like you've left China and found something older. On the university campus at dusk, students walk along the sea wall in slow couples and the light turns amber on the stone buildings.",
    feelingZh: '你会先在码头感受到它——轮渡的汽笛、海风的咸湿，以及老人们在树荫下拉着二胡。鼓浪屿足够小，让人感到亲密；又足够陌生，像是短暂离开了中国，走进了某个更古老的地方。黄昏时在厦大校园，石砌楼宇染成琥珀色，学生们沿着海堤慢慢走。',
    explore: [
      {
        title: 'Gulangyu Island',
        titleZh: '鼓浪屿',
        image: '/images/places/xiamen-gulangyu-1.jpg',
        description: 'A UNESCO World Heritage island reachable only by ferry, where 13-nation consulate buildings stand behind bougainvillea walls and every alley leads to a small square with a stone bench and a sea view.',
        descriptionZh: '只能乘轮渡抵达的世界文化遗产小岛，13国领事馆旧址隐于三角梅绿荫之后，每条小巷的尽头都是一片海景。',
      },
      {
        title: 'South Putuo Temple',
        titleZh: '南普陀寺',
        image: '/images/places/xiamen-south-putuo-1.jpg',
        description: 'A 10th-century Buddhist complex built into the granite hills above the sea, its pavilions stepping up the rockface between incense smoke and tropical trees.',
        descriptionZh: '始建于唐代的佛教建筑群，依花岗岩山势层层而建，香烟缭绕间海风穿堂，是厦门精神重心之所在。',
      },
      {
        title: 'Xiamen University Campus',
        titleZh: '厦门大学',
        image: '/images/places/xiamen-university-1.jpg',
        description: "Consistently voted China's most beautiful campus — a 1921 overseas-Chinese endowment where Spanish colonial arches face a cove, and the sea wall is the preferred place to sit and think.",
        descriptionZh: '被誉为中国最美大学，1921年由南洋华侨捐资创办，西式拱廊面朝海湾，海堤是学生们最爱独坐发呆的地方。',
      },
      {
        title: 'Zhongshan Road',
        titleZh: '中山路步行街',
        image: '/images/places/xiamen-zhongshan-road-1.jpg',
        description: 'The main pedestrian street of old Xiamen — a long arcade of 1920s Amoy-deco shophouses where the same families have sold peanut soup and turnip cakes for generations.',
        descriptionZh: '厦门老城的步行主街，一列列1920年代闽南骑楼拱廊之下，同一家族的花生汤与萝卜糕摊已传承数代。',
      },
      {
        title: 'Hulishan Fortress',
        titleZh: '胡里山炮台',
        image: '/images/places/xiamen-hulishan-1.jpg',
        description: 'A German-designed coastal battery from 1894 that still holds the Krupp cannon used to guard the strait — now a quiet museum of colonial military history with the sea on three sides.',
        descriptionZh: '建于1894年的德式海防炮台，至今保留着当年用于扼守海峡的克虏伯大炮，是一座三面环海的殖民地军事历史博物馆。',
      },
      {
        title: "Zengcuo'an Village",
        titleZh: '曾厝垵',
        image: '/images/places/xiamen-zengcuoan-1.jpg',
        description: "A former fishing village turned artists' colony at the edge of the sea — small guesthouses, independent bookshops, and ceramic studios spilling out onto the same narrow lanes where nets once dried.",
        descriptionZh: '渔村变身的艺术聚落，位于海岸边缘，民宿、独立书店与陶瓷工作室挤在昔日晾晒渔网的窄巷里。',
      },
    ],
    foodHighlight: {
      title: 'Sha Cha Noodles (Satay Noodle Soup)',
      titleZh: '沙茶面',
      description: "The definitive Xiamen breakfast: thin noodles in a rich, peanut-and-spice satay broth with your choice of offal, fishcake, or tofu. Not a tourist dish — locals eat this at 7am in the same stalls their grandparents used.",
      descriptionZh: '厦门最具代表性的早餐：细面条浸入浓郁花生沙茶汤底，配上猪杂、鱼丸或豆腐，是本地人从小吃到大、毫不炫耀的日常味道。',
    },
  },
  {
    city: 'Quanzhou', cityZh: '泉州',
    heroImage: '/images/places/south-china-tower-forest.jpg',
    heroAlt: 'Quanzhou East Pagoda above the city',
    intro: 'Quanzhou is a maritime city whose streets tell the story of trade, migration and cultural exchange.',
    introZh: '泉州是一座海港古城，街巷里藏着贸易、迁徙与文化交流的故事。',
    context: 'The UNESCO-listed heritage of Quanzhou documents a major Song–Yuan maritime trading hub, including religious buildings, historic docks and transport infrastructure.',
    contextZh: '泉州世界文化遗产见证了宋元海上贸易的繁荣：宗教建筑、古码头和交通遗迹共同呈现当时的港口网络。',
    feeling: 'Walk the old streets and notice how different traditions coexist in the same neighbourhood; stop for local snacks rather than rushing between monuments.',
    feelingZh: '漫步老街，观察不同传统如何共处于同一街区，停下来尝尝当地小吃，而不是匆匆打卡。',
    explore: [{
      title: 'Kaiyuan Temple and East Pagoda', titleZh: '开元寺与东塔',
      image: '/images/places/south-china-tower-forest.jpg',
      description: 'A landmark of Quanzhou’s historic cityscape and religious heritage.',
      descriptionZh: '泉州古城的代表性地标，展现当地宗教与建筑遗产。',
    }],
    foodHighlight: {
      title: 'Southern Fujian street food', titleZh: '闽南街头小吃',
      description: 'Explore the local snack stalls and compare the flavours of Quanzhou with Xiamen.',
      descriptionZh: '逛逛当地小吃摊，比较泉州与厦门的不同闽南风味。',
    },
  },
  {
    city: 'Chaoshan',
    cityZh: '潮汕',
    heroImage: '/images/places/chaoshan-hero-1.jpg',
    heroAlt: 'Chaozhou ancient city pailou archways at dusk',
    intro: "Chaoshan isn't one city — it's a region, an identity, a diaspora of 15 million Teochew speakers scattered across Southeast Asia who still send money home and come back for funerals. In Chaozhou you feel the weight of something that has been maintained with tremendous care for a very long time.",
    introZh: '潮汕不是一座城，而是一种身份认同——全球有1500万潮汕人，从东南亚漂泊归来，仍寄钱回乡、返乡奔丧。在潮州，你能感受到一种被精心守护了数百年的文化分量。',
    context: "Chaozhou is one of China's oldest continuously inhabited cities — 2,600 years of documented history. Unlike most Chinese heritage sites rebuilt for tourism, parts of the old city feel genuinely lived-in: the Pailou archways on Taifu Road were erected to honor imperial examination graduates, and families still cook under them. The Teochew diaspora created a global business network from Singapore to Bangkok to San Francisco, held together by a shared cuisine and an exceptionally precise tea ritual.",
    contextZh: '潮州是中国有明确历史记载中最古老的城市之一，连续建城已逾2600年。与许多为旅游重建的古城不同，这里的老城区仍是真实的生活场所：太平路的牌坊为古代科举进士而立，至今仍有人家在牌坊下生火做饭。潮汕人建立的海外商业网络从新加坡延伸至曼谷、旧金山，靠一套共同的饮食文化与精确到极致的功夫茶仪式维系。',
    feeling: "In Chaozhou, time is measured differently. A tea session can last three hours without anyone checking their phone. The old city in the evening — the smell of incense from the clan temples, the clatter of mahjong tiles through an open window, the grandmother carrying a thermos of brewed tea to her neighbor — is the kind of scene that makes you realize some things have simply not changed.",
    feelingZh: '在潮州，时间的刻度不同寻常。一场功夫茶可以悠悠喝上三小时，没有人看手机。古城的傍晚——宗祠里飘出的香烟、敞开的窗户传来的麻将声、提着保温壶去邻居家送茶的老阿嬷——是一种让你猛然意识到"有些东西真的从未改变"的景象。',
    explore: [
      {
        title: 'Chaozhou Ancient City',
        titleZh: '潮州古城',
        image: '/images/places/chaoshan-ancient-city-1.jpg',
        description: 'A 2,600-year-old walled city where the stone pailou archways of Taifu Road still stand over a living commercial street — not a museum, but a neighborhood where people shop, eat, and dry laundry under imperial monuments.',
        descriptionZh: '2600年历史的古城，太平路的石质牌坊下仍是烟火气十足的商业街区——不是博物馆，而是真实的生活社区，市民在帝国纪念碑下买菜、晾衣。',
      },
      {
        title: 'Guangji Bridge',
        titleZh: '广济桥',
        image: '/images/places/chaoshan-guangji-bridge-1.jpg',
        description: 'A Song-dynasty floating pontoon bridge that has crossed the Han River since 1171 — 18 stone piers connected by wooden boats that are still removed each night in high flood season, as they have been for 800 years.',
        descriptionZh: '建于宋代的韩江浮桥，自1171年以来横跨韩江——18座石墩与木船相连，至今仍在汛期每晚收桥，沿用了800年的古法。',
      },
      {
        title: 'Kaiyuan Temple',
        titleZh: '开元寺',
        image: '/images/places/chaoshan-kaiyuan-temple-1.jpg',
        description: "Chaozhou's most important Buddhist temple, founded in the Tang dynasty and rebuilt across centuries. The main courtyard feels like a forest — giant banyans shading stone stelae, the smoke of a hundred incense sticks drifting through.",
        descriptionZh: '潮州最重要的佛教圣地，始建于唐代，历经各朝修缮。主庭院如同丛林——古榕遮天，石碑立于根须之间，百炷香烟缓缓穿堂而过。',
      },
      {
        title: 'Gongfu Tea Ceremony',
        titleZh: '功夫茶道体验',
        image: '/images/places/chaoshan-gongfu-tea-1.jpg',
        description: 'The Teochew tea ritual — 18 formal steps to brew a single cup of Dancong oolong in a thimble-sized cup. The precision is the point: it is a philosophy of slowness disguised as hospitality.',
        descriptionZh: '潮汕功夫茶——以18道程序冲泡一盏单丛乌龙，茶杯小如指顶。这份精确本身即是哲学：将慢的艺术包裹进待客之道。',
      },
      {
        title: 'Han Wengong Ancestral Temple',
        titleZh: '韩文公祠',
        image: '/images/places/chaoshan-han-wengong-1.jpg',
        description: 'A Song-era hilltop temple to the Tang poet-official Han Yu, who was exiled to Chaozhou in 819 AD and is credited with taming the crocodiles of the Han River through the power of his writing. Local pride, preserved in stone.',
        descriptionZh: '宋代建于笔架山上的韩愈祠，纪念这位被贬潮州的唐代文豪。相传他以一篇《祭鳄鱼文》驱走了韩江鳄鱼——地方自豪，凝固于石。',
      },
      {
        title: 'Shantou Old Bund',
        titleZh: '汕头老埠头',
        image: '/images/places/chaoshan-shantou-bund-1.jpg',
        description: "The 1860s treaty-port waterfront on the Han River estuary — a quieter, less polished cousin of Shanghai's Bund, where the colonial buildings are still occupied by local businesses and the river moves slowly past.",
        descriptionZh: '1860年代汕头的条约港岸线，沿韩江入海口延伸——比上海外滩更安静、更日常，殖民时期楼宇仍住着本地商户，江水缓缓流过。',
      },
    ],
    foodHighlight: {
      title: 'Chaoshan Beef Hotpot',
      titleZh: '潮汕牛肉火锅',
      description: "Ultra-fresh beef from local abattoirs, sliced paper-thin and cooked in seconds in a clear broth — the entire philosophy is to let the quality of the ingredient speak without interference. You will not eat hotpot the same way again.",
      descriptionZh: '当天屠宰的新鲜牛肉，薄切如纸，在清汤中涮至恰熟——一切哲学在于让食材本身说话。你会从此对火锅有全新认知。',
    },
  },
  {
    city: 'Shenzhen',
    cityZh: '深圳',
    heroImage: '/images/places/shenzhen-hero-1.jpg',
    heroAlt: 'Shenzhen skyline at night from Shenzhen Bay',
    intro: "In 1980 Shenzhen was a fishing village of 30,000 people. Today it has 17 million. That 40-year sprint from nothing to metropolis is the defining fact of the city — and it shows in everything: the architecture that doesn't pretend to be old, the residents who came from everywhere else, the energy that still feels like it's trying to prove something.",
    introZh: '1980年，深圳还是一个3万人的渔村。如今它有1700万居民。这40年从零开始的城市冲刺是深圳的核心事实——写在建筑上（从不假装古老）、写在居民脸上（来自五湖四海）、写在整座城市仍在证明自己的那股劲儿上。',
    context: "Shenzhen was China's first Special Economic Zone, created by Deng Xiaoping's signature in 1980. Its growth rate — 58% annual GDP growth in its early years — is unmatched in urban history. The city effectively has no \"old Shenzhen\" identity: everyone is from somewhere else, the oldest buildings are from the 1980s, and the unofficial slogan is \"come to Shenzhen, become someone.\" It is also China's youngest major city demographically, with a median age under 33.",
    contextZh: '深圳是中国第一个经济特区，1980年经邓小平批准成立，早年GDP年增长率高达58%，在城市史上无出其右。这座城市实际上没有"老深圳人"——所有人都来自别处，最老的建筑也不过是上世纪80年代，非官方口号是"来了就是深圳人"。深圳也是中国人口最年轻的一线城市，中位年龄不到33岁。',
    feeling: "Shenzhen at night is where you understand it. The bar districts along Hou Hai and Sea World are full of people in their 20s who moved here from every province, determined to build something. The rooftops look out over the lights reflecting on the bay. There's an ambition in the air that isn't aggressive — it's more like collective optimism, still warm from the original belief that this experiment would work.",
    feelingZh: '深圳的夜晚才让你真正理解这座城市。后海和海上世界的酒吧区里全是二十几岁、从各省奔来此地的年轻人，每个人都在搭建什么。从屋顶望出去，湾区灯火映照水面。空气里有一种进取心——不是咄咄逼人，更像是集体乐观，还带着当年"这个实验会成功"的原初热度。',
    explore: [
      {
        title: 'Dafen Oil Painting Village',
        titleZh: '大芬油画村',
        image: '/images/places/shenzhen-dafen-1.jpg',
        description: "A neighborhood of open studios where artists reproduce masterworks on commission — Monet, Van Gogh, and Koons by the thousands. At its peak, Dafen produced 60% of the world's commercially reproduced oil paintings.",
        descriptionZh: '一片开放式工作室群，画师在此按订单临摹大师名作——莫奈、梵高、库恩斯批量产出。鼎盛时期，大芬村出产了全球60%的商业复制油画。',
      },
      {
        title: 'OCT Loft Creative Zone',
        titleZh: '华侨城创意文化园',
        image: '/images/places/shenzhen-oct-loft-1.jpg',
        description: "Former industrial buildings converted into a campus of galleries, design studios, architecture firms, and the best independent café scene in Shenzhen — the city's creative class concentrated into a few pleasant blocks.",
        descriptionZh: '旧工厂改造的创意园区，汇聚画廊、设计工作室、建筑事务所与深圳最好的独立咖啡馆——整座城市的创意阶层压缩在几个街区之内。',
      },
      {
        title: 'Shenzhen Bay Park',
        titleZh: '深圳湾公园',
        image: '/images/places/shenzhen-bay-park-1.jpg',
        description: "A 15-kilometer coastal greenway running along the bay, with views of the Shenzhen skyline and the water — popular with cyclists, families, and the after-work crowd watching the sunset.",
        descriptionZh: '沿海湾延伸的15公里绿道，可眺望深圳天际线与海湾。骑行者、家庭与下班族在此汇聚，共赏夕阳入海。',
      },
      {
        title: 'Hou Hai Bar District',
        titleZh: '后海酒吧区',
        image: '/images/places/shenzhen-hou-hai-1.jpg',
        description: "Shenzhen's rooftop bar and live music district, where new arrivals from every province mix freely. The bay views are good, the cover charges are reasonable, and the energy is younger and more open than anywhere in Beijing or Shanghai.",
        descriptionZh: '深圳的屋顶酒吧与现场音乐聚集地，来自全国各省的新移民在此自由混合。海湾景色优美，消费合理，氛围比北京或上海的任何夜场都更年轻、更开放。',
      },
      {
        title: 'Lianhua Hill Park',
        titleZh: '莲花山公园',
        image: '/images/places/shenzhen-lianhua-1.jpg',
        description: "The hill at the city's geographic center, with a famous bronze statue of Deng Xiaoping pointing southward — and a sweeping view of the CBD skyline he authorized. The park is where Shenzhen comes to breathe.",
        descriptionZh: '位于城市地理中心的山丘，矗立着邓小平南巡时指向远方的铜像，脚下便是他亲自批准建设的CBD天际线。这里是深圳市民的城市肺叶。',
      },
      {
        title: 'Sea World Plaza',
        titleZh: '海上世界广场',
        image: '/images/places/shenzhen-sea-world-1.jpg',
        description: "A repurposed cruise ship turned into a hotel and plaza on the waterfront — one of Shenzhen's stranger landmarks, surrounded by restaurants and the relaxed night market energy of the Shekou peninsula.",
        descriptionZh: '一艘改建为酒店与广场的退役邮轮停泊在海岸边——深圳最奇特的地标之一，四周是餐厅与蛇口半岛悠闲的夜市氛围。',
      },
    ],
    foodHighlight: {
      title: 'Cantonese Breakfast (Yum Cha)',
      titleZh: '广式早茶',
      description: "Shenzhen's Cantonese dim sum culture is alive in its teahouses: bamboo steamers of har gow and char siu bao, loud teahouses, and the ritual of pouring tea for your elders before yourself. Sunday morning dim sum is a full two-hour event.",
      descriptionZh: '深圳的广式早茶文化在茶楼里鲜活延续：虾饺、叉烧包叠摞于竹笼，茶楼嘈杂热闹，先为长辈斟茶是刻入骨髓的礼节。周日上午的饮茶轻轻松松耗去两小时。',
    },
  },

];

// ─────────────────────────────────────
// PART D: Included / Not Included
// ─────────────────────────────────────

// ─────────────────────────────────────────────────────────────
// The assembled Trip object — the only export consumers need.
// ─────────────────────────────────────────────────────────────

const schedule = summerSchedule('07-20', '07-29');

export const southChinaTrip: Trip = {
  kind: 'trip',
  ...summerRoute('south-china'),
  title: 'Nanyang & Beyond',
  titleZh: '只此南洋',
  subtitle:
    "A coastal and urban South China route — Xiamen's sea-worn colonial lanes, Quanzhou's maritime heritage, Chaoshan's ancient Teochew rituals, and Shenzhen's speed-built ambition. Four cities, four completely different registers of what China can be.",
  subtitleZh:
    '从厦门的闽南海岸气息、泉州的海上丝路、潮汕沉淀千年的茶道与古城，到深圳的速度与创意——这条路线带你见证中国南方最多元的四种面貌。',
  routeName: 'Xiamen → Quanzhou → Chaoshan → Shenzhen',
  routeNameZh: '厦门 → 泉州 → 潮汕 → 深圳',
  status: 'open',
  heroImage: '/images/places/south-china-tower-forest.jpg',
  heroImageAlt: 'Quanzhou East Pagoda above city trees',
  heroImageAltZh: '泉州东塔俯瞰城市',
  tagline:
    "Coastal nostalgia, maritime Silk Road heritage, ancient Teochew culture, and Shenzhen's technology-driven energy.",
  taglineZh:
    '海边的南洋气息、泉州海上丝路、两千年潮州文明，以及深圳的科技与创新活力。',
  duration: '10 days',
  durationZh: '10天',
  priceCad: SOUTH_CHINA_PRICE_CAD,
  priceDisplay: `CAD $${SOUTH_CHINA_PRICE_CAD.toLocaleString()} per person (excluding international flights)`,
  priceDisplayZh: `CAD $${SOUTH_CHINA_PRICE_CAD.toLocaleString()} / 人（不含国际机票）`,
  groupSize: 'Max 20 participants',
  groupSizeZh: '最多 20 人',
  ...schedule,
  summary:
    "Quanzhou was once the world's busiest port. Chaozhou kept tea ceremony and ancestral rituals intact for a thousand years. Xiamen faces the sea its emigrants crossed. Shenzhen built itself in forty years on the same shoreline.",
  summaryZh:
    '泉州曾是全球最繁忙的港口。潮州将功夫茶与祭祖礼仪完整保存了千年。厦门望着祖先渡过的那片海。深圳在同一片海岸线上，四十年建起了一座新城。',
  highlights: [
    "Xiamen's colonial Gulangyu Island — 13 former consulates, no cars",
    'Quanzhou’s maritime Silk Road heritage and diverse faiths',
    'Ancient Chaozhou city and Gongfu tea ceremony',
    'Shantou, the original Teochew diaspora port city',
    'Shenzhen — from fishing village to global tech hub in 40 years',
  ],
  highlightsZh: [
    '厦门鼓浪屿——13国领事馆旧址，无机动车小岛',
    '泉州海上丝路遗产与多元信仰',
    '潮州古城与功夫茶道',
    '汕头——最初的潮汕移民出洋港口城市',
    '深圳——40年从渔村到全球科技中心',
  ],
  includes: [
    '4–5 star hotel accommodation in a shared twin-room setup',
    'In-China transportation for the full route (trains, ferries and local transfers)',
    'Core attraction tickets and selected group experiences',
    'Organizer coordination and on-the-ground support throughout',
    'Language support during logistics-heavy and key cultural moments',
    'Pre-departure setup guide for payments, SIM, and arrival readiness',
    'Group WhatsApp and pre-trip orientation call',
  ],
  includesZh: [
    '4–5星酒店住宿（默认双人间）',
    '全程境内交通（高铁、轮渡及市内交通）',
    '核心景点门票与指定团体活动',
    '全程组织协调与在地执行支持',
    '在关键物流与文化场景中的语言支持',
    '报名确认后的支付、网络与入境准备指南',
    '团队WhatsApp群与行前说明会',
  ],
  excludes: [
    'International flights to Xiamen and from Shenzhen',
    'Travel insurance and personal medical expenses',
    'Visa-related costs if policy changes before departure',
    'Optional room upgrades, personal shopping, and nightlife spending',
  ],
  excludesZh: [
    '往返国际机票（厦门入境、深圳返程）',
    '旅行保险与个人医疗支出',
    '如政策变化产生的签证相关费用',
    '单房升级、个人购物与娱乐消费',
  ],
  faq: [
    {
      q: 'Do Canadians need a visa for this route?',
      a: `${tourismEntry.text} We will send a full visa briefing after you register.`,
    },
    {
      q: 'Where does the route end?',
      a: "The route ends in Shenzhen. Confirm your flight and airport transfer arrangements with us before booking.",
    },
    {
      q: `What's included in the CAD $${SOUTH_CHINA_PRICE_CAD.toLocaleString()}?`,
      a: 'The price covers accommodation throughout the planned mainland route (Xiamen, Quanzhou, Chaoshan and Shenzhen), in-China transportation, core attraction tickets, and organizer support.',
    },
    {
      q: 'Is Chaoshan accessible for non-Chinese speakers?',
      a: "Chaozhou and Shantou are off the usual tourist trail, which means English is less common than in Xiamen or Shenzhen. This is part of what makes the visit genuine. We provide language support for all key logistics — ordering, transport, check-in — and the experience is entirely doable.",
    },
    {
      q: 'How physically demanding is the route?',
      a: "Moderate. Expect 10,000–15,000 steps on active days, including some uneven heritage-site surfaces in Chaozhou. Gulangyu Island involves walking on hilly lanes. There are natural rest days and free time built into the schedule. No hiking gear required.",
    },
    {
      q: 'Can I handle dietary restrictions on this route?',
      a: "Yes. Fujian and Guangdong food cultures are all highly varied and accommodate most needs. Vegetarian options are readily available in Buddhist temple areas (South Putuo, Kaiyuan Temple). Halal options exist in larger cities. Let us know your requirements after registering and we will prepare accordingly.",
    },
    {
      q: 'What is the group size and who else will be on this trip?',
      a: 'Maximum 20 participants. Our groups typically include students from Canadian universities and recent graduates, mostly in their 20s, based across Canada. Many participants are heritage Chinese Canadians visiting ancestral regions for the first time — the Chaoshan leg resonates especially.',
    },
    {
      q: 'When do I need to apply by?',
      a: `Applications close ${schedule.applicationDeadline}. We review for fit and follow up within 5 business days. Given the limited group size, we recommend applying early. A deposit holds your spot; the balance is due closer to departure.`,
    },
    {
      q: 'What if I need to cancel after paying?',
      a: `A ${POLICY.depositPct}% deposit is required to hold your spot, with the balance due ${POLICY.balanceDueNote}. If you cancel before ${POLICY.refundDeadline}: ${POLICY.refundBeforeDeadline}. After that point: ${POLICY.refundAfterDeadline} is returned. If you find a replacement participant, a full refund is available at any time.`,
    },
  ],
  faqZh: [
    {
      q: '加拿大公民参加此行程需要签证吗？',
      a: `${tourismEntry.textZh}报名确认后我们将发送完整的签证说明文件。`,
    },
    {
      q: '行程在哪里结束？',
      a: '行程在深圳结束。购票前请与团队确认航班与送机安排。',
    },
    {
      q: `CAD $${SOUTH_CHINA_PRICE_CAD.toLocaleString()}包含哪些内容？`,
      a: '价格涵盖计划内厦门、泉州、潮汕、深圳全程住宿、境内交通、核心景点门票以及全程组织协调。',
    },
    {
      q: '不会中文，去潮汕没问题吗？',
      a: '潮州和汕头不在常规旅游线路上，英语普及率低于厦门或深圳——这正是这一段体验真实的原因之一。我们为所有关键环节（点餐、交通、入住）提供语言支持，整个行程完全可以顺利完成。',
    },
    {
      q: '行程的体力要求如何？',
      a: '中等强度。活动日步行量约1-1.5万步，潮州古城部分路段路面不平整。鼓浪屿需在坡路上步行。行程内安排了自由活动日和休整时间，无需携带登山装备。',
    },
    {
      q: '有饮食限制可以吗？',
      a: '没问题。闽南和广东饮食文化多样，能够满足大多数需求。素食选择在佛教场所附近（南普陀寺、开元寺）尤为丰富，大城市有清真餐厅。报名后请告知饮食需求，我们会提前做好安排。',
    },
    {
      q: '团队规模如何？同行者是什么背景？',
      a: '最多20人。参与者通常为加拿大各高校在读学生和应届毕业生，大多二十多岁，来自加拿大各地。许多参与者是华裔加拿大人，将首次踏访祖籍地——潮汕段对他们而言往往意义深远。',
    },
    {
      q: '报名截止时间是什么时候？',
      a: `报名截止日期为${schedule.applicationDeadlineZh}。我们将在5个工作日内回复。由于名额有限，建议尽早报名。交押金即可锁定名额，余款在出发前结清。`,
    },
    {
      q: '付款后需要取消怎么办？',
      a: `需预付${POLICY.depositPct}%定金锁定名额，余款在${POLICY.balanceDueNoteZh}前结清。${POLICY.refundDeadlineZh}前取消：${POLICY.refundBeforeDeadlineZh}。此后取消：退还${POLICY.refundAfterDeadlineZh}。如能找到替换参与者，可在任何时间申请全额退款。`,
    },
  ],
  // Xiamen video slot intentionally removed (was a broken PLACEHOLDER URL rendering
  // on the live page). To add one back: append a Video entry with a real YouTube URL.
  videos: [
    {
      title: "Shenzhen: The Silicon Valley of Hardware",
      titleZh: '深圳：中国的未来之城',
      creator: 'WIRED UK',
      url: 'https://www.youtube.com/watch?v=SGJ5cZnoodY',
      note: 'The clearest explanation of how Shenzhen went from fishing village to megacity in 40 years — essential context before you arrive.',
      noteZh: '最清晰的深圳崛起叙事：40年从渔村到超级城市的完整逻辑——抵达前必看的背景知识。',
    },

  ],
  itinerary: southChinaItinerary,
  cityGuides: southChinaCityGuides,
  highlightStrip: {
    en: [
      [
        { src: '/images/places/south-china-tower-forest.jpg', alt: 'Quanzhou East Pagoda rising above city trees', caption: 'A Song Dynasty pagoda that outlasted every empire that built around it' },
        { src: '/images/places/south-china-aerial-clock-tower.jpg', alt: 'Xiamen Zhongshan Road clock tower at dusk', caption: 'Zhongshan Road at dusk — colonial grid still running on foot traffic' },
        { src: '/images/highlights/xiamen-shacha-noodles-top.jpg', alt: 'Xiamen shacha noodles', caption: 'A bowl of peanut broth that Xiamen calls its own' },
        { src: '/images/places/south-china-building-red.jpg', alt: 'Southern Fujian temple with curved red-tile roof', caption: 'The oldest temples in southern Fujian still draw worshippers every morning' },
        { src: '/images/places/south-china-city-hilltop.jpg', alt: 'Xiamen coastal skyline panorama from the hills', caption: 'The city that kept facing the sea it sent its emigrants across' },
        { src: '/images/places/south-china-temple-statue.jpg', alt: 'Mazu goddess statue above colourful temple rooftops', caption: 'Mazu watches over the coast she has protected for a thousand years' },
        { src: '/images/places/south-china-shenzhen-night.jpg', alt: 'Tencent headquarters towers lit up at night in Shenzhen', caption: 'Shenzhen after midnight — a city that built itself in forty years on this shoreline' },
        { src: '/images/places/south-china-food-dimsum.jpg', alt: 'Rows of bamboo steamers filled with Cantonese dim sum', caption: 'Cantonese dim sum — a table of steamers that keeps arriving until you say stop' },
        { src: '/images/places/south-china-food-bowls.jpg', alt: 'Oysters, clams and abalone on a coastal seafood table', caption: 'Oysters, clams, abalone — pulled from water you can still see from the table' },
      ],
      [
        { src: '/images/places/south-china-food-bowls.jpg', alt: 'Oysters, clams and abalone on a coastal seafood table', caption: 'Oysters, clams, abalone — pulled from water you can still see from the table' },
        { src: '/images/places/south-china-food-dimsum.jpg', alt: 'Rows of bamboo steamers filled with Cantonese dim sum', caption: 'Cantonese dim sum — a table of steamers that keeps arriving until you say stop' },
        { src: '/images/places/south-china-shenzhen-night.jpg', alt: 'Tencent headquarters towers lit up at night in Shenzhen', caption: 'Shenzhen after midnight — a city that built itself in forty years on this shoreline' },
        { src: '/images/places/south-china-temple-statue.jpg', alt: 'Mazu goddess statue above colourful temple rooftops', caption: 'Mazu watches over the coast she has protected for a thousand years' },
        { src: '/images/places/south-china-city-hilltop.jpg', alt: 'Xiamen coastal skyline panorama from the hills', caption: 'The city that kept facing the sea it sent its emigrants across' },
        { src: '/images/places/south-china-building-red.jpg', alt: 'Southern Fujian temple with curved red-tile roof', caption: 'The oldest temples in southern Fujian still draw worshippers every morning' },
        { src: '/images/highlights/xiamen-shacha-noodles-top.jpg', alt: 'Xiamen shacha noodles', caption: 'A bowl of peanut broth that Xiamen calls its own' },
        { src: '/images/places/south-china-aerial-clock-tower.jpg', alt: 'Xiamen Zhongshan Road clock tower at dusk', caption: 'Zhongshan Road at dusk — colonial grid still running on foot traffic' },
        { src: '/images/places/south-china-tower-forest.jpg', alt: 'Quanzhou East Pagoda rising above city trees', caption: 'A Song Dynasty pagoda that outlasted every empire that built around it' },
      ],
    ],
    zh: [
      [
        { src: 'https://images.unsplash.com/photo-1574285013029-29296a71930e?auto=format&fit=crop&w=600&q=80', alt: '鼓浪屿殖民建筑', caption: '十三国领事馆驻扎过的海岛，岛上没有汽车' },
        { src: '/images/highlights/xiamen-shacha-noodles-top.jpg', alt: '厦门沙茶面', caption: '厦门人的一碗沙茶面——花生与香料的秘方' },
        { src: '/images/places/chaoshan-paifang-street-1.jpg', alt: '潮州牌坊街古石牌楼', caption: '潮汕从未让现代化改变的那条牌坊街' },
        { src: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=600&q=80', alt: '潮汕牛肉火锅', caption: '刚从市场送来的鲜牛肉，涮进清汤里' },
        { src: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=600&q=80', alt: '深圳现代天际线', caption: '三十年前的渔村，如今住着一千七百万人' },
        { src: '/images/places/south-china-tower-forest.jpg', alt: '泉州开元寺东塔', caption: '宋元海上丝路留下的古城地标' },
      ],
      [
        { src: '/images/places/south-china-tower-forest.jpg', alt: '泉州开元寺东塔', caption: '宋元海上丝路留下的古城地标' },
        { src: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?auto=format&fit=crop&w=600&q=80', alt: '深圳现代天际线', caption: '三十年前的渔村，如今住着一千七百万人' },
        { src: 'https://images.unsplash.com/photo-1557872943-16a5ac26437e?auto=format&fit=crop&w=600&q=80', alt: '潮汕牛肉火锅', caption: '刚从市场送来的鲜牛肉，涮进清汤里' },
        { src: '/images/places/chaoshan-paifang-street-1.jpg', alt: '潮州牌坊街古石牌楼', caption: '潮汕从未让现代化改变的那条牌坊街' },
        { src: '/images/highlights/xiamen-shacha-noodles-top.jpg', alt: '厦门沙茶面', caption: '厦门人的一碗沙茶面——花生与香料的秘方' },
        { src: 'https://images.unsplash.com/photo-1574285013029-29296a71930e?auto=format&fit=crop&w=600&q=80', alt: '鼓浪屿殖民建筑', caption: '十三国领事馆驻扎过的海岛，岛上没有汽车' },
      ],
    ],
  },
  routeIntro: {
    headline: 'Four stops. Four different Chinas.',
    headlineZh: '四站旅程。四种截然不同的中国。',
    body: "The South China Route moves through the coast that the world's Chinatowns came from. Xiamen's sea-worn lanes and diaspora nostalgia, Quanzhou — once the world's busiest port — where Mazu temples and stone mosques stand on the same street, Chaoshan's ancient Teochew civilization still running on tea and beef and thousand-year-old rituals, and Shenzhen: forty years old, seventeen million people, still figuring out what it is.",
    bodyZh: '华南线路穿越的，是世界各地唐人街的出发地：厦门的海风与闽南离散情结、泉州——曾经的全球第一大港——妈祖庙与古清真寺并肩而立的地方、潮汕沉积千年的潮州文明，以及深圳，四十年在同一片海岸线上建起了一座一千七百万人的城市。',
    colophonHtml: '10 days &nbsp;&middot;&nbsp; Xiamen &middot; Quanzhou &middot; Chaoshan &middot; Shenzhen',
    colophonHtmlZh: '10天 &nbsp;&middot;&nbsp; 厦门 &middot; 泉州 &middot; 潮汕 &middot; 深圳',
    panels: [
      {
        "city": "Xiamen",
        "cityZh": "厦门",
        "tagline": "Sea breeze and old-world streets.",
        "taglineZh": "鹭岛海风，闽南老街",
        "prose": "Xiamen is an island city shaped by sea trade and the journeys of overseas Chinese. On car-free Gulangyu, colonial villas, leafy lanes and the sounds of everyday life mingle. Across the water, Zhongshan Road comes alive as evening falls.",
        "proseZh": "厦门是一座被海风与侨乡历史塑造的城市。鼓浪屿没有汽车，洋楼、小巷与琴声交织在一起；回到市区，日暮后的中山路又是另一番烟火气。",
        "photo": {
          "src": "/images/editorial/south-city-xiamen.jpg",
          "alt": "Xiamen city and coastal waters from above",
          "altZh": "俯瞰厦门城景与海岸",
          "credit": "拍照铺 pjoup · Unsplash",
          "sourceUrl": "https://unsplash.com/photos/an-aerial-view-of-a-city-and-a-body-of-water-30LZG4gvIE0",
          "position": "50% 50%",
          "licenseUrl": "https://unsplash.com/license"
        }
      },
      {
        "city": "Quanzhou",
        "cityZh": "泉州",
        "tagline": "Where the world once came ashore.",
        "taglineZh": "海丝古港，万般信仰",
        "prose": "Quanzhou was a meeting point of the maritime Silk Roads. Its ancient temples, historic mosques and old streets tell stories of centuries of trade and cultural exchange. Walk through the city and you can feel these traditions living side by side.",
        "proseZh": "泉州曾是海上丝绸之路的重要港口。古寺、清真寺和老街记录着数百年的贸易与文化交流。走过街巷，你会看到不同信仰和传统如何融入这座城市的日常。",
        "photo": {
          "src": "/images/editorial/south-city-quanzhou.jpg",
          "alt": "Quanzhou West Street and Kaiyuan Temple twin pagodas",
          "altZh": "泉州西街与开元寺双塔",
          "credit": "HMGiovanniV · CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:Xi_Jie_(West_Street),_Quanzhou_Aug_2023.jpg",
          "position": "50% 50%",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
        }
      },
      {
        "city": "Chaoshan",
        "cityZh": "潮汕",
        "tagline": "Tradition, served one cup at a time.",
        "taglineZh": "功夫茶香，潮州古城",
        "prose": "Chaoshan keeps its own rhythm: gongfu tea, fresh local food and centuries-old Teochew traditions. In Chaozhou, old lanes lead to the Guangji Bridge across the Han River; in Shantou, the old commercial streets reveal a coastal trading history.",
        "proseZh": "潮汕有自己的生活节奏：一杯功夫茶、鲜切牛肉与延续至今的潮州传统。潮州古城的小巷通向横跨韩江的广济桥，汕头的老商业街则保留着海港商埠的历史。",
        "photo": {
          "src": "/images/editorial/south-city-chaoshan.jpg",
          "alt": "Traditional Chaozhou building hung with red lanterns",
          "altZh": "潮州传统建筑与红灯笼",
          "credit": "SnowyAlex · Unsplash",
          "sourceUrl": "https://unsplash.com/photos/a-chinese-building-with-red-lanterns-hanging-from-its-roof-w_jl7ZUU2h0",
          "position": "50% 50%",
          "licenseUrl": "https://unsplash.com/license"
        }
      },
      {
        "city": "Shenzhen",
        "cityZh": "深圳",
        "tagline": "A city still inventing tomorrow.",
        "taglineZh": "摩登天际线，科技未来",
        "prose": "Shenzhen is a city of striking contrasts, from futuristic towers to bustling electronics markets and the Dafen art district. Its young energy, new technologies and rapid pace make it a window into how contemporary China is changing.",
        "proseZh": "深圳的摩天大楼、热闹的电子市场与大芬艺术区形成鲜明对比。这里汇集年轻人、新科技与不断变化的城市生活，也是观察当代中国发展的一扇窗口。",
        "photo": {
          "src": "/images/editorial/south-city-shenzhen.jpg",
          "alt": "Shenzhen Futian skyline, with Ping An Finance Centre",
          "altZh": "深圳福田天际线与平安金融中心",
          "credit": "Charlie fong · CC BY-SA 4.0",
          "sourceUrl": "https://commons.wikimedia.org/wiki/File:The_panorama_of_Futian_Shenzhen.jpg",
          "position": "50% 50%",
          "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
        }
      },
    ],
  },
  experience: [
    {
      "key": "eat",
      "title": "Eat",
      "titleZh": "吃",
      "tagline": "The food on this route is the destination.",
      "taglineZh": "这条路线的食物，本身就是目的地",
      "more": "More along the way",
      "moreZh": "更多等你发现",
      "items": [
        {
          "label": "Chaoshan beef hotpot — fresh-cut, clear broth",
          "labelZh": "潮汕牛肉火锅（现切现涮）",
          "photo": {
            "src": "/images/editorial/south-item-eat-hotpot.jpg",
            "alt": "Chaoshan beef hotpot",
            "altZh": "潮汕牛肉火锅",
            "credit": "Clarayyt · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chaoshan_Cuisine3.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        {
          "label": "Yum cha (dim sum) — Cantonese morning tea cart service",
          "labelZh": "广式早茶——正宗点心推车服务",
          "photo": {
            "src": "/images/editorial/south-item-eat-dimsum.jpg",
            "alt": "Dim sum in a bamboo steamer with side dishes",
            "altZh": "竹蒸笼点心与配菜",
            "credit": "JIANG Yuting · Unsplash",
            "sourceUrl": "https://unsplash.com/photos/dim-sum-in-a-bamboo-steamer-with-side-dishes-IhR3WOLuM7M",
            "position": "50% 50%",
            "licenseUrl": "https://unsplash.com/license"
          }
        },
        {
          "label": "Xiamen shacha noodles",
          "labelZh": "厦门沙茶面",
          "photo": {
            "src": "/images/editorial/south-item-eat-noodles.jpg",
            "alt": "Seafood shacha noodles at a restaurant on Gulangyu, Xiamen",
            "altZh": "厦门鼓浪屿海鲜沙茶面",
            "credit": "Jpatokal · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mr_Lin_seafood_shachamian.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        {
          "label": "Oyster omelette",
          "labelZh": "海蛎煎",
          "photo": {
            "src": "/images/editorial/south-item-eat-omelette.jpg",
            "alt": "Teochew oyster omelette",
            "altZh": "潮汕蚝烙",
            "credit": "水餃喵 · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oyster_omelette_%E8%9A%9D%E7%83%99.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        {
          "label": "Chaoshan yusheng — raw fish Teochew-style, like a coastal sashimi",
          "labelZh": "潮汕鱼生——类似风味刺身的潮式生鱼料理",
          "photo": {
            "src": "/images/editorial/south-item-eat-yusheng.jpg",
            "alt": "Cantonese-style yusheng from Shunde, Guangdong (representative raw-fish dish)",
            "altZh": "广东顺德鱼生（生鱼料理示意）",
            "credit": "Pauloleong2002 · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Yusheng_(_in_Shunde,_Guangdong).jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        }
      ]
    },
    {
      "key": "see",
      "title": "See",
      "titleZh": "看",
      "tagline": "The places that live up to the photos.",
      "taglineZh": "那些真的值得来看的地方",
      "more": "More depending on route",
      "moreZh": "更多因路线而异",
      "items": [
        {
          "label": "Gulangyu Island — no cars, 13 former consulates",
          "labelZh": "鼓浪屿——无车小岛，13国领事馆旧址",
          "photo": {
            "src": "/images/editorial/south-item-see-gulangyu.jpg",
            "alt": "Historic street on Gulangyu Island in Xiamen",
            "altZh": "厦门鼓浪屿历史街巷",
            "credit": "Jerry Luo · CC BY 2.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Gulangyu_street.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by/2.0"
          }
        },
        {
          "label": "Ancient temple complex, Quanzhou",
          "labelZh": "泉州古寺庙群（唐宋遗址）",
          "photo": {
            "src": "/images/editorial/south-item-see-temple.jpg",
            "alt": "Kaiyuan Temple courtyard in Quanzhou",
            "altZh": "泉州开元寺庭院",
            "credit": "Vmenkov · CC BY-SA 3.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kaiyuan_Temple_-_main_courtyard_-_DSCF8575.JPG",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0"
          }
        },
        {
          "label": "Chaozhou Ancient City & Guangji Bridge",
          "labelZh": "潮州古城与广济桥",
          "photo": {
            "src": "/images/editorial/south-item-see-bridge.jpg",
            "alt": "Historic Guangji Bridge across the Han River in Chaozhou",
            "altZh": "潮州韩江广济桥",
            "credit": "Windmemories · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:20230206_Guangji_Bridge_01.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        {
          "label": "Shenzhen skyline & Dafen Oil Painting Village",
          "labelZh": "深圳天际线与大芬油画村",
          "photo": {
            "src": "/images/editorial/south-item-see-dafen.jpg",
            "alt": "Artists working in Dafen Oil Painting Village, Shenzhen",
            "altZh": "深圳大芬油画村的创作场景",
            "credit": "Mx. Granger · CC0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Artists_at_work_in_Dafen_Oil_Painting_Village.jpg",
            "position": "50% 50%",
            "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en"
          }
        },
        {
          "label": "Subtropical botanical gardens",
          "labelZh": "亚热带植物园景观",
          "photo": {
            "src": "/images/editorial/south-item-see-garden.jpg",
            "alt": "Mist over water in Xiamen Botanical Garden rainforest area",
            "altZh": "厦门植物园雨林区的水面与雾气",
            "credit": "Metacladistics · CC BY 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Photo_taken_in_the_%22Rainforest%22_area_of_Xiamen_Botanical_Garden,_depicting_artificially_sprayed_mist_across_water.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by/4.0"
          }
        }
      ]
    },
    {
      "key": "try",
      "title": "Try",
      "titleZh": "玩",
      "tagline": "Things you can only do here.",
      "taglineZh": "只有在这里才能体验的事",
      "more": "More to be announced",
      "moreZh": "更多待定",
      "items": [
        {
          "label": "High-speed rail — 350 km/h",
          "labelZh": "高铁（时速350公里）",
          "photo": {
            "src": "/images/editorial/south-item-try-rail.jpg",
            "alt": "Fuxing high-speed train at Guangzhou Railway Station",
            "altZh": "广州站复兴号高速列车",
            "credit": "ChenSimon · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Fuxing_Train_at_Guangzhou_Railway_Station.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        tangquanExperience('south'),
        {
          "label": "Quanzhou zanhua — flower crown headdress, a Minnan folk dress tradition",
          "labelZh": "泉州簪花——以鲜花编成头冠的闽南传统民俗",
          "photo": {
            "src": "/images/editorial/south-item-try-zanhua.jpg",
            "alt": "Traditional zanhua flower headdress in Xunpu, Quanzhou",
            "altZh": "泉州蟳埔传统簪花围",
            "credit": "三猎 · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:%E8%9F%B3%E5%9F%94%E5%A5%B31.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        },
        {
          "label": "E-bike city commute",
          "labelZh": "电动车骑行通勤体验",
          "photo": {
            "src": "/images/editorial/south-item-try-ebike.jpg",
            "alt": "Scooter commuters at a Chinese city crossing (representative transport scene in Shanghai)",
            "altZh": "城市街头的电动车骑行通勤（上海场景示意）",
            "credit": "Dominic Kurniawan Suryaputra · Unsplash",
            "sourceUrl": "https://unsplash.com/photos/a-group-of-people-riding-scooters-down-a-street-wa9SGzQkTsI",
            "position": "50% 50%",
            "licenseUrl": "https://unsplash.com/license"
          }
        },
        {
          "label": "TCM tuina massage therapy",
          "labelZh": "中医推拿理疗",
          "photo": {
            "src": "/images/editorial/south-item-try-massage.jpg",
            "alt": "Hands massaging a back (representative massage photograph, not a specified tuina session)",
            "altZh": "背部按摩（推拿体验场景示意，非具体推拿项目照片）",
            "credit": "Toa Heftiba · Unsplash",
            "sourceUrl": "https://unsplash.com/photos/person-massaging-the-back-of-a-woman-hBLf2nvp-Yc",
            "position": "50% 50%",
            "licenseUrl": "https://unsplash.com/license"
          }
        },
        {
          "label": "Subtropical mountain hiking",
          "labelZh": "亚热带山间徒步",
          "photo": {
            "src": "/images/editorial/south-item-try-hiking.jpg",
            "alt": "Wutong Mountain in Shenzhen (representative subtropical hiking landscape)",
            "altZh": "深圳梧桐山（亚热带山地风光示意）",
            "credit": "Dinkun Chen · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:WUTONG_MOUNTAIN,_SHENZHEN.jpg",
            "position": "50% 50%",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0"
          }
        }
      ]
    },
    {
      "key": "goOut",
      "title": "Go out",
      "titleZh": "夜场",
      "tagline": "The parts you'll actually talk about after.",
      "taglineZh": "你回去之后还会聊的那些",
      "more": "More depending on what the group finds",
      "moreZh": "更多等大家一起决定",
      "items": [
        {
          "label": "Xiamen Zhongshan Road at night",
          "labelZh": "厦门中山路夜游",
          "photo": {
            "src": "/images/editorial/south-life-xiamen-night.jpg",
            "alt": "Pedestrians and street vendors in the evening in Xiamen (representative street scene)",
            "altZh": "厦门夜晚街头的行人与沿街摊位（当地街景示意）",
            "credit": "Bryanken · Pexels",
            "sourceUrl": "https://www.pexels.com/photo/people-on-street-in-city-at-night-18058835/",
            "licenseUrl": "https://www.pexels.com/license/",
            "position": "50% 50%"
          }
        },
        {
          "label": "Shenzhen nightlife",
          "labelZh": "深圳夜生活",
          "photo": {
            "src": "/images/editorial/south-life-shenzhen-night.jpg",
            "alt": "Walking-video frame of people strolling through Dongmen Pedestrian Street in Shenzhen at night",
            "altZh": "深圳东门步行街夜游实拍视频画面",
            "credit": "LayG Traveller · Pexels (video still)",
            "sourceUrl": "https://www.pexels.com/video/vibrant-night-at-dongmen-pedestrian-street-shenzhen-35715735/",
            "licenseUrl": "https://www.pexels.com/license/",
            "position": "50% 50%"
          }
        },
        {
          "label": "Free city days",
          "labelZh": "城市自由日",
          "photo": {
            "src": "/images/editorial/south-life-xiamen-free.jpg",
            "alt": "Pedestrians, cyclists and stalls in a local Xiamen market street",
            "altZh": "厦门市井街巷中的行人、骑车人与路边小摊",
            "credit": "Shawn · Pexels",
            "sourceUrl": "https://www.pexels.com/photo/a-person-riding-a-bicycle-on-road-7471057/",
            "licenseUrl": "https://www.pexels.com/license/",
            "position": "50% 50%"
          }
        },
        {
          "label": "Closing night",
          "labelZh": "结营之夜",
          "photo": {
            "src": "/images/editorial/south-life-closing-music.jpg",
            "alt": "Audience members raising light sticks at a Shanghai livehouse (representative nightlife scene; not an Explore China event)",
            "altZh": "上海现场音乐演出的观众挥舞荧光棒（夜间聚会示意，非本团活动照片）",
            "credit": "TurnOnTheNight · CC BY-SA 4.0",
            "sourceUrl": "https://commons.wikimedia.org/wiki/File:Audience_raising_light_sticks_during_an_idol_performance_in_a_livehouse_in_Shanghai_20251006212444.jpg",
            "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
            "position": "50% 50%"
          }
        }
      ]
    }
  ],
  priceBreakdown: [
    { label: 'Accommodation', labelZh: '住宿', noteHtml: '<strong>4–5★ hotel</strong>, shared double room', noteHtmlZh: '<strong>4–5星酒店</strong>，双人间', pct: 37 },
    { label: 'Food & dining', labelZh: '餐饮', noteHtml: 'Local specialty restaurants daily', noteHtmlZh: '每日特色餐厅', pct: 31 },
    { label: 'Activities & tickets', labelZh: '活动与门票', noteHtml: 'Entrance fees + special programming', noteHtmlZh: '景点门票及特色活动', pct: 13 },
    { label: 'Guide & local transport', labelZh: '导游及市内交通', noteHtml: 'Professional guide + daily in-city', noteHtmlZh: '专业导游及每日市内交通', pct: 9 },
    { label: 'City-to-city transfers', labelZh: '城市间交通', noteHtml: 'High-speed rail & coastal trains', noteHtmlZh: '高铁及沿海列车', pct: 9 },
  ],
  card: {
    subtitle: 'Xiamen · Quanzhou · Chaoshan · Shenzhen',
    subtitleZh: '厦门 · 泉州 · 潮汕 · 深圳',
    image: '/images/places/south-china-tower-forest.jpg',
    imageAlt: 'Quanzhou East Pagoda rising above city trees',
    imageAltZh: '泉州东塔俯瞰城市',
    description:
      "This is the coast Chinatowns came from. If you know anyone Chinese outside of China, their family probably left through here.",
    descriptionZh:
      '这是世界各地唐人街的出发地。如果你认识任何一个海外华人，他们的家族很可能从这里出发。',
    duration: '10 Days',
    durationZh: '10 天',
    cities: '4 Stops',
    citiesZh: '4 站',
    sealChar: '侨',
    arcTitle: 'The Diaspora Coast',
    arcTitleZh: '侨 · 离散海岸',
    culturalFocus: 'Mazu Maritime Faith · Gongfu Tea · Ancestral Clan Halls · Maritime Diaspora',
    culturalFocusZh: '妈祖信仰 · 功夫茶 · 宗祠族群 · 下南洋历史',
  },
  form: {
    scheduleId: 'south-jul',
    formLabel: 'South China Route',
    arrive: 'Xiamen',
    depart: 'Shenzhen',
    color: '#2E8B57',
  },
  seo: {
    title: `Xiamen to Shenzhen: South China Cultural Exchange ${SEASON_YEAR} | Explore China`,
    titleZh: `厦门·泉州·潮汕·深圳 华南文化交流 ${SEASON_YEAR} | 探索中国`,
    description: "A 10-day cultural exploration through Xiamen, Quanzhou, Chaoshan and Shenzhen — diaspora coast, Mazu maritime faith, Gongfu tea, and China's fastest-built city.",
    descriptionZh: '探索中国华南线路——10天走访厦门、泉州、潮汕与深圳，海上丝路、妈祖信仰、功夫茶文化与中国速度最快的新兴城市。',
  },
};
