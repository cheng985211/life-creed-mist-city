import type { GameState } from "./state";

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
  } else {
    state.status = state.bossSpawned ? "雾潮看守已经醒来" : "寻找码头深处的第二个钟声";
  }
}

export function applyShotCost(state: GameState): void {
  const creed = state.creed;
  if (!creed) return;
  state.steam = clamp(state.steam + creed.steamGain, 0, 100);
  state.clarity = clamp(state.clarity - creed.clarityDrain, 0, 100);
  state.pollution = clamp(state.pollution + (creed.id === "truth" ? 1.8 : 0.45), 0, 100);
}

export function applyKillReward(state: GameState): void {
  state.kills += 1;
  const creed = state.creed;
  if (!creed) return;
  state.life = clamp(state.life + creed.killHeal, 0, 100);
  state.pollution = clamp(state.pollution + 0.7, 0, 100);
}

export function applyEventChoice(state: GameState, choice: string): void {
  state.eventSeen = true;
  state.eventChoice = choice;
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
}
