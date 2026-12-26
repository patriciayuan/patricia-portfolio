/*
 * Overlay koi adapted from Nagomi by Mayank Kadam.
 * https://github.com/msk1039/nagomi
 * PolyForm Noncommercial License 1.0.0
 * Required Notice: Copyright 2026 Mayank Kadam (https://github.com/msk1039)
 *
 * This file redraws Nagomi-style koi on a 2D canvas so they can swim over
 * the portfolio. The full pond scene is not used.
 */

export const PIXEL_SCALE = 3;

const SPINE_NODES = 12;

type Vec2 = { x: number; y: number };

type Patch = {
  position: number;
  length: number;
  width: number;
  offset: number;
  color: "accent" | "marking";
};

type Palette = {
  name: string;
  base: string;
  accent: string;
  marking: string;
  fin: string;
};

const PALETTES: Palette[] = [
  { name: "Kohaku", base: "#f1eadb", accent: "#dc4b2f", marking: "#27251f", fin: "#e6ddca" },
  { name: "Yamabuki", base: "#e8c45a", accent: "#d4a03c", marking: "#8a5a22", fin: "#d8b44c" },
  { name: "Hi", base: "#dc4b2f", accent: "#c43d28", marking: "#7a2a18", fin: "#d0442c" },
  { name: "Aka", base: "#e83a28", accent: "#f0c24a", marking: "#6e2218", fin: "#d43224" },
  { name: "Sanke", base: "#f2ebdc", accent: "#df5032", marking: "#20211f", fin: "#e7dece" },
  { name: "Ki Bekko", base: "#e6c258", accent: "#d4653c", marking: "#2a241c", fin: "#d6b24a" },
  { name: "Orange", base: "#dc4b2f", accent: "#c43d28", marking: "#7a2a18", fin: "#d0442c" },
  { name: "Ogon", base: "#dcb24e", accent: "#c9923c", marking: "#78431f", fin: "#cda644" },
  { name: "Tancho", base: "#f2ebdc", accent: "#da4430", marking: "#292723", fin: "#e7dece" },
  { name: "Beni", base: "#de3a28", accent: "#f2d36a", marking: "#5c1c16", fin: "#c83224" },
  { name: "Showa", base: "#eee6d5", accent: "#d9482e", marking: "#242622", fin: "#c9bfaa" },
  { name: "Kin Kohaku", base: "#e4c15c", accent: "#d4653c", marking: "#27251f", fin: "#d4b24c" },
];

// Mostly cream and gold koi, with only a few red and orange fish.
const PALETTE_PICK = [0, 1, 4, 7, 8, 1, 0, 5, 4, 7, 2, 0, 1, 8, 4, 7, 6, 5, 1, 4, 3, 0, 9, 1];

const PATTERNS: Patch[][] = [
  [
    { position: 0.17, length: 0.09, width: 0.74, offset: 0.04, color: "accent" },
    { position: 0.48, length: 0.115, width: 0.69, offset: -0.12, color: "accent" },
    { position: 0.76, length: 0.085, width: 0.62, offset: 0.16, color: "accent" },
  ],
  [],
  [],
  [],
  [
    { position: 0.19, length: 0.095, width: 0.7, offset: 0.04, color: "accent" },
    { position: 0.58, length: 0.105, width: 0.66, offset: -0.14, color: "accent" },
    { position: 0.38, length: 0.045, width: 0.3, offset: 0.38, color: "marking" },
    { position: 0.79, length: 0.04, width: 0.28, offset: -0.36, color: "marking" },
  ],
  [
    { position: 0.18, length: 0.09, width: 0.7, offset: 0.05, color: "accent" },
    { position: 0.52, length: 0.1, width: 0.64, offset: -0.12, color: "accent" },
    { position: 0.78, length: 0.07, width: 0.5, offset: 0.14, color: "marking" },
  ],
  [
    { position: 0.2, length: 0.085, width: 0.62, offset: -0.06, color: "accent" },
    { position: 0.55, length: 0.09, width: 0.58, offset: 0.12, color: "accent" },
  ],
  [],
  [{ position: 0.16, length: 0.07, width: 0.52, offset: 0, color: "accent" }],
  [
    { position: 0.22, length: 0.08, width: 0.58, offset: 0.08, color: "accent" },
    { position: 0.6, length: 0.09, width: 0.54, offset: -0.1, color: "accent" },
  ],
  [
    { position: 0.15, length: 0.082, width: 0.63, offset: -0.05, color: "accent" },
    { position: 0.53, length: 0.092, width: 0.58, offset: 0.17, color: "accent" },
    { position: 0.32, length: 0.09, width: 0.72, offset: 0.1, color: "marking" },
    { position: 0.73, length: 0.105, width: 0.67, offset: -0.14, color: "marking" },
  ],
  [
    { position: 0.17, length: 0.09, width: 0.74, offset: 0.04, color: "accent" },
    { position: 0.48, length: 0.115, width: 0.69, offset: -0.12, color: "accent" },
    { position: 0.76, length: 0.085, width: 0.62, offset: 0.16, color: "accent" },
  ],
];

