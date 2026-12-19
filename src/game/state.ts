import type { SchoolId } from "./content";

export type CreedId = "truth" | "human" | "order";

export type GameMode = "menu" | "playing" | "event" | "victory" | "defeat";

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
  status: string;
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
  return {
    mode: "menu",
    creed: null,
    sequenceId: null,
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
    status: "等待记录员醒来",
  };
}
