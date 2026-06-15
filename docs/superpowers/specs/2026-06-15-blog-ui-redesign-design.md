# 朱墨笔记 v2 — UI 全面升级设计文档

**日期:** 2026-06-15
**状态:** 已确认
**范围:** 全面升级（所有页面、组件、交互）

---

## 1. 设计方向

**风格:** 东西融合 — 保留朱红+墨色东方美学，注入现代设计语言
**视觉调性:** 精致平衡 — 装饰与留白各半，渐变背景 + 玻璃态 + 双色点缀
**核心原则:** 不重写，增强现有系统；每处改动有明确目的

---

## 2. 设计令牌 (Design Tokens)

### 2.1 配色

#### 浅色模式

| Token | 值 | 用途 |
|-------|-----|------|
| `--color-primary` | `#D9443A` | 主色·朱红（不变） |
| `--color-primary-light` | `#E85D53` | 主色·浅 |
| `--color-primary-dark` | `#C0392B` | 主色·深 |
| `--color-primary-soft` | `#FDF0EE` | 主色·柔（不变） |
| `--color-accent` | `#2563EB` | **新增** 靛蓝辅助 |
| `--color-accent-light` | `#60A5FA` | **新增** 靛蓝浅 |
| `--color-accent-soft` | `#EFF6FF` | **新增** 靛蓝柔 |
| `--color-gold` | `#C49B4A` | **新增** 鎏金点缀 |
| `--color-gold-soft` | `#FDF8ED` | **新增** 鎏金柔 |
| `--page-bg` | `#FEFAF6` → 渐变 | 页面背景改为渐变 |
| `--card-bg` | `rgba(255,255,255,0.85)` | 卡片玻璃态 |
| `--nav-bg` | `rgba(254,250,246,0.75)` | 导航玻璃态 |

#### 暗色模式

| Token | 值 | 用途 |
|-------|-----|------|
| `--color-primary` | `#F0706A` | 主色·柔朱（不变） |
| `--color-accent` | `#60A5FA` | **新增** 靛蓝辅助 |
| `--color-accent-soft` | `#1E2940` | **新增** 靛蓝柔 |
| `--color-gold` | `#D4B36A` | **新增** 鎏金点缀 |
| `--card-bg` | `rgba(34,34,44,0.85)` | 卡片玻璃态 |
| `--nav-bg` | `rgba(26,26,34,0.75)` | 导航玻璃态 |

### 2.2 字体（保持不变）

| Token | 字体栈 |
|-------|--------|
| `--font-display` | Noto Serif SC, Source Han Serif SC, STSong, Georgia, SimSun, serif |
| `--font-body` | PingFang SC, Noto Sans SC, Microsoft YaHei, Hiragino Sans GB, -apple-system, sans-serif |
| `--font-mono` | JetBrains Mono, Fira Code, SF Mono, Consolas, Courier New, monospace |

### 2.3 阴影层次（增强）

| Token | 值 | 用途 |
|-------|-----|------|
| `--shadow-xs` | `0 1px 2px rgba(30,30,36,0.04)` | **新增** 微妙 |
| `--shadow-sm` | `0 1px 4px rgba(30,30,36,0.06)` | 卡片默认 |
| `--shadow-md` | `0 4px 16px rgba(30,30,36,0.10)` | 悬浮 |
| `--shadow-lg` | `0 8px 32px rgba(30,30,36,0.14)` | **新增** 弹窗/大卡片 |
| `--shadow-glow` | `0 0 20px rgba(217,68,58,0.15)` | **新增** 朱红发光 |

### 2.4 间距（保持不变）

- 页面宽度: `max-w-[720px]` 文章 / `max-w-[900px]` 列表 / `max-w-[960px]` 导航
- 卡片内边距: `28-48px`
- 元素间距: `6px, 8px, 12px, 16px, 20px, 24px, 32px`

---

## 3. 全局改动

### 3.1 页面背景渐变

替换纯色背景为对角线微渐变：
```css
body {
  background: linear-gradient(135deg, #FEFAF6 0%, #FDF0EE 30%, #F0F4F8 100%);
  background-attachment: fixed;
}
[data-theme='dark'] body {
  background: linear-gradient(135deg, #1A1A22 0%, #2A1E20 30%, #1A2230 100%);
  background-attachment: fixed;
}
```

### 3.2 玻璃态导航栏

NavBar 改为毛玻璃效果：
```css
.navbar {
  background: rgba(254, 250, 246, 0.75);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}
[data-theme='dark'] .navbar {
  background: rgba(26, 26, 34, 0.75);
}
```

### 3.3 图标系统替换

**移除所有 Emoji，使用 Lucide 图标集：**
- ☀️/🌙 → Sun/Moon SVG 图标
- 🔍 → Search SVG 图标
- ◆ → Pin SVG 图标

方式：在 `public/icons.svg` 中内联 SVG sprite，或使用内联 SVG 组件。

### 3.4 页面过渡动画

在 App.vue 中添加路由级过渡：
```vue
<router-view v-slot="{ Component }">
  <transition name="page-fade" mode="out-in">
    <component :is="Component" />
  </transition>
</router-view>
```

### 3.5 返回顶部按钮

新增全局 BackToTop 组件：
- 滚动超过 400px 显示
- 平滑滚动到顶部
- 右下角定位（在主题切换按钮上方）
- 圆形按钮，朱红配色

---

## 4. 页面级改动

### 4.1 首页 (Home.vue) — 重点改造

