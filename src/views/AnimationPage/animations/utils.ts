export interface Vector2 {
  x: number;
  y: number;
}

export interface Vector3 extends Vector2 {
  z: number;
}

export interface ProjectedPoint extends Vector2 {
  depth: number;
}

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function smoothstep01(value: number): number {
  const t = clamp01(value);
  return t * t * (3 - 2 * t);
}

export function lerpValue(from: number, to: number, progress: number): number {
  return from + (to - from) * progress;
}

export function interpolateColor(from: string, to: string, progress: number): string {
  const t = clamp01(progress);

  const parse = (color: string) => ({
    r: parseInt(color.slice(1, 3), 16),
    g: parseInt(color.slice(3, 5), 16),
    b: parseInt(color.slice(5, 7), 16),
  });

  const a = parse(from);
  const b = parse(to);

  const channel = (start: number, end: number) => Math
    .round(lerpValue(start, end, t))
    .toString(16)
    .padStart(2, '0')
  ;

  return `#${channel(a.r, b.r)}${channel(a.g, b.g)}${channel(a.b, b.b)}`;
}

export function createSeededRandom(seed: number) {
  let currentSeed = seed;

  return () => {
    currentSeed = (currentSeed * 16807) % 2147483647;
    return (currentSeed - 1) / 2147483646;
  };
}

export function createStars(viewWidth: number, viewHeight: number, count: number = 100) {
  const random = createSeededRandom(42);

  return Array.from({ length: count }, (_, id) => ({
    id,
    x: random() * viewWidth,
    y: random() * viewHeight,
    alpha: 0.15 + random() * 0.55,
    radius: 0.3 + random() * 1.1,
    twinkleSpeed: 0.5 + random() * 2,
    phase: random() * Math.PI * 2,
  }));
}

export function degreesToRadians(degrees: number): number {
  return degrees * Math.PI / 180;
}

export function normalizeVector(vector: Vector3): Vector3 {
  const length = Math.sqrt(
    vector.x ** 2 + vector.y ** 2 + vector.z ** 2,
  );

  return {
    x: vector.x / length,
    y: vector.y / length,
    z: vector.z / length,
  };
}

export function crossProduct(a: Vector3, b: Vector3): Vector3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}
