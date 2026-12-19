export type RegionId =
  | "smoke_harbor"
  | "brass_underway"
  | "sunken_archive"
  | "reverse_clocktower"
  | "astral_drydock";

export type FactionId = "brass_union" | "silent_star" | "free_foundry" | "fog_autonomy";
export type SchoolId =
  | "boiler"
  | "echo"
  | "white_noise"
  | "dream_tide"
  | "fleshcraft"
  | "zero_calculus"
  | "iron_census"
  | "salt_oracle"
  | "glass_chorus"
  | "ember_hunt"
  | "clock_broker"
  | "fog_cartographer"
  | "grave_machinist"
  | "hollow_sun"
  | "vein_chemist"
  | "storm_herald"
  | "night_librarian"
  | "mirror_surgeon"
  | "abyss_diver"
  | "signal_priest"
  | "cinder_judge"
  | "star_wright";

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
  core: string;
  price: string;
  starterSkill: string;
  stages: string[];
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

export interface WeaponDefinition {
  id: string;
  name: string;
  family: "ranged" | "melee";
  attackVerb: string;
  baseDamage: number;
  heatCost: number;
  ritual: string;
  upgradePath: string[];
}

export interface RelicArchetypeDefinition {
  id: string;
  name: string;
  core: string;
  synergy: string;
  drawback: string;
  relicIds: string[];
}

