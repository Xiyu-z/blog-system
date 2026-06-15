<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useArticleStore } from '../store/article'
import { useUserStore } from '../store/user'
import { ElMessage, ElMessageBox } from 'element-plus'

const route = useRoute()
const router = useRouter()
const articleStore = useArticleStore()
const userStore = useUserStore()

const formRef = ref(null)
const loading = ref(false)
const pageLoading = ref(true)

const form = reactive({
  title: '',
  content: '',
  category: '',
  tags: []
})

const categoryOptions = ref([])

const tagInputVisible = ref(false)
const tagInputValue = ref('')

const rules = {
  title: [
    { required: true, message: '请输入文章标题', trigger: 'blur' },
    { min: 2, max: 100, message: '标题长度在 2 到 100 个字符之间', trigger: 'blur' }
  ],
  content: [
    { required: true, message: '请输入文章内容', trigger: 'blur' },
    { min: 10, message: '内容至少 10 个字符', trigger: 'blur' }
  ]
}

onMounted(async () => {
  await articleStore.fetchCategories()
  categoryOptions.value = articleStore.categoryList.map(c => c.name)

  const id = route.params.id
  try {
    const article = await articleStore.fetchArticleById(id)
    if (article.authorId !== userStore.userInfo?.userId) {
      ElMessage.error('无权编辑此文章')
      router.push('/home')
      return
    }
    form.title = article.title
    form.content = article.content
    form.category = article.category
    form.tags = [...(article.tags || [])]
  } catch {
    ElMessage.error('文章不存在')
    router.push('/home')
  } finally {
    pageLoading.value = false
  }
})

function addTag() {
  const val = tagInputValue.value.trim()
  if (val && !form.tags.includes(val)) {
    form.tags.push(val)
  }
  tagInputVisible.value = false
  tagInputValue.value = ''
}

function removeTag(tag) {
  form.tags = form.tags.filter(t => t !== tag)
}

async function handleUpdate() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await articleStore.editArticle(route.params.id, {
      title: form.title,
      content: form.content,
      summary: form.content.substring(0, 150),
      category: form.category,
      tags: form.tags
    })
    ElMessage.success('文章更新成功！')
    router.push(`/article/${route.params.id}`)
  } finally {
    loading.value = false
  }
}

async function handleDelete() {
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

function goBack() {
  router.back()
}
</script>

<template>
  <div class="edit-page">
    <div v-loading="pageLoading" class="edit-container">
      <div class="page-header">
        <h2>编辑文章</h2>
        <p class="page-sub">修改内容后保存即可更新</p>
      </div>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
      >
        <el-form-item label="标题" prop="title">
          <el-input
            v-model="form.title"
            placeholder="文章标题…"
            size="large"
          />
        </el-form-item>

        <el-form-item label="正文" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="14"
            placeholder="文章正文（Markdown）…"
          />
        </el-form-item>

        <el-form-item label="分类">
          <el-select
            v-model="form.category"
            placeholder="选择分类（可选）"
            clearable
            style="width: 100%"
          >
            <el-option
              v-for="cat in categoryOptions"
              :key="cat"
              :label="cat"
              :value="cat"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="标签">
          <div class="tags-input">
            <el-tag
              v-for="tag in form.tags"
              :key="tag"
              closable
              @close="removeTag(tag)"
              style="margin-right: 8px; margin-bottom: 8px"
            >
              {{ tag }}
            </el-tag>
            <el-input
              v-if="tagInputVisible"
              v-model="tagInputValue"
              size="small"
              style="width: 100px"
              @keydown.enter="addTag"
              @blur="addTag"
            />
            <el-button
              v-else
              size="small"
              @click="tagInputVisible = true"
            >
              + 添加标签
            </el-button>
          </div>
        </el-form-item>

        <el-form-item>
          <div class="form-actions">
            <el-button type="danger" @click="handleDelete">删除文章</el-button>
            <div class="form-actions-right">
              <el-button @click="goBack">取消</el-button>
              <el-button type="primary" :loading="loading" @click="handleUpdate">
                {{ loading ? '保存中…' : '保存修改' }}
              </el-button>
            </div>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.edit-page {
  max-width: 760px;
  margin: 0 auto;
  padding: 40px 28px;
}

.page-header {
  margin-bottom: 36px;
}

.page-header h2 {
  font-family: var(--font-display);
  font-size: 1.6rem;
  margin: 0 0 6px;
  color: var(--text-primary);
}

.page-sub {
  font-size: 0.9rem;
  color: var(--text-muted);
  margin: 0;
}

.tags-input {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
}

.form-actions {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.form-actions-right {
  display: flex;
  gap: 12px;
}
</style>
