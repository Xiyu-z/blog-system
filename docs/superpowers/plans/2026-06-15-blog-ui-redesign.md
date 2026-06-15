# 朱墨笔记 v2 — UI 全面升级实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 全面升级博客系统的视觉设计和交互体验，在保留朱红东方美学的基础上注入现代设计语言

**Architecture:** 自底向上实施：先扩展 CSS 设计令牌 → 替换图标系统 → 改造全局布局 → 重构共享组件 → 逐页面精细化。每步完成后可独立验证视觉效果。

**Tech Stack:** Vue 3 + Element Plus + Pinia + Vue Router 4 + Vite

---

## File Structure

```
src/
  assets/styles/global.css          — [MODIFY] 扩展 CSS 变量、渐变背景、玻璃态、阴影
  App.vue                            — [MODIFY] 页面过渡动画、主题切换 SVG 图标
  components/
    NavBar.vue                       — [MODIFY] 毛玻璃效果、SVG 搜索图标
    ArticleCard.vue                   — [MODIFY] 卡片式重构
    CommentItem.vue                   — [MODIFY] 卡片化
    Footer.vue                        — [MODIFY] 增强
    AppIcon.vue                       — [CREATE] SVG 图标统一组件
    BackToTop.vue                     — [CREATE] 返回顶部按钮
    SkeletonCard.vue                  — [CREATE] 文章卡片骨架屏
    HeroSection.vue                   — [CREATE] 首页欢迎区域
  views/
    Home.vue                          — [MODIFY] Hero 区域、卡片列表适配
    ArticleDetail.vue                 — [MODIFY] 进度条渐变、评论卡片化、作者卡片
    Login.vue                         — [MODIFY] 玻璃态、装饰元素
    ArticlePublish.vue                — [MODIFY] 交互优化
    ArticleEdit.vue                   — [MODIFY] 交互优化
    UserCenter.vue                    — [MODIFY] 统计数据、卡片风格
    CategoryManage.vue                — [MODIFY] 卡片化
    NotFound.vue                      — [MODIFY] 渐变文字
```

---

### Task 1: CSS 设计令牌扩展

**Files:**
- Modify: `src/assets/styles/global.css`

- [ ] **Step 1: 添加新增 CSS 变量和渐变背景**

在 `:root` 块中，在 `--color-danger` 之后添加新的辅助色 token：

```css
/* 辅助色 — 新增靛蓝与鎏金 */
--color-accent: #2563EB;
--color-accent-light: #60A5FA;
--color-accent-dark: #1D4ED8;
--color-accent-soft: #EFF6FF;

--color-gold: #C49B4A;
--color-gold-light: #D4B36A;
--color-gold-soft: #FDF8ED;
```

在 `--shadow-color` 之后添加阴影层次：

```css
/* 阴影层次 — 扩展 */
--shadow-xs: 0 1px 2px rgba(30, 30, 36, 0.04);
--shadow-sm: 0 1px 8px rgba(30, 30, 36, 0.06);
--shadow-md: 0 4px 16px rgba(30, 30, 36, 0.10);
--shadow-lg: 0 8px 32px rgba(30, 30, 36, 0.14);
--shadow-glow: 0 0 20px rgba(217, 68, 58, 0.15);
```

修改 body 样式，将 `background: var(--page-bg)` 替换为渐变：

```css
body {
  font-family: var(--font-body);
  background: linear-gradient(135deg, #FEFAF6 0%, #FDF0EE 30%, #F0F4F8 100%);
  background-attachment: fixed;
  color: var(--text-primary);
  line-height: 1.7;
  transition: background 0.4s ease, color 0.4s ease;
  min-height: 100vh;
}
```

- [ ] **Step 2: 在暗色模式块中添加对应 token**

在 `[data-theme='dark']` 块中，在 `--color-danger` 之后添加：

```css
--color-accent: #60A5FA;
--color-accent-light: #93C5FD;
--color-accent-dark: #3B82F6;
--color-accent-soft: #1E2940;

--color-gold: #D4B36A;
--color-gold-light: #E0C88A;
--color-gold-soft: #2A2418;
```

在暗色模式的 `--shadow-color` 之后添加阴影：

