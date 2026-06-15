<script setup>
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useArticleStore } from '../store/article'
import { ElMessage } from 'element-plus'

const router = useRouter()
const articleStore = useArticleStore()

const formRef = ref(null)
const loading = ref(false)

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

async function handlePublish() {
  if (!formRef.value) return
  try {
    await formRef.value.validate()
  } catch {
    return
  }

  loading.value = true
  try {
    await articleStore.addArticle({
      title: form.title,
      content: form.content,
      summary: form.content.substring(0, 150),
      category: form.category,
      tags: form.tags
    })
    ElMessage.success('文章发布成功！')
    router.push('/home')
  } finally {
    loading.value = false
  }
}

function goBack() {
  router.back()
}
</script>

<template>
  <div class="publish-page">
    <div class="publish-container">
      <div class="page-header">
        <h2>写文章</h2>
        <p class="page-sub">支持 Markdown 格式，让文字自由表达</p>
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
            placeholder="给你的文章起个名字…"
            size="large"
          />
        </el-form-item>

        <el-form-item label="正文" prop="content">
          <el-input
            v-model="form.content"
            type="textarea"
            :rows="14"
            placeholder="开始写作…&#10;&#10;提示：使用 ## 创建标题，使用 ``` 包裹代码块"
          />
        </el-form-item>

        <el-form-item label="分类">
          <el-select
            v-model="form.category"
            placeholder="选择一个分类（可选）"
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
            <el-button @click="goBack">取消</el-button>
            <el-button type="primary" :loading="loading" @click="handlePublish">
              {{ loading ? '发布中…' : '发布文章' }}
            </el-button>
          </div>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<style scoped>
.publish-page {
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
  justify-content: flex-end;
  gap: 12px;
  width: 100%;
}
</style>