export interface BossDefinition {
  id: string;
  name: string;
  title: string;
  bodyPhase: string;
  conceptPhase: string;
  truthKey: string;
  trueName: string;
  conceptStages: Array<{ name: string; trigger: string; weakness: string; consequence: string }>;
  investigationClues: string[];
  investigationReward: string;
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
  { id: "boiler", name: "锅炉术", combatVerb: "蓄压、喷射、过热", core: "压力越高，攻击越凶猛", price: "技能会逐渐熔毁装备", starterSkill: "蒸汽冲拳", stages: ["锅炉拾荒者", "压力学徒", "蒸汽拳手", "过热工程师", "余烬行者", "熔炉司炉", "灰烬心脏前兆", "灰烬心脏", "无烟引擎"] },
  { id: "echo", name: "回声测绘", combatVerb: "标记、折叠、回响", core: "攻击会在标记者身后折返", price: "地图会记录你的脚步", starterSkill: "折返坐标", stages: ["街角听差", "回声抄写员", "折线测绘师", "迷宫校准员", "声纹猎手", "回返领航者", "城市回响", "无面地图", "终点的回声"] },
  { id: "white_noise", name: "白噪合唱", combatVerb: "沉默、共振、预知", core: "沉默敌方技能并积攒共振", price: "听见的越多，越难分辨距离", starterSkill: "无声祷告", stages: ["静默听众", "噪点抄经人", "白噪歌者", "共振指挥", "寂静审校", "群声牧者", "无声圣坛", "白昼耳膜", "终末合唱"] },
  { id: "dream_tide", name: "梦潮术", combatVerb: "投影、延迟、实体化", core: "把下一次伤害延迟成可操纵的梦影", price: "幻觉可能替你做出选择", starterSkill: "梦中替身", stages: ["浅眠拾梦者", "雾中织梦人", "潮汐投影师", "梦境驯兽师", "半醒剧作家", "梦潮领主", "无月睡海", "众梦之眼", "醒来以前"] },
  { id: "fleshcraft", name: "血肉工艺", combatVerb: "改造、吞食、重构", core: "吸收敌方特征，短暂改变身体形态", price: "身体会保留敌人的特征", starterSkill: "临时肢体", stages: ["骨针学徒", "缝合修补匠", "血肉铸形者", "器官织工", "活体锻造师", "群体构造者", "无名胚胎", "红色圣像", "自我之外"] },
  { id: "zero_calculus", name: "零数算式", combatVerb: "暂停、概率、抹除", core: "把一次必然结果改写成未知", price: "每次重写都牺牲一段记忆", starterSkill: "不可能的角度", stages: ["账房见习生", "零点抄算员", "概率拆解者", "悖论校对师", "空值演算家", "无穷收束者", "未定义之门", "零号结论", "不可计算者"] },
  { id: "iron_census", name: "铁律点名", combatVerb: "契约、锁定、反制", core: "给敌人写下铁律，触犯时受到反噬", price: "违约会把伤害转回自身", starterSkill: "铸铁誓约", stages: ["工牌记录员", "条款铸字师", "铁律点名者", "契约执事", "反制监察官", "城市法典官", "无情印章", "终条裁缝", "铁律本身"] },
  { id: "salt_oracle", name: "盐灯占卜", combatVerb: "预兆、净化、窥见", core: "提前看见房间危险并净化污染", price: "看见未来会失去一部分当下", starterSkill: "盐灯预兆", stages: ["盐粒收集员", "灯芯读兆者", "潮汐占卜师", "白盐祭礼官", "未来剥片师", "盲眼预言家", "盐海天平", "无昼神谕", "最后一盏灯"] },
  { id: "glass_chorus", name: "玻璃和声", combatVerb: "折射、分身、共鸣", core: "制造玻璃分身分担攻击并复制技能", price: "分身承受的裂伤会回到本体", starterSkill: "棱镜替身", stages: ["玻璃擦拭工", "碎光调音师", "棱镜歌手", "折射造像师", "七面合唱", "晶体司仪", "透明群星", "碎镜王座", "没有倒影的人"] },
  { id: "ember_hunt", name: "灰烬猎迹", combatVerb: "灼烧、追踪、标猎", core: "点燃敌人的痕迹，追击会造成额外伤害", price: "火痕会暴露你的位置", starterSkill: "余烬标枪", stages: ["烟囱跑腿者", "火星追猎手", "灰烬猎人", "焦痕剥皮师", "熔线追踪官", "焚迹游侠", "无风火场", "灰冠猎王", "余烬归处"] },
  { id: "clock_broker", name: "钟债经纪", combatVerb: "借时、加速、追债", core: "借来未来时间，短时间连续行动", price: "时间债会在结算时追讨", starterSkill: "借秒票据", stages: ["钟面跑腿人", "秒针掮客", "钟债经纪人", "时差放贷者", "午刻收账官", "逆时债主", "无息空档", "永夜账本", "所有明天"] },
  { id: "fog_cartographer", name: "雾脉导航", combatVerb: "改图、穿雾、寻路", core: "重画房间连接，寻找安全路线和隐藏出口", price: "迷雾会吞掉一条安全路", starterSkill: "雾线罗盘", stages: ["码头指路童", "雾巷抄图员", "雾脉导航员", "反向测路师", "迷失边界官", "无路绘图者", "雾之脊柱", "城市盲区", "没有地图的港口"] },
  { id: "grave_machinist", name: "墓炉机械", combatVerb: "召回、拼装、遗骸", core: "把倒下的敌人拼成短暂的机械伙伴", price: "死者噪音会降低理智", starterSkill: "遗骸起重机", stages: ["坟场拆件工", "旧机修补匠", "墓炉机械师", "遗骸装配官", "死火维护者", "群骸总工", "地下车间", "万骨机房", "会记得你的机器"] },
  { id: "hollow_sun", name: "空日观测", combatVerb: "光蚀、灼照、领域", core: "以强光削弱敌人，同时压低自身防御", price: "光照越强，身体越脆弱", starterSkill: "空日闪烁", stages: ["灯塔看守童", "日蚀观测员", "空日观测者", "光谱剥离师", "白昼献身者", "空穹瞭望官", "无影正午", "太阳空腔", "光的另一面"] },
  { id: "vein_chemist", name: "静脉炼金", combatVerb: "药剂、转化、沸腾", core: "把生命、理智和压力调成可饮用的药剂", price: "药效可能在入口后随机变质", starterSkill: "三色试剂", stages: ["瓶底清洗工", "蒸馏学徒", "静脉炼金师", "体液配方师", "活血化验官", "无瓶药王", "红银蒸馏塔", "人体实验室", "沸腾的自我"] },
  { id: "storm_herald", name: "雷鸣宣告", combatVerb: "电弧、链击、惊雷", core: "电弧在相邻目标间跳跃并短暂麻痹", price: "雷声会招来额外敌人", starterSkill: "宣告电弧", stages: ["铜线送报员", "雨幕放电工", "雷鸣宣告者", "闪电编钟师", "风暴传令官", "天穹导体", "雷云神经", "万伏王冠", "风暴说出名字"] },
  { id: "night_librarian", name: "夜卷守藏", combatVerb: "检索、封存、回读", core: "从已发生的事件中检索一次额外选择", price: "读档会抹去一条关键线索", starterSkill: "借页回读", stages: ["夜班搬书工", "目录抄写员", "夜卷守藏人", "缺页修复师", "记忆编目官", "黑书馆长", "无灯阅览室", "活页书库", "书脊之后"] },
  { id: "mirror_surgeon", name: "镜骨外科", combatVerb: "镜像、切割、替身", core: "切出镜像替身，替你承受一次致命伤", price: "镜像破碎时本体会同步受伤", starterSkill: "镜骨替身", stages: ["镜片缝补工", "银线外科徒", "镜骨外科师", "倒影解剖者", "双生主刀", "镜室院长", "无脸手术台", "裂界白衣", "谁在镜后"] },
  { id: "abyss_diver", name: "深渊潜航", combatVerb: "下潜、蓄压、爆发", core: "越接近深渊，攻击和护盾越强", price: "离开深域会失去部分护甲", starterSkill: "深压脉冲", stages: ["水井潜工", "黑潮潜航员", "深渊潜航者", "沉压测量师", "海沟爆破手", "底层领航官", "无光海床", "深蓝心室", "海面以下的天空"] },
  { id: "signal_priest", name: "信号祭仪", combatVerb: "广播、召唤、调频", core: "广播诵文呼唤援军，也能干扰敌方意志", price: "信号会暴露所有房间的位置", starterSkill: "短波祷文", stages: ["天线清洁工", "灯塔传讯徒", "信号祭司", "频段唱诵师", "远距召唤官", "群塔广播者", "城市耳朵", "全域祷频", "有人在接听"] },
  { id: "cinder_judge", name: "余烬裁判", combatVerb: "罪痕、审判、处决", core: "为敌人积累罪痕，达到阈值可直接处决", price: "审判失误会误伤盟友和道具", starterSkill: "灰印判决", stages: ["炉边书记员", "灰印检察官", "余烬裁判官", "罪痕量刑师", "高炉陪审长", "无赦执刑官", "黑灰法庭", "终审火炬", "判决不需要人"] },
  { id: "star_wright", name: "星骸铸造", combatVerb: "重力、锻造、星屑", core: "锻造星骸武器，改变敌人与房间的重力", price: "星骸会持续改写房间布局", starterSkill: "微星锤击", stages: ["天台拾星童", "陨铁锻工", "星骸铸造师", "引力刻纹匠", "轨道熔铸官", "星环铁匠", "坠星炉心", "无重王座", "铸造一颗太阳"] },
];

