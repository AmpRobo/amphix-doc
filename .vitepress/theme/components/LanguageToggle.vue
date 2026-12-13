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
    <svg
      class="icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <path d="M2.5 12h19" />
      <path d="M12 2.5c2.6 2.6 4 6 4 9.5s-1.4 6.9-4 9.5c-2.6-2.6-4-6-4-9.5s1.4-6.9 4-9.5z" />
    </svg>
    <span class="label">{{ isZh ? 'English' : '中文' }}</span>
  </a>
</template>

<style scoped>
.language-toggle {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-left: 12px;
  padding: 0 12px 0 10px;
  height: 32px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg-soft);
  font-size: 13px;
  font-weight: 500;
  white-space: nowrap;
  color: var(--vp-c-text-1);
  transition: color 0.25s, border-color 0.25s, background-color 0.25s;
}

.language-toggle:hover {
  color: var(--vp-c-brand-1);
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.icon {
  width: 16px;
  height: 16px;
  flex-shrink: 0;
  color: var(--vp-c-brand-1);
  transition: transform 0.5s ease;
}

/* The globe turns a little on hover */
.language-toggle:hover .icon {
  transform: rotate(20deg);
}

.label {
  line-height: 1;
}
</style>
