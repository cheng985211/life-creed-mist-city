export type RegionId =
  | "smoke_harbor"
  | "brass_underway"
  | "sunken_archive"
  | "reverse_clocktower"
  | "astral_drydock";

export type FactionId = "brass_union" | "silent_star" | "free_foundry" | "fog_autonomy";
export type SchoolId = "boiler" | "echo" | "white_noise" | "dream_tide" | "fleshcraft" | "zero_calculus";

export interface RegionDefinition {
  id: RegionId;
  name: string;
  subtitle: string;
  visualHook: string;
  roomCount: number;
  eliteCount: number;
  bossId: string;
  dominantFaction: FactionId;
  assetKit?: string;
}

export interface SchoolDefinition {
  id: SchoolId;
  name: string;
  combatVerb: string;
  price: string;
  starterSkill: string;
}

export interface FactionDefinition {
  id: FactionId;
  name: string;
  promise: string;
  price: string;
}

export interface RelicDefinition {
  id: string;
  name: string;
  family: "mechanical" | "occult" | "identity";
  effect: string;
  drawback: string;
}

export interface BossDefinition {
  id: string;
  name: string;
  title: string;
  bodyPhase: string;
  conceptPhase: string;
  truthKey: string;
}

export interface EventDefinition {
  id: string;
  title: string;
  tags: string[];
  choices: Array<{ label: string; consequence: string }>;
}

export const REGIONS: RegionDefinition[] = [
  {
    id: "smoke_harbor",
    name: "烟潮码头",
    subtitle: "雾先于潮水抵达，失踪者先于尸体回家。",
    visualHook: "湿石、旧吊机、燃气灯和海面下的蓝色呼吸",
    roomCount: 12,
    eliteCount: 4,
    bossId: "tide_warden",
    dominantFaction: "fog_autonomy",
    assetKit: "tools/sculta/generated/smoke_harbor_kit.glb",
  },
  {
    id: "brass_underway",
    name: "黄铜下城",
    subtitle: "工厂的烟囱把阶级差异写在天上。",
    visualHook: "齿轮桥、锅炉房、劳工宿舍和自动机暴动",
    roomCount: 16,
    eliteCount: 6,
    bossId: "boiler_saint",
    dominantFaction: "brass_union",
  },
  {
    id: "sunken_archive",
    name: "沉没档案馆",
    subtitle: "被水保存的历史，比被人记住的历史更诚实。",
    visualHook: "水下书库、漂浮档案、倒置走廊和会游泳的文字",
    roomCount: 14,
    eliteCount: 5,
    bossId: "index_eater",
    dominantFaction: "silent_star",
  },
  {
    id: "reverse_clocktower",
    name: "逆时钟塔",
    subtitle: "这里的钟不是报时，而是在挑选谁拥有明天。",
    visualHook: "反向齿轮、悬空楼梯、重复的房间和倒流雨水",
    roomCount: 18,
    eliteCount: 7,
    bossId: "hourglass_king",
    dominantFaction: "silent_star",
  },
  {
    id: "astral_drydock",
    name: "星骸船坞",
    subtitle: "雾外的天体并不遥远，它们只是还没有低头。",
    visualHook: "天穹船坞、星骸、真空蒸汽和无法测量的影子",
    roomCount: 20,
    eliteCount: 8,
    bossId: "the_unmeasured",
    dominantFaction: "free_foundry",
  },
];

export const SCHOOLS: SchoolDefinition[] = [
  { id: "boiler", name: "锅炉术", combatVerb: "蓄压、喷射、过热", price: "技能会逐渐熔毁装备", starterSkill: "蒸汽冲拳" },
  { id: "echo", name: "回声测绘", combatVerb: "标记、折叠、回响", price: "地图会记录你的脚步", starterSkill: "折返坐标" },
  { id: "white_noise", name: "白噪合唱", combatVerb: "沉默、共振、预知", price: "听见的越多，越难分辨距离", starterSkill: "无声祷告" },
  { id: "dream_tide", name: "梦潮术", combatVerb: "投影、延迟、实体化", price: "幻觉可能替你做出选择", starterSkill: "梦中替身" },
  { id: "fleshcraft", name: "血肉工艺", combatVerb: "改造、吞食、重构", price: "身体会保留敌人的特征", starterSkill: "临时肢体" },
  { id: "zero_calculus", name: "零数算式", combatVerb: "暂停、概率、抹除", price: "每次重写都牺牲一段记忆", starterSkill: "不可能的角度" },
];