export const SEQUENCE_BY_ID = Object.fromEntries(SCHOOLS.map((school) => [school.id, school])) as Record<SchoolId, SchoolDefinition>;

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

export const WEAPONS: WeaponDefinition[] = [
  {
    id: "brass_repeater",
    name: "黄铜连发器",
    family: "ranged",
    attackVerb: "三发蒸汽弹",
    baseDamage: 20,
    heatCost: 3,
    ritual: "过压齐射：短时间内将下一轮射击变成穿透弹",
    upgradePath: ["加长弹簧", "双腔锅炉", "白热膛线"],
  },
  {
    id: "tide_harpoon",
    name: "潮汐鱼叉",
    family: "melee",
    attackVerb: "回收距离并钉住目标",
    baseDamage: 32,
    heatCost: 5,
    ritual: "锚定潮汐：把范围内的敌人拉到同一条伤害线上",
    upgradePath: ["倒刺钩", "盐蚀链", "海底脊柱"],
  },
];

export const RELIC_ARCHETYPES: RelicArchetypeDefinition[] = [
  {
    id: "pressure_engine",
    name: "压力引擎流派",
    core: "以蒸汽压力换取移动和爆发伤害",
    synergy: "黄铜肺叶 + 发条心脏会在冲刺后形成过压连击",
    drawback: "压力过高时理智会持续燃烧",
    relicIds: ["brass_lung", "clockwork_heart"],
  },
  {
    id: "witness_choir",
    name: "见证合唱流派",
    core: "调查和事件标签会转化为控制与预知",
    synergy: "盐封之眼 + 湿圣典会在低理智时揭开隐藏事件",
    drawback: "知道得越多，污染上升越快",
    relicIds: ["salted_eye", "wet_scripture"],
  },
  {
    id: "borrowed_body",
    name: "借身者流派",
    core: "用死亡和 NPC 关系换取额外生命",
    synergy: "借来的名字 + 幸存者的线会让失败保留一次构筑",
    drawback: "城市会逐渐把你认成失踪者",
    relicIds: ["borrowed_name", "survivors_thread"],
  },
];

