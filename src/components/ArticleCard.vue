<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { formatTime } from '../utils/helpers'
import AppIcon from './AppIcon.vue'

const props = defineProps({
  article: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const summary = computed(() => {
  const text = props.article.summary || props.article.content || ''
  return text.length > 180 ? text.substring(0, 180) + '…' : text
})

const readTime = computed(() => {
  const text = props.article.content || ''
  const words = text.length
  return Math.max(1, Math.ceil(words / 400))
})

function goDetail() {
  router.push(`/article/${props.article.id}`)
}
</script>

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

<style scoped>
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
</style>