```css
--shadow-xs: 0 1px 2px rgba(0, 0, 0, 0.15);
--shadow-sm: 0 1px 8px rgba(0, 0, 0, 0.25);
--shadow-md: 0 4px 16px rgba(0, 0, 0, 0.35);
--shadow-lg: 0 8px 32px rgba(0, 0, 0, 0.45);
--shadow-glow: 0 0 20px rgba(240, 112, 106, 0.2);
```

添加暗色模式 body 渐变覆盖：

```css
[data-theme='dark'] body {
  background: linear-gradient(135deg, #1A1A22 0%, #2A1E20 30%, #1A2230 100%);
  background-attachment: fixed;
}
```

- [ ] **Step 3: 添加 Element Plus accent 变量覆盖**

在 `:root` 的 Element Plus 覆盖区域末尾，添加：

```css
--el-color-accent: var(--color-accent);
```

- [ ] **Step 4: 验证**

运行 `yarn dev`，检查浏览器 DevTools 中 `:root` 和 `[data-theme='dark']` 确认新变量存在，页面背景显示为渐变。

---

### Task 2: SVG 图标系统

**Files:**
- Create: `src/components/AppIcon.vue`
- Modify: `src/App.vue:35-37` (主题切换按钮图标)
- Modify: `src/components/NavBar.vue:83` (搜索图标)

- [ ] **Step 1: 创建 AppIcon.vue 组件**

```vue
<script setup>
defineProps({
  name: {
    type: String,
    required: true
  },
  size: {
    type: [String, Number],
    default: 20
  },
  strokeWidth: {
    type: [String, Number],
    default: 2
  }
})
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    :stroke="'currentColor'"
    :stroke-width="strokeWidth"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <!-- 搜索 -->
    <template v-if="name === 'search'">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </template>

    <!-- 太阳（浅色模式） -->
    <template v-else-if="name === 'sun'">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </template>

    <!-- 月亮（暗色模式） -->
    <template v-else-if="name === 'moon'">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </template>

    <!-- 置顶 -->
    <template v-else-if="name === 'pin'">
      <path d="M12 17v5" />
      <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
    </template>

    <!-- 箭头向上 -->
    <template v-else-if="name === 'arrow-up'">
      <path d="m18 15-6-6-6 6" />
    </template>

    <!-- 用户 -->
    <template v-else-if="name === 'user'">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </template>

    <!-- 编辑 -->
    <template v-else-if="name === 'edit'">
      <path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
    </template>

    <!-- 时钟 -->
    <template v-else-if="name === 'clock'">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </template>

    <!-- 眼睛 -->
    <template v-else-if="name === 'eye'">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </template>

    <!-- X 关闭 -->
    <template v-else-if="name === 'x'">
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </template>

    <!-- 更多横向 -->
    <template v-else-if="name === 'more-horizontal'">
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </template>

    <!-- 心形 -->
    <template v-else-if="name === 'heart'">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </template>
  </svg>
</template>
```

- [ ] **Step 2: 替换 App.vue 主题切换按钮的 emoji**

将 App.vue 中 `<span class="theme-icon">{{ isDark ? '☀️' : '🌙' }}</span>` 替换为：

```vue
<script setup>
import AppIcon from './components/AppIcon.vue'
// ... 其余 imports 不变
</script>

<!-- 模板中替换 theme-icon span -->
<span class="theme-icon">
  <AppIcon :name="isDark ? 'sun' : 'moon'" :size="18" />
</span>
```

同步移除 `.theme-icon` 样式中不再需要的 `font-size` 和 `line-height`。

- [ ] **Step 3: 替换 NavBar.vue 搜索图标**

将 NavBar.vue 中 `<template #prefix>` 内的 emoji：

```html
<span style="font-size:14px">🔍</span>
```

替换为：

```html
<AppIcon name="search" :size="14" style="color: var(--text-muted)" />
```

同时在 script 中导入 AppIcon：

```js
import AppIcon from './AppIcon.vue'
```

- [ ] **Step 4: 验证**

运行 `yarn dev`：
- 主题切换按钮显示 SVG 太阳/月亮
- 搜索框前缀显示 SVG 搜索图标
- 切换明暗主题图标正确变化

---

### Task 3: 全局布局增强（渐变背景 + 毛玻璃导航 + 页面过渡）

**Files:**
- Modify: `src/App.vue`
- Modify: `src/components/NavBar.vue`

- [ ] **Step 1: App.vue 添加页面过渡动画**

在 App.vue 的 `<router-view />` 外包裹 transition：

