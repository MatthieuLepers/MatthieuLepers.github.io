import { createRouter, createWebHashHistory } from 'vue-router';

import HomePage from '@/views/HomePage/index.vue';

import { analyticsStore } from '@/core/analytics/store';

const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/portfolio', name: 'Portfolio', component: () => import('../views/PortfolioPage/index.vue') },
  { path: '/collaboration', name: 'Collaboration', component: () => import('../views/Collaboration/index.vue') },
  { path: '/animations', name: 'Animations', component: () => import('../views/AnimationPage/index.vue') },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

router.afterEach((to, from, failure) => {
  if (!failure && to.name !== from.name) {
    analyticsStore.actions.onNavigationEvent({
      from: from.name?.toString() ?? 'Unknown',
      to: to.name?.toString() ?? 'Unknown',
    });
  }
});

export default router;
