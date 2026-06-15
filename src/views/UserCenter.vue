<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useUserStore } from '../store/user'
import { useArticleStore } from '../store/article'
import { useRouter } from 'vue-router'
import { formatDate } from '../utils/helpers'
import { ElMessage } from 'element-plus'

const userStore = useUserStore()
const articleStore = useArticleStore()
const router = useRouter()

const loading = ref(false)
const editing = ref(false)

const editForm = reactive({
  nickname: '',
  avatar: ''
})

const myArticles = computed(() => {
  return articleStore.articleList.filter(
    a => a.authorId === userStore.userInfo?.userId
  )
})

onMounted(async () => {
  loading.value = true
  try {
    await articleStore.fetchArticles()
  } finally {
    loading.value = false
  }

  if (userStore.userInfo) {
    editForm.nickname = userStore.userInfo.nickname || ''
    editForm.avatar = userStore.userInfo.avatar || ''
  }
})

function startEdit() {
  editing.value = true
}

function cancelEdit() {
  editing.value = false
  editForm.nickname = userStore.userInfo?.nickname || ''
  editForm.avatar = userStore.userInfo?.avatar || ''
}

async function saveProfile() {
  if (!editForm.nickname.trim()) {
    ElMessage.warning('昵称不能为空')
    return
  }
  try {
    await userStore.updateUserInfo({
      nickname: editForm.nickname.trim(),
      avatar: editForm.avatar.trim()
    })
    ElMessage.success('个人信息更新成功')
    editing.value = false
  } catch { /* 错误已在拦截器处理 */ }
}

function goArticle(id) {
  router.push(`/article/${id}`)
}
</script>

<template>
  <div class="user-page">
    <div class="user-container">
      <!-- 统计数据 -->
      <div class="user-stats">
        <div class="stat-item">
          <span class="stat-num">{{ myArticles.length }}</span>
          <span class="stat-label">文章</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ myArticles.reduce((sum, a) => sum + (a.viewCount || 0), 0) }}</span>
          <span class="stat-label">总阅读</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">{{ myArticles.filter(a => a.isPinned).length }}</span>
          <span class="stat-label">置顶</span>
        </div>
      </div>

      <!-- 个人信息 -->
      <section class="profile-card">
        <div class="profile-main">
          <el-avatar :size="72" :src="userStore.userInfo?.avatar">
            {{ userStore.userInfo?.nickname?.charAt(0) || 'U' }}
          </el-avatar>
          <div class="profile-detail">
            <h2>{{ userStore.userInfo?.nickname }}</h2>
            <p class="profile-email">{{ userStore.userInfo?.email }}</p>
          </div>
        </div>

        <!-- 编辑表单 -->
        <div v-if="editing" class="profile-form">
          <el-form label-position="top">
            <el-form-item label="昵称">
              <el-input v-model="editForm.nickname" placeholder="输入新昵称" />
            </el-form-item>
            <el-form-item label="头像链接">
              <el-input v-model="editForm.avatar" placeholder="头像图片 URL（可选）" />
            </el-form-item>
            <div class="profile-form-actions">
              <el-button @click="cancelEdit">取消</el-button>
              <el-button type="primary" @click="saveProfile">保存</el-button>
            </div>
          </el-form>
        </div>

        <div v-else class="profile-toolbar">
          <el-button size="small" @click="startEdit">编辑资料</el-button>
        </div>
      </section>

      <!-- 我的文章 -->
      <section class="articles-section">
        <h3 class="section-title">
          我的文章
          <span class="section-count">{{ myArticles.length }}</span>
        </h3>

        <div v-loading="loading" class="article-list">
          <template v-if="myArticles.length > 0">
            <div
              v-for="article in myArticles"
              :key="article.id"
              class="article-row"
              @click="goArticle(article.id)"
            >
              <div class="article-row-main">
                <h4>
                  <span v-if="article.isPinned" class="pinned-dot">◆</span>
                  {{ article.title }}
                </h4>
                <div class="article-row-meta">
                  <time>{{ formatDate(article.createdAt) }}</time>
                  <span>{{ article.viewCount }} 阅读</span>
                  <span v-if="article.category" class="row-cat">{{ article.category }}</span>
                </div>
              </div>
              <el-button
                size="small"
                text
                @click.stop="router.push(`/edit/${article.id}`)"
                class="edit-link"
              >
                编辑
              </el-button>
            </div>
          </template>
          <div v-else class="empty-hint">
            <p>还没有发布过文章</p>
            <el-button type="primary" size="small" @click="router.push('/publish')">
              写一篇
            </el-button>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.user-page {
  max-width: 760px;
  margin: 0 auto;
  padding: 40px 28px;
}

/* 统计卡片 */
.user-stats {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 28px;
}

.stat-item {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 20px 16px;
  text-align: center;
  box-shadow: var(--shadow-xs);
}

.stat-num {
  display: block;
  font-family: var(--font-display);
  font-size: 1.8rem;
  font-weight: 700;
  color: var(--color-primary);
  line-height: 1.2;
}

.stat-label {
  display: block;
  font-size: 0.78rem;
  color: var(--text-muted);
  margin-top: 4px;
}

/* 个人信息卡片 */
.profile-card {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 36px;
  margin-bottom: 40px;
}

.profile-main {
  display: flex;
  align-items: center;
  gap: 24px;
  margin-bottom: 20px;
}

.profile-detail h2 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  margin: 0 0 4px;
  color: var(--text-primary);
}

.profile-email {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0;
}

.profile-form {
  max-width: 420px;
}

.profile-form-actions {
  display: flex;
  gap: 12px;
}

.profile-toolbar {
  padding-top: 4px;
}

/* 文章列表 */
.section-title {
  font-family: var(--font-display);
  font-size: 1.15rem;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0 0 20px;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.section-count {
  font-family: var(--font-body);
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 400;
}

.article-list {
  display: flex;
  flex-direction: column;
}

.article-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border-bottom: 1px solid var(--border-light);
  cursor: pointer;
  transition: all 0.2s ease;
}

.article-row:hover {
  padding-left: 8px;
}

.article-row:first-child {
  padding-top: 0;
}

.article-row:last-child {
  border-bottom: none;
}

.article-row-main h4 {
  font-size: 1rem;
  font-weight: 550;
  color: var(--text-primary);
  margin: 0 0 6px;
}

.pinned-dot {
  color: var(--color-primary);
  font-size: 0.6rem;
  vertical-align: middle;
  margin-right: 2px;
}

.article-row-meta {
  display: flex;
  gap: 14px;
  font-size: 0.8rem;
  color: var(--text-muted);
  align-items: center;
}

.row-cat {
  color: var(--color-primary);
  font-weight: 500;
}

.edit-link {
  flex-shrink: 0;
  opacity: 0;
  transition: opacity 0.2s ease;
}

.article-row:hover .edit-link {
  opacity: 1;
}

.empty-hint {
  text-align: center;
  padding: 48px 0;
}

.empty-hint p {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: 0 0 16px;
}
</style>
