export const PIXEL_SCALE = 3;

type FishKind = "goldfish" | "stripe" | "blue" | "lemon" | "rose" | "teal";
type FishSize = "large" | "small";

type Palette = Record<string, string>;

const PALETTES: Record<FishKind, Palette> = {
  goldfish: {
    K: "#8a3a12",
    A: "#f07828",
    B: "#e85a22",
    C: "#ffe0a8",
    H: "#ffb24a",
    E: "#1b1b1b",
  },
  stripe: {
    K: "#1a2430",
    R: "#e24a32",
    Y: "#e8c84a",
    B: "#3d7ea6",
    D: "#1e3a52",
    E: "#111111",
  },
  blue: {
    K: "#163a62",
    A: "#3d86d4",
    B: "#2a64a8",
    C: "#d7ecff",
    H: "#7eb6ee",
    E: "#1b1b1b",
  },
  lemon: {
    K: "#7a5a10",
    A: "#f0c43a",
    B: "#d4a017",
    C: "#fff3c4",
    H: "#ffe27a",
    E: "#1b1b1b",
  },
  rose: {
    K: "#7a2840",
    A: "#e86a8a",
    B: "#c44868",
    C: "#ffd6e2",
    H: "#f4a0b4",
    E: "#1b1b1b",
  },
  teal: {
    K: "#14524c",
    A: "#2eaa9a",
    B: "#1d7d74",
    C: "#d4f6f0",
    H: "#7ad4c8",
    E: "#1b1b1b",
  },
};

const SPRITES: Record<"goldfish" | "stripe", Record<FishSize, string[][]>> = {
  goldfish: {
    large: [
      [
        "......................",
        ".............KKKKK....",
        "....KK......KAAAAAK...",
        "...KBBK....KAHAAAAAK..",
        "..KBBBBK..KAAAAEAAAK..",
        ".KBBBBBBKAAAAACAAAAAK.",
        "..KBBBBK..KAAAAAAAAK..",
        "...KBBK....KAAAAAAAK..",
        "....KK......KAAAAAK...",
        ".............KKKKK....",
        "......................",
      ],
      [
        "......................",
        ".............KKKKK....",
        "...KK.......KAAAAAK...",
        "..KBBK.....KAHAAAAAK..",
        ".KBBBBK...KAAAAEAAAK..",
        "..KBBBBBKAAAAACAAAAAK.",
        ".KBBBBK...KAAAAAAAAK..",
        "..KBBK.....KAAAAAAAK..",
        "...KK.......KAAAAAK...",
        ".............KKKKK....",
        "......................",
      ],
    ],
    small: [
      [
        "..............",
        ".........KKK..",
        "...KK...KAAAK.",
        "..KBBK.KAAAEAK",
        ".KBBBBKAAACAAK",
        "..KBBK.KAAAAK.",
        "...KK...KAAAK.",
        ".........KKK..",
        "..............",
      ],
      [
        "..............",
        ".........KKK..",
        "..KK....KAAAK.",
        ".KBBK..KAAAEAK",
        "..KBBBKAAACAAK",
        ".KBBK..KAAAAK.",
        "..KK....KAAAK.",
        ".........KKK..",
        "..............",
      ],
    ],
  },
  stripe: {
    large: [
      [
        "......................",
        ".............KKKKK....",
        "....KK......KRRRRRK...",
        "...KBBK....KRYYYYYRK..",
        "..KBBBKKKKKBYYYYYBRRK.",
        ".KDDDDKKKKKDDDDDDBRRK.",
        "..KBBBKKKKKBYYYYYBRRK.",
        "...KBBK....KRYYYYYRK..",
        "....KK......KRRRRRK...",
        ".............KKKKK....",
        "......................",
      ],
      [
        "......................",
        ".............KKKKK....",
        "...KK.......KRRRRRK...",
        "..KBBK.....KRYYYYYRK..",
        ".KBBBKKKKKKBYYYYYBRRK.",
        "..KDDDDKKKKDDDDDDBRRK.",
        ".KBBBKKKKKKBYYYYYBRRK.",
        "..KBBK.....KRYYYYYRK..",
        "...KK.......KRRRRRK...",
        ".............KKKKK....",
        "......................",
      ],
    ],
    small: [
      [
        "..............",
        ".........KKK..",
        "...KK...KRRRK.",
        "..KBKKKKBYYBRK",
        ".KDDDKKKDDDBRK",
        "..KBKKKKBYYBRK",
        "...KK...KRRRK.",
        ".........KKK..",
        "..............",
      ],
      [
        "..............",
        ".........KKK..",
        "..KK....KRRRK.",
        ".KBKKKKKBYYBRK",
        "..KDDKKKDDDBRK",
        ".KBKKKKKBYYBRK",
        "..KK....KRRRK.",
        ".........KKK..",
        "..............",
      ],
    ],
  },
};

