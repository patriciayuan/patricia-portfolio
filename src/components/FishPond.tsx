import { useEffect, useRef } from "react";
import {
  PIXEL_SCALE,
  createSchool as createKoi,
  drawFish as drawKoi,
  stepSchool as stepKoi,
  type NagomiKoi,
} from "../nagomiKoi";
import {
  createTinySchools,
  drawTinyFish,
  stepTinySchools,
  type TinySchool,
} from "../nagomiTinyFish";

function avoidAlpha(fish: { x: number; y: number }) {
  const x = fish.x * PIXEL_SCALE;
  const y = fish.y * PIXEL_SCALE;
  const pond = document.querySelector(".sky");
  if (pond) {
    const water = pond.getBoundingClientRect();
    if (y >= water.top && y <= water.bottom) return 1;
  }
  const zones = document.querySelectorAll("[data-pond-avoid]");
  for (const zone of zones) {
    const rect = zone.getBoundingClientRect();
    const pad = 16;
    if (x > rect.left - pad && x < rect.right + pad && y > rect.top - pad && y < rect.bottom + pad) {
      return 0.34;
    }
  }
  return 1;
}

export function FishPond() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = Math.ceil(window.innerWidth / PIXEL_SCALE);
    let height = Math.ceil(window.innerHeight / PIXEL_SCALE);
    let koi: NagomiKoi[] = createKoi(width, height);
    let tiny: TinySchool = createTinySchools(width, height);
    let mouse: { x: number; y: number } | null = null;
    let raf = 0;
    let running = true;
    let last = performance.now();

    const resize = () => {
      width = Math.ceil(window.innerWidth / PIXEL_SCALE);
      height = Math.ceil(window.innerHeight / PIXEL_SCALE);
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.imageSmoothingEnabled = false;
    };

    const onMouseMove = (event: MouseEvent) => {
      mouse = { x: event.clientX / PIXEL_SCALE, y: event.clientY / PIXEL_SCALE };
    };
    const onMouseLeave = () => {
      mouse = null;
    };
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      mouse = { x: touch.clientX / PIXEL_SCALE, y: touch.clientY / PIXEL_SCALE };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      for (const fish of tiny.fish) {
        drawTinyFish(ctx, fish, avoidAlpha(fish));
      }
      for (const fish of koi) {
        drawKoi(ctx, fish, avoidAlpha(fish));
      }
    };

    const tick = (now: number) => {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!reduceMotion) {
        stepKoi(koi, mouse, width, height, dt, now / 1000);
        stepTinySchools(tiny, mouse, width, height, dt, now / 1000);
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw();
    if (!reduceMotion) raf = requestAnimationFrame(tick);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fish-pond" aria-hidden="true" />;
}
