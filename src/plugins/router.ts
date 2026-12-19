import { createRouter, createWebHashHistory } from 'vue-router';

import HomePage from '@/views/HomePage/index.vue';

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

export default router;
