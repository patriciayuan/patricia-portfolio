/*
 * Tiny schooling fish adapted from Nagomi by Mayank Kadam.
 * https://github.com/msk1039/nagomi
 * PolyForm Noncommercial License 1.0.0
 * Required Notice: Copyright 2026 Mayank Kadam (https://github.com/msk1039)
 *
 * Nagomi draws these as small colored schools that flee a disturbance.
 * This file redraws them on a 2D canvas so they can swim over the portfolio.
 */

type Vec2 = { x: number; y: number };

type Palette = {
  body: string;
  light: string;
  accent: string;
  fin: string;
  eye: string;
};

const PALETTES: Palette[] = [
  { body: "#e6c65c", light: "#f3e2a0", accent: "#d7a24a", fin: "#d4b454", eye: "#203638" },
  { body: "#56dffc", light: "#b2f2ff", accent: "#3877ed", fin: "#85edff", eye: "#173b52" },
  { body: "#ff72ad", light: "#ffbad2", accent: "#ffd05e", fin: "#ff9bc2", eye: "#4d2940" },
  { body: "#a8ed48", light: "#ddff8c", accent: "#38bb78", fin: "#c5f56d", eye: "#254535" },
];

const SCHOOLS = [
  { count: 14, heading: 0.35, spreadX: 22, spreadY: 12, palette: 0, sizeScale: 0.92, speedScale: 1.04, swirl: 1 },
  { count: 12, heading: 2.75, spreadX: 18, spreadY: 10, palette: 1, sizeScale: 1.05, speedScale: 0.95, swirl: -1 },
  { count: 16, heading: -0.72, spreadX: 24, spreadY: 13, palette: 2, sizeScale: 0.86, speedScale: 1.1, swirl: 1 },
  { count: 12, heading: 2.2, spreadX: 20, spreadY: 11, palette: 3, sizeScale: 0.96, speedScale: 1, swirl: -1 },
];

export type TinyFish = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  bodyLength: number;
  bodyWidth: number;
  tailPhase: number;
  phase: number;
  palette: number;
  schoolIndex: number;
  cruiseSpeed: number;
};

type SchoolRange = {
  start: number;
  count: number;
  phase: number;
  heading: number;
  swirl: number;
};

export type TinySchool = {
  fish: TinyFish[];
  ranges: SchoolRange[];
};

function wrapAngle(angle: number) {
  let next = angle;
  while (next > Math.PI) next -= Math.PI * 2;
  while (next < -Math.PI) next += Math.PI * 2;
  return next;
}

function length(x: number, y: number) {
  return Math.hypot(x, y);
}

function normalize(x: number, y: number, fallbackX = 1, fallbackY = 0) {
  const mag = length(x, y);
  if (mag < 0.0001) return { x: fallbackX, y: fallbackY };
  return { x: x / mag, y: y / mag };
}

export function createTinySchools(width: number, height: number): TinySchool {
  const fish: TinyFish[] = [];
  const ranges: SchoolRange[] = [];

  for (const [schoolIndex, setting] of SCHOOLS.entries()) {
    const start = fish.length;
    const cx = 28 + Math.random() * Math.max(24, width - 56);
    const cy = 28 + Math.random() * Math.max(24, height - 56);
    for (let index = 0; index < setting.count; index++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.sqrt(Math.random());
      const heading = setting.heading + (Math.random() - 0.5) * 0.68;
      const bodyLength = (7.4 + Math.random() * 2.6) * setting.sizeScale;
      const cruiseSpeed = (13 + Math.random() * 5) * setting.speedScale;
      fish.push({
        x: cx + Math.cos(angle) * setting.spreadX * radius,
        y: cy + Math.sin(angle) * setting.spreadY * radius,
        vx: Math.cos(heading) * cruiseSpeed,
        vy: Math.sin(heading) * cruiseSpeed,
        bodyLength,
        bodyWidth: bodyLength * (0.18 + Math.random() * 0.1),
        tailPhase: Math.random() * Math.PI * 2,
        phase: Math.random() * Math.PI * 2,
        palette: setting.palette,
        schoolIndex,
        cruiseSpeed,
      });
    }
    ranges.push({
      start,
      count: setting.count,
      phase: Math.random() * Math.PI * 2,
      heading: setting.heading,
      swirl: setting.swirl,
    });
  }

  return { fish, ranges };
}

