<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '../store/article'
import { useUserStore } from '../store/user'
import { formatDate } from '../utils/helpers'
import CommentItem from '../components/CommentItem.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const articleStore = useArticleStore()
const userStore = useUserStore()

const loading = ref(true)
const commentLoading = ref(false)
const commentContent = ref('')
const submitting = ref(false)
const readingProgress = ref(0)

const isAuthor = computed(() =>
  userStore.isLogin &&
  userStore.userInfo?.userId === articleStore.currentArticle?.authorId
)

// 阅读进度
function updateProgress() {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  readingProgress.value = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0
}

onMounted(async () => {
  window.addEventListener('scroll', updateProgress, { passive: true })

  const id = route.params.id
  try {
    await articleStore.fetchArticleById(id)
  } catch {
    ElMessage.error('文章不存在')
    router.push('/home')
    return
  }
  loading.value = false

  commentLoading.value = true
  try {
    await articleStore.fetchComments(id)
  } finally {
    commentLoading.value = false
  }
})

onUnmounted(() => {
  window.removeEventListener('scroll', updateProgress)
})

async function handleComment() {
  if (!commentContent.value.trim()) {
    ElMessage.warning('请输入评论内容')
    return
  }
  if (!userStore.isLogin) {
    ElMessage.warning('请先登录后再评论')
    router.push('/login')
    return
  }
  submitting.value = true
  try {
    await articleStore.addComment(route.params.id, commentContent.value.trim())
    commentContent.value = ''
    ElMessage.success('评论已发表')
  } finally {
    submitting.value = false
  }
}

