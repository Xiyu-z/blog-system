import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/Login.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/Home.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/article/:id',
    name: 'ArticleDetail',
    component: () => import('../views/ArticleDetail.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/publish',
    name: 'ArticlePublish',
    component: () => import('../views/ArticlePublish.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/edit/:id',
    name: 'ArticleEdit',
    component: () => import('../views/ArticleEdit.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/user',
    name: 'UserCenter',
    component: () => import('../views/UserCenter.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/category',
    name: 'CategoryManage',
    component: () => import('../views/CategoryManage.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('../views/NotFound.vue'),
    meta: { requiresAuth: false }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// 全局前置守卫 —— 权限控制
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('blog-token')

  // 已登录用户访问 /login → 重定向到首页
  if (to.path === '/login' && token) {
    next('/home')
    return
  }

  // 需要登录的页面但未登录 → 跳转登录页
  if (to.meta.requiresAuth && !token) {
    next('/login')
    return
  }

  next()
})

export default router
