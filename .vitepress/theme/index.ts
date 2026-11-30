import { h } from 'vue'
import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'

import './styles/vars.css'

export default {
  extends: DefaultTheme,
} satisfies Theme
