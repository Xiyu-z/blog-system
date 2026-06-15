import Mock from 'mockjs'
import { generateId } from '../utils/helpers'

// ==================== 本地存储工具 ====================
function loadData(key, defaultData) {
  const stored = localStorage.getItem(key)
  if (stored) {
    try {
      return JSON.parse(stored)
    } catch {
      return defaultData
    }
  }
  return defaultData
}

function saveData(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// ==================== 初始种子数据 ====================
const SEED_USERS = [
  {
    userId: 'user-001',
    email: 'test@example.com',
    password: '123456',
    nickname: '测试用户',
    avatar: '',
    createdAt: '2026-01-01T00:00:00.000Z'
  }
]

const SEED_CATEGORIES = [
  { id: 'cat-001', name: '前端开发', articleCount: 2 },
  { id: 'cat-002', name: '后端开发', articleCount: 1 },
  { id: 'cat-003', name: '生活随笔', articleCount: 1 }
]

const SEED_ARTICLES = [
  {
    id: 'art-001',
    title: 'Vue 3 组合式 API 入门指南',
    content: '## 什么是组合式 API？\n\n组合式 API 是 Vue 3 中引入的一种新的组件逻辑组织方式。它通过 `setup()` 函数或 `<script setup>` 语法糖，让我们能够更灵活地组织组件逻辑。\n\n### 核心概念\n\n- **ref**：用于创建响应式的基本类型数据\n- **reactive**：用于创建响应式的对象类型数据\n- **computed**：创建计算属性\n- **watch**：监听数据变化\n\n### 示例代码\n\n```vue\n<script setup>\nimport { ref, computed } from \'vue\'\n\nconst count = ref(0)\nconst double = computed(() => count.value * 2)\n</script>\n```\n\n组合式 API 最大的优势在于能够将相关逻辑组织在一起，而不是分散在不同的选项中。',
    summary: '本文介绍 Vue 3 组合式 API 的核心概念和使用方法，帮助初学者快速上手。',
    category: '前端开发',
    tags: ['Vue', 'JavaScript', '前端'],
    authorId: 'user-001',
    authorName: '测试用户',
    viewCount: 128,
    isPinned: true,
    createdAt: '2026-06-10T08:00:00.000Z',
    updatedAt: '2026-06-10T08:00:00.000Z'
  },
  {
    id: 'art-002',
    title: 'Node.js 服务端开发实践',
    content: '## Node.js 简介\n\nNode.js 是一个基于 Chrome V8 引擎的 JavaScript 运行时环境，它让我们可以使用 JavaScript 来编写服务端代码。\n\n### Express 框架\n\nExpress 是目前最流行的 Node.js Web 框架，它提供了简洁的 API 来构建 Web 应用。\n\n### 路由示例\n\n```javascript\nconst express = require(\'express\')\nconst app = express()\n\napp.get(\'/api/users\', (req, res) => {\n  res.json({ users: [] })\n})\n```\n\nNode.js 的事件驱动和非阻塞 I/O 模型使其非常适合构建高性能的 Web 应用。',
    summary: '探讨 Node.js 在服务端开发中的实践应用，包括 Express 框架和常用中间件。',
    category: '后端开发',
    tags: ['Node.js', '后端', 'JavaScript'],
    authorId: 'user-001',
    authorName: '测试用户',
    viewCount: 85,
    isPinned: false,
    createdAt: '2026-06-08T10:30:00.000Z',
    updatedAt: '2026-06-08T10:30:00.000Z'
  },
  {
    id: 'art-003',
    title: 'CSS Grid 布局完全指南',
    content: '## CSS Grid 简介\n\nCSS Grid 布局是 CSS 中最强大的布局系统。它是一个二维系统，可以同时处理列和行。\n\n### 基本概念\n\n- **网格容器**：设置了 `display: grid` 的元素\n- **网格项**：网格容器的直接子元素\n- **网格线**：构成网格结构的分界线\n\n### 常用属性\n\n```css\n.container {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 20px;\n}\n```\n\n使用 Grid 可以轻松实现以前需要复杂的浮动和定位才能完成的布局。',
    summary: '全面讲解 CSS Grid 布局的各项属性和实战技巧，包含大量示例。',
    category: '前端开发',
    tags: ['CSS', '布局', '前端'],
    authorId: 'user-001',
    authorName: '测试用户',
    viewCount: 256,
    isPinned: false,
    createdAt: '2026-06-05T14:00:00.000Z',
    updatedAt: '2026-06-05T14:00:00.000Z'
  },
  {
    id: 'art-004',
    title: '我的2026年学习计划',
    content: '## 年度目标\n\n2026年已经过半，是时候回顾和规划接下来的学习路线了。\n\n### 技术方向\n\n1. 深入学习 Vue 3 生态\n2. 掌握 TypeScript\n3. 了解 Docker 容器化部署\n\n### 阅读计划\n\n- 《JavaScript 高级程序设计》\n- 《重构：改善既有代码的设计》\n\n持续学习，持续进步！',
    summary: '记录个人学习目标和成长计划。',
    category: '生活随笔',
    tags: ['学习', '个人成长'],
    authorId: 'user-001',
    authorName: '测试用户',
    viewCount: 42,
    isPinned: false,
    createdAt: '2026-06-01T09:00:00.000Z',
    updatedAt: '2026-06-01T09:00:00.000Z'
  }
]

const SEED_COMMENTS = [
  {
    id: 'cmt-001',
    articleId: 'art-001',
    userId: 'user-001',
    userName: '测试用户',
    content: '写得很好，对我学习 Vue 3 很有帮助！',
    createdAt: '2026-06-11T10:00:00.000Z'
  },
  {
    id: 'cmt-002',
    articleId: 'art-001',
    userId: 'user-001',
    userName: '测试用户',
    content: '期待更多关于 Vue 3 的分享。',
    createdAt: '2026-06-11T12:00:00.000Z'
  }
]

// ==================== 初始化数据 ====================
function initData() {
  if (!localStorage.getItem('blog-users')) {
    saveData('blog-users', SEED_USERS)
  }
  if (!localStorage.getItem('blog-articles')) {
    saveData('blog-articles', SEED_ARTICLES)
  }
  if (!localStorage.getItem('blog-categories')) {
    saveData('blog-categories', SEED_CATEGORIES)
  }
  if (!localStorage.getItem('blog-comments')) {
    saveData('blog-comments', SEED_COMMENTS)
  }
}

initData()

// ==================== Mock 接口 ====================
Mock.setup({ timeout: '200-500' })

// ---- 用户相关 ----
Mock.mock('/api/login', 'post', (options) => {
  const { email, password } = JSON.parse(options.body)
  const users = loadData('blog-users', [])
  const user = users.find(u => u.email === email && u.password === password)
  if (user) {
    return {
      code: 200,
      message: '登录成功',
      data: {
        userId: user.userId,
        email: user.email,
        nickname: user.nickname,
        avatar: user.avatar,
        token: 'mock-token-' + user.userId
      }
    }
  }
  return {
    code: 401,
    message: '邮箱或密码错误',
    data: null
  }
})

Mock.mock('/api/user/info', 'get', () => {
  const users = loadData('blog-users', [])
  const token = localStorage.getItem('blog-token')
  if (token) {
    const userId = token.replace('mock-token-', '')
    const user = users.find(u => u.userId === userId)
    if (user) {
      return {
        code: 200,
        message: '获取成功',
        data: {
          userId: user.userId,
          email: user.email,
          nickname: user.nickname,
          avatar: user.avatar,
          createdAt: user.createdAt
        }
      }
    }
  }
  return { code: 401, message: '未登录', data: null }
})

Mock.mock('/api/user/update', 'put', (options) => {
  const { nickname, avatar } = JSON.parse(options.body)
  const users = loadData('blog-users', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const userId = token.replace('mock-token-', '')
  const userIndex = users.findIndex(u => u.userId === userId)
  if (userIndex !== -1) {
    if (nickname) users[userIndex].nickname = nickname
    if (avatar !== undefined) users[userIndex].avatar = avatar
    saveData('blog-users', users)
    return {
      code: 200,
      message: '更新成功',
      data: {
        userId: users[userIndex].userId,
        email: users[userIndex].email,
        nickname: users[userIndex].nickname,
        avatar: users[userIndex].avatar
      }
    }
  }
  return { code: 404, message: '用户不存在', data: null }
})

// ---- 文章相关 ----
Mock.mock('/api/articles', 'get', () => {
  const articles = loadData('blog-articles', [])
  return { code: 200, message: '获取成功', data: articles }
})

Mock.mock(/\/api\/article\/[^/]+$/, 'get', (options) => {
  const articles = loadData('blog-articles', [])
  const id = options.url.split('/').pop()
  const article = articles.find(a => a.id === id)
  if (article) {
    // 更新阅读量
    article.viewCount = (article.viewCount || 0) + 1
    saveData('blog-articles', articles)
    return { code: 200, message: '获取成功', data: article }
  }
  return { code: 404, message: '文章不存在', data: null }
})

Mock.mock('/api/article', 'post', (options) => {
  const articles = loadData('blog-articles', [])
  const body = JSON.parse(options.body)
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const userId = token.replace('mock-token-', '')
  const users = loadData('blog-users', [])
  const user = users.find(u => u.userId === userId)
  const newArticle = {
    id: generateId(),
    title: body.title,
    content: body.content,
    summary: body.summary || body.content.substring(0, 150),
    category: body.category || '未分类',
    tags: body.tags || [],
    authorId: userId,
    authorName: user ? user.nickname : '未知用户',
    viewCount: 0,
    isPinned: false,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  articles.unshift(newArticle)
  saveData('blog-articles', articles)
  // 更新分类文章数
  updateCategoryCount(body.category)
  return { code: 200, message: '发布成功', data: newArticle }
})

Mock.mock(/\/api\/article\/[^/]+$/, 'put', (options) => {
  const articles = loadData('blog-articles', [])
  const body = JSON.parse(options.body)
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const url = options.url
  const id = url.split('/').pop()
  const index = articles.findIndex(a => a.id === id)
  if (index !== -1) {
    const oldCategory = articles[index].category
    articles[index] = {
      ...articles[index],
      title: body.title || articles[index].title,
      content: body.content || articles[index].content,
      summary: body.summary || articles[index].summary,
      category: body.category || articles[index].category,
      tags: body.tags || articles[index].tags,
      updatedAt: new Date().toISOString()
    }
    saveData('blog-articles', articles)
    if (body.category && body.category !== oldCategory) {
      updateCategoryCount(oldCategory)
      updateCategoryCount(body.category)
    }
    return { code: 200, message: '更新成功', data: articles[index] }
  }
  return { code: 404, message: '文章不存在', data: null }
})

Mock.mock(/\/api\/article\/[^/]+$/, 'delete', (options) => {
  const articles = loadData('blog-articles', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const url = options.url
  const id = url.split('/').pop()
  const index = articles.findIndex(a => a.id === id)
  if (index !== -1) {
    const category = articles[index].category
    articles.splice(index, 1)
    saveData('blog-articles', articles)
    updateCategoryCount(category)
    // 同时删除该文章下的评论
    const comments = loadData('blog-comments', [])
    saveData('blog-comments', comments.filter(c => c.articleId !== id))
    return { code: 200, message: '删除成功', data: null }
  }
  return { code: 404, message: '文章不存在', data: null }
})

Mock.mock('/api/article/pin', 'put', (options) => {
  const articles = loadData('blog-articles', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const { id } = JSON.parse(options.body)
  const article = articles.find(a => a.id === id)
  if (article) {
    article.isPinned = !article.isPinned
    saveData('blog-articles', articles)
    return { code: 200, message: '操作成功', data: article }
  }
  return { code: 404, message: '文章不存在', data: null }
})

// ---- 分类相关 ----
Mock.mock('/api/categories', 'get', () => {
  const categories = loadData('blog-categories', [])
  return { code: 200, message: '获取成功', data: categories }
})

Mock.mock('/api/category', 'post', (options) => {
  const categories = loadData('blog-categories', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const { name } = JSON.parse(options.body)
  if (categories.find(c => c.name === name)) {
    return { code: 400, message: '分类已存在', data: null }
  }
  const newCat = { id: generateId(), name, articleCount: 0 }
  categories.push(newCat)
  saveData('blog-categories', categories)
  return { code: 200, message: '添加成功', data: newCat }
})

Mock.mock(/\/api\/category\/[^/]+$/, 'delete', (options) => {
  const categories = loadData('blog-categories', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const id = options.url.split('/').pop()
  const cat = categories.find(c => c.id === id)
  if (!cat) return { code: 404, message: '分类不存在', data: null }
  // 检查是否有文章关联
  const articles = loadData('blog-articles', [])
  if (articles.some(a => a.category === cat.name)) {
    return { code: 400, message: '该分类下还有文章，无法删除', data: null }
  }
  saveData('blog-categories', categories.filter(c => c.id !== id))
  return { code: 200, message: '删除成功', data: null }
})

// ---- 评论相关 ----
Mock.mock(/\/api\/comments\/[^/]+$/, 'get', (options) => {
  const comments = loadData('blog-comments', [])
  const id = options.url.split('/').pop()
  const articleComments = comments.filter(c => c.articleId === id)
  return { code: 200, message: '获取成功', data: articleComments }
})

Mock.mock('/api/comment', 'post', (options) => {
  const comments = loadData('blog-comments', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const userId = token.replace('mock-token-', '')
  const users = loadData('blog-users', [])
  const user = users.find(u => u.userId === userId)
  const { articleId, content } = JSON.parse(options.body)
  const newComment = {
    id: generateId(),
    articleId,
    userId,
    userName: user ? user.nickname : '未知用户',
    content,
    createdAt: new Date().toISOString()
  }
  comments.unshift(newComment)
  saveData('blog-comments', comments)
  return { code: 200, message: '评论成功', data: newComment }
})

Mock.mock(/\/api\/comment\/[^/]+$/, 'delete', (options) => {
  const comments = loadData('blog-comments', [])
  const token = localStorage.getItem('blog-token')
  if (!token) return { code: 401, message: '未登录', data: null }
  const id = options.url.split('/').pop()
  const index = comments.findIndex(c => c.id === id)
  if (index !== -1) {
    comments.splice(index, 1)
    saveData('blog-comments', comments)
    return { code: 200, message: '删除成功', data: null }
  }
  return { code: 404, message: '评论不存在', data: null }
})

// 辅助：更新分类文章计数
function updateCategoryCount(categoryName) {
  if (!categoryName) return
  const articles = loadData('blog-articles', [])
  const categories = loadData('blog-categories', [])
  const cat = categories.find(c => c.name === categoryName)
  if (cat) {
    cat.articleCount = articles.filter(a => a.category === categoryName).length
    saveData('blog-categories', categories)
  }
}

console.log('[Mock] 所有 Mock 接口已初始化完成')