export function stepTinySchools(
  school: TinySchool,
  mouse: { x: number; y: number } | null,
  width: number,
  height: number,
  dt: number,
  time: number,
) {
  for (const range of school.ranges) {
    let cx = 0;
    let cy = 0;
    let avx = 0;
    let avy = 0;
    for (let i = range.start; i < range.start + range.count; i++) {
      cx += school.fish[i].x;
      cy += school.fish[i].y;
      avx += school.fish[i].vx;
      avy += school.fish[i].vy;
    }
    cx /= range.count;
    cy /= range.count;
    avx /= range.count;
    avy /= range.count;
    const schoolForward = normalize(avx, avy, Math.cos(range.heading), Math.sin(range.heading));

    for (let i = range.start; i < range.start + range.count; i++) {
      const fish = school.fish[i];
      let fleeing = false;
      if (mouse) {
        const dx = fish.x - mouse.x;
        const dy = fish.y - mouse.y;
        const dist = length(dx, dy) || 1;
        if (dist < 54) {
          fleeing = true;
          const away = normalize(dx, dy, schoolForward.x, schoolForward.y);
          fish.vx += away.x * 18 * dt * 8;
          fish.vy += away.y * 18 * dt * 8;
        }
      }

      let sepX = 0;
      let sepY = 0;
      let alignX = 0;
      let alignY = 0;
      let cohX = 0;
      let cohY = 0;
      let neighbors = 0;
      for (let j = range.start; j < range.start + range.count; j++) {
        if (i === j) continue;
        const other = school.fish[j];
        const dx = fish.x - other.x;
        const dy = fish.y - other.y;
        const dist = length(dx, dy);
        if (dist <= 0.001 || dist >= 25) continue;
        neighbors += 1;
        cohX += other.x;
        cohY += other.y;
        const heading = normalize(other.vx, other.vy);
        alignX += heading.x;
        alignY += heading.y;
        if (dist < 6.2) {
          const push = normalize(dx, dy);
          sepX += push.x * ((6.2 - dist) / 6.2);
          sepY += push.y * ((6.2 - dist) / 6.2);
        }
      }

      const speed = length(fish.vx, fish.vy);
      const forward = normalize(fish.vx, fish.vy, schoolForward.x, schoolForward.y);
      let cohesion = schoolForward;
      let alignment = schoolForward;
      if (neighbors > 0) {
        cohesion = normalize(cohX / neighbors - fish.x, cohY / neighbors - fish.y, schoolForward.x, schoolForward.y);
        alignment = normalize(alignX, alignY, schoolForward.x, schoolForward.y);
      } else {
        cohesion = normalize(cx - fish.x, cy - fish.y, schoolForward.x, schoolForward.y);
      }

      const fromCenter = normalize(fish.x - cx, fish.y - cy, forward.x, forward.y);
      const swirl = { x: -fromCenter.y * range.swirl, y: fromCenter.x * range.swirl };
      const wanderAngle =
        Math.atan2(forward.y, forward.x) +
        Math.sin(time * 0.62 + fish.phase + range.phase) * 0.58 +
        Math.sin(time * 0.19 + fish.phase * 1.7) * 0.31;

      let steerX = forward.x * 0.82 + Math.cos(wanderAngle) * 0.34;
      let steerY = forward.y * 0.82 + Math.sin(wanderAngle) * 0.34;
      steerX += cohesion.x * 0.62 + alignment.x * 0.56 + sepX * 2.8 + swirl.x * 0.46;
      steerY += cohesion.y * 0.62 + alignment.y * 0.56 + sepY * 2.8 + swirl.y * 0.46;

      const margin = 14;
      if (fish.x < margin) steerX += ((margin - fish.x) / margin) * 4.8;
      if (fish.x > width - margin) steerX -= ((fish.x - (width - margin)) / margin) * 4.8;
      if (fish.y < margin) steerY += ((margin - fish.y) / margin) * 4.8;
      if (fish.y > height - margin) steerY -= ((fish.y - (height - margin)) / margin) * 4.8;

      let targetSpeed = fish.cruiseSpeed * (1 + Math.sin(time * 0.83 + fish.phase) * 0.46);
      if (fleeing && mouse) {
        const away = normalize(fish.x - mouse.x, fish.y - mouse.y, forward.x, forward.y);
        const schoolAway = normalize(cx - mouse.x, cy - mouse.y, away.x, away.y);
        steerX = away.x * 5.8 + schoolAway.x * 0.58 + alignment.x * 0.58 + sepX * 2.8;
        steerY = away.y * 5.8 + schoolAway.y * 0.58 + alignment.y * 0.58 + sepY * 2.8;
        targetSpeed = 28 + (i % 5);
      }

      const desired = normalize(steerX, steerY, forward.x, forward.y);
      const currentHeading = Math.atan2(fish.vy, fish.vx);
      const desiredHeading = Math.atan2(desired.y, desired.x);
      const headingStep = Math.max(-2.4 * dt, Math.min(2.4 * dt, wrapAngle(desiredHeading - currentHeading)));
      const nextHeading = currentHeading + headingStep;
      const response = 1 - Math.exp(-4.7 * dt);
      const nextSpeed = speed + (targetSpeed - speed) * response;
      fish.vx = Math.cos(nextHeading) * nextSpeed;
      fish.vy = Math.sin(nextHeading) * nextSpeed;
      fish.x += fish.vx * dt;
      fish.y += fish.vy * dt;
      fish.x = Math.min(width - 6, Math.max(6, fish.x));
      fish.y = Math.min(height - 6, Math.max(6, fish.y));
      fish.tailPhase += (2.6 + nextSpeed * 0.09) * dt;
    }
  }
}

