<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '../store/user'
import { useArticleStore } from '../store/article'
import AppIcon from './AppIcon.vue'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()
const articleStore = useArticleStore()

const searchKeyword = ref('')

function handleSearch() {
  articleStore.setSearchKeyword(searchKeyword.value)
  if (route.path !== '/home') {
    router.push('/home')
  }
}

function handleKeydown(e) {
  if (e.key === 'Enter') {
    handleSearch()
  }
}

function handleLogout() {
  userStore.logout()
  articleStore.clearFilters()
  router.push('/home')
}

watch(() => route.path, () => {
  if (route.path !== '/home') {
    searchKeyword.value = ''
  }
})
</script>

<template>
  <header class="navbar">
    <div class="navbar-inner">
      <!-- Logo -->
      <router-link
        to="/home"
        class="navbar-logo"
        @click="articleStore.clearFilters()"
      >
        <span class="logo-mark">朱</span>
        <span class="logo-text">墨笔记</span>
      </router-link>

      <!-- 导航 -->
      <nav class="navbar-menu">
        <router-link
          to="/home"
          class="navbar-link"
          :class="{ active: route.path === '/home' }"
        >
          文章
        </router-link>
        <router-link
          v-if="userStore.isLogin"
          to="/category"
          class="navbar-link"
          :class="{ active: route.path === '/category' }"
        >
          分类
        </router-link>
      </nav>

      <!-- 搜索 -->
      <div class="navbar-search">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索文章…"
          size="small"
          clearable
          @keydown="handleKeydown"
          @clear="articleStore.setSearchKeyword('')"
        >
          <template #prefix>
            <AppIcon name="search" :size="14" style="color: var(--text-muted)" />
          </template>
        </el-input>
      </div>

      <!-- 右侧操作 -->
      <div class="navbar-actions">
        <el-button
          v-if="userStore.isLogin"
          type="primary"
          size="small"
          @click="router.push('/publish')"
        >
          写文章
        </el-button>

        <template v-if="userStore.isLogin">
          <el-dropdown trigger="click">
            <span class="navbar-user">
              <el-avatar :size="30" :src="userStore.userInfo?.avatar">
                {{ userStore.userInfo?.nickname?.charAt(0) || 'U' }}
              </el-avatar>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item @click="router.push('/user')">
                  个人中心
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  退出登录
                </el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </template>

        <el-button
          v-else
          type="primary"
          size="small"
          @click="router.push('/login')"
        >
          登录
        </el-button>
      </div>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 2.5px;
  z-index: 100;
  background: rgba(254, 250, 246, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
  border-bottom: 1px solid var(--border-color);
  transition: background 0.4s ease, border-color 0.4s ease;
}

.navbar-inner {
  max-width: 960px;
  margin: 0 auto;
  padding: 0 28px;
  height: 54px;
  display: flex;
  align-items: center;
  gap: 20px;
}

/* Logo */
.navbar-logo {
  display: flex;
  align-items: baseline;
  gap: 6px;
  text-decoration: none;
  flex-shrink: 0;
}

.logo-mark {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1;
}

.logo-text {
  font-family: var(--font-display);
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  letter-spacing: 0.02em;
}

/* 导航链接 */
.navbar-menu {
  display: flex;
  gap: 4px;
}

.navbar-link {
  position: relative;
  color: var(--text-secondary);
  text-decoration: none;
  padding: 5px 14px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 450;
  transition: all 0.2s ease;
}

.navbar-link::after {
  content: '';
  position: absolute;
  bottom: 2px;
  left: 14px;
  right: 14px;
  height: 2px;
  background: var(--color-primary);
  border-radius: 1px;
  transform: scaleX(0);
  transition: transform 0.25s ease;
}

.navbar-link:hover::after,
.navbar-link.active::after {
  transform: scaleX(1);
}

.navbar-link:hover {
  color: var(--text-primary);
  background: var(--hover-bg);
}

.navbar-link.active {
  color: var(--color-primary);
  background: var(--color-primary-soft);
}

/* 搜索 */
.navbar-search {
  flex: 1;
  max-width: 260px;
}

/* 右侧操作 */
.navbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.navbar-user {
  display: flex;
  align-items: center;
  cursor: pointer;
  padding: 3px;
  border-radius: 50%;
  transition: box-shadow 0.2s ease;
}

.navbar-user:hover {
  box-shadow: 0 0 0 3px var(--color-primary-soft);
}

/* 暗黑模式毛玻璃 */
[data-theme='dark'] .navbar {
  background: rgba(26, 26, 34, 0.75);
}

/* 响应式 */
@media (max-width: 768px) {
  .navbar-search {
    display: none;
  }

  .navbar-inner {
    padding: 0 16px;
    gap: 12px;
  }

  .logo-text {
    display: none;
  }
}
</style>