export const BOSSES: BossDefinition[] = [
  {
    id: "tide_warden", name: "雾潮看守", title: "站在海面下的守门人", bodyPhase: "潮湿的机械巨人", conceptPhase: "所有被城市遗忘的名字", truthKey: "码头曾经是一座坟墓", trueName: "第十三个泊位",
    conceptStages: [
      { name: "借名", trigger: "污染达到 35%", weakness: "贴近倾听事件标签", consequence: "召唤失踪者的回声" },
      { name: "无港", trigger: "生命低于 40%", weakness: "盐灯占卜或调查真名", consequence: "所有出口短暂重排" },
    ],
    investigationClues: ["码头工资单上有第十三个名字", "老吊机只在退潮时指向水下", "失踪者的尸体都带着同一枚铆钉"],
    investigationReward: "首领第一阶段的移动速度降低，并解锁“潮汐鱼叉”锚定效果",
  },
  {
    id: "boiler_saint", name: "锅炉圣徒", title: "把工厂当作教堂的人", bodyPhase: "高压铸铁与火焰", conceptPhase: "效率本身开始祈祷", truthKey: "城市用工人的寿命供能", trueName: "最后一班工",
    conceptStages: [
      { name: "计件", trigger: "击杀数达到 8", weakness: "保留工人标签", consequence: "首领按玩家击杀数获得护盾" },
      { name: "加班", trigger: "蒸汽压力超过 80", weakness: "过压齐射", consequence: "场地边缘喷出灼热蒸汽" },
    ],
    investigationClues: ["工厂钟声比城市钟声快一拍", "每张工资单都少算一天寿命", "圣徒胸腔里藏着一枚工牌"],
    investigationReward: "首领概念阶段会暴露胸腔弱点，击破后蒸汽压力上限提高",
  },
  {
    id: "index_eater", name: "索引吞食者", title: "档案馆里唯一不属于任何目录的东西", bodyPhase: "多页组成的水下巨口", conceptPhase: "没有被记录的历史", truthKey: "第一次重置发生在建城以前", trueName: "空白页脚",
    conceptStages: [
      { name: "删节", trigger: "调查线索达到 2", weakness: "夜卷守藏的回读", consequence: "随机移除一个事件选项" },
      { name: "目录外", trigger: "理智低于 30%", weakness: "白噪合唱沉默", consequence: "敌人从已被删除的房间出现" },
    ],
    investigationClues: ["馆藏目录没有第一页", "水下文字会避开自己的名字", "所有管理员都记得一场不存在的火灾"],
    investigationReward: "获得一次改写事件选择的机会，并让首领少召唤一轮敌人",
  },
  {
    id: "hourglass_king", name: "沙漏王", title: "把明天收进袖口的人", bodyPhase: "逆向行走的钟塔君王", conceptPhase: "所有可能的你", truthKey: "主角曾经主动选择过循环", trueName: "未抵达的明天",
    conceptStages: [
      { name: "借日", trigger: "事件选择为 listen", weakness: "钟债经纪路线", consequence: "首领重置最近一次伤害" },
      { name: "回返", trigger: "首领生命低于 34%", weakness: "零数算式改写", consequence: "场上所有投射物倒流" },
    ],
    investigationClues: ["钟塔里有一扇只向昨天开启的门", "主角的脚印早于主角出现", "每个沙粒都刻着一个未发生的日期"],
    investigationReward: "获得一次死亡回溯，并令首领第三阶段无法恢复生命",
  },
  {
    id: "the_unmeasured", name: "不可测者", title: "天穹外侧的注视", bodyPhase: "无法完成的轮廓", conceptPhase: "测量行为本身", truthKey: "沉眠引擎不是机器，而是一种请求", trueName: "刻度之外",
    conceptStages: [
      { name: "偏差", trigger: "污染达到 70%", weakness: "空日观测的强光", consequence: "HUD 数值短暂失真" },
      { name: "请求", trigger: "保留至少 3 条真相", weakness: "拒绝调查真名", consequence: "首领尝试直接结束本局" },
    ],
    investigationClues: ["星骸的阴影先于星骸抵达", "测量仪器都少了同一个刻度", "沉眠引擎会回答没有问出口的问题"],
    investigationReward: "解锁终局区域的隐藏结局，并允许一次无污染胜利结算",
  },
];

