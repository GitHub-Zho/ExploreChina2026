// A shared cultural experience, not a particular reserved supplier or inclusion.
import type { ExperienceItem } from './types';

const references = {
  east: { label: 'Shuiguo Wujiaochang / 上海水裹官网', url: 'https://xshhotels.com/sgtq_shwjc' },
  south: { label: 'Xiamen tangquan reference / 厦门汤泉参考', url: 'https://hk.trip.com/moments/poi-wanyuehui-hot-spring-151347833/' },
  yunnan: { label: 'Kunming spa buffet reference / 昆明汤泉自助参考', url: 'https://gs.ctrip.com/html5/you/foods/fooddetail/29/25044654.html' },
} as const;

export const tangquanExperience = (route: keyof typeof references): ExperienceItem => {
  const reference = references[route];
  return {
    label: route === 'east' ? 'Hot spring soak — fresh fruit buffet' : 'Hot spring soak & fresh fruit buffet (optional)',
    labelZh: route === 'east' ? '汤泉泡汤 · 水果自助' : '汤泉泡汤 · 水果自助（可选）',
    photo: {
      src: '/images/editorial/east-spa-fruit-buffet-concept.jpg',
      alt: 'Illustrative AI concept of a modern Chinese tangquan bathhouse, with spa-clothed visitors choosing fresh fruit beside a relaxation lounge; not a photograph of a confirmed venue',
      altZh: 'AI 场景示意：现代中式汤泉休闲馆，穿浴衣的客人在休闲区旁自选新鲜水果；非已确认场所实拍',
      credit: 'AI visual concept · ' + reference.label,
      sourceUrl: reference.url,
      position: '50% 55%',
    },
  };
};