```vue
<main class="app-main">
  <router-view v-slot="{ Component }">
    <transition name="page-fade" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</main>
```

在 `<style scoped>` 中添加过渡样式：

```css
/* 页面过渡 */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.25s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
```

- [ ] **Step 2: NavBar.vue 毛玻璃效果**

修改 `.navbar` 样式，将背景替换为毛玻璃：

```css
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

[data-theme='dark'] .navbar {
  background: rgba(26, 26, 34, 0.75);
}
```

- [ ] **Step 3: NavBar 导航链接下划线动画**

在 `.navbar-link` 样式中添加：

```css
.navbar-link {
  position: relative;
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
```

- [ ] **Step 4: 验证**

运行 `yarn dev`：
- 导航栏在滚动时显示毛玻璃模糊效果
- 导航链接 hover 时出现下划线动画
- 页面切换时有 fade 过渡
- `yarn build` 确认无构建错误

---

### Task 4: 文章卡片重构 (ArticleCard.vue)

**Files:**
- Modify: `src/components/ArticleCard.vue`

- [ ] **Step 1: 替换模板结构**

完整替换 ArticleCard.vue 的 `<template>` 和 `<style scoped>`：

```vue
<template>
  <article class="article-card" @click="goDetail">
    <div class="card-inner">
      <!-- 顶栏 -->
      <div class="card-top">
        <span v-if="article.isPinned" class="pin-badge">
          <AppIcon name="pin" :size="10" /> 置顶
        </span>
        <span v-if="article.category" class="card-category">{{ article.category }}</span>
        <span class="card-read-time">{{ readTime }} 分钟阅读</span>
      </div>

      <!-- 标题 -->
      <h3 class="card-title">{{ article.title }}</h3>

      <!-- 摘要 -->
      <p class="card-summary">{{ summary }}</p>

      <!-- 底栏 -->
      <div class="card-meta">
        <span class="meta-author">{{ article.authorName }}</span>
        <span class="meta-sep">·</span>
        <time class="meta-time">{{ formatTime(article.createdAt) }}</time>
        <span class="meta-views">
          <AppIcon name="eye" :size="14" style="vertical-align: -3px; margin-right: 2px;" />
          {{ article.viewCount || 0 }}
        </span>
      </div>
    </div>
  </article>
</template>
```

同时添加 `readTime` 计算属性到 `<script setup>`：

```js
import AppIcon from './AppIcon.vue'

const readTime = computed(() => {
  const text = props.article.content || ''
  const words = text.length
  return Math.max(1, Math.ceil(words / 400))
})
```

- [ ] **Step 2: 替换样式为卡片式**

完整替换 `<style scoped>`：

```css
.article-card {
  cursor: pointer;
  margin-bottom: 20px;
  transition: transform 0.25s ease, box-shadow 0.25s ease;
}

.article-card:hover {
  transform: translateY(-2px);
}

.card-inner {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 28px 32px;
  box-shadow: var(--shadow-xs);
  transition: border-color 0.25s ease, box-shadow 0.25s ease;
  position: relative;
  overflow: hidden;
}

/* 左侧装饰线 */
.card-inner::before {
  content: '';
  position: absolute;
  left: 0;
  top: 16px;
  bottom: 16px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: transparent;
  transition: background 0.25s ease;
}

.article-card:hover .card-inner {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
}

.article-card:hover .card-inner::before {
  background: linear-gradient(180deg, var(--color-primary), var(--color-accent));
}

/* 顶栏 */
.card-top {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 14px;
  flex-wrap: wrap;
}

.pin-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-size: 0.7rem;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-soft);
  padding: 3px 8px;
  border-radius: 4px;
  letter-spacing: 0.04em;
}

.card-category {
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--color-accent);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.card-read-time {
  margin-left: auto;
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* 标题 */
.card-title {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.45;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.article-card:hover .card-title {
  color: var(--color-primary);
}

/* 摘要 */
.card-summary {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.75;
  margin: 0 0 16px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 底栏 */
.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: var(--text-muted);
  flex-wrap: wrap;
  padding-top: 14px;
  border-top: 1px solid var(--border-light);
}

.meta-author {
  color: var(--text-secondary);
  font-weight: 500;
}

.meta-sep {
  color: var(--border-color);
}

.meta-time {
  color: var(--text-muted);
}

.meta-views {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: 3px;
  font-size: 0.78rem;
}

@media (max-width: 640px) {
  .card-inner {
    padding: 20px 18px;
  }

  .card-title {
    font-size: 1.1rem;
  }

  .card-read-time {
    display: none;
  }
}
```

