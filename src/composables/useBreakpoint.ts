
import { onMounted, onUnmounted, ref } from 'vue';

export type UnionToIntersection<U> =
  (U extends unknown ? (arg: U) => void : never) extends
  (arg: infer I) => void
    ? I
    : never;

export type Breakpoint = keyof typeof BREAKPOINTS;

const BREAKPOINTS = {
  xxs: 320,
  xs: 408,
  s: 768,
  m: 1024,
  l: 1200,
  xl: 1600,
  xxl: 1921,
};

export function useBreakpoint() {
  const breakpointOrder = Object.keys(BREAKPOINTS) as Breakpoint[];

  const currentBreakpoint = ref<Breakpoint>(breakpointOrder[0]);

  function updateBreakpoint() {
    const width = window.innerWidth;

    const matchingBreakpoint = [...breakpointOrder]
      .reverse()
      .find(key => width >= BREAKPOINTS[key] - 1)
    ;

    if (matchingBreakpoint) {
      currentBreakpoint.value = matchingBreakpoint;
    }
  }

  function resolveConfig<T extends Partial<Record<Breakpoint, object>> = Partial<Record<Breakpoint, object>>>(breakpointConfigs: T): UnionToIntersection<NonNullable<T[Breakpoint]>> {
    const index = breakpointOrder.indexOf(currentBreakpoint.value);

    return breakpointOrder
      .slice(0, index + 1)
      .reduce((result, key) => ({
        ...result,
        ...breakpointConfigs[key],
      }), {}) as UnionToIntersection<NonNullable<T[Breakpoint]>>
    ;
  }

  onMounted(() => {
    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
  });

  onUnmounted(() => {
    window.removeEventListener('resize', updateBreakpoint);
  });

  return {
    currentBreakpoint,
    resolveConfig,
  };
}
