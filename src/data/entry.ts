import { entryReview } from './entry-review.mjs';

export const sources = {
  canada: 'https://ca.china-embassy.gov.cn/eng/zytz_0/202612/t20261202_12072086.htm',
  uk: 'https://gb.china-embassy.gov.cn/eng/visa/qzxz/202612/t20261207_12074556.htm',
  transit: 'https://en.nia.gov.cn/n147418/n147463/c183412/content.html',
  hongKong: 'https://www.immd.gov.hk/eng/services/visas/visit-transit/visit-visa-entry-permit.html',
  fees: 'https://ca.china-embassy.gov.cn/eng/lsyw/ImNotice/202612/t20261210_12076705.htm',
  bio: 'https://ca.china-embassy.gov.cn/eng/zytz_0/202612/t20261210_12076698.htm',
  arrival: 'https://en.nia.gov.cn/n147418/n147463/c191530/content.html',
  registration: 'https://www.nia.gov.cn/n897453/c1806111/content.html',
  power: 'https://www.caac.gov.cn/XWZX/MHYW/202506/t20250626_227805.html',
  network: 'https://www.gov.uk/foreign-travel-advice/china/safety-and-security',
  passport: 'https://ca.china-embassy.gov.cn/eng/lsyw/VisaforChina/202602/t20260217_11860807.htm',
  arrivalForm: 'https://s.nia.gov.cn/ArrivalCardFillingPC/',
  canadianAdvice: 'https://travel.gc.ca/destinations/china',
  ukAdvice: 'https://www.gov.uk/foreign-travel-advice/china/entry-requirements',
  canadaZh: 'https://ca.china-embassy.gov.cn/chn/lsyw/lszj/zytz00/202612/t20261202_12072083.htm',
};