- [ ] **Step 3: 验证**

运行 `yarn dev`：
- 文章列表显示为卡片式布局（圆角、阴影、间距）
- Hover 时卡片上浮 + 阴影加深 + 左侧渐变装饰线出现
- 置顶标记显示 SVG Pin 图标
- 响应式正常

---

### Task 5: 新组件创建（HeroSection + BackToTop + SkeletonCard）

**Files:**
- Create: `src/components/HeroSection.vue`
- Create: `src/components/BackToTop.vue`
- Create: `src/components/SkeletonCard.vue`

- [ ] **Step 1: 创建 HeroSection.vue**

```vue
<script setup>
import { computed } from 'vue'
import { useUserStore } from '../store/user'

const userStore = useUserStore()

const greeting = computed(() => {
  const hour = new Date().getHours()
  if (hour < 6) return '夜深了'
  if (hour < 12) return '早上好'
  if (hour < 14) return '中午好'
  if (hour < 18) return '下午好'
  return '晚上好'
})

const displayName = computed(() => {
  return userStore.isLogin ? userStore.userInfo?.nickname || '朋友' : '访客'
})
</script>

<template>
  <section class="hero">
    <div class="hero-bg-decor" />
    <div class="hero-content">
      <p class="hero-greeting">{{ greeting }}，{{ displayName }}</p>
      <h1 class="hero-title">
        朱<span class="hero-accent">墨</span>笔记
      </h1>
      <p class="hero-subtitle">用文字记录思考，让思想穿越时间</p>
      <div class="hero-divider" />
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  text-align: center;
  padding: 56px 28px 40px;
  margin-bottom: 16px;
  overflow: hidden;
}

.hero-bg-decor {
  position: absolute;
  top: -60px;
  right: -40px;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  opacity: 0.5;
  pointer-events: none;
}

[data-theme='dark'] .hero-bg-decor {
  opacity: 0.2;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-greeting {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0 0 12px;
  letter-spacing: 0.02em;
}

.hero-title {
  font-family: var(--font-display);
  font-size: 2.8rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 12px;
  letter-spacing: 0.04em;
}

.hero-accent {
  color: var(--color-primary);
}

.hero-subtitle {
  font-size: 1.05rem;
  color: var(--text-secondary);
  margin: 0 0 8px;
}

.hero-divider {
  width: 48px;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  margin: 20px auto 0;
  border-radius: 2px;
}

@media (max-width: 640px) {
  .hero {
    padding: 36px 18px 28px;
  }

  .hero-title {
    font-size: 2rem;
  }
}
</style>
```

- [ ] **Step 2: 创建 BackToTop.vue**

```vue
<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import AppIcon from './AppIcon.vue'

const visible = ref(false)

function onScroll() {
  visible.value = window.scrollY > 400
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <Transition name="fade">
    <button
      v-if="visible"
      class="back-to-top"
      @click="scrollToTop"
      aria-label="返回顶部"
      title="返回顶部"
    >
      <AppIcon name="arrow-up" :size="20" />
    </button>
  </Transition>
</template>

<style scoped>
.back-to-top {
  position: fixed;
  bottom: 84px;
  right: 28px;
  z-index: 199;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
  background: var(--card-bg);
  color: var(--text-secondary);
  cursor: pointer;
  box-shadow: var(--shadow-sm);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.25s ease;
  padding: 0;
}

.back-to-top:hover {
  color: var(--color-primary);
  border-color: var(--color-primary);
  box-shadow: var(--shadow-md);
  transform: translateY(-2px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
```

- [ ] **Step 3: 创建 SkeletonCard.vue**

