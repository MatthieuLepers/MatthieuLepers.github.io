import {
  computed,
  onBeforeUnmount,
  onMounted,
  ref,
} from 'vue';
import { onBeforeRouteLeave } from 'vue-router';

import { taskStore } from '@/core/stores/taskStore';
import { Task } from '@/core/tasks';

import { createStars } from './utils';

export interface IProps {
  animationWidth?: number;
  animationHeight?: number;
}

export function useSvgAnimation(
  props: Required<IProps>,
  onAnimate?: (timestamp: number) => void,
) {
  const elapsed = ref(0);
  const startTime = ref<number | null>(null);
  const stars = createStars(props.animationWidth, props.animationHeight);

  const center = computed(() => ({
    x: props.animationWidth / 2,
    y: props.animationHeight / 2,
  }));

  const animate = (timestamp: number) => {
    if (startTime.value === null) {
      startTime.value = timestamp;
    }

    elapsed.value = (timestamp - startTime.value) / 1000;

    if (typeof onAnimate === 'function') {
      onAnimate(timestamp);
    }
  };

  const task = new Task(animate);

  onMounted(() => {
    taskStore.addTask(task);
  });

  onBeforeUnmount(() => {
    taskStore.removeTask(task);
  });

  onBeforeRouteLeave(() => {
    taskStore.removeTask(task);
  });

  return {
    elapsed,
    startTime,
    stars,
    center,
    task,
  };
}
