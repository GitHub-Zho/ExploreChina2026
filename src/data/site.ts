// ─────────────────────────────────────────────────────────────
// Site-wide configuration — contact channels and shared page
// content that is NOT trip-specific.
//
// Trip data does not live here. It lives in src/data/trips/*
// and is consumed through src/data/registry.ts.
// ─────────────────────────────────────────────────────────────

import { brand } from './brand';

export const site = {
  name: 'Explore China',
  nameZh: '探索中国',
  tagline: brand.positioning,
  description: brand.description,
  email: 'hello@explorechina.ca',
  // Official account — will carry all new content going forward.
  // Currently empty, so user-facing CTAs point at the legacy
  // account below until content moves over (then flip the CTAs).
  instagram: '@explorechina.travel',
  instagramUrl: 'https://www.instagram.com/explorechina.travel',
  // Legacy account holding past event records (Cam CAPI Society).
  instagramLegacy: 'camcapysoc',
  instagramLegacyUrl: 'https://www.instagram.com/camcapysoc',
  wechat: 'ExploreChinaTrip',
};

// ─────────────────────────────────────────────────────────────
// Analytics & ad tracking — leave an ID empty and that provider's
// script is NOT loaded at all (zero third-party requests).
// Activation steps + event reference: docs/ANALYTICS-AND-TRACKING.md
// ─────────────────────────────────────────────────────────────
export const analytics = {
  /** GA4 measurement ID, e.g. 'G-XXXXXXXXXX' (free — analytics.google.com) */
  ga4MeasurementId: 'G-9WZC8NF7GV',
  /** Meta Pixel ID, e.g. '1234567890' (free — business.facebook.com → Events Manager) */
  metaPixelId: '',
};

// ─────────────────────────────────────────────────────────────
// "What happens after you apply" — shown on the apply pages and
// the submission-success pages (component: v1/ApplyNextSteps.astro).
// Keep in sync with the actual operations flow.
// ─────────────────────────────────────────────────────────────
export const applicationProcess = {
  title: 'What happens after you apply',
  titleZh: '报名之后会发生什么',
  intro: 'No commitments are locked in by applying — here is the actual path from application to takeoff.',
  introZh: '提交报名并不等于立刻承诺什么——从报名到出发，真实的流程是这样的：',
  steps: [
    {
      title: 'We reply within 5 business days',
      titleZh: '5 个工作日内收到回复',
      text: 'A real organizer reads every application and gets back to you by email.',
      textZh: '每份申请都由组织者本人查看，并通过邮件回复你。',
    },
    {
      title: 'A short, relaxed chat',
      titleZh: '一次轻松的简短沟通',
      text: 'Around 3–6 months before departure we schedule a casual call — a few simple questions about the kind of trip you are looking for, so the group and itinerary fit everyone. Want to chat earlier? Always welcome.',
      textZh: '出发前约 3–6 个月安排一次简短聊天：聊聊你期待的行程风格，让团队和路线更合拍。想更早聊也随时欢迎。',
    },
    {
      title: 'Final list & group flights',
      titleZh: '确认名单，统一订机票',
      text: 'We confirm the final participant list about 3–6 months out, then coordinate flight booking together.',
      textZh: '出发前 3–6 个月确认最终名单，然后统一协调机票预订。',
    },
    {
      title: 'Pre-departure briefing',
      titleZh: '行前说明会',
      text: 'One session covering the visa process step by step, the detailed itinerary, mobile data, payments and offline maps, safety guidelines, and insurance.',
      textZh: '一次讲清：签证流程、详细行程安排、手机网络、移动支付和离线地图、安全须知与保险信息。',
    },
    {
      title: 'Paperwork done, then takeoff',
      titleZh: '手续落定，出发',
      text: 'Once visas and insurance are set, agreements are signed with the licensed local travel agency — everything in writing before we fly.',
      textZh: '签证与保险落定后，与国内持牌旅行社正式签约——一切白纸黑字，然后出发。',
    },
  ],
};

export const aboutContent = {
  heroTitle: 'About Explore China',
  heroTitleZh: '关于 Explore China',
  // Hero subtitle rendered under the about-page title.
  // (heroSub intentionally differs from heroText — it is the shorter line.)
  heroSub:
    'A student-led cultural exchange and educational travel initiative that brings curious people together to experience China firsthand.',
  heroSubZh:
    '由学生主导的文化交流与体验式学习项目，让充满好奇心的人相聚，亲身认识中国。',
  heroText:
    'We started with a simple belief: the best way to understand another culture is to spend time with its people, share everyday experiences, and ask questions of your own.',
  heroTextZh:
    '我们始终相信，理解另一种文化最好的方式，是和当地人相处、分享日常体验，并带着自己的问题去探索。',
  whoWeAre:
    'We are a student-led community built around culture, conversation, and shared experiences. Some people join because they grew up close to Chinese culture. Others join because they are simply curious and want to travel with a good group. Both belong here.',
  whoWeAreZh:
    '我们是一群以文化、交流与共同体验为核心的学生组织者。有些人和中国文化本来就很近，有些人只是单纯好奇、想和靠谱的人一起旅行——这两种人都适合这里。',
  story:
    'The project grew out of conversations among students in Cambridge who were curious about China but had few opportunities to experience it firsthand. Today, our student-led routes bring together heritage, everyday life, modern technology, cultural exchange and shared meals, with practical support so participants can focus on discovering for themselves. These are experiential travel programmes, not credit-bearing university courses.',
  storyZh:
    '项目源于剑桥学生之间的交流：不少朋友对中国充满好奇，却缺少亲身体验的机会。如今，我们由学生主导的路线融合历史文化、日常生活、当代科技、跨文化交流与共同用餐，并提供实际的行程支持，让大家带着好奇心自主探索。这是体验式旅行项目，并非提供大学学分的课程。',
  teamIntro: 'The team',
  teamIntroZh: '团队',
  team: [
    { role: 'Program lead', roleZh: '项目统筹', name: 'Team Lead', bio: 'Coordinates route flow, communications, and participant-facing logistics.', bioZh: '负责路线节奏、沟通与对参与者的整体协同。' },
    { role: 'City experience lead', roleZh: '城市体验负责人', name: 'City Curator', bio: 'Shapes city pacing, cultural blocks, and atmosphere-driven recommendations.', bioZh: '负责城市节奏设计、文化段落与体验建议。' },
    { role: 'Operations support', roleZh: '执行支持', name: 'Ops Support', bio: 'Helps keep transport, check-ins, and on-trip support clear and human.', bioZh: '负责转场、入住与在地支持，让执行过程更清晰也更有人情味。' },
  ],
};
