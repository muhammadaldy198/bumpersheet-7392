export const W = 1280, H = 800;
export const ENDS = 8, STONES_PER_TEAM = 8;
export const TEAMS = [
  { name: "CRIMSON", color: "#e0342b", dark: "#8f1d17" },
  { name: "AZURE", color: "#2470d8", dark: "#14457f" },
];
export const CALLS = ["DRAW", "TAKEOUT", "GUARD", "THREAD"];
export const AI_SKIPS = [
  { name: "Skip Vea", aimErr: 0.016, weightErr: 0.045, bumper: 34 },
  { name: "Skip Odo", aimErr: 0.010, weightErr: 0.032, bumper: 48 },
  { name: "Skip Marra", aimErr: 0.006, weightErr: 0.020, bumper: 64 },
];
export const HACK = { x: 175, y: 400 };
export const HOUSE = { x: 1045, y: 400 };
export const HOUSE_R = 112, STONE_R = 17;
export const SHEET = { x0: 110, x1: 1175, half: 205 };
export const HOG_X = 400;
export const BUMPERS = [
  { x: 620, y: 300, r: 34 }, { x: 760, y: 492, r: 34 }, { x: 880, y: 318, r: 30 },
];
export const BUMPER_BOUNCE = 0.92;
export function bandFriction(x, y, sweeping) {
  return sweeping ? 88 : 108;
}
export function inSnow() { return false; }
