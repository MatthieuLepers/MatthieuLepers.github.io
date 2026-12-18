<template>
  <router-view />
</template>

<script setup lang="ts">
import { onBeforeMount, onMounted, onUnmounted } from 'vue';
import { onBeforeRouteUpdate } from 'vue-router';

import { analyticsStore } from '@/core/analytics/store';
import { taskStore } from '@/core/stores/taskStore';

onBeforeMount(() => {
  analyticsStore.actions.setup();
});

onMounted(() => {
  taskStore.start();
});

onUnmounted(() => {
  taskStore.stop();
});

onBeforeRouteUpdate((to, from) => {
  if (to.name !== from.name) {
    analyticsStore.actions.onNavigationEvent({
      from: from.name?.toString(),
      to: to.name!.toString(),
    });
  }
});
</script>

<style lang="scss" src="~styles/style.scss">
</style>
