<script setup lang="ts">
// A one-click English / 中文 toggle in the top nav bar.
// It links to the same page in the other locale: docs/<path>.md <-> docs/zh/<path>.md
import { computed } from 'vue'
import { useData, withBase } from 'vitepress'

const { page, lang } = useData()

const isZh = computed(() => lang.value === 'zh-CN')

const target = computed(() => {
  // e.g. "dev_tools/git.md", "zh/dev_tools/git.md", "index.md", "zh/index.md"
  let path = page.value.relativePath || 'index.md'
  path = isZh.value ? path.replace(/^zh\//, '') : `zh/${path}`
  path = path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
  return withBase(`/${path}`)
})
</script>

<template>
  <a
    class="language-toggle"
    :href="target"
    :lang="isZh ? 'en-US' : 'zh-CN'"
    :title="isZh ? 'Switch to English' : '切换到中文'"
  >
    <span class="vpi-languages icon" aria-hidden="true" />
    {{ isZh ? 'English' : '中文' }}
  </a>
</template>

<style scoped>
.language-toggle {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-left: 12px;
  padding: 0 10px;
  height: 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--vp-c-text-1);
  transition: color 0.25s, border-color 0.25s;
}

.language-toggle:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
}

.icon {
  width: 14px;
  height: 14px;
}
</style>
