/**
 * 主题管理 —— 暗黑/浅色切换
 */
import { ref, watchEffect } from 'vue'

const THEME_KEY = 'blog-theme'

// 当前主题（从 localStorage 读取，默认浅色）
const saved = localStorage.getItem(THEME_KEY)
export const isDark = ref(saved === 'dark')

// 应用主题到 document
watchEffect(() => {
  if (isDark.value) {
    document.documentElement.setAttribute('data-theme', 'dark')
  } else {
    document.documentElement.removeAttribute('data-theme')
  }
  localStorage.setItem(THEME_KEY, isDark.value ? 'dark' : 'light')
})

// 切换主题
export function toggleTheme() {
  isDark.value = !isDark.value
}
