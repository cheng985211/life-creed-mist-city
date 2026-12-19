import { persistMemory, WEAPON_OPTIONS } from "./state";
import type { GameState, WeaponId } from "./state";

export function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function updateState(state: GameState, dt: number): void {
  if (state.mode !== "playing") return;
  state.elapsed += dt;
  const creed = state.creed;
  if (!creed) return;

  state.steam = clamp(state.steam - dt * (creed.id === "order" ? 1.4 : 2.2), 0, 100);
  state.pollution = clamp(state.pollution + dt * (creed.id === "order" ? 0.45 : 0.12), 0, 100);
  state.clarity = clamp(state.clarity - dt * (state.pollution > 55 ? 0.65 : 0.15), 0, 100);

  if (state.clarity <= 0) {
    state.life = clamp(state.life - dt * 2.4, 0, 100);
    state.status = "理智已经断线：你的身体开始替城市偿还债务";
  } else if (state.pollution >= 92) {
    state.life = clamp(state.life - dt * 1.3, 0, 100);
    state.status = "污染越过阈值：雾正在你的血里点灯";
  }

  if (state.steam > 92) {
    state.life = clamp(state.life - dt * 3.5, 0, 100);
    state.status = "锅炉过热：继续施压会熔毁装备";
  } else if (state.clarity < 30) {
    state.status = "理智正在漏气：你看见了不在地图上的门";
  } else if (state.bossTrueNameKnown && !state.bossSpawned) {
    state.status = "真名调查完成：首领的概念阶段出现裂缝";
  } else {
    state.status = state.bossSpawned ? "雾潮看守已经醒来" : "寻找码头深处的第二个钟声";
  }
}

export function applyShotCost(state: GameState): void {
  const creed = state.creed;
  if (!creed) return;
  const weapon = getWeapon(state.weaponId);
  state.steam = clamp(state.steam + creed.steamGain + weapon.steamCost * 0.35, 0, 100);
  state.clarity = clamp(state.clarity - creed.clarityDrain * (state.weaponId === "echo_carbine" ? 0.82 : 1), 0, 100);
  state.pollution = clamp(state.pollution + (creed.id === "truth" ? 1.8 : 0.45), 0, 100);
}

export function getWeapon(weaponId: WeaponId | null) {
  return WEAPON_OPTIONS.find((weapon) => weapon.id === weaponId) ?? WEAPON_OPTIONS[0];
}

export function applyKillReward(state: GameState): void {
  state.kills += 1;
  const creed = state.creed;
  if (!creed) return;
  state.life = clamp(state.life + creed.killHeal, 0, 100);
  state.pollution = clamp(state.pollution + (state.relicSchoolId === "occult" ? 1.05 : 0.7), 0, 100);
  if (state.relicSchoolId === "mechanical") state.steam = clamp(state.steam + 3, 0, 100);
}

export function applyEventChoice(state: GameState, choice: string): void {
  state.eventSeen = true;
  state.eventChoice = choice;
  const tag = choice === "open" ? "door_opened" : choice === "seal" ? "door_sealed" : "door_heard";
  if (!state.eventTags.includes(tag)) state.eventTags.push(tag);
  if (choice === "open") {
    state.pollution = clamp(state.pollution + 22, 0, 100);
    state.clarity = clamp(state.clarity - 18, 0, 100);
    state.steam = clamp(state.steam + 28, 0, 100);
    state.cityMemory = "你打开了铁门。门后没有海，只有一条正在呼吸的街。";
  } else if (choice === "seal") {
    state.steam = clamp(state.steam - 12, 0, 100);
    state.clarity = clamp(state.clarity + 12, 0, 100);
    state.cityMemory = "你用自己的名字封住了铁门。码头记住了这个名字。";
  } else {
    state.pollution = clamp(state.pollution + 9, 0, 100);
    state.clarity = clamp(state.clarity + 4, 0, 100);
    state.cityMemory = "你贴近门缝倾听。第二个钟声从你的胸腔里响起。";
  }
  state.cityMemoryLog.push(state.cityMemory);
  persistMemory(state);
}

export function applyNodeChoice(state: GameState, nodeId: string): void {
  state.nodeId = nodeId;
  if (nodeId === "safehouse") {
    state.mode = "safehouse";
    state.status = "安全屋：煤气灯下有人替你保管一口气";
    return;
  }
  if (nodeId === "archive") {
    state.bossInvestigation += 1;
    state.bossTrueNameKnown = true;
    if (!state.eventTags.includes("boss_true_name")) state.eventTags.push("boss_true_name");
    state.cityMemory = "档案馆给雾潮看守写下了真名：潮下的守门人。";
    state.cityMemoryLog.push(state.cityMemory);
    state.status = "真名调查完成：首领的概念阶段出现裂缝";
    persistMemory(state);
  } else if (nodeId === "workshop") {
    state.steam = clamp(state.steam + 24, 0, 100);
    state.pollution = clamp(state.pollution + 6, 0, 100);
    state.status = "废料工坊：武器完成一次临时调谐";
  } else {
    state.status = "你跳过节点，直接向首领的潮声走去";
  }
  state.mode = "playing";
}

export function applySafehouseChoice(state: GameState, choice: string): void {
  if (choice === "repair") {
    state.life = clamp(state.life + 28, 0, 100);
    state.clarity = clamp(state.clarity + 16, 0, 100);
    state.steam = clamp(state.steam - 8, 0, 100);
    state.eventTags.push("safehouse_repaired");
    state.status = "伤口缝合完毕：安全屋的灯熄灭了一盏";
  } else if (choice === "memory") {
    state.clarity = clamp(state.clarity + 30, 0, 100);
    state.pollution = clamp(state.pollution - 16, 0, 100);
    state.cityMemory = "你把一段城市记忆交给安全屋保管。";
    state.cityMemoryLog.push(state.cityMemory);
    state.eventTags.push("memory_deposited");
    state.status = "记忆已寄存：你暂时不必成为自己的证人";
  }
  persistMemory(state);
  state.mode = "playing";
}
