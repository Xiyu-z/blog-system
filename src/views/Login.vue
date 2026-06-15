<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '../store/user'
import { ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref(null)
const loginForm = reactive({
  email: 'test@example.com',
  password: '123456'
})

const rules = {
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入有效的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 1, message: '密码不能为空', trigger: 'blur' }
  ]
}

const loading = ref(false)

async function handleLogin() {
  if (!loginFormRef.value) return
  try {
    await loginFormRef.value.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await userStore.login({
      email: loginForm.email,
      password: loginForm.password
    })
    ElMessage.success('欢迎回来！')
    router.push('/home')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <div class="login-header">
        <div class="login-mark">朱</div>
        <h1>墨笔记</h1>
        <p>登录你的账号，继续写作</p>
      </div>

      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="rules"
        label-position="top"
        @keydown.enter="handleLogin"
      >
        <el-form-item label="邮箱" prop="email">
          <el-input
            v-model="loginForm.email"
            placeholder="请输入邮箱地址"
            size="large"
          />
        </el-form-item>

        <el-form-item label="密码" prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            show-password
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            size="large"
            :loading="loading"
            style="width: 100%"
            @click="handleLogin"
          >
            {{ loading ? '登录中…' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="login-tip">
        <p>演示账号：<code>test@example.com</code></p>
        <p>演示密码：<code>123456</code></p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  position: relative;
  overflow: hidden;
  min-height: calc(100vh - 60px - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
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

.login-header {
  text-align: center;
  margin-bottom: 36px;
}

.login-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--color-primary-soft);
  color: var(--color-primary);
  font-family: var(--font-display);
  font-size: 26px;
  font-weight: 700;
  margin-bottom: 16px;
}

.login-header h1 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  margin: 0 0 6px 0;
  color: var(--text-primary);
  letter-spacing: 0.04em;
}

.login-header p {
  color: var(--text-muted);
  margin: 0;
  font-size: 0.9rem;
}

.login-tip {
  margin-top: 24px;
  padding: 14px;
  background: var(--hover-bg);
  border-radius: 8px;
  text-align: center;
}

.login-tip p {
  margin: 3px 0;
  font-size: 0.8rem;
  color: var(--text-muted);
}

.login-tip code {
  font-family: var(--font-mono);
  font-size: 0.82em;
  color: var(--text-primary);
  background: var(--card-bg);
  padding: 2px 6px;
  border-radius: 3px;
}
</style>
