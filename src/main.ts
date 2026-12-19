import Phaser from "phaser";
import "./style.css";
import { PlayScene } from "./game/PlayScene";
import { CREEDS, createInitialState } from "./game/state";
import { SCHOOLS, SEQUENCE_BY_ID } from "./game/content";
import type { CreedId, GameState } from "./game/state";
import type { SchoolId } from "./game/content";

const state = createInitialState();
const gameRoot = document.querySelector<HTMLDivElement>("#game-root")!;
const startPanel = document.querySelector<HTMLElement>("#start-panel")!;
const eventPanel = document.querySelector<HTMLElement>("#event-panel")!;
const endPanel = document.querySelector<HTMLElement>("#end-panel")!;
const creedOptions = document.querySelector<HTMLDivElement>("#creed-options")!;
const sequenceSelect = document.querySelector<HTMLSelectElement>("#sequence-select")!;
const sequenceHint = document.querySelector<HTMLElement>("#sequence-hint")!;
const eventOptions = document.querySelector<HTMLDivElement>("#event-options")!;
const endTitle = document.querySelector<HTMLElement>("#end-title")!;
const endCopy = document.querySelector<HTMLElement>("#end-copy")!;
const endEyebrow = document.querySelector<HTMLElement>("#end-eyebrow")!;
const restartButton = document.querySelector<HTMLButtonElement>("#restart-button")!;
const lifeFill = document.querySelector<HTMLElement>("#life-fill")!;
const steamFill = document.querySelector<HTMLElement>("#steam-fill")!;
const clarityFill = document.querySelector<HTMLElement>("#clarity-fill")!;
const pollutionFill = document.querySelector<HTMLElement>("#pollution-fill")!;
const runClock = document.querySelector<HTMLElement>("#run-clock")!;
const creedLabel = document.querySelector<HTMLElement>("#creed-label")!;
const runStats = document.querySelector<HTMLElement>("#run-stats")!;
const statusLabel = document.querySelector<HTMLElement>("#status-label")!;
const touchControls = document.querySelector<HTMLElement>("#touch-controls")!;
const moveStick = document.querySelector<HTMLElement>("#move-stick")!;
const moveKnob = document.querySelector<HTMLElement>("#move-knob")!;
const aimPad = document.querySelector<HTMLElement>("#aim-pad")!;
const dashButton = document.querySelector<HTMLButtonElement>("#dash-button")!;
const mobileJoystick = document.querySelector<HTMLElement>("#mobile-joystick")!;
const mobileJoystickKnob = document.querySelector<HTMLElement>("#mobile-joystick-knob")!;
const mobileAim = document.querySelector<HTMLElement>("#mobile-aim")!;
const mobileAimKnob = document.querySelector<HTMLElement>("#mobile-aim-knob")!;
const mobileDash = document.querySelector<HTMLButtonElement>("#mobile-dash")!;

const playScene = new PlayScene(state);
const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: gameRoot,
  width: 960,
  height: 540,
  backgroundColor: "#080b10",
  render: { antialias: true, pixelArt: false },
  scene: playScene,
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
});

void game;
bindTouchControls();

SCHOOLS.forEach((school) => {
  const option = document.createElement("option");
  option.value = school.id;
  option.textContent = school.name + " · " + school.starterSkill;
  sequenceSelect.appendChild(option);
});
sequenceSelect.addEventListener("change", () => {
  const school = SEQUENCE_BY_ID[sequenceSelect.value as SchoolId];
  sequenceHint.textContent = school ? `${school.core}。代价：${school.price}` : "选择一条能力与代价绑定的登神阶梯。";
});
sequenceSelect.dispatchEvent(new Event("change"));

CREEDS.forEach((creed) => {
  const button = document.createElement("button");
  button.className = "creed-card";
  button.type = "button";
  button.setAttribute("aria-label", "选择信条：" + creed.name);
  button.innerHTML = `<strong>${creed.name}</strong><span>${creed.tagline}</span><span>${creed.description}</span>`;
  button.addEventListener("click", () => startRun(creed.id));
  creedOptions.appendChild(button);
});

[
  ["open", "推开铁门", "获得大量蒸汽压力，但污染和理智代价会立刻出现。"],
  ["seal", "封住铁门", "降低风险，保留清醒，但放弃一部分即时力量。"],
  ["listen", "贴近倾听", "获得一点线索，让钟声在你的体内留下回响。"],
].forEach(([id, title, copy]) => {
  const button = document.createElement("button");
  button.className = "event-card";
  button.type = "button";
  button.dataset.choice = id;
  button.innerHTML = `<strong>${title}</strong><span>${copy}</span>`;
  button.addEventListener("click", () => {
    playScene.chooseEvent(id);
    eventPanel.classList.add("hidden");
  });
  eventOptions.appendChild(button);
});

function startRun(creedId: CreedId): void {
  const creed = CREEDS.find((item) => item.id === creedId)!;
  const sequenceId = sequenceSelect.value as SchoolId;
  const sequence = SEQUENCE_BY_ID[sequenceId];
  state.creed = creed;
  state.sequenceId = sequenceId;
  state.mode = "playing";
  state.status = `${sequence.name} · ${sequence.starterSkill}已准备`;
  startPanel.classList.add("hidden");
  playScene.scene.restart();
}

