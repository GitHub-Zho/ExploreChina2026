// Shared bilingual handbook content. Entry policy remains in entry.ts.
import { entryTopics, sources } from './entry';

export type Localized = { en: string; zh: string };
const l = (en: string, zh: string): Localized => ({ en, zh });
type Link = { label: Localized; href: string; hrefZh?: string };
type Topic = {
  id: string; title: Localized; answer: Localized; detail?: Localized[]; warning?: Localized;
  links?: Link[]; keywords: string; state?: 'essential' | 'pending'; guideAnchor?: string;
};
const link = (en: string, zh: string, href: string, hrefZh?: string): Link => ({label:l(en,zh),href,hrefZh});
const enEntry = entryTopics(false);
const zhEntry = entryTopics(true);
type EntryKey = keyof typeof enEntry;
const entry = (key: EntryKey, id: string, keywords: string, state?: 'essential'): Topic => {
  const en=enEntry[key], zh=zhEntry[key];
  return {
    id, title:l(en.title,zh.title), answer:l(en.answer,zh.answer),
    detail:[l(en.detail,zh.detail)], keywords, state, guideAnchor:key,
    links:en.refs.map((ref,i) => link(ref.label, zh.refs[i]?.label ?? ref.label,ref.href,zh.refs[i]?.href)),
  };
};