```vue
<template>
  <div class="skeleton-card">
    <div class="skeleton-inner">
      <div class="skeleton-line skeleton-tag" />
      <div class="skeleton-line skeleton-title" />
      <div class="skeleton-line skeleton-text" />
      <div class="skeleton-line skeleton-text skeleton-text-short" />
      <div class="skeleton-footer">
        <div class="skeleton-line skeleton-meta" />
        <div class="skeleton-line skeleton-meta skeleton-meta-short" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  margin-bottom: 20px;
}

.skeleton-inner {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 28px 32px;
}

.skeleton-line {
  height: 14px;
  background: var(--border-light);
  border-radius: 4px;
  animation: shimmer 1.5s ease-in-out infinite;
}

.skeleton-tag {
  width: 60px;
  height: 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.skeleton-title {
  width: 70%;
  height: 22px;
  margin-bottom: 12px;
}

.skeleton-text {
  width: 100%;
  margin-bottom: 8px;
}

.skeleton-text-short {
  width: 55%;
}

.skeleton-footer {
  display: flex;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
  margin-top: 8px;
}

.skeleton-meta {
  width: 80px;
  height: 12px;
}

.skeleton-meta-short {
  width: 50px;
}

@keyframes shimmer {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
</style>
```

- [ ] **Step 4: 验证**

运行 `yarn dev`，确认构建无错误。

---

### Task 6: 首页改造 (Home.vue)

**Files:**
- Modify: `src/views/Home.vue`

- [ ] **Step 1: 添加 Hero 区域、骨架屏、返回顶部**

在 `<template>` 的 `.home-page` 内，搜索通知之后添加 HeroSection：

```vue
<script setup>
import HeroSection from '../components/HeroSection.vue'
import BackToTop from '../components/BackToTop.vue'
import SkeletonCard from '../components/SkeletonCard.vue'
// ... 其余 imports 不变
</script>

<template>
  <div class="home-page">
    <!-- Hero 欢迎区域 — 仅在无搜索/无筛选时显示 -->
    <HeroSection v-if="!articleStore.searchKeyword && !articleStore.filterCategory && !articleStore.filterTag" />

    <!-- 搜索提示 — 不变 -->
    <!-- 筛选栏 — 不变 -->

    <!-- 文章列表 -->
    <div v-loading="loading" class="article-list">
      <!-- 骨架屏 -->
      <template v-if="loading">
        <SkeletonCard v-for="n in 3" :key="n" />
      </template>

      <template v-else-if="pagedArticles.length > 0">
        <ArticleCard
          v-for="article in pagedArticles"
          :key="article.id"
          :article="article"
        />
      </template>
      <div v-else class="empty-state">
        <p class="empty-title">暂无文章</p>
        <p class="empty-desc">还没有找到匹配的内容</p>
      </div>
    </div>

    <!-- 分页 — 不变 -->

    <BackToTop />
  </div>
</template>
```

- [ ] **Step 2: 微调筛选栏 active 芯片发光**

在 `.chip.active` 样式中添加：

```css
.chip.active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(217, 68, 58, 0.3);
}
```

- [ ] **Step 3: 分页区域增加上分隔线**

在 `.pagination-wrap` 中添加：

```css
.pagination-wrap {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--border-light);
  display: flex;
  justify-content: center;
}
```

- [ ] **Step 4: 验证**

运行 `yarn dev`：
- 无筛选时首页顶部显示 Hero 区域（个性化问候）
- 加载中显示骨架屏
- 筛选芯片 active 时有发光效果
- 右下角出现返回顶部按钮（需向下滚动）

---

### Task 7: 文章详情页增强 (ArticleDetail.vue)

**Files:**
- Modify: `src/views/ArticleDetail.vue`

- [ ] **Step 1: 阅读进度条渐变化**

修改 `.reading-progress` 样式：

```css
.reading-progress {
  position: fixed;
  top: 2.5px;
  left: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
  z-index: 999;
  transition: width 0.15s linear;
  border-radius: 0 1.5px 1.5px 0;
  box-shadow: 0 0 6px rgba(217, 68, 58, 0.3);
}
```

- [ ] **Step 2: 评论区域卡片化**

修改 `.comment-item` 基础样式，添加卡片背景：

在 CommentItem.vue 中修改（如果存在），或在 ArticleDetail 中覆盖：

CommentItem.vue 的 `.comment-item` 中增加：

```css
.comment-item {
  background: var(--card-bg);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  padding: 18px 20px;
  margin-bottom: 12px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.comment-item:hover {
  border-color: var(--border-color);
  box-shadow: var(--shadow-xs);
}
```

- [ ] **Step 3: 文章底部增加作者信息卡片**

在 `.article-body` 之后、`.section-divider` 之前添加：