export type NagomiKoi = {
  x: number;
  y: number;
  heading: number;
  speed: number;
  cruiseSpeed: number;
  maxSpeed: number;
  turnStrength: number;
  bodyLength: number;
  bodyWidth: number;
  swimPhase: number;
  tailEffort: number;
  wanderSeed: number;
  schoolId: number;
  home: "top" | "bottom" | "free";
  palette: Palette;
  patches: Patch[];
  spine: Vec2[];
};

function wrapAngle(angle: number) {
  let next = angle;
  while (next > Math.PI) next -= Math.PI * 2;
  while (next < -Math.PI) next += Math.PI * 2;
  return next;
}

function widthAt(fish: NagomiKoi, node: number) {
  const t = node / (SPINE_NODES - 1);
  const profile =
    t < 0.18 ? 0.73 + (t / 0.18) * 0.27 : Math.max(0, 1 - (t - 0.18) / 0.82) ** 0.72;
  return Math.max(0.7, fish.bodyWidth * profile);
}

function makeSpine(x: number, y: number, heading: number, bodyLength: number): Vec2[] {
  const spacing = bodyLength / (SPINE_NODES - 1);
  return Array.from({ length: SPINE_NODES }, (_, node) => ({
    x: x - Math.cos(heading) * spacing * node,
    y: y - Math.sin(heading) * spacing * node,
  }));
}

type KoiSize = "large" | "medium" | "small";

function headerBand(pondHeight: number) {
  return Math.max(48, pondHeight);
}

function spawnTop(width: number, pondHeight: number) {
  const band = headerBand(pondHeight);
  return {
    x: width * 0.22 + Math.random() * Math.max(24, width * 0.56),
    y: band * 0.22 + Math.random() * Math.max(18, band * 0.52),
  };
}

function spawnY(height: number, home: NagomiKoi["home"], pondHeight = height * 0.22) {
  if (home === "top") return spawnTop(16, pondHeight).y;
  if (home === "bottom") return height * 0.78 + Math.random() * Math.max(18, height * 0.16);
  return 16 + Math.random() * Math.max(16, height - 32);
}

function createKoi(
  width: number,
  height: number,
  index: number,
  size: KoiSize,
  spawn?: {
    x: number;
    y: number;
    heading: number;
    schoolId: number;
    paletteIndex: number;
    home?: NagomiKoi["home"];
  },
): NagomiKoi {
  const heading = spawn?.heading ?? Math.random() * Math.PI * 2;
  const home = spawn?.home ?? (size === "large" ? "top" : "free");
  const bodyLength =
    size === "small"
      ? 8.6 + (index % 3) * 1.15
      : size === "medium"
        ? 13.4 + (index % 3) * 1.35
        : 19.5 + (index % 4) * 2.4;
  const x = spawn?.x ?? 16 + Math.random() * Math.max(16, width - 32);
  const y = spawn?.y ?? spawnY(height, home);
  const cruiseSpeed =
    size === "small"
      ? 14.5 + (index % 3) * 1.1
      : size === "medium"
        ? 12.2 + (index % 3) * 1.1
        : 10.4 + (index % 4) * 1.2;
  const paletteIndex = PALETTE_PICK[(spawn?.paletteIndex ?? index) % PALETTE_PICK.length];
  return {
    x,
    y,
    heading,
    speed: cruiseSpeed,
    cruiseSpeed,
    maxSpeed: cruiseSpeed * (size === "large" ? 1.85 : 1.95),
    turnStrength: (size === "small" ? 6.2 : size === "medium" ? 5.3 : 4.6) + (index % 3) * 0.5,
    bodyLength,
    bodyWidth: bodyLength * (size === "large" ? 0.2 : 0.215),
    swimPhase: Math.random() * Math.PI * 2,
    tailEffort: 0.6,
    wanderSeed: spawn ? spawn.schoolId * 17 + index * 0.4 : Math.random() * 100,
    schoolId: spawn?.schoolId ?? -1,
    home,
    palette: PALETTES[paletteIndex % PALETTES.length],
    patches: PATTERNS[paletteIndex % PATTERNS.length],
    spine: makeSpine(x, y, heading, bodyLength),
  };
}