function bindTouchControls(): void {
  if (!touchControls || !moveStick || !moveKnob || !aimPad || !dashButton) return;

  const updateStick = (event: PointerEvent): void => {
    const rect = moveStick.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const maxDistance = rect.width * 0.34;
    const rawX = event.clientX - centerX;
    const rawY = event.clientY - centerY;
    const distance = Math.hypot(rawX, rawY) || 1;
    const scale = Math.min(1, maxDistance / distance);
    const x = rawX * scale / maxDistance;
    const y = rawY * scale / maxDistance;
    moveKnob.style.transform = "translate(" + rawX * scale + "px, " + rawY * scale + "px)";
    playScene.setMobileMove(x, y);
  };

  const resetStick = (): void => {
    moveKnob.style.transform = "translate(0, 0)";
    playScene.setMobileMove(0, 0);
  };

  moveStick.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    moveStick.setPointerCapture(event.pointerId);
    updateStick(event);
  });
  moveStick.addEventListener("pointermove", (event) => {
    if (moveStick.hasPointerCapture(event.pointerId)) updateStick(event);
  });
  moveStick.addEventListener("pointerup", resetStick);
  moveStick.addEventListener("pointercancel", resetStick);

  const updateAim = (event: PointerEvent): void => {
    const rect = aimPad.getBoundingClientRect();
    playScene.setMobileAim(event.clientX - (rect.left + rect.width / 2), event.clientY - (rect.top + rect.height / 2), true);
  };
  aimPad.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    aimPad.setPointerCapture(event.pointerId);
    updateAim(event);
  });
  aimPad.addEventListener("pointermove", (event) => {
    if (aimPad.hasPointerCapture(event.pointerId)) updateAim(event);
  });
  const stopAim = (): void => playScene.stopMobileAim();
  aimPad.addEventListener("pointerup", stopAim);
  aimPad.addEventListener("pointercancel", stopAim);

  dashButton.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    playScene.mobileDash();
  });
}

restartButton.addEventListener("click", () => {
  window.location.reload();
});

function bindTouchPad(
  pad: HTMLElement,
  knob: HTMLElement,
  onVector: (x: number, y: number, active: boolean) => void,
): void {
  const update = (event: PointerEvent): void => {
    const rect = pad.getBoundingClientRect();
    const radius = Math.max(1, Math.min(rect.width, rect.height) * 0.34);
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);
    const length = Math.hypot(dx, dy) || 1;
    const scale = Math.min(1, radius / length);
    const x = (dx * scale) / radius;
    const y = (dy * scale) / radius;
    knob.style.transform = "translate(" + dx * scale + "px, " + dy * scale + "px)";
    onVector(x, y, true);
  };
  const reset = (): void => {
    knob.style.transform = "translate(0, 0)";
    onVector(0, 0, false);
  };
  pad.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    pad.setPointerCapture(event.pointerId);
    update(event);
  });
  pad.addEventListener("pointermove", (event) => {
    if (pad.hasPointerCapture(event.pointerId)) update(event);
  });
  pad.addEventListener("pointerup", reset);
  pad.addEventListener("pointercancel", reset);
  pad.addEventListener("lostpointercapture", reset);
}

bindTouchPad(mobileJoystick, mobileJoystickKnob, (x, y) => {
  playScene.setMobileMove(x, y);
});
bindTouchPad(mobileAim, mobileAimKnob, (x, y, active) => {
  playScene.setMobileAim(x, y, active);
});
mobileDash.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  playScene.mobileDash();
});

window.addEventListener("keydown", (event) => {
  if (!startPanel.classList.contains("hidden")) {
    const index = { "1": 0, "2": 1, "3": 2 }[event.key];
    if (index !== undefined) {
      const button = creedOptions.querySelectorAll<HTMLButtonElement>("button")[index];
      button?.click();
    }
  } else if (!endPanel.classList.contains("hidden") && event.key.toLowerCase() === "r") {
    restartButton.click();
  }
});

playScene.setStateListener((next: GameState) => {
  updateHud(next);
  if (next.mode === "event") eventPanel.classList.remove("hidden");
  if (next.mode === "victory" || next.mode === "defeat") showEnd(next);
});

function updateHud(next: GameState): void {
  touchControls.classList.toggle("hidden", next.mode !== "playing");
  lifeFill.style.width = `${next.life}%`;
  steamFill.style.width = `${next.steam}%`;
  clarityFill.style.width = `${next.clarity}%`;
  pollutionFill.style.width = `${next.pollution}%`;
  const seconds = Math.floor(next.elapsed);
  runClock.textContent = `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
  const sequence = next.sequenceId ? SEQUENCE_BY_ID[next.sequenceId] : null;
  creedLabel.textContent = next.creed ? `信条：${next.creed.name}${sequence ? ` · 序列：${sequence.name}` : ""}` : "未立下信条";
  runStats.textContent = next.bossDefeated ? "击杀 " + next.kills + " · 首领已沉默" : next.bossSpawned ? "击杀 " + next.kills + " · 首领战" : "击杀 " + next.kills + " · 首领未唤醒";
  statusLabel.textContent = next.status;
}

function showEnd(next: GameState): void {
  endPanel.classList.remove("hidden");
  endEyebrow.textContent = next.mode === "victory" ? "城市记忆已写入" : "你的名字从城市里脱落了";
  endTitle.textContent = next.mode === "victory" ? "雾潮看守已沉默" : "第十三声钟响到了";
  endCopy.textContent = `${next.cityMemory || "这一次，城市没有告诉你答案。"} 你击杀了 ${next.kills} 个异常体，污染值 ${Math.round(next.pollution)}%。`;
}
