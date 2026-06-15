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