export function createSchool(
  width: number,
  height: number,
  pondHeight = Math.max(48, height * 0.22),
  largeTopCount = 10,
  largeBottomCount = 3,
  mediumCount = 6,
  smallCount = 5,
): NagomiKoi[] {
  const largeTop = Array.from({ length: largeTopCount }, (_, index) => {
    const spawn = spawnTop(width, pondHeight);
    return createKoi(width, height, index, "large", {
      x: spawn.x,
      y: spawn.y,
      heading: Math.random() * Math.PI * 2,
      schoolId: -1,
      paletteIndex: index,
      home: "top",
    });
  });
  const largeBottom = Array.from({ length: largeBottomCount }, (_, index) =>
    createKoi(width, height, largeTopCount + index, "large", {
      x: 16 + Math.random() * Math.max(16, width - 32),
      y: spawnY(height, "bottom"),
      heading: Math.random() * Math.PI * 2,
      schoolId: -1,
      paletteIndex: largeTopCount + index,
      home: "bottom",
    }),
  );
  const medium = Array.from({ length: mediumCount }, (_, index) =>
    createKoi(width, height, largeTopCount + largeBottomCount + index, "medium"),
  );
  const small = Array.from({ length: smallCount }, (_, index) =>
    createKoi(width, height, largeTopCount + largeBottomCount + mediumCount + index, "small"),
  );
  return [...largeTop, ...largeBottom, ...medium, ...small];
}

export function stepSchool(
  school: NagomiKoi[],
  mouse: { x: number; y: number } | null,
  width: number,
  height: number,
  dt: number,
  time: number,
  pondHeight = Math.max(48, height * 0.22),
) {
  for (let i = 0; i < school.length; i++) {
    const fish = school[i];
    let desiredX = Math.cos(fish.heading);
    let desiredY = Math.sin(fish.heading);
    const schooling = fish.schoolId >= 0;
    const wander =
      Math.sin(time * 0.7 + fish.wanderSeed) * (schooling ? 0.22 : 0.55) +
      Math.sin(time * 0.31 + fish.wanderSeed * 1.7) * (schooling ? 0.14 : 0.35);
    desiredX += Math.cos(fish.heading + wander) * (schooling ? 0.28 : 0.55);
    desiredY += Math.sin(fish.heading + wander) * (schooling ? 0.28 : 0.55);

    let fleeing = false;
    if (mouse) {
      const dx = fish.x - mouse.x;
      const dy = fish.y - mouse.y;
      const dist = Math.hypot(dx, dy) || 1;
      const fleeRadius = (fish.bodyLength < 14 ? 50 : 62) + (i % 4) * 6;
      if (dist < fleeRadius) {
        fleeing = true;
        const panic = (1 - dist / fleeRadius) ** 1.1;
        desiredX += (dx / dist) * (2.4 + panic * 3.2);
        desiredY += (dy / dist) * (2.4 + panic * 3.2);
      }
    }

    let alignX = 0;
    let alignY = 0;
    let cohesionX = 0;
    let cohesionY = 0;
    let neighbors = 0;

    for (let j = 0; j < school.length; j++) {
      if (i === j) continue;
      const other = school[j];
      const dx = fish.x - other.x;
      const dy = fish.y - other.y;
      const dist = Math.hypot(dx, dy) || 1;
      const space = (fish.bodyLength + other.bodyLength) * 0.42;
      if (dist < space) {
        desiredX += (dx / dist) * 1.6;
        desiredY += (dy / dist) * 1.6;
      }
      if (schooling && other.schoolId === fish.schoolId && dist < 42) {
        alignX += Math.cos(other.heading);
        alignY += Math.sin(other.heading);
        cohesionX += other.x;
        cohesionY += other.y;
        neighbors += 1;
      }
    }

    if (schooling && neighbors > 0 && !fleeing) {
      desiredX += (alignX / neighbors) * 1.7;
      desiredY += (alignY / neighbors) * 1.7;
      desiredX += ((cohesionX / neighbors - fish.x) / 42) * 1.15;
      desiredY += ((cohesionY / neighbors - fish.y) / 42) * 1.15;
    }

    if (fish.home === "top") {
      const band = headerBand(pondHeight);
      if (fish.y > band * 0.92) desiredY -= 0.85 + ((fish.y - band * 0.92) / Math.max(12, band * 0.2)) * 1.4;
    } else if (fish.home === "bottom") {
      const limit = height * 0.7;
      if (fish.y < limit) desiredY += 0.85 + ((limit - fish.y) / Math.max(24, height - limit)) * 1.4;
    }

    const margin = 14;
    if (fish.x < margin) desiredX += (margin - fish.x) / margin;
    if (fish.x > width - margin) desiredX -= (fish.x - (width - margin)) / margin;
    if (fish.y < margin) desiredY += (margin - fish.y) / margin;
    if (fish.y > height - margin) desiredY -= (fish.y - (height - margin)) / margin;

    const desiredHeading = Math.atan2(desiredY, desiredX);
    const headingError = wrapAngle(desiredHeading - fish.heading);
    fish.heading = wrapAngle(fish.heading + headingError * Math.min(1, fish.turnStrength * dt));

    const targetSpeed = fleeing ? fish.maxSpeed : fish.cruiseSpeed;
    fish.speed += (targetSpeed - fish.speed) * (1 - Math.exp(-3.2 * dt));
    fish.tailEffort += ((fleeing ? 1.15 : 0.62) - fish.tailEffort) * (1 - Math.exp(-4.5 * dt));
    fish.x += Math.cos(fish.heading) * fish.speed * dt;
    fish.y += Math.sin(fish.heading) * fish.speed * dt;
    fish.x = Math.min(width - 6, Math.max(6, fish.x));
    fish.y = Math.min(height - 6, Math.max(6, fish.y));
    const beatRate = 0.45 + (fish.speed / fish.maxSpeed) * 4.6 + fish.tailEffort * 0.9;
    fish.swimPhase += beatRate * dt;

    fish.spine[0] = { x: fish.x, y: fish.y };
    const spacing = fish.bodyLength / (SPINE_NODES - 1);
    for (let node = 1; node < SPINE_NODES; node++) {
      const prev = fish.spine[node - 1];
      const current = fish.spine[node];
      const dx = current.x - prev.x;
      const dy = current.y - prev.y;
      const dist = Math.hypot(dx, dy) || 1;
      const constrained = {
        x: prev.x + (dx / dist) * spacing,
        y: prev.y + (dy / dist) * spacing,
      };
      const tailAmount = node / (SPINE_NODES - 1);
      const stiffness = 0.94 - tailAmount * 0.17;
      fish.spine[node] = {
        x: current.x + (constrained.x - current.x) * stiffness,
        y: current.y + (constrained.y - current.y) * stiffness,
      };
    }
  }
}

