<script setup>
import { computed } from 'vue'
import { useUserStore } from '../store/user'
import { formatTime } from '../utils/helpers'

const props = defineProps({
  comment: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['delete'])

const userStore = useUserStore()

const isOwner = computed(() => {
  return userStore.isLogin && userStore.userInfo?.userId === props.comment.userId
})

function handleDelete() {
  emit('delete', props.comment.id)
}
</script>

<template>
  <div class="comment-item">
    <div class="comment-avatar">
      <el-avatar :size="34">
        {{ comment.userName?.charAt(0) || '匿' }}
      </el-avatar>
    </div>
    <div class="comment-body">
      <div class="comment-header">
        <span class="comment-author">{{ comment.userName }}</span>
        <span class="comment-dot">·</span>
        <time class="comment-time">{{ formatTime(comment.createdAt) }}</time>
      </div>
      <p class="comment-text">{{ comment.content }}</p>
    </div>
    <button
      v-if="isOwner"
      class="comment-delete"
      @click.stop="handleDelete"
      title="删除评论"
    >
      删除
    </button>
  </div>
</template>

<style scoped>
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

.comment-avatar {
  flex-shrink: 0;
  padding-top: 2px;
}

.comment-body {
  flex: 1;
  min-width: 0;
}

.comment-header {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 5px;
}

.comment-author {
  font-weight: 550;
  font-size: 0.875rem;
  color: var(--text-primary);
}

.comment-dot {
  color: var(--border-color);
  font-size: 0.8rem;
}

.comment-time {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.comment-text {
  margin: 0;
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.7;
  word-break: break-word;
}

.comment-delete {
  flex-shrink: 0;
  padding: 3px 10px;
  border: none;
  background: transparent;
  color: var(--text-muted);
  font-size: 0.75rem;
  font-family: var(--font-body);
  cursor: pointer;
  border-radius: 4px;
  opacity: 0;
  transition: all 0.2s ease;
  margin-top: 2px;
}

.comment-item:hover .comment-delete {
  opacity: 1;
}

.comment-delete:hover {
  color: var(--color-danger);
  background: var(--color-primary-soft);
}
</style>
