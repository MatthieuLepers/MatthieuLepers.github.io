import { appStore } from '@/core/stores/appStore';
import { Saturn } from '@/components/Svg';

export const project = {
  id: 'mcd-save-editor',
  name: {
    'fr-FR': 'MCD Save Editor',
    'en-GB': 'MCD Save Editor',
  },
  description: {
    'fr-FR': [
      'Application desktop développée avec Electron permettant l’édition et la manipulation de fichiers de sauvegarde complexes.',
      'Reverse engineering des structures de données, parsing et transformation de formats binaires/JSON.',
      'Interface multiplateforme orientée utilisateur, avec distribution en application standalone.',
    ].join('\n'),
    'en-GB': [
      'Desktop application built with Electron for editing and manipulating complex save files.',
      'Reverse engineering of data structures, parsing and transformation of binary/JSON formats.',
      'Cross-platform user-oriented interface distributed as a standalone application.',
    ].join('\n'),
  },
  link: 'https://matthieulepers.github.io/mcd-save-editor/',
  github: 'https://github.com/MatthieuLepers/mcd-save-editor',
  medias: [
    '/img/projects/mcd-save-editor.png',
    '/img/projects/mcd-save-editor-item-selector.png',
    '/img/projects/mcd-save-editor-enchantment.png',
    '/img/projects/mcd-save-editor-storage-chest.png',
    '/img/projects/mcd-save-editor-ancien-hunt.png',
    '/img/projects/mcd-save-editor-tutorial.png',
  ],
  navigationSvg: Saturn,
  navigationOnClick() {
    appStore.actions.scrollToScreen(3, 'navigation');
  },
  technologies: [
    {
      logo: '/img/svg/vuejs.svg',
      label: 'Vue.JS',
      tooltip: {
        'fr-FR': 'Vue 3',
        'en-GB': 'Vue 3',
      },
    },
    {
      logo: '/img/svg/nodejs.svg',
      label: 'Node.JS',
      tooltip: {
        'fr-FR': 'Node 22',
        'en-GB': 'Node 22',
      },
    },
    { logo: '/img/svg/typescript.svg', label: 'TypeScript' },
    { logo: '/img/svg/electronjs.svg', label: 'Electron.JS' },
    { logo: '/img/svg/sass.svg', label: 'SASS' },
    { logo: '/img/svg/vitejs.png', label: 'Vite' },
    { logo: '/img/svg/sequelize.svg', label: 'Sequelize' },
    { logo: '/img/svg/sqlite.svg', label: 'SQLite' },
    { logo: '/img/svg/json.png', label: 'JSON' },
    { logo: '/img/svg/svg.svg', label: 'SVG', abbreviation: 'Scalable Vector Graphics' },
  ],
  deployment: [
    {
      logo: '/img/svg/electronjs.svg',
      label: 'Electron.JS',
      tooltip: {
        'fr-FR': 'App standalone pour Windows',
        'en-GB': 'Standalone app for Windows',
      },
    },
    {
      logo: '/img/svg/github.svg',
      label: 'GitHub',
      tooltip: {
        'fr-FR': 'GitHub Pages via GitHub Actions',
        'en-GB': 'GitHub Pages using GitHub Actions',
      },
    },
  ],
  tools: [
    {
      logo: '/img/svg/illustrator.svg',
      label: 'Illustrator',
      tooltip: {
        'fr-FR': 'Création et retouche d’icônes',
        'en-GB': 'Icon creation and editing',
      },
    },
  ],
  order: 3,
};