function renderSpine(fish: NagomiKoi): Vec2[] {
  const spine = fish.spine.map((node) => ({ ...node }));
  for (let node = 1; node < SPINE_NODES; node++) {
    const t = node / (SPINE_NODES - 1);
    const previous = fish.spine[Math.max(0, node - 1)];
    const next = fish.spine[Math.min(SPINE_NODES - 1, node + 1)];
    const tx = previous.x - next.x;
    const ty = previous.y - next.y;
    const length = Math.hypot(tx, ty) || 1;
    const nx = -ty / length;
    const ny = tx / length;
    const wave =
      Math.sin(fish.swimPhase - t * 6.1) *
      fish.bodyWidth *
      1.15 *
      t ** 1.72 *
      (0.08 + fish.tailEffort * 0.92);
    spine[node] = { x: fish.spine[node].x + nx * wave, y: fish.spine[node].y + ny * wave };
  }
  return spine;
}

function fillPoly(ctx: CanvasRenderingContext2D, points: Vec2[], color: string, alpha: number) {
  if (points.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i].x, points[i].y);
  ctx.closePath();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.fill();
}

export function drawFish(
  ctx: CanvasRenderingContext2D,
  fish: NagomiKoi,
  alpha: number,
) {
  const spine = renderSpine(fish);
  const left: Vec2[] = [];
  const right: Vec2[] = [];

  for (let node = 0; node < SPINE_NODES; node++) {
    const previous = spine[Math.max(0, node - 1)];
    const next = spine[Math.min(SPINE_NODES - 1, node + 1)];
    const tx = previous.x - next.x;
    const ty = previous.y - next.y;
    const length = Math.hypot(tx, ty) || 1;
    const nx = -ty / length;
    const ny = tx / length;
    const half = widthAt(fish, node);
    left[node] = { x: spine[node].x + nx * half, y: spine[node].y + ny * half };
    right[node] = { x: spine[node].x - nx * half, y: spine[node].y - ny * half };
  }

  const shadow = left.concat(right.slice().reverse()).map((point) => ({
    x: point.x + 1.4,
    y: point.y + 1.8,
  }));
  fillPoly(ctx, shadow, "#1b2c3a", alpha * 0.22);

  const pectoral = 4;
  const pPrev = spine[pectoral - 1];
  const pNext = spine[pectoral + 1];
  const ptx = pPrev.x - pNext.x;
  const pty = pPrev.y - pNext.y;
  const plen = Math.hypot(ptx, pty) || 1;
  const pnx = -pty / plen;
  const pny = ptx / plen;
  fillPoly(
    ctx,
    [
      left[3],
      { x: left[pectoral].x + pnx * fish.bodyWidth * 0.7, y: left[pectoral].y + pny * fish.bodyWidth * 0.7 },
      left[6],
    ],
    fish.palette.fin,
    alpha,
  );
  fillPoly(
    ctx,
    [
      right[3],
      right[6],
      { x: right[pectoral].x - pnx * fish.bodyWidth * 0.7, y: right[pectoral].y - pny * fish.bodyWidth * 0.7 },
    ],
    fish.palette.fin,
    alpha,
  );

  fillPoly(ctx, left.concat(right.slice().reverse()), fish.palette.base, alpha);

  const tail = spine[SPINE_NODES - 1];
  const beforeTail = spine[SPINE_NODES - 2];
  const ttx = beforeTail.x - tail.x;
  const tty = beforeTail.y - tail.y;
  const tlen = Math.hypot(ttx, tty) || 1;
  const tfx = ttx / tlen;
  const tfy = tty / tlen;
  const tnx = -tfy;
  const tny = tfx;
  const spread = fish.bodyWidth * 0.62;
  fillPoly(
    ctx,
    [
      tail,
      { x: tail.x - tfx * fish.bodyWidth * 1.35 + tnx * spread, y: tail.y - tfy * fish.bodyWidth * 1.35 + tny * spread },
      { x: tail.x - tfx * fish.bodyWidth * 0.86, y: tail.y - tfy * fish.bodyWidth * 0.86 },
    ],
    fish.palette.fin,
    alpha,
  );
  fillPoly(
    ctx,
    [
      tail,
      { x: tail.x - tfx * fish.bodyWidth * 0.86, y: tail.y - tfy * fish.bodyWidth * 0.86 },
      { x: tail.x - tfx * fish.bodyWidth * 1.35 - tnx * spread, y: tail.y - tfy * fish.bodyWidth * 1.35 - tny * spread },
    ],
    fish.palette.fin,
    alpha,
  );

  for (const [patchIndex, patch] of fish.patches.entries()) {
    const spinePosition = patch.position * (SPINE_NODES - 1);
    const node = Math.min(SPINE_NODES - 2, Math.floor(spinePosition));
    const amount = spinePosition - node;
    const center = {
      x: spine[node].x + (spine[node + 1].x - spine[node].x) * amount,
      y: spine[node].y + (spine[node + 1].y - spine[node].y) * amount,
    };
    const previous = spine[Math.max(0, node - 1)];
    const next = spine[Math.min(SPINE_NODES - 1, node + 2)];
    const fx = previous.x - next.x;
    const fy = previous.y - next.y;
    const fl = Math.hypot(fx, fy) || 1;
    const forward = { x: fx / fl, y: fy / fl };
    const normal = { x: -forward.y, y: forward.x };
    const localWidth = widthAt(fish, node) * (1 - amount) + widthAt(fish, node + 1) * amount;
    const patchCenter = {
      x: center.x + normal.x * localWidth * patch.offset,
      y: center.y + normal.y * localWidth * patch.offset,
    };
    ctx.save();
    ctx.translate(patchCenter.x, patchCenter.y);
    ctx.rotate(Math.atan2(forward.y, forward.x));
    ctx.globalAlpha = alpha;
    ctx.fillStyle = patch.color === "accent" ? fish.palette.accent : fish.palette.marking;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      Math.max(1.1, fish.bodyLength * patch.length),
      Math.max(0.8, localWidth * patch.width),
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();
    void patchIndex;
  }

  const head = spine[0];
  const neck = spine[1];
  const hx = head.x - neck.x;
  const hy = head.y - neck.y;
  const hl = Math.hypot(hx, hy) || 1;
  const hnx = -hy / hl;
  const hny = hx / hl;
  const eyeOffset = widthAt(fish, 0) * 0.58;
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#1d1c1a";
  ctx.beginPath();
  ctx.arc(head.x + hnx * eyeOffset, head.y + hny * eyeOffset, Math.max(0.7, fish.bodyWidth * 0.12), 0, Math.PI * 2);
  ctx.arc(head.x - hnx * eyeOffset, head.y - hny * eyeOffset, Math.max(0.7, fish.bodyWidth * 0.12), 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;
}