export const handbookGroups: {id:string; title:Localized; intro:Localized; topics:Topic[]}[] = [
  {
    id:'before', title:l('Before you leave','出发前'),
    intro:l('Documents, the essentials and what to pack. Get these sorted before the flight.','先把证件、行程和行李准备妥当。'),
    topics:[
      entry('tourism','entry','passport visa visa-free visa exemption entry China 签证 免签 入境 护照 加拿大 英国', 'essential'),
      entry('passport','passport','passport validity flight airline layover ticket document 机票 护照 有效期 转机', 'essential'),
      entry('transit','transit','transit 240 hour stopover third country 过境 240小时 第三国 转机'),
      entry('visa','visa','visa application fee fingerprint biometric L visa 签证 申请 指纹 签证费'),
      entry('hongKong','hong-kong','Hong Kong HK separate entry 香港 港澳 入境'),
      {
        id:'packing',title:l('Packing & power banks','行李与充电宝'),
        answer:l('For mainland domestic flights, power banks must meet applicable 3C marking and carriage rules.','中国大陆境内航班的充电宝须符合适用的 3C 标识及携带规定。'),
        warning:l('Power banks with missing or illegible 3C marks, or recalled models/batches, are prohibited on mainland domestic flights. Confirm current capacity and carriage rules with your airline.','中国境内航班禁止携带无 3C 标识、标识不清晰或属于召回型号或批次的充电宝。出发前向航司核对最新容量与携带要求。'),
        detail:[l('Keep your travel documents, daily medication and essentials with you. Check airline baggage rules for your specific itinerary.','证件、日常药物和必需品随身携带；按实际航程查看各承运航司的行李规则。')],
        links:[link('Civil Aviation Administration of China','中国民航局公告',sources.power)],
        keywords:'power bank powerbank battery charger packing luggage carry on baggage 3c CCC 充电宝 电池 移动电源 行李 随身 托运',state:'essential'
      },
    ]
  },
  {
    id:'on-arrival', title:l('When you arrive','抵达中国'),
    intro:l('The first hours: border formalities, where you are staying, and how to find your group.','落地后的第一步：入境、住宿与团队集合。'),
    topics:[
      entry('arrival','arrival','arrival card customs immigration online form 入境卡 海关 入境 填表 外国人','essential'),
      entry('registration','registration','accommodation hotel address police registration 24 hours 住宿登记 酒店 地址 派出所 民宿','essential'),
      {
        id:'schedule',title:l('Meeting points & trip schedule','集合地点与项目日程'),
        answer:l('Save confirmed hotel addresses and meeting details offline before traveling. Final participant instructions will be shared before departure.','出发前将已确认的酒店中文地址和集合信息离线保存；最终参与者指引将在出发前提供。'),
        detail:[l('The public trip pages describe the programme; exact pickup locations, accommodation, and meeting times will be confirmed separately.','公开行程页展示项目安排，具体接送地点、住宿与集合时间另行确认。')],
        links:[link('See the trip routes','查看旅行路线','/trips','/zh/trips')],
        keywords:'schedule itinerary dates meet pickup hotel address meeting 集合 接机 接送 日程 地址 路线 酒店',state:'pending'
      },
    ]
  },
  {
    id:'daily', title:l('Everyday life in China','在中国生活'),
    intro:l('Get connected, pay for things and find your way around.','联网、支付与日常出行。'),
    topics:[
      {
        id:'payment',title:l('Mobile payment: WeChat Pay & Alipay','移动支付：微信支付与支付宝'),
        answer:l('Set up both apps before flying: test sign-in, verify identity and link an eligible Visa or Mastercard. Carry a little RMB cash as backup.','登机前设置好微信和支付宝：测试登录、实名认证、绑定可用的 Visa 或 Mastercard，并准备少量人民币现金。'),
        warning:l('Make sure you can receive verification texts. Foreign cards may not support peer-to-peer transfers; keep a backup payment method.','请确认能够接收验证短信。境外卡的个人转账功能可能受限，备好其他支付方式。'),
        detail:[l('Register with your mobile number; follow the app prompts to verify your passport and attach an eligible card.','使用手机号注册，按应用提示完成护照身份验证并绑定可用银行卡。'),l('Check your payment method in advance; some merchants or transactions may require a different payment method.','提前测试支付方式；部分商家或交易可能需要其他支付方式。')],
        links:[link('WeChat Pay setup guide','微信支付设置指南','https://help.wechat.com/cgi-bin/micromsg-bin/oshelpcenter?opcode=2&id=2307252mur7f2307257zfyfe&lang=en&plat=ios&Channel=helpcenter'),link('Alipay: international card guide','支付宝境外用户设置指南','https://global.alipay.com/docs/ac/setup'),link('Alipay official website','支付宝官网','https://www.alipay.com'),link('WeChat official website','微信官网','https://www.wechat.com'),link('WeChat Pay international users','微信支付（境外用户）','https://pay.weixin.qq.com/index.php/public/wechatpay_en'),link('Alipay foreign credit card walkthrough','支付宝外卡操作参考','https://us.trip.com/blog/how-to-use-alipay-with-a-foreign-credit-card/')],
        keywords:'visa card mastercard credit card bank payment pay alipay wechatpay wechat pay cash RMB QR code 支付 支付宝 微信 微信支付 信用卡 银行卡 现金 人民币 扫码',state:'essential'
      },
      {
        id:'sim',title:l('SIM, eSIM & roaming','SIM 卡、eSIM 与国际漫游'),
        answer:l('Choose a connection that works on arrival and preserves access to verification texts. Compare an airport/local SIM, eSIM or your home carrier’s roaming.','选一个落地即可使用的联网方案，并确保能接收必要的验证码。比较机场/本地 SIM、eSIM 和原运营商的国际漫游。'),
        warning:l('Data-only plans may not provide a local phone number or SMS. Confirm your original number can receive important bank and app codes.','纯流量套餐可能不提供本地号码或短信。确认原手机号在境外仍能接收银行和应用验证码。'),
        detail:[l('Airport/local SIM: check passport registration, supported coverage, whether a Chinese number is issued, and whether calls, texts and data are included.','机场或本地 SIM：购买时核实护照登记、覆盖范围、是否提供中国手机号，以及套餐是否包含通话、短信和流量。'),l('eSIM: check your phone supports it and that your selected plan works in mainland China. Install ahead if the provider allows it.','eSIM：确认手机支持并选择适用于中国大陆的套餐，如服务商允许可提前安装。'),l('Roaming: ask your current carrier about China coverage, rates, data limits and SMS availability.','国际漫游：向原运营商确认中国大陆覆盖、资费、流量上限与短信接收。')],
        keywords:'esim e-sim sim card phone number sms data carrier roaming internet plan 联网 流量 电话卡 手机卡 实体卡 国际漫游 验证码 短信',state:'essential'
      },
      {
        id:'vpn', title:l('Internet, maps & staying connected','网络、地图与团队通讯'),
        answer:l('Download offline maps and save your hotel address in Chinese, meeting point and team contact details. Test WeChat before leaving.','提前下载离线地图，保存酒店中文地址、集合地点及团队联系方式，并测试微信。'),
        warning:l('Some overseas services may be unavailable. Follow local rules on internet services.','部分境外网络服务可能不可用；请遵守当地网络服务规定。'),
        detail:[l('Keep a screenshot or offline copy of your flight, hotel and meeting details in case mobile service fails.','将航班、住宿和集合安排截图或离线保存，以防网络中断。')],
        links:[link('UK travel advice: internet services','英国政府旅行提示：网络服务',sources.network)],
        keywords:'internet wifi vpn connectivity offline maps google maps contact network 通讯 网络 地图 离线 高德 VPN'
      },
      {
        id:'apps',title:l('Essential apps: WeChat, Alipay & DiDi','必备 App：微信、支付宝与滴滴'),
        answer:l('WeChat for group communication, Alipay for payment, and DiDi for ride-hailing. Install and test sign-in before departure.','微信用于团队沟通、支付宝用于消费、滴滴用于网约车。出发前下载应用并测试登录。'),
        detail:[l('WeChat + Alipay: follow the payment setup guide above.','微信和支付宝：按上方移动支付指南完成设置。'),l('DiDi: register, select English if preferred, and follow app prompts for an available payment option.','滴滴：注册后按需选择英文界面，再按应用提示设置可用支付方式。')],
        links:[link('Payment setup','移动支付设置','#payment'),link('DiDi walkthrough','滴滴操作参考','https://www.trip.com/guide/transport/how-to-use-didi-in-china.html')],
        keywords:'app apps wechat alipay didi taxi ride-hailing uber download 滴滴 网约车 微信 支付宝 下载 应用'
      },
      {
        id:'transport',title:l('Trains, taxis & getting around','高铁、出租车与在华交通'),
        answer:l('Keep your passport handy for train travel, use licensed taxis or reputable ride-hailing apps, and save your destination in Chinese.','乘火车时备好护照；乘坐正规出租车或通过可靠网约车平台叫车，并保存中文目的地地址。'),
        detail:[l('Group transport arrangements will be shared once confirmed; individual train tickets and ride-hailing requirements depend on your itinerary and provider.','团队交通安排在确认后另行公布；个人订票和网约车要求以实际行程及服务商为准。')],
        links:[link('Canada travel advice: public transport','加拿大旅行提示：公共交通',sources.canadianAdvice)],
        keywords:'transport metro subway rail train high-speed railway taxi didi bus 交通 地铁 公交 高铁 火车 出租车 滴滴'
      },
    ]
  },
  {
    id:'safety',title:l('Safety & help','安全与帮助'),
    intro:l('Know what to do when things do not go to plan. Save these details before leaving.','提前准备应急信息，遇到意外时知道该怎么做。'),
    topics:[
      {
        id:'health',title:l('Travel insurance & health','旅行保险与健康'),
        answer:l('Arrange travel medical insurance for mainland China before departure, including hospital stays and medical evacuation.','出发前安排适用于中国大陆的旅行医疗保险，确认住院和紧急医疗转运保障。'),
        warning:l('Do not assume your student plan, credit card or the trip package covers every activity. Check exclusions, pre-existing conditions and coverage with your insurer; keep your policy and assistance number offline.','不要默认学生保险、信用卡或项目套餐涵盖所有活动。请向保险方确认除外责任、既往病史及保障范围，离线保存保单及救援电话。'),
        detail:[l('The programme-specific insurance requirements and arrangements will be confirmed before departure; no specific policy or coverage limit is promised here.','项目具体保险要求与安排将在出发前确认；此处不承诺任何保险产品或保额。')],
        links:[link('Government of Canada travel insurance guidance','加拿大政府旅行保险指引','https://travel.gc.ca/travelling/documents/travel-insurance'),link('China travel health advice','中国旅行健康提示',sources.canadianAdvice)],
        keywords:'insurance health medical evacuation hospitalization hospital coverage policy travel insurance 健康 保险 医疗 转运 保单 住院',state:'essential'
      },
      {
        id:'emergency',title:l('Emergency contacts','紧急联系'),
        answer:l('Mainland China: police 110 · medical assistance 120 · fire 119. In immediate danger, contact local emergency services first.','中国大陆：报警 110 · 医疗急救 120 · 火警 119。遇到紧急危险，先联系当地紧急服务。'),
        warning:l('Programme emergency contacts and the group meeting plan are not yet published. Save the confirmed contacts before leaving.','项目紧急联系人和集合方案尚未公布；出发前保存已确认的联系方式。'),
        detail:[l('If needed, contact your insurer and your own country’s consular service. Keep hotel address and policy details accessible offline.','必要时联系保险援助及所属国家的领事服务；离线保存酒店地址与保单信息。')],
        links:[link('China emergency services / Canada consular assistance','中国紧急服务与加拿大领事协助',sources.canadianAdvice),link('UK travel advice','英国旅行提示',sources.ukAdvice)],
        keywords:'emergency phone number police ambulance fire 110 120 119 consulate urgent help 紧急 联系人 报警 急救 火警 大使馆',state:'essential'
      }
    ]
  }
];