```html
<!-- 文章底部 -->
<div class="article-footer-card">
  <div class="footer-card-author">
    <el-avatar :size="44">
      {{ articleStore.currentArticle?.authorName?.charAt(0) || 'A' }}
    </el-avatar>
    <div class="footer-author-info">
      <span class="footer-author-name">{{ articleStore.currentArticle?.authorName }}</span>
      <span class="footer-author-desc">发布于 {{ formatDate(articleStore.currentArticle?.createdAt) }}</span>
    </div>
  </div>
  <div class="footer-card-tags" v-if="articleStore.currentArticle?.tags?.length">
    <span v-for="tag in articleStore.currentArticle.tags" :key="tag" class="footer-tag">#{{ tag }}</span>
  </div>
</div>
```

添加样式：

```css
.article-footer-card {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 24px 28px;
  margin: 40px 0;
}

.footer-card-author {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 16px;
}

.footer-author-name {
  font-weight: 600;
  font-size: 0.95rem;
  color: var(--text-primary);
}

.footer-author-desc {
  display: block;
  font-size: 0.8rem;
  color: var(--text-muted);
  margin-top: 2px;
}

.footer-card-tags {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.footer-tag {
  font-size: 0.82rem;
  color: var(--color-accent);
  font-weight: 500;
}
```

- [ ] **Step 4: 验证**

运行 `yarn dev`，打开一篇文章：
- 阅读进度条有渐变 + 发光
- 评论区卡片化
- 文章底部有作者信息卡片

---

### Task 8: 登录页视觉升级 (Login.vue)

**Files:**
- Modify: `src/views/Login.vue`

- [ ] **Step 1: 增加装饰元素和玻璃态卡片**

修改 `.login-card` 样式：

```css
.login-card {
  width: 100%;
  max-width: 420px;
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-radius: 20px;
  padding: 48px 40px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  box-shadow: var(--shadow-lg);
  position: relative;
  z-index: 1;
}

[data-theme='dark'] .login-card {
  background: rgba(34, 34, 44, 0.8);
  border-color: rgba(255, 255, 255, 0.06);
}
```

在 `.login-page` 中添加装饰圆形：

```css
.login-page {
  position: relative;
  overflow: hidden;
}

.login-page::before {
  content: '';
  position: absolute;
  top: -80px;
  right: -60px;
  width: 280px;
  height: 280px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  opacity: 0.5;
  pointer-events: none;
}

.login-page::after {
  content: '';
  position: absolute;
  bottom: -60px;
  left: -60px;
  width: 220px;
  height: 220px;
  border-radius: 50%;
  background: var(--color-accent-soft);
  opacity: 0.4;
  pointer-events: none;
}
```

- [ ] **Step 2: 输入框 focus 发光**

在 `.login-card` 区域内添加 focus 效果（通过 Element Plus 变量覆盖，已在 global.css 中处理）。

- [ ] **Step 3: 验证**

运行 `yarn dev`，打开登录页：
- 卡片有玻璃态效果
- 背景有装饰性圆形
- 表单元素正常

---

### Task 9: 其余页面精细化

**Files:**
- Modify: `src/views/UserCenter.vue`
- Modify: `src/views/CategoryManage.vue`
- Modify: `src/views/NotFound.vue`
- Modify: `src/components/CommentItem.vue`

- [ ] **Step 1: UserCenter.vue — 个人资料卡片 + 统计**

在 `.profile-card` 上方添加统计行：

```html
<div class="user-stats">
  <div class="stat-item">
    <span class="stat-num">{{ myArticles.length }}</span>
    <span class="stat-label">文章</span>
  </div>
  <div class="stat-item">
    <span class="stat-num">{{ myArticles.reduce((sum, a) => sum + (a.viewCount || 0), 0) }}</span>
    <span class="stat-label">总阅读</span>
  </div>
  <div class="stat-item">
    <span class="stat-num">{{ myArticles.filter(a => a.isPinned).length }}</span>
    <span class="stat-label">置顶</span>
  </div>
</div>
```

样式：

```css
.user-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.stat-item {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
}

.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.stat-label {
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 4px;
}
```

- [ ] **Step 2: CategoryManage.vue — 卡片化**

修改 `.cat-row` 样式：

```css
.cat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  margin-bottom: 10px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.cat-row:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-xs);
}
```

- [ ] **Step 3: NotFound.vue — 渐变数字**

修改 `.notfound-number`：

```css
.notfound-number {
  font-family: var(--font-display);
  font-size: 8rem;
  font-weight: 700;
  background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1;
  opacity: 0.3;
  margin-bottom: 8px;
}
```

