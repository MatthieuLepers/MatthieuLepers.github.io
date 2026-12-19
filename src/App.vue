<template>
  <router-view />
</template>

<script setup lang="ts">
import { onBeforeMount, onMounted, onUnmounted } from 'vue';

import { analyticsStore } from '@/core/analytics/store';
import { taskStore } from '@/core/stores/taskStore';

onBeforeMount(async () => {
  analyticsStore.actions.setup();
  analyticsStore.actions.onLand();
});

onMounted(() => {
  taskStore.start();
});

onUnmounted(() => {
  taskStore.stop();
});
</script>

<style lang="scss" src="~styles/style.scss">
</style>