const { expires } = entryReview;
const dateLabel = (iso: string, zh: boolean) =>
  new Date(iso).toLocaleDateString(zh ? 'zh-CN' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' });

const tourism = { countries: 49, days: 30, passports: 'Canadian or UK', passportsZh: '加拿大或英国' };
const transit = { hours: 240, countries: 57, ports: 65 };
const hk = { canada: 90, britishCitizen: 180 };

export const tourismEntry = {
  text: `Holders of ordinary ${tourism.passports} passports can visit mainland China for tourism without a visa for up to ${tourism.days} days through ${dateLabel(expires.tourism, false)}. Check eligibility before booking.`,
  textZh: `截至${dateLabel(expires.tourism, true)}，持${tourism.passportsZh}普通护照赴中国大陆旅游，可免签停留不超过${tourism.days}天。请在订票前核实个人入境资格。`,
  source: sources.uk,
};

export const hongKongEntry = {
  text: `Hong Kong has separate entry rules. Eligible Canadian visitors can stay visa-free for up to ${hk.canada} days and British citizens for up to ${hk.britishCitizen} days. Check your exact travel document and any mainland re-entry before booking.`,
  textZh: `香港有独立的入境规定。符合条件的加拿大护照持有人可免签访港最多${hk.canada}天，英国公民（British Citizen）最多${hk.britishCitizen}天。订票前请核实证件类别，如需返回中国大陆还须另核入境资格。`,
};

export function entryTopics(zh: boolean) {
  const date = (iso: string) => dateLabel(iso, zh);
  const ref = (key: keyof typeof sources, en: string, cn: string) => ({
    href: sources[key], label: zh ? cn : en,
  });
  return {
    tourism: {
      title: zh ? '持加拿大或英国护照来中国旅游，需要签证吗？' : 'Do Canadians and British citizens need a visa for China?',
      answer: zh ? tourismEntry.textZh : tourismEntry.text,
      detail: zh
        ? `本次延期涉及${tourism.countries}国。请按出行证件核对名单，居住在加拿大或英国本身不代表享有免签资格。工作、长期学习等目的须另查签证要求。`
        : `The extension covers ${tourism.countries} countries. Check the list for your passport, not your country of residence. Work and long-term study have different requirements.`,
      refs: [ref(zh ? 'canadaZh' : 'canada', 'Chinese Embassy in Canada', '中国驻加拿大大使馆'), ref('uk', 'UK notice and country list', '驻英使馆及适用国家名单')],
    },
    passport: {
      title: zh ? '从加拿大出发，订票前要核实什么？' : 'What should I check before flying from Canada?',
      answer: zh
        ? '先核对出行护照、转机要求及入境日期。加拿大和英国的旅行指引均要求护照在入境中国时至少还有六个月有效期。'
        : 'Check your travel document, layovers and arrival date. Canadian and UK travel advisories call for at least six months of passport validity on arrival in China.',
      detail: zh
        ? '中国使馆的免签问答要求普通护照至少覆盖预计停留期。若剩余有效期不足六个月或持临时证件，请先向使领馆和航司核实。准备好住宿信息及离境行程。'
        : 'The Chinese embassy’s visa-free FAQ specifies an ordinary passport valid for the intended stay. If you have less than six months left or a temporary document, check with the consulate and airline first. Keep accommodation and onward travel details handy.',
      refs: [ref('passport', 'Embassy FAQ', '使馆免签问答'), ref('canadianAdvice', 'Canada travel advice', '加拿大旅行提示'), ref('ukAdvice', 'UK travel advice', '英国旅行提示')],
    },
    transit: {
      title: zh ? `什么是${transit.hours}小时过境免签？` : `How does ${transit.hours}-hour visa-free transit work?`,
      answer: zh
        ? `持适用的${transit.countries}国普通护照，符合条件者可从${transit.ports}个指定口岸之一入境，在允许区域内停留不超过${transit.hours}小时。须持已确定日期和座位、前往第三国或地区的续程客票。`
        : `Eligible ordinary passport holders from ${transit.countries} countries can enter through one of ${transit.ports} designated ports for up to ${transit.hours} hours in permitted areas. You need a confirmed seat and departure date to a third country or region.`,
      detail: zh ? '例如，加拿大直飞上海再直飞加拿大不符合第三地条件。请逐段核对口岸、活动区域和客票；行程天数短并不代表符合条件。'
        : 'A direct Canada → Shanghai → Canada round trip does not qualify. Check each port, permitted area and ticket. A short trip alone is not enough.',
      refs: [ref('transit', 'Eligible passports, ports and areas', '国家移民管理局口岸及区域名单')],
    },
    visa: {
      title: zh ? '在加拿大申请中国旅游签证，有哪些新安排？' : 'What if I need a Chinese tourist visa in Canada?',
      answer: zh
        ? `如果不适用免签，出行前请核实是否需办理旅游签证（L 字签证）。在加拿大办理的中国签证费减免延至${date(expires.visaFees)}，不包括加急费和签证中心服务费。`
        : `If no waiver applies, check whether you need a tourist (L) visa before traveling. Reduced Chinese visa fees in Canada run through ${date(expires.visaFees)}. Express and visa centre service fees are separate.`,
      detail: zh
        ? `截至${date(expires.biometrics)}，符合条件、停留期不超过180天的短期签证申请人可免采指纹和现场照片。D、J1、Q1、S1、X1、Z类不适用。这不等于免办签证。`
        : `Through ${date(expires.biometrics)}, eligible short-stay applicants (up to 180 days) are exempt from fingerprint and on-site photograph collection. D, J1, Q1, S1, X1 and Z visas are excluded. This is not a visa waiver.`,
      refs: [ref('fees', 'Fee notice', '签证费公告'), ref('bio', 'Biometrics notice', '生物信息采集公告')],
    },
    hongKong: {
      title: zh ? '中国大陆和香港可以一起游览吗？' : 'Can I visit mainland China and Hong Kong on one trip?',
      answer: zh ? hongKongEntry.textZh : hongKongEntry.text,
      detail: zh ? '若你自行安排前往香港，请在购买不可退改机票前核实跨境行程、住宿、返程机场及返回中国大陆的资格。'
        : 'If you independently plan to visit Hong Kong, check your border crossings, accommodation, departure airport and any mainland re-entry requirements before buying non-refundable flights.',
      refs: [ref('hongKong', 'Hong Kong Immigration Department', '香港入境事务处')],
    },
    arrival: {
      title: zh ? '外国人入境卡怎么填？' : 'How do I fill in the China arrival card?',
      answer: zh
        ? '如需填报，可在出发前免费使用国家移民管理局官网。按护照及实际行程填写；住宿地址请参照已确认的酒店订单或向留宿人核实。'
        : 'If you need an arrival card, use China’s free official form before departure. Copy your details from your passport and itinerary. Use the address on your confirmed hotel booking or ask your host.',
      detail: zh ? '未提前填写也可在口岸使用设备或纸质卡。官方服务免费，请勿向代填网站付费。'
        : 'You can also use a device at the port or a paper card on arrival. Avoid sites asking for payment.',
      refs: [ref('arrivalForm', 'Fill in the free arrival card', '免费填报入境卡'), ref('arrival', 'Official fraud warning', '官方防骗提示')],
    },
    registration: {
      title: zh ? '入住后谁负责住宿登记？' : 'Who registers my accommodation in mainland China?',
      answer: zh ? '旅馆负责为外籍住客登记。住在亲友家等旅馆以外的住所，须由本人或留宿人在入住后24小时内向居住地公安机关登记。'
        : 'Hotels register foreign guests. For stays outside hotels, such as at a friend’s home, you or your host must register with the local police within 24 hours of moving in.',
      detail: zh ? '全国已推广网上办理，可通过“移民局12367”查询适用条件。网上未办成，请及时到当地派出所办理。'
        : 'Online registration is available nationwide via NIA 12367. Check who can file for your stay. If it does not go through, register at the local police station within the deadline.',
      refs: [ref('registration', 'National Immigration Administration', '国家移民管理局公告')],
    },
  };
}
