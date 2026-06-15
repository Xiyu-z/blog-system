<script setup>
import NavBar from './components/NavBar.vue'
import Footer from './components/Footer.vue'
import BackToTop from './components/BackToTop.vue'
import AppIcon from './components/AppIcon.vue'
import { isDark, toggleTheme } from './utils/theme'
import { useUserStore } from './store/user'
import { onMounted } from 'vue'

const userStore = useUserStore()

onMounted(() => {
  userStore.checkLoginStatus()
})
</script>

<template>
  <div class="app-layout">
    <!-- 朱红标记线 — 签名元素 -->
    <div class="vermilion-stripe" />

    <NavBar />

    <main class="app-main">
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <BackToTop />
    <Footer />

    <!-- 主题切换 -->
    <div class="theme-toggle">
      <el-tooltip
        :content="isDark ? '切换到浅色' : '切换到暗色'"
        placement="left"
        :show-after="500"
      >
        <button class="theme-btn" @click="toggleTheme" :aria-label="isDark ? '切换到浅色模式' : '切换到暗黑模式'">
          <span class="theme-icon">
              <AppIcon :name="isDark ? 'sun' : 'moon'" :size="18" />
            </span>
        </button>
      </el-tooltip>
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* 签名：朱红顶线 */
.vermilion-stripe {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: 2.5px;
  background: var(--color-primary);
  z-index: 1000;
  transform-origin: left;
  transition: transform 0.3s ease;
}

.app-main {
  flex: 1;
  padding-bottom: 80px;
}

/* 主题切换按钮 */
.theme-toggle {
  position: fixed;
  bottom: 28px;
  right: 28px;
  z-index: 200;
}

.theme-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background: var(--card-bg);
  cursor: pointer;
  box-shadow: 0 1px 8px var(--shadow-color);
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
}

.theme-btn:hover {
  transform: scale(1.08);
  box-shadow: 0 4px 16px var(--shadow-md);
  border-color: var(--color-primary);
}

.theme-btn:active {
  transform: scale(0.96);
}

.theme-icon {
  font-size: 18px;
  line-height: 1;
}

/* 暗黑模式微调 */
[data-theme='dark'] .theme-btn {
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.3);
}

/* 页面过渡 */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.25s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