**新增 Hero 区域：**
- 仅在未搜索/未筛选时显示
- 个性化欢迎："你好，[用户名/访客]"
- 简短引言 + 装饰性渐变文字
- 柔和背景色块（朱红柔色）

**文章卡片增强：**
- 默认白色卡片 + 微阴影 + 圆角 12px
- 左侧装饰线保留，hover 时变为渐变
- hover 时整体上浮 2px + 阴影加深
- 标题前添加分类色点
- 摘要行数增加到 2-3 行
- 元信息区域增加阅读时间估算

**筛选栏优化：**
- chips 之间增加微妙的选中发光
- active 状态增加微阴影

**分页区域：**
- 上方增加分隔线
- 居中显示，添加页码快速跳转

### 4.2 文章详情 (ArticleDetail.vue)

**阅读进度条：**
- 高度增加到 3px
- 添加渐变（朱红→靛蓝）
- 添加发光效果

**文章正文区：**
- 字体大小微调至 1.1rem
- 行高增至 2.0
- blockquote 左侧增加渐变边框
- code block 增加顶部标题栏样式

**评论区：**
- 评论卡片化：每条评论带微背景
- 头像增加边框
- 回复按钮 hover 效果优化

**新增功能：**
- 文章底部作者信息卡片
- 版权声明区域
- 分享按钮组（可选）

### 4.3 登录页 (Login.vue)

**视觉升级：**
- 卡片增加玻璃态效果
- 背景增加装饰性渐变圆形
- Logo 区域增大，添加动画
- 输入框 focus 时增加发光
- 演示账号提示区改为折叠式

### 4.4 发布/编辑页 (ArticlePublish.vue / ArticleEdit.vue)

**编辑器增强：**
- 增加简易工具栏提示
- 标签输入交互优化
- 分类选择增加图标前缀
- 保存按钮增加成功动画

### 4.5 个人中心 (UserCenter.vue)

**布局优化：**
- 头像区域增加渐变边框
- 文章列表使用与首页一致的卡片风格
- 统计数据区域（文章数/总阅读量/评论数）

### 4.6 分类管理 (CategoryManage.vue)

**卡片化：**
- 每个分类使用卡片样式
- 增加分类图标/颜色标识
- 空状态插画

### 4.7 404 页面 (NotFound.vue)

**细节优化：**
- 404 数字增加渐变文字
- 增加返回动画

### 4.8 Footer 增强

- 增加社交链接区域（可选占位）
- 增加备案号占位

---

## 5. 组件改动

### 5.1 ArticleCard.vue — 重构

```
旧: 纯文本行式布局 + 底部边框分隔
新: 卡片式布局 + 圆角 + 阴影 + hover 上浮
```

结构：
```
┌──────────────────────────────────────┐
│ [分类色点] 置顶标签  [阅读时间]      │
│ 标题 (hover → 朱红)                  │
│ 摘要 (2行截断)                       │
│ ─────────────────────────────────── │
│ 分类 · 作者 · 时间        阅读数 →  │
└──────────────────────────────────────┘
```

### 5.2 NavBar.vue — 微调

- 毛玻璃效果
- 导航链接 hover 增加微妙的下划线动画
- 搜索框聚焦时边框发光
- 头像增加在线状态环

### 5.3 CommentItem.vue

- 增加评论卡片背景
- 头像边框
- 间距增大

### 5.4 新增组件

| 组件 | 用途 |
|------|------|
| `BackToTop.vue` | 返回顶部按钮 |
| `SkeletonCard.vue` | 文章卡片骨架屏 |
| `HeroSection.vue` | 首页欢迎区域 |
| `AppIcon.vue` | SVG 图标统一组件 |
| `ReadingProgress.vue` | 阅读进度条（从 ArticleDetail 抽出）|

---

## 6. 动画规范

| 场景 | 时长 | 缓动 | 属性 |
|------|------|------|------|
| 页面过渡 | 300ms | ease | opacity |
| hover 上浮 | 250ms | ease-out | transform, box-shadow |
| 颜色过渡 | 200ms | ease | color, background, border-color |
| 图标旋转 | 400ms | ease | transform |
| 骨架屏闪烁 | 1.5s | ease-in-out | opacity (循环) |
| 进度条 | 150ms | linear | width |

**`prefers-reduced-motion`**: 所有动画尊重该媒体查询，降级为 instant。

---

## 7. 避免的反模式

- [x] ~~Emoji 作为 UI 图标~~ → SVG 图标
- [x] ~~v-loading 纯文字加载~~ → 骨架屏
- [x] ~~无页面过渡~~ → fade 动画
- [x] ~~默认光标在可点击元素~~ → cursor-pointer
- [x] ~~暗色模式玻璃态透明度过低~~ → 确保可见性
- [x] ~~缺少 focus 样式~~ → 全局 :focus-visible

---

## 8. 实施顺序

| 优先级 | 任务 | 影响范围 |
|--------|------|----------|
| P0 | 图标系统替换 (Emoji → SVG) | 全局 |
| P0 | CSS 变量扩展 (新增 token) | global.css |
| P1 | 全局布局增强 (渐变背景/毛玻璃导航/页面过渡) | App.vue, NavBar |
| P1 | 首页改造 (Hero + 卡片重构) | Home.vue, ArticleCard.vue |
| P2 | 文章详情增强 | ArticleDetail.vue |
| P2 | 骨架屏 + BackToTop 组件 | 新组件 |
| P3 | 登录页视觉升级 | Login.vue |
| P3 | 其他页面精细化 | 其余 views |
| P4 | Footer 增强 | Footer.vue |