export type PondFish = {
  x: number;
  y: number;
  heading: number;
  speed: number;
  cruiseSpeed: number;
  maxSpeed: number;
  turnStrength: number;
  bodyLength: number;
  swimPhase: number;
  wanderSeed: number;
  schoolId: number;
  kind: FishKind;
  size: FishSize;
};

function wrapAngle(angle: number) {
  let next = angle;
  while (next > Math.PI) next -= Math.PI * 2;
  while (next < -Math.PI) next += Math.PI * 2;
  return next;
}

function createFish(
  width: number,
  height: number,
  index: number,
  size: FishSize,
  kind: FishKind,
  spawn?: { x: number; y: number; heading: number; schoolId: number },
): PondFish {
  const heading = spawn?.heading ?? Math.random() * Math.PI * 2;
  const bodyLength = size === "small" ? 10 + (index % 3) * 1.2 : 18 + (index % 3) * 2.4;
  const x = spawn?.x ?? 16 + Math.random() * Math.max(16, width - 32);
  const y = spawn?.y ?? 16 + Math.random() * Math.max(16, height - 32);
  const cruiseSpeed = size === "small" ? 16 + (index % 3) * 1.3 : 12 + (index % 4) * 1.3;
  return {
    x,
    y,
    heading,
    speed: cruiseSpeed,
    cruiseSpeed,
    maxSpeed: cruiseSpeed * (size === "small" ? 1.95 : 1.85),
    turnStrength: (size === "small" ? 6.4 : 4.8) + (index % 3) * 0.5,
    bodyLength,
    swimPhase: Math.random() * Math.PI * 2,
    wanderSeed: spawn ? spawn.schoolId * 17 + index * 0.4 : Math.random() * 100,
    schoolId: spawn?.schoolId ?? -1,
    kind,
    size,
  };
}

export function createSchool(
  width: number,
  height: number,
  schoolCount = 4,
  fishPerSchool = 5,
): PondFish[] {
  const kinds: FishKind[] = ["goldfish", "stripe", "blue", "lemon", "rose", "teal"];
  const small: PondFish[] = [];
  for (let schoolId = 0; schoolId < schoolCount; schoolId++) {
    const heading = Math.random() * Math.PI * 2;
    const cx = 28 + Math.random() * Math.max(24, width - 56);
    const cy = 28 + Math.random() * Math.max(24, height - 56);
    const kind = kinds[schoolId % kinds.length];
    for (let member = 0; member < fishPerSchool; member++) {
      const index = schoolId * fishPerSchool + member;
      small.push(
        createFish(width, height, index, "small", kind, {
          x: Math.min(width - 10, Math.max(10, cx + (Math.random() - 0.5) * 18)),
          y: Math.min(height - 10, Math.max(10, cy + (Math.random() - 0.5) * 18)),
          heading: heading + (Math.random() - 0.5) * 0.35,
          schoolId,
        }),
      );
    }
  }
  return small;
}

export function stepSchool(
  school: PondFish[],
  mouse: { x: number; y: number } | null,
  width: number,
  height: number,
  dt: number,
  time: number,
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
      const fleeRadius = (fish.size === "small" ? 50 : 62) + (i % 4) * 6;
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
    fish.x += Math.cos(fish.heading) * fish.speed * dt;
    fish.y += Math.sin(fish.heading) * fish.speed * dt;
    fish.x = Math.min(width - 6, Math.max(6, fish.x));
    fish.y = Math.min(height - 6, Math.max(6, fish.y));
    fish.swimPhase += (0.45 + (fish.speed / fish.maxSpeed) * 3.4) * dt;
  }
}

export function drawFish(
  ctx: CanvasRenderingContext2D,
  fish: PondFish,
  alpha: number,
  time: number,
) {
  const frames = SPRITES[fish.kind === "stripe" ? "stripe" : "goldfish"][fish.size];
  const frame = frames[Math.floor(time * 7 + fish.swimPhase) % frames.length];
  const palette = PALETTES[fish.kind];
  const facingLeft = Math.cos(fish.heading) < 0;
  const cols = frame[0].length;
  const rows = frame.length;
  const bob = Math.round(Math.sin(time * 5 + fish.swimPhase) * 0.6);

  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(Math.round(fish.x), Math.round(fish.y + bob));
  if (facingLeft) ctx.scale(-1, 1);
  ctx.translate(-Math.floor(cols / 2), -Math.floor(rows / 2));

  ctx.fillStyle = "#1b2c3a";
  ctx.globalAlpha = alpha * 0.22;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      if (frame[y][x] === ".") continue;
      ctx.fillRect(x + 1, y + 1, 1, 1);
    }
  }

  ctx.globalAlpha = alpha;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const key = frame[y][x];
      if (key === ".") continue;
      ctx.fillStyle = palette[key] ?? "#000";
      ctx.fillRect(x, y, 1, 1);
    }
  }

  ctx.restore();
}
