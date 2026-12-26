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

function pagePoint(fish: { x: number; y: number }) {
  return { x: fish.x * PIXEL_SCALE, y: fish.y * PIXEL_SCALE };
}

function avoidAlpha(fish: { x: number; y: number }) {
  const point = pagePoint(fish);
  const pond = document.querySelector(".sky");
  if (pond) {
    const water = pond.getBoundingClientRect();
    const top = water.top + window.scrollY;
    const bottom = water.bottom + window.scrollY;
    if (point.y >= top && point.y <= bottom) return 1;
  }
  const zones = document.querySelectorAll("[data-pond-avoid]");
  for (const zone of zones) {
    const rect = zone.getBoundingClientRect();
    const pad = 16;
    const left = rect.left + window.scrollX;
    const right = rect.right + window.scrollX;
    const top = rect.top + window.scrollY;
    const bottom = rect.bottom + window.scrollY;
    if (
      point.x > left - pad &&
      point.x < right + pad &&
      point.y > top - pad &&
      point.y < bottom + pad
    ) {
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

    const host = canvas.parentElement ?? document.body;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 1;
    let height = 1;
    let koi: NagomiKoi[] = [];
    let tiny: TinySchool = { fish: [], ranges: [] };
    let mouse: { x: number; y: number } | null = null;
    let raf = 0;
    let running = true;
    let last = performance.now();

    const pageSize = () => ({
      pageWidth: host.clientWidth || document.documentElement.clientWidth,
      pageHeight: Math.max(host.scrollHeight, host.clientHeight, document.documentElement.scrollHeight),
    });

    const pondHeight = () => {
      const pond = document.querySelector(".sky");
      const px =
        pond instanceof HTMLElement
          ? pond.getBoundingClientRect().height
          : Math.min(window.innerHeight * 0.64, 560);
      return Math.max(48, px / PIXEL_SCALE);
    };

    const clampFish = () => {
      for (const fish of koi) {
        fish.x = Math.min(width - 6, Math.max(6, fish.x));
        fish.y = Math.min(height - 6, Math.max(6, fish.y));
      }
      for (const fish of tiny.fish) {
        fish.x = Math.min(width - 6, Math.max(6, fish.x));
        fish.y = Math.min(height - 6, Math.max(6, fish.y));
      }
    };

    const resize = () => {
      const { pageWidth, pageHeight } = pageSize();
      const nextWidth = Math.ceil(pageWidth / PIXEL_SCALE);
      const nextHeight = Math.ceil(pageHeight / PIXEL_SCALE);
      if (nextWidth === width && nextHeight === height && koi.length > 0) return;
      width = nextWidth;
      height = nextHeight;
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = `${pageWidth}px`;
      canvas.style.height = `${pageHeight}px`;
      ctx.imageSmoothingEnabled = false;
      if (koi.length === 0) {
        koi = createKoi(width, height, pondHeight());
        tiny = createTinySchools(width, height);
      } else {
        clampFish();
      }
    };

    const setMouse = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      mouse = {
        x: (clientX - rect.left) / PIXEL_SCALE,
        y: (clientY - rect.top) / PIXEL_SCALE,
      };
    };
    const onMouseMove = (event: MouseEvent) => setMouse(event.clientX, event.clientY);
    const onMouseLeave = () => {
      mouse = null;
    };
    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      setMouse(touch.clientX, touch.clientY);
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
        stepKoi(koi, mouse, width, height, dt, now / 1000, pondHeight());
        stepTinySchools(tiny, mouse, width, height, dt, now / 1000);
      }
      draw();
      raf = requestAnimationFrame(tick);
    };

    resize();
    draw();
    if (!reduceMotion) raf = requestAnimationFrame(tick);

    const observer = new ResizeObserver(() => resize());
    observer.observe(host);
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fish-pond" aria-hidden="true" />;
}
