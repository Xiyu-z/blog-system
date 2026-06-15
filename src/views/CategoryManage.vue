<script setup>
import { ref, onMounted } from 'vue'
import { useArticleStore } from '../store/article'
import { ElMessage, ElMessageBox } from 'element-plus'

const articleStore = useArticleStore()

const loading = ref(false)
const newCatName = ref('')
const adding = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    await articleStore.fetchCategories()
    await articleStore.fetchArticles()
  } finally {
    loading.value = false
  }
})

async function handleAdd() {
  const name = newCatName.value.trim()
  if (!name) {
    ElMessage.warning('请输入分类名称')
    return
  }
  adding.value = true
  try {
    await articleStore.addCategory(name)
    newCatName.value = ''
    ElMessage.success('分类添加成功')
  } finally {
    adding.value = false
  }
}

async function handleDelete(cat) {
  if (cat.articleCount > 0) {
    ElMessage.warning(`「${cat.name}」下还有 ${cat.articleCount} 篇文章，无法删除`)
    return
  }
  try {
    await ElMessageBox.confirm(`确定要删除分类「${cat.name}」吗？`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await articleStore.removeCategory(cat.id)
    ElMessage.success('分类已删除')
  } catch { /* 取消 */ }
}
</script>

<template>
  <div class="category-page">
    <div class="category-container">
      <div class="page-header">
        <h2>分类管理</h2>
        <p class="page-sub">管理文章的分类标签</p>
      </div>

      <div class="add-row">
        <el-input
          v-model="newCatName"
          placeholder="新分类名称…"
          style="max-width: 280px"
          @keydown.enter="handleAdd"
        />
        <el-button type="primary" :loading="adding" @click="handleAdd">
          添加
        </el-button>
      </div>

      <div v-loading="loading" class="cat-list">
        <template v-if="articleStore.categoryList.length > 0">
          <div
            v-for="cat in articleStore.categoryList"
            :key="cat.id"
            class="cat-row"
          >
            <div class="cat-info">
              <span class="cat-name">{{ cat.name }}</span>
              <span class="cat-count">{{ cat.articleCount }} 篇</span>
            </div>
            <el-button
              size="small"
              :disabled="cat.articleCount > 0"
              @click="handleDelete(cat)"
            >
              {{ cat.articleCount > 0 ? '不可删' : '删除' }}
            </el-button>
          </div>
        </template>
        <div v-else class="empty-hint">
          <p>还没有分类，添加一个吧</p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.category-page {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 28px;
}

.page-header {
  margin-bottom: 28px;
}

.page-header h2 {
  font-family: var(--font-display);
  font-size: 1.5rem;
  margin: 0 0 4px;
  color: var(--text-primary);
}

.page-sub {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0;
}

.add-row {
  display: flex;
  gap: 12px;
  margin-bottom: 28px;
}

.cat-list {
  display: flex;
  flex-direction: column;
}

.cat-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  margin-bottom: 10px;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.cat-row:hover {
  border-color: var(--color-primary);
  box-shadow: var(--shadow-xs);
}

.cat-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.cat-name {
  font-size: 0.95rem;
  font-weight: 550;
  color: var(--text-primary);
}

.cat-count {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.empty-hint {
  text-align: center;
  padding: 40px 0;
  color: var(--text-muted);
  font-size: 0.9rem;
}
</style>
