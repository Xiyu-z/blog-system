<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { formatTime } from '../utils/helpers'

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

function goDetail() {
  router.push(`/article/${props.article.id}`)
}
</script>

<template>
  <article class="article-card" @click="goDetail">
    <div class="card-accent" :class="{ pinned: article.isPinned }" />

    <div class="card-body">
      <div class="card-header">
        <h3 class="card-title">
          <span v-if="article.isPinned" class="pin-mark">置顶</span>
          {{ article.title }}
        </h3>
      </div>

      <p class="card-summary">{{ summary }}</p>

      <div class="card-meta">
        <span v-if="article.category" class="meta-category">
          {{ article.category }}
        </span>
        <span class="meta-sep">·</span>
        <span class="meta-author">{{ article.authorName }}</span>
        <span class="meta-sep">·</span>
        <time class="meta-time">{{ formatTime(article.createdAt) }}</time>
        <span class="meta-views">{{ article.viewCount || 0 }} 次阅读</span>
      </div>
    </div>
  </article>
</template>

<style scoped>
.article-card {
  display: flex;
  gap: 0;
  padding: 28px 0;
  cursor: pointer;
  border-bottom: 1px solid var(--border-light);
  transition: all 0.25s ease;
  position: relative;
}

.article-card:first-child {
  padding-top: 0;
}

/* 左侧装饰线 */
.card-accent {
  position: absolute;
  left: -16px;
  top: 28px;
  bottom: 28px;
  width: 3px;
  border-radius: 0 2px 2px 0;
  background: transparent;
  transition: background 0.25s ease;
}

.article-card:first-child .card-accent {
  top: 0;
}

.article-card:hover .card-accent {
  background: var(--color-primary);
}

.card-accent.pinned {
  background: var(--color-primary);
  opacity: 0.5;
}

.article-card:hover .card-accent.pinned {
  opacity: 1;
}

.card-body {
  flex: 1;
  min-width: 0;
  padding-left: 0;
}

/* 标题 */
.card-title {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 10px 0;
  line-height: 1.4;
  letter-spacing: -0.01em;
  transition: color 0.2s ease;
}

.article-card:hover .card-title {
  color: var(--color-primary);
}

.pin-mark {
  display: inline-block;
  font-family: var(--font-body);
  font-size: 0.625rem;
  font-weight: 600;
  color: var(--color-primary);
  background: var(--color-primary-soft);
  padding: 2px 6px;
  border-radius: 3px;
  vertical-align: middle;
  margin-right: 6px;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* 摘要 */
.card-summary {
  color: var(--text-secondary);
  font-size: 0.9rem;
  line-height: 1.75;
  margin: 0 0 14px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 元信息 */
.card-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.8rem;
  color: var(--text-muted);
  flex-wrap: wrap;
}

.meta-category {
  color: var(--color-primary);
  font-weight: 500;
}

.meta-sep {
  color: var(--border-color);
  font-weight: 300;
}

.meta-views {
  margin-left: auto;
  font-size: 0.75rem;
}

/* 响应式 */
@media (max-width: 640px) {
  .article-card {
    padding: 20px 0;
  }

  .card-title {
    font-size: 1.05rem;
  }

  .meta-views {
    display: none;
  }
}
</style>
