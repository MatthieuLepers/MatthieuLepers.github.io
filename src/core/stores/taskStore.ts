import type { Task } from '@/core/tasks';

const useTaskStore = () => {
  const tasks: Map<string, Task> = new Map<string, Task>();

  let running: boolean = false;
  let frameId: number = 0;

  const actions = {
    addTask(task: Task) {
      if (!tasks.has(task.id)) {
        tasks.set(task.id, task);
      }
    },
    removeTask(task: Task) {
      if (tasks.has(task.id)) {
        tasks.delete(task.id);
      }
    },
    start() {
      frameId = requestAnimationFrame(actions.update);
      running = true;
    },
    stop() {
      cancelAnimationFrame(frameId);
      running = false;
    },
    update(timestamp: number) {
      if (!running) return;

      tasks.forEach((task) => {
        if (task.enabled) {
          task.frame(timestamp);
        }
      });

      frameId = requestAnimationFrame(actions.update);
    },
  };

  return actions;
};

export const taskStore = useTaskStore();
