import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import LanguageToggle from './components/LanguageToggle.vue'
import './styles/vars.css'

export default {
  extends: DefaultTheme,
  // Show a one-click English / 中文 toggle in the top nav bar
  Layout: () =>
    h(DefaultTheme.Layout, null, {
      'nav-bar-content-after': () => h(LanguageToggle),
    }),
} satisfies Theme
