import type { SchoolId } from "./content";

export type CreedId = "truth" | "human" | "order";

export type GameMode = "menu" | "playing" | "event" | "map" | "safehouse" | "victory" | "defeat";
export type WeaponId = "pressure_pistol" | "echo_carbine";
export type RelicSchoolId = "mechanical" | "occult" | "identity";

export interface WeaponOption {
  id: WeaponId;
  name: string;
  description: string;
  damageMultiplier: number;
  steamCost: number;
}

export interface RelicSchoolOption {
  id: RelicSchoolId;
  name: string;
  description: string;
}

export const WEAPON_OPTIONS: WeaponOption[] = [
  { id: "pressure_pistol", name: "压力手炮", description: "近距离爆发，蒸汽压力更高。", damageMultiplier: 1.18, steamCost: 8 },
  { id: "echo_carbine", name: "回声卡宾", description: "射程更稳，理智代价更低。", damageMultiplier: 0.92, steamCost: 5 },
];

export const RELIC_SCHOOL_OPTIONS: RelicSchoolOption[] = [
  { id: "mechanical", name: "机械遗物流派", description: "击杀补充蒸汽，过热风险更高。" },
  { id: "occult", name: "神秘遗物流派", description: "调查更容易，污染收益更高。" },
  { id: "identity", name: "人格遗物流派", description: "城市记忆会留下更多长期回响。" },
];

export interface Creed {
  id: CreedId;
  name: string;
  tagline: string;
  description: string;
  damageMultiplier: number;
  clarityDrain: number;
  steamGain: number;
  killHeal: number;
}

export interface GameState {
  mode: GameMode;
  creed: Creed | null;
  sequenceId: SchoolId | null;
  weaponId: WeaponId | null;
  relicSchoolId: RelicSchoolId | null;
  elapsed: number;
  life: number;
  steam: number;
  clarity: number;
  pollution: number;
  kills: number;
  bossSpawned: boolean;
  bossDefeated: boolean;
  eventSeen: boolean;
  eventChoice: string | null;
  cityMemory: string;
  cityMemoryLog: string[];
  eventTags: string[];
  nodeId: string | null;
  bossInvestigation: number;
  bossTrueNameKnown: boolean;
  status: string;
}

const MEMORY_KEY = "life-creed-mist-city-memory";

interface PersistentMemory {
  cityMemoryLog?: string[];
  eventTags?: string[];
  bossInvestigation?: number;
  bossTrueNameKnown?: boolean;
}

function readPersistentMemory(): PersistentMemory {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(window.localStorage.getItem(MEMORY_KEY) ?? "{}") as PersistentMemory;
  } catch {
    return {};
  }
}

export function persistMemory(state: GameState): void {
  if (typeof window === "undefined") return;
  const payload: PersistentMemory = {
    cityMemoryLog: state.cityMemoryLog.slice(-12),
    eventTags: state.eventTags.slice(-24),
    bossInvestigation: state.bossInvestigation,
    bossTrueNameKnown: state.bossTrueNameKnown,
  };
  window.localStorage.setItem(MEMORY_KEY, JSON.stringify(payload));
}

export const CREEDS: Creed[] = [
  {
    id: "truth",
    name: "真相值得代价",
    tagline: "你愿意看见更多，也愿意失去更多。",
    description: "伤害提高，射击会消耗更多理智。击杀会留下额外污染。",
    damageMultiplier: 1.35,
    clarityDrain: 3.5,
    steamGain: 7,
    killHeal: 0,
  },
  {
    id: "human",
    name: "人不该成为工具",
    tagline: "每一个被救下的人，都是你留下的证据。",
    description: "击杀会恢复生命，蒸汽压力上限降低，伤害略低。",
    damageMultiplier: 0.9,
    clarityDrain: 1.2,
    steamGain: 4,
    killHeal: 5,
  },
  {
    id: "order",
    name: "秩序必须有人守护",
    tagline: "你不信任奇迹，只信任可以重复的程序。",
    description: "蒸汽压力增长更慢，冲刺更稳，但污染会缓慢积累。",
    damageMultiplier: 1.05,
    clarityDrain: 1.8,
    steamGain: 2,
    killHeal: 1,
  },
];

export function createInitialState(): GameState {
  const memory = readPersistentMemory();
  return {
    mode: "menu",
    creed: null,
    sequenceId: null,
    weaponId: null,
    relicSchoolId: null,
    elapsed: 0,
    life: 100,
    steam: 18,
    clarity: 100,
    pollution: 0,
    kills: 0,
    bossSpawned: false,
    bossDefeated: false,
    eventSeen: false,
    eventChoice: null,
    cityMemory: "",
    cityMemoryLog: memory.cityMemoryLog ?? [],
    eventTags: memory.eventTags ?? [],
    nodeId: null,
    bossInvestigation: memory.bossInvestigation ?? 0,
    bossTrueNameKnown: memory.bossTrueNameKnown ?? false,
    status: "等待记录员醒来",
  };
}