export const FACTIONS: FactionDefinition[] = [
  { id: "brass_union", name: "黄铜工盟", promise: "给你稳定的机械和可靠的工资", price: "要求你把效率放在人命之前" },
  { id: "silent_star", name: "静星教会", promise: "给你封印和被认可的真相", price: "要求你主动删掉危险的记忆" },
  { id: "free_foundry", name: "自由炼造会", promise: "给你突破人类边界的工具", price: "要求你承认自己也可以被改造" },
  { id: "fog_autonomy", name: "雾港自治者", promise: "给你藏身处、线人和普通人的帮助", price: "要求你为每次选择承担后果" },
];

export const RELICS: RelicDefinition[] = [
  { id: "brass_lung", name: "黄铜肺叶", family: "mechanical", effect: "蒸汽压力越高，移动速度越快", drawback: "过热时会持续损失理智" },
  { id: "salted_eye", name: "盐封之眼", family: "occult", effect: "首次看见精英敌人时显示一个弱点", drawback: "每次调查都会增加污染" },
  { id: "borrowed_name", name: "借来的名字", family: "identity", effect: "一次死亡后保留一件遗物", drawback: "NPC 会把你认成另一个人" },
  { id: "clockwork_heart", name: "发条心脏", family: "mechanical", effect: "冲刺后下一次攻击必定暴击", drawback: "生命上限降低 12%" },
  { id: "wet_scripture", name: "湿圣典", family: "occult", effect: "理智低于 35% 时解锁隐藏事件", drawback: "地图会偶尔出现假出口" },
  { id: "survivors_thread", name: "幸存者的线", family: "identity", effect: "每救下一个 NPC，治疗效果提高", drawback: "无法主动放弃护送事件" },
];

export const BOSSES: BossDefinition[] = [
  { id: "tide_warden", name: "雾潮看守", title: "站在海面下的守门人", bodyPhase: "潮湿的机械巨人", conceptPhase: "所有被城市遗忘的名字", truthKey: "码头曾经是一座坟墓" },
  { id: "boiler_saint", name: "锅炉圣徒", title: "把工厂当作教堂的人", bodyPhase: "高压铸铁与火焰", conceptPhase: "效率本身开始祈祷", truthKey: "城市用工人的寿命供能" },
  { id: "index_eater", name: "索引吞食者", title: "档案馆里唯一不属于任何目录的东西", bodyPhase: "多页组成的水下巨口", conceptPhase: "没有被记录的历史", truthKey: "第一次重置发生在建城以前" },
  { id: "hourglass_king", name: "沙漏王", title: "把明天收进袖口的人", bodyPhase: "逆向行走的钟塔君王", conceptPhase: "所有可能的你", truthKey: "主角曾经主动选择过循环" },
  { id: "the_unmeasured", name: "不可测者", title: "天穹外侧的注视", bodyPhase: "无法完成的轮廓", conceptPhase: "测量行为本身", truthKey: "沉眠引擎不是机器，而是一种请求" },
];

export const EVENT_DECK: EventDefinition[] = [
  { id: "missing_worker", title: "失踪工人的第三份工资", tags: ["debt", "class"], choices: [{ label: "替他签收", consequence: "获得机械零件，留下欠债标签" }, { label: "追查去向", consequence: "获得线索，增加污染" }] },
  { id: "false_doctor", title: "没有影子的医生", tags: ["witness", "body"], choices: [{ label: "接受治疗", consequence: "恢复生命，获得随机身体改造" }, { label: "揭穿他", consequence: "获得情报，触发追猎" }] },
  { id: "church_trial", title: "静星教会的临时审判", tags: ["order", "betrayal"], choices: [{ label: "交出一页记忆", consequence: "获得封印，失去一个事件选项" }, { label: "拒绝宣誓", consequence: "教会敌对，自治者声望提高" }] },
  { id: "dream_auction", title: "梦里的拍卖会", tags: ["dream", "pollution"], choices: [{ label: "买下童年", consequence: "获得强力遗物，污染大幅增加" }, { label: "竞拍别人的明天", consequence: "改变下一幕 Boss 形态" }] },
  { id: "clock_beggar", title: "讨要时间的钟匠", tags: ["time", "debt"], choices: [{ label: "给他一分钟", consequence: "下一次精英战暂停五秒" }, { label: "问他要回报", consequence: "获得隐藏地图，但欠下时间债" }] },
  { id: "organ_market", title: "黄铜下城的器官市场", tags: ["body", "faction"], choices: [{ label: "购买新肺", consequence: "提高压力上限，理智缓慢下降" }, { label: "释放笼中人", consequence: "获得自治者援军" }] },
];

export const GAME_CONTENT = { regions: REGIONS, schools: SCHOOLS, factions: FACTIONS, relics: RELICS, bosses: BOSSES, events: EVENT_DECK };