export const handbookChecklist = [
  {id:'passport', label:l('Check passport, entry eligibility and layovers','核对护照有效期、入境资格和转机要求'), href:'#entry'},
  {id:'flight-hotel', label:l('Check confirmed flights, accommodation and arrival details','确认机票、住宿及抵达安排'),href:'#schedule'},
  {id:'insurance', label:l('Arrange travel medical insurance and save your policy','准备旅行医疗保险，保存保单'),href:'#health'},
  {id:'wechat', label:l('Set up WeChat and test sign-in','设置微信并测试登录'), href:'#apps'},
  {id:'alipay', label:l('Set up Alipay / WeChat Pay and link an eligible card','设置支付宝 / 微信支付并绑定可用银行卡'),href:'#payment'},
  {id:'sim', label:l('Choose a data plan and check verification texts','确定联网方案与验证码接收'),href:'#sim'},
  {id:'offline', label:l('Save offline maps, hotel address & team contacts','离线保存地图、酒店地址与团队联系人'),href:'#vpn'},
  {id:'didi', label:l('Download DiDi and test sign-in','下载滴滴并测试登录'),href:'#apps'},
  {id:'cash', label:l('Prepare a little RMB cash as backup','准备少量人民币备用现金'),href:'#payment'},
];
export const handbookQuickLinks = [
  {id:'entry', title:l('Passport & entry','护照与入境'), note:l('Check eligibility before booking.','订票前核实个人资格。')},
  {id:'payment', title:l('Payment setup','移动支付'), note:l('Link and test your cards before flying.','登机前绑定银行卡并测试。')},
  {id:'sim', title:l('Mobile data','手机网络'), note:l('Choose your plan and keep SMS access.','确定联网方案，确保能收验证码。')},
  {id:'health', title:l('Travel insurance','旅行保险'), note:l('Confirm medical and evacuation coverage.','确认医疗及紧急转运保障。')},
];
