<template>
  <div class="withgui">
    <slot name="anim" :config="config" />
    <button
      type="button"
      class="withgui__button"
      @click="showGui = !showGui"
    >
      GUI
    </button>
  </div>
</template>

<script setup lang="ts" generic="Config extends Required<object>">
import { GUI } from 'lil-gui';
import {
  onUnmounted,
  reactive,
  ref,
  watch,
} from 'vue';

defineSlots<{
  anim: (props: { config: Config }) => void;
}>();

const props = withDefaults(defineProps<{
  enabled?: boolean;
  defaultConfig: Config;
  createGui: (config: Config) => GUI;
}>(), {
  enabled: false,
});

const showGui = ref(props.enabled);
const gui = ref<GUI | null>(null);

const config = reactive<Config>({
  ...props.defaultConfig,
});

watch(showGui, (isEnabled) => {
  if (isEnabled) {
    gui.value = props.createGui(config as Config);
  } else if (gui.value) {
    gui.value.destroy();
  }
}, { immediate: true });

onUnmounted(() => {
  if (gui.value) {
    gui.value.destroy();
  }
});
</script>

<style lang="scss" src="./WithGui.scss">
</style>
