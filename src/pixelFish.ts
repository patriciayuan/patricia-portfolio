/*
 * Fish sprites adapted from pixel-pets by mPhpMaster (MIT).
 * https://github.com/mPhpMaster/pixel-pets
 * Only the 16x16 fish frames and palettes are used here.
 */

export type PixelFishKind = "goldfish" | "blue-tang" | "clownfish";

type Palette = Record<string, string>;

const PALETTES: Record<PixelFishKind, Palette> = {
  goldfish: { K: "#5a2a08", A: "#ff8a2a", B: "#ffc04d", C: "#fff1d6", E: "#1b1b1b" },
  "blue-tang": { K: "#0b1d36", A: "#2f7de1", B: "#ffd23f", C: "#0e2f5c", E: "#1b1b1b" },
  clownfish: { K: "#1b1b1b", A: "#ff7a1a", B: "#1b1b1b", C: "#ffffff", E: "#1b1b1b" },
};

const FRAMES = [
  [
    "................",
    "................",
    "................",
    "................",
    "................",
    "........KKKK....",
    "..KK...KAAAAK...",
    "..KBK.KACAAAAK..",
    "..KBBKAACAAEAAK.",
    "...KBBAACAAAAAK.",
    "..KBBKAACAAAAK..",
    "..KBK.KACAAAK...",
    "..KK...KKKKK....",
    "................",
    "................",
    "................",
  ],
  [
    "................",
    "................",
    "................",
    "................",
    "................",
    "........KKKK....",
    "....K..KAAAAK...",
    "...KBK.KACAAAAK.",
    "...KBBKACAAEAAK.",
    "..KBBBAACAAAAAK.",
    ".KBBBKAACAAAAK..",
    ".KBBK.KACAAAK...",
    ".KK....KKKKK....",
    "................",
    "................",
    "................",
  ],
];

export type PixelFish = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: PixelFishKind;
  scale: number;
  phase: number;
  lag: number;
};

const KINDS: PixelFishKind[] = [
  "goldfish",
  "goldfish",
  "clownfish",
  "goldfish",
  "blue-tang",
  "clownfish",
  "goldfish",
];

export function createSchool(width: number, height: number, count = 7): PixelFish[] {
  return Array.from({ length: count }, (_, index) => ({
    x: 40 + Math.random() * Math.max(40, width - 80),
    y: 40 + Math.random() * Math.max(40, height - 80),
    vx: (Math.random() - 0.5) * 1.4,
    vy: (Math.random() - 0.5) * 1.4,
    kind: KINDS[index % KINDS.length],
    scale: index % 3 === 0 ? 4 : 3,
    phase: Math.random() * Math.PI * 2,
    lag: 0.035 + (index % 4) * 0.012,
  }));
}

export function stepSchool(
  school: PixelFish[],
  mouse: { x: number; y: number } | null,
  width: number,
  height: number,
  time: number,
) {
  for (let i = 0; i < school.length; i++) {
    const fish = school[i];
    const wanderX = Math.cos(time * 0.7 + fish.phase) * 0.18;
    const wanderY = Math.sin(time * 0.9 + fish.phase) * 0.16;

    let fleeing = false;
    if (mouse) {
      const dx = fish.x - mouse.x;
      const dy = fish.y - mouse.y;
      const dist = Math.hypot(dx, dy) || 1;
      const fleeRadius = 150 + (i % 4) * 18;
      if (dist < fleeRadius) {
        fleeing = true;
        const panic = (1 - dist / fleeRadius) ** 1.15;
        const fleeForce = 0.55 + panic * 1.35;
        fish.vx += (dx / dist) * fleeForce + wanderX * 0.4;
        fish.vy += (dy / dist) * fleeForce + wanderY * 0.4;
      } else {
        fish.vx += wanderX;
        fish.vy += wanderY;
      }
    } else {
      fish.vx += wanderX;
      fish.vy += wanderY;
    }

    for (let j = 0; j < school.length; j++) {
      if (i === j) continue;
      const other = school[j];
      const dx = fish.x - other.x;
      const dy = fish.y - other.y;
      const dist = Math.hypot(dx, dy) || 1;
      if (dist < 46) {
        fish.vx += (dx / dist) * 0.18;
        fish.vy += (dy / dist) * 0.18;
      }
    }

    const speed = Math.hypot(fish.vx, fish.vy);
    const maxSpeed = fleeing ? 4.2 : 1.6;
    if (speed > maxSpeed) {
      fish.vx = (fish.vx / speed) * maxSpeed;
      fish.vy = (fish.vy / speed) * maxSpeed;
    }

    fish.vx *= 0.92;
    fish.vy *= 0.92;
    fish.x += fish.vx;
    fish.y += fish.vy;

    const pad = 18;
    if (fish.x < pad) fish.vx += 0.35;
    if (fish.x > width - pad) fish.vx -= 0.35;
    if (fish.y < pad) fish.vy += 0.35;
    if (fish.y > height - pad) fish.vy -= 0.35;
    fish.x = Math.min(width - 8, Math.max(8, fish.x));
    fish.y = Math.min(height - 8, Math.max(8, fish.y));
  }
}

export function drawFish(
  ctx: CanvasRenderingContext2D,
  fish: PixelFish,
  time: number,
  alpha: number,
) {
  const frame = FRAMES[Math.floor(time * 6 + fish.phase) % FRAMES.length];
  const palette = PALETTES[fish.kind];
  const facingLeft = fish.vx < -0.05;
  const size = 16 * fish.scale;
  const bob = Math.sin(time * 5 + fish.phase) * 1.4;

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(Math.round(fish.x), Math.round(fish.y + bob));
  if (facingLeft) ctx.scale(-1, 1);
  ctx.translate(-size / 2, -size / 2);

  for (let y = 0; y < 16; y++) {
    for (let x = 0; x < 16; x++) {
      const key = frame[y][x];
      if (key === ".") continue;
      ctx.fillStyle = palette[key];
      ctx.fillRect(x * fish.scale, y * fish.scale, fish.scale, fish.scale);
    }
  }

  ctx.restore();
}