async function handleDeleteComment(commentId) {
  try {
    await ElMessageBox.confirm('确定要删除这条评论吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await articleStore.removeComment(commentId)
    ElMessage.success('评论已删除')
  } catch { /* 取消 */ }
}

function goEdit() {
  router.push(`/edit/${route.params.id}`)
}

async function handleDeleteArticle() {
  try {
    await ElMessageBox.confirm('确定要删除这篇文章吗？此操作不可撤销。', '警告', {
      confirmButtonText: '确定删除',
      cancelButtonText: '取消',
      type: 'error'
    })
    await articleStore.removeArticle(route.params.id)
    ElMessage.success('文章已删除')
    router.push('/home')
  } catch { /* 取消 */ }
}
</script>

<template>
  <div class="detail-page">
    <!-- 阅读进度指示器 -->
    <div class="reading-progress" :style="{ width: readingProgress + '%' }" />

    <div v-loading="loading" class="detail-container">
      <template v-if="articleStore.currentArticle">
        <article class="article-detail">
          <!-- 文章头部 -->
          <header class="article-header">
            <div class="header-category" v-if="articleStore.currentArticle.category">
              {{ articleStore.currentArticle.category }}
            </div>

            <h1 class="article-title">{{ articleStore.currentArticle.title }}</h1>

            <div class="article-meta">
              <span class="meta-item">
                {{ articleStore.currentArticle.authorName }}
              </span>
              <span class="meta-dot">·</span>
              <time class="meta-item">
                {{ formatDate(articleStore.currentArticle.createdAt) }}
              </time>
              <span class="meta-dot">·</span>
              <span class="meta-item">
                {{ articleStore.currentArticle.viewCount }} 次阅读
              </span>
              <span
                v-if="articleStore.currentArticle.updatedAt !== articleStore.currentArticle.createdAt"
                class="meta-edited"
              >
                (已编辑)
              </span>
            </div>

            <!-- 标签 -->
            <div v-if="articleStore.currentArticle.tags?.length" class="article-tags">
              <span
                v-for="tag in articleStore.currentArticle.tags"
                :key="tag"
                class="tag-item"
              >#{{ tag }}</span>
            </div>

            <!-- 作者操作 -->
            <div v-if="isAuthor" class="author-tools">
              <el-button size="small" @click="goEdit">编辑</el-button>
              <el-button size="small" type="danger" @click="handleDeleteArticle">删除</el-button>
            </div>
          </header>

          <!-- 文章正文 -->
          <div
            class="article-body"
            v-html="articleStore.currentArticle.content.replace(/\n/g, '<br>')"
          />
        </article>

        <!-- 文章底部作者卡片 -->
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
          <div v-if="articleStore.currentArticle?.tags?.length" class="footer-card-tags">
            <span v-for="tag in articleStore.currentArticle.tags" :key="tag" class="footer-tag">#{{ tag }}</span>
          </div>
        </div>

        <!-- 分隔 -->
        <hr class="section-divider" />

        <!-- 评论 -->
        <section class="comment-section">
          <h3 class="comment-heading">评论 <span class="comment-count">{{ articleStore.commentList.length }}</span></h3>

          <div class="comment-form">
            <el-input
              v-model="commentContent"
              type="textarea"
              :rows="3"
              placeholder="写下你的想法…"
              :disabled="!userStore.isLogin"
              resize="none"
            />
            <div class="comment-form-footer">
              <span v-if="!userStore.isLogin" class="login-prompt">
                请<router-link to="/login">登录</router-link>后发表评论
              </span>
              <span v-else class="comment-tip">支持 Markdown 格式</span>
              <el-button
                type="primary"
                size="small"
                :loading="submitting"
                :disabled="!userStore.isLogin"
                @click="handleComment"
              >
                发表
              </el-button>
            </div>
          </div>

          <div v-loading="commentLoading" class="comment-list">
            <template v-if="articleStore.commentList.length > 0">
              <CommentItem
                v-for="comment in articleStore.commentList"
                :key="comment.id"
                :comment="comment"
                @delete="handleDeleteComment"
              />
            </template>
            <div v-else class="comment-empty">
              <p>还没有评论，说点什么吧</p>
            </div>
          </div>
        </section>
      </template>
    </div>
  </div>
</template>

<style scoped>
.detail-page {
  position: relative;
}

/* 阅读进度 */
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

.detail-container {
  max-width: 720px;
  margin: 0 auto;
  padding: 48px 28px;
  min-height: 400px;
}

/* ==================== 文章头部 ==================== */
.article-header {
  margin-bottom: 48px;
}

.header-category {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin-bottom: 16px;
}

.article-title {
  font-family: var(--font-display);
  font-size: 2.25rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
  letter-spacing: -0.02em;
  margin: 0 0 20px 0;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.875rem;
  color: var(--text-muted);
  margin-bottom: 16px;
  flex-wrap: wrap;
}

.meta-item {
  color: var(--text-secondary);
}

.meta-dot {
  color: var(--border-color);
}

.meta-edited {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.article-tags {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 20px;
}

.tag-item {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-family: var(--font-mono);
  font-size: 0.8rem;
}

.author-tools {
  display: flex;
  gap: 8px;
  padding-top: 4px;
}

/* ==================== 文章正文 ==================== */
.article-body {
  font-size: 1.0625rem;
  line-height: 1.9;
  color: var(--text-primary);
  word-break: break-word;
}

/* 正文内 Markdown 元素 */
.article-body :deep(h1),
.article-body :deep(h2),
.article-body :deep(h3) {
  font-family: var(--font-display);
  margin: 2em 0 0.6em;
  line-height: 1.35;
}

.article-body :deep(h2) {
  font-size: 1.5rem;
}

.article-body :deep(h3) {
  font-size: 1.2rem;
}

.article-body :deep(p) {
  margin: 0 0 1.2em;
}

.article-body :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.88em;
  background: var(--hover-bg);
  padding: 2px 6px;
  border-radius: 3px;
}

.article-body :deep(pre) {
  background: var(--hover-bg);
  padding: 20px 24px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 1.5em 0;
  font-size: 0.9rem;
  line-height: 1.6;
}

.article-body :deep(pre code) {
  background: transparent;
  padding: 0;
}

.article-body :deep(blockquote) {
  margin: 1.5em 0;
  padding: 8px 0 8px 18px;
  border-left: 3px solid var(--color-primary);
  color: var(--text-secondary);
  font-style: italic;
}

.article-body :deep(a) {
  color: var(--color-primary);
  text-decoration: underline;
  text-decoration-color: var(--color-primary-soft);
  text-underline-offset: 3px;
}

.article-body :deep(a:hover) {
  text-decoration-color: var(--color-primary);
}

.article-body :deep(ul),
.article-body :deep(ol) {
  padding-left: 1.5em;
  margin: 0.8em 0;
}

.article-body :deep(li) {
  margin: 0.4em 0;
}

.article-body :deep(img) {
  max-width: 100%;
  border-radius: 6px;
  margin: 1.5em 0;
}

/* ==================== 文章底部作者卡片 ==================== */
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

/* ==================== 分隔 ==================== */
.section-divider {
  border: none;
  border-top: 1px solid var(--border-light);
  margin: 56px 0 40px;
}

/* ==================== 评论 ==================== */
.comment-heading {
  font-family: var(--font-display);
  font-size: 1.2rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 24px 0;
}

.comment-count {
  font-family: var(--font-body);
  font-size: 0.9rem;
  color: var(--text-muted);
  font-weight: 400;
}

.comment-form {
  margin-bottom: 32px;
}

.comment-form-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
}

.login-prompt {
  font-size: 0.85rem;
  color: var(--text-muted);
}

.login-prompt a {
  color: var(--color-primary);
  font-weight: 500;
}

.comment-tip {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.comment-list {
  min-height: 80px;
}

.comment-empty {
  text-align: center;
  padding: 40px 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}

/* 响应式 */
@media (max-width: 640px) {
  .detail-container {
    padding: 32px 18px;
  }

  .article-title {
    font-size: 1.6rem;
  }

  .article-body {
    font-size: 1rem;
  }

  .article-header {
    margin-bottom: 32px;
  }
}
</style>
