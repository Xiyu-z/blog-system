<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function goHome() {
  router.push('/home')
}
</script>

<template>
  <div class="notfound-page">
    <div class="notfound-content">
      <div class="notfound-number">404</div>
      <h2>页面不见了</h2>
      <p>你访问的页面不存在，可能已经被删除或移动</p>
      <el-button type="primary" size="large" @click="goHome">
        返回首页
      </el-button>
    </div>
  </div>
</template>

<style scoped>
.notfound-page {
  min-height: calc(100vh - 60px - 80px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
}

.notfound-content {
  text-align: center;
}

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
  letter-spacing: -0.04em;
}

.notfound-content h2 {
  font-family: var(--font-display);
  font-size: 1.4rem;
  color: var(--text-primary);
  margin: 0 0 8px;
}

.notfound-content p {
  font-size: 0.95rem;
  color: var(--text-muted);
  margin: 0 0 32px;
}
</style>
