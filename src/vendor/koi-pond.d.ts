export interface KoiVec {
  x: number;
  y: number;
}

export interface Koi {
  pos: KoiVec;
  size: number;
}

export interface KoiPondHandle {
  start: () => void;
  stop: () => void;
  destroy: () => void;
  setAlphaFn: (fn: ((koi: Koi) => number) | null) => void;
}

export interface KoiPondOptions {
  count?: number;
  respectReducedMotion?: boolean;
  alphaFn?: (koi: Koi) => number;
  config?: {
    maxSpeed?: number;
    wanderStrength?: number;
    separationRadius?: number;
  };
}

export function createKoiPond(
  canvas: HTMLCanvasElement,
  options?: KoiPondOptions,
): KoiPondHandle;
