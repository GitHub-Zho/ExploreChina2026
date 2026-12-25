import type { DestinationCard } from './types';

// Display order for both homepages. Gallery entries are independent of bookable trips.
export const destinations: readonly DestinationCard[] = [
  {
    nameEn: 'The Bund at Night', nameZh: '上海外滩夜景',
    image: '/images/places/shanghai-hero-1.jpg',
    captionEn: 'Pudong’s skyline glows across the Huangpu River.',
    captionZh: '浦东的灯火倒映在黄浦江上',
  },
  {
    nameEn: 'Forbidden City', nameZh: '北京故宫',
    image: '/images/highlights/forbidden-city-card.jpg',
    captionEn: 'Golden rooftops stretch beyond the palace gates.',
    captionZh: '宫门深处，金色琉璃瓦层层铺开',
  },
  {
    nameEn: 'Humble Administrator’s Garden', nameZh: '苏州拙政园',
    image: '/images/highlights/suzhou-humble-garden-card.jpg',
    captionEn: 'Pavilion roofs ripple in the garden pond.',
    captionZh: '亭台倒影随池水轻轻摇曳',
  },
  {
    nameEn: 'West Lake', nameZh: '杭州西湖',
    image: '/images/highlights/westlake-card.jpg',
    captionEn: 'Lotus blooms frame a lakeside pavilion.',
    captionZh: '荷花掩映湖畔凉亭，远山如黛',
  },
  {
    nameEn: 'Hongyadong, Chongqing', nameZh: '重庆洪崖洞',
    image: '/images/highlights/chongqing-hongyadong-card.webp', // Jeffrey Zhang · Unsplash Wp8EIWldLbY
    framing: { objectPosition: 'center bottom' },
    captionEn: 'Sunset lights up the hillside stilt houses.',
    captionZh: '夕阳映亮依山层叠的吊脚楼',
  },
  {
    nameEn: 'Xi’an Bell Tower', nameZh: '西安钟楼',
    image: '/images/highlights/xian-bell-tower-card.webp', // 1AmFcS · Unsplash kaAx-KhcW6g
    captionEn: 'An illuminated landmark at the heart of the ancient city.',
    captionZh: '灯火映照古城中心的标志性建筑',
  },
  {
    nameEn: 'Zhangjiajie', nameZh: '张家界',
    image: '/images/highlights/zhangjiajie-card.webp', // Robynne O · Unsplash CRvaC071ZXo
    framing: { objectPosition: '55% center' },
    captionEn: 'Quartz-sandstone peaks rising through mist.',
    captionZh: '云雾间层叠的石英砂岩峰林',
  },
  {
    nameEn: 'Xingping, Yangshuo, Guilin', nameZh: '桂林·阳朔兴坪',
    image: '/images/highlights/xingping-yangshuo-card.webp', // Willian Justen de Vasconcellos · Unsplash 1sXkitO43fM
    // Frame the peaks and right-hand rafts without the foreground portrait.
    framing: { objectPosition: 'center bottom', scale: '1.36', transformOrigin: 'right 29%' },
    captionEn: 'Karst peaks and bamboo rafts along the river.',
    captionZh: '喀斯特峰林与江边竹筏',
  },
  {
    nameEn: 'Potala Palace, Lhasa, Tibet', nameZh: '西藏拉萨布达拉宫',
    image: '/images/highlights/potala-palace-card.webp', // Mauricio Manzato · Unsplash T1EmuU0819Y
    framing: { objectPosition: '19% center' },
    captionEn: 'The Red Palace rises above tiered white walls.',
    captionZh: '层层白墙之上，红宫巍然耸立',
  },
];