function fillTri(
  ctx: CanvasRenderingContext2D,
  a: Vec2,
  b: Vec2,
  c: Vec2,
  color: string,
  alpha: number,
) {
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.lineTo(c.x, c.y);
  ctx.closePath();
  ctx.fill();
}

export function drawTinyFish(
  ctx: CanvasRenderingContext2D,
  fish: TinyFish,
  alpha: number,
) {
  const palette = PALETTES[fish.palette % PALETTES.length];
  const forward = normalize(fish.vx, fish.vy);
  const side = { x: -forward.y, y: forward.x };
  const center = { x: fish.x, y: fish.y };

  const shadow = { x: fish.x + 1.2, y: fish.y + 1.6 };
  drawBody(ctx, shadow, forward, side, fish, "#1b2c3a", "#1b2c3a", alpha * 0.22);

  drawBody(ctx, center, forward, side, fish, palette.body, palette.light, alpha);

  const finRoot = {
    x: fish.x + forward.x * fish.bodyLength * 0.02,
    y: fish.y + forward.y * fish.bodyLength * 0.02,
  };
  const finBack = {
    x: fish.x - forward.x * fish.bodyLength * 0.18,
    y: fish.y - forward.y * fish.bodyLength * 0.18,
  };
  for (const direction of [-1, 1]) {
    fillTri(
      ctx,
      finRoot,
      {
        x: finRoot.x + side.x * fish.bodyWidth * 1.28 * direction,
        y: finRoot.y + side.y * fish.bodyWidth * 1.28 * direction,
      },
      finBack,
      palette.fin,
      alpha,
    );
  }

  const stripeFront = {
    x: fish.x + forward.x * fish.bodyLength * 0.08,
    y: fish.y + forward.y * fish.bodyLength * 0.08,
  };
  const stripeBack = {
    x: fish.x - forward.x * fish.bodyLength * 0.09,
    y: fish.y - forward.y * fish.bodyLength * 0.09,
  };
  const stripeWidth = fish.bodyWidth * 0.78;
  fillTri(
    ctx,
    { x: stripeFront.x + side.x * stripeWidth, y: stripeFront.y + side.y * stripeWidth },
    { x: stripeFront.x - side.x * stripeWidth, y: stripeFront.y - side.y * stripeWidth },
    { x: stripeBack.x - side.x * stripeWidth, y: stripeBack.y - side.y * stripeWidth },
    palette.accent,
    alpha,
  );
  fillTri(
    ctx,
    { x: stripeFront.x + side.x * stripeWidth, y: stripeFront.y + side.y * stripeWidth },
    { x: stripeBack.x - side.x * stripeWidth, y: stripeBack.y - side.y * stripeWidth },
    { x: stripeBack.x + side.x * stripeWidth, y: stripeBack.y + side.y * stripeWidth },
    palette.accent,
    alpha,
  );

  const eyeForward = {
    x: fish.x + forward.x * fish.bodyLength * 0.31,
    y: fish.y + forward.y * fish.bodyLength * 0.31,
  };
  ctx.globalAlpha = alpha;
  ctx.fillStyle = palette.eye;
  for (const direction of [-1, 1]) {
    ctx.beginPath();
    ctx.arc(
      eyeForward.x + side.x * fish.bodyWidth * 0.58 * direction,
      eyeForward.y + side.y * fish.bodyWidth * 0.58 * direction,
      0.45,
      0,
      Math.PI * 2,
    );
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawBody(
  ctx: CanvasRenderingContext2D,
  center: Vec2,
  forward: Vec2,
  side: Vec2,
  fish: TinyFish,
  body: string,
  light: string,
  alpha: number,
) {
  const nose = {
    x: center.x + forward.x * fish.bodyLength * 0.5,
    y: center.y + forward.y * fish.bodyLength * 0.5,
  };
  const frontLeft = {
    x: center.x + forward.x * fish.bodyLength * 0.16 + side.x * fish.bodyWidth,
    y: center.y + forward.y * fish.bodyLength * 0.16 + side.y * fish.bodyWidth,
  };
  const frontRight = {
    x: center.x + forward.x * fish.bodyLength * 0.16 - side.x * fish.bodyWidth,
    y: center.y + forward.y * fish.bodyLength * 0.16 - side.y * fish.bodyWidth,
  };
  const backLeft = {
    x: center.x - forward.x * fish.bodyLength * 0.34 + side.x * fish.bodyWidth * 0.58,
    y: center.y - forward.y * fish.bodyLength * 0.34 + side.y * fish.bodyWidth * 0.58,
  };
  const backRight = {
    x: center.x - forward.x * fish.bodyLength * 0.34 - side.x * fish.bodyWidth * 0.58,
    y: center.y - forward.y * fish.bodyLength * 0.34 - side.y * fish.bodyWidth * 0.58,
  };
  const tailRoot = {
    x: center.x - forward.x * fish.bodyLength * 0.44,
    y: center.y - forward.y * fish.bodyLength * 0.44,
  };

  fillTri(ctx, nose, frontLeft, center, light, alpha);
  fillTri(ctx, nose, center, frontRight, light, alpha);
  fillTri(ctx, frontLeft, backLeft, center, body, alpha);
  fillTri(ctx, center, backLeft, backRight, body, alpha);
  fillTri(ctx, center, backRight, frontRight, body, alpha);
  fillTri(ctx, backLeft, tailRoot, backRight, body, alpha);

  const tailLength = fish.bodyLength * 0.34;
  const tailSwing = Math.sin(fish.tailPhase) * fish.bodyWidth * 0.44;
  const tailCenter = {
    x: tailRoot.x - forward.x * tailLength + side.x * tailSwing,
    y: tailRoot.y - forward.y * tailLength + side.y * tailSwing,
  };
  const tailHalf = fish.bodyWidth * 0.92;
  const upper = { x: tailCenter.x + side.x * tailHalf, y: tailCenter.y + side.y * tailHalf };
  const lower = { x: tailCenter.x - side.x * tailHalf, y: tailCenter.y - side.y * tailHalf };
  const notch = {
    x: tailRoot.x - forward.x * tailLength * 0.62 + side.x * tailSwing * 0.44,
    y: tailRoot.y - forward.y * tailLength * 0.62 + side.y * tailSwing * 0.44,
  };
  fillTri(ctx, tailRoot, upper, notch, body, alpha);
  fillTri(ctx, tailRoot, notch, lower, body, alpha);
}