export const EVENT_DECK: EventDefinition[] = [
  { id: "missing_worker", title: "失踪工人的第三份工资", tags: ["debt", "class"], choices: [{ label: "替他签收", consequence: "获得机械零件，留下欠债标签" }, { label: "追查去向", consequence: "获得线索，增加污染" }] },
  { id: "false_doctor", title: "没有影子的医生", tags: ["witness", "body"], choices: [{ label: "接受治疗", consequence: "恢复生命，获得随机身体改造" }, { label: "揭穿他", consequence: "获得情报，触发追猎" }] },
  { id: "church_trial", title: "静星教会的临时审判", tags: ["order", "betrayal"], choices: [{ label: "交出一页记忆", consequence: "获得封印，失去一个事件选项" }, { label: "拒绝宣誓", consequence: "教会敌对，自治者声望提高" }] },
  { id: "dream_auction", title: "梦里的拍卖会", tags: ["dream", "pollution"], choices: [{ label: "买下童年", consequence: "获得强力遗物，污染大幅增加" }, { label: "竞拍别人的明天", consequence: "改变下一幕 Boss 形态" }] },
  { id: "clock_beggar", title: "讨要时间的钟匠", tags: ["time", "debt"], choices: [{ label: "给他一分钟", consequence: "下一次精英战暂停五秒" }, { label: "问他要回报", consequence: "获得隐藏地图，但欠下时间债" }] },
  { id: "organ_market", title: "黄铜下城的器官市场", tags: ["body", "faction"], choices: [{ label: "购买新肺", consequence: "提高压力上限，理智缓慢下降" }, { label: "释放笼中人", consequence: "获得自治者援军" }] },
  { id: "rain_of_teeth", title: "下着牙齿的雨", tags: ["weather", "body", "pollution"], choices: [{ label: "张伞收集", consequence: "获得骨质材料，污染增加" }, { label: "让它落在身上", consequence: "生命上限提高，但下一次伤害会留下伤口" }] },
  { id: "sleepless_switchman", title: "不肯入睡的扳道工", tags: ["rail", "time", "witness"], choices: [{ label: "替他扳道", consequence: "开放一条安全路线，欠下时间债" }, { label: "问他终点", consequence: "获得首领线索，但吸引一波追猎者" }] },
  { id: "counterfeit_sun", title: "黄铜太阳的伪造品", tags: ["light", "faction", "truth"], choices: [{ label: "点亮它", consequence: "清除部分污染，理智持续消耗" }, { label: "砸碎它", consequence: "获得棱镜碎片，下一次事件会出现第三个选项" }] },
  { id: "last_passenger", title: "最后一名乘客", tags: ["identity", "debt", "memory"], choices: [{ label: "替他下车", consequence: "保留一条城市记忆并恢复生命" }, { label: "让他继续坐", consequence: "获得隐藏地图，但下一幕敌人会携带你的名字" }] },
];

export const GAME_CONTENT = { regions: REGIONS, schools: SCHOOLS, factions: FACTIONS, relics: RELICS, relicArchetypes: RELIC_ARCHETYPES, weapons: WEAPONS, bosses: BOSSES, events: EVENT_DECK };