- [ ] **Step 4: CommentItem.vue — 卡片化**

修改 `.comment-item`（如果 Task 7 未完成）：

```css
.comment-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 18px 20px;
  background: var(--card-bg);
  border: 1px solid var(--border-light);
  border-radius: 10px;
  margin-bottom: 12px;
  transition: border-color 0.2s ease;
}

.comment-item:hover {
  border-color: var(--border-color);
}
```

- [ ] **Step 5: 验证**

逐一访问各页面确认视觉提升生效。

---

### Task 10: Footer 增强 + 最终验证

**Files:**
- Modify: `src/components/Footer.vue`
- Modify: `src/App.vue` (集成 BackToTop)

- [ ] **Step 1: Footer 增强**

替换 Footer.vue 模板和样式：

```vue
<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand-section">
          <span class="footer-logo">朱</span>
          <span class="footer-name">墨笔记</span>
        </div>
        <p class="footer-tagline">用文字记录思考</p>
      </div>
      <div class="footer-bottom">
        <span class="footer-copy">&copy; {{ currentYear }} 朱墨笔记</span>
        <span class="footer-dot">·</span>
        <span class="footer-icp">个人博客</span>
      </div>
    </div>
  </footer>
</template>
```

```css
.footer {
  padding: 40px 0 28px;
  margin-top: auto;
  border-top: 1px solid var(--border-light);
}

.footer-inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 28px;
  text-align: center;
}

.footer-top {
  margin-bottom: 20px;
}

.footer-brand-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 6px;
}

.footer-logo {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-primary);
}

.footer-name {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.footer-tagline {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.footer-dot {
  color: var(--border-color);
}
```

- [ ] **Step 2: App.vue 集成 BackToTop**

在 App.vue 中 import BackToTop 并在模板中 `<Footer />` 之前添加 `<BackToTop />`：

```vue
<script setup>
import BackToTop from './components/BackToTop.vue'
// ... 其余 imports
</script>

<template>
  <div class="app-layout">
    <!-- ... 现有内容 ... -->
    <BackToTop />
    <Footer />
    <!-- ... -->
  </div>
</template>
```

- [ ] **Step 3: 全局验证检查清单**

运行 `yarn dev`，逐项检查：

**视觉质量：**
- [ ] 无 Emoji 作为图标（全部 SVG）
- [ ] 所有图标来自统一的 AppIcon 组件
- [ ] Hover 状态无布局抖动
- [ ] 亮色模式文字对比度 ≥ 4.5:1

**交互：**
- [ ] 所有可点击元素有 cursor-pointer
- [ ] Hover 状态有视觉反馈
- [ ] 过渡动画 150-300ms
- [ ] 焦点状态对键盘导航可见

**亮/暗模式：**
- [ ] 亮色模式文字对比度充足
- [ ] 玻璃/透明元素在亮色模式可见
- [ ] 边框在两种模式可见
- [ ] 两种模式均已测试

**布局：**
- [ ] 响应式：375px / 768px / 1024px / 1440px
- [ ] 移动端无横向滚动
- [ ] 无内容被固定导航栏遮挡

**页面功能：**
- [ ] 首页 Hero + 卡片列表 + 分页
- [ ] 文章详情阅读进度条 + 评论
- [ ] 登录页玻璃态卡片
- [ ] 发布/编辑页正常
- [ ] 个人中心统计 + 文章列表
- [ ] 分类管理卡片化
- [ ] 404 页面渐变数字
- [ ] 返回顶部按钮
- [ ] 主题切换正常

- [ ] **Step 4: 构建验证**

运行 `yarn build`，确认无构建错误。

---

## 实施顺序总结

| 顺序 | 任务 | 依赖 |
|------|------|------|
| 1 | CSS 令牌扩展 | 无 |
| 2 | SVG 图标系统 | Task 1 |
| 3 | 全局布局增强 | Task 1, 2 |
| 4 | 文章卡片重构 | Task 1, 2 |
| 5 | 新组件创建 | Task 1, 2 |
| 6 | 首页改造 | Task 4, 5 |
| 7 | 文章详情增强 | Task 1, 2 |
| 8 | 登录页升级 | Task 1, 2 |
| 9 | 其余页面精细化 | Task 1, 2, 4 |
| 10 | Footer + 最终验证 | Task 5 |
