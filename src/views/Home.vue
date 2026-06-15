<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useArticleStore } from '../store/article'
import ArticleCard from '../components/ArticleCard.vue'
import HeroSection from '../components/HeroSection.vue'
import BackToTop from '../components/BackToTop.vue'
import SkeletonCard from '../components/SkeletonCard.vue'

const articleStore = useArticleStore()

const loading = ref(false)
const currentPage = ref(1)
const pageSize = ref(10)
const pageSizeOptions = [10, 20]

const filteredArticles = computed(() => articleStore.sortedArticles)

const pagedArticles = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredArticles.value.slice(start, end)
})

const total = computed(() => filteredArticles.value.length)

const hasActiveFilters = computed(() =>
  articleStore.filterCategory || articleStore.filterTag || articleStore.searchKeyword
)

function selectCategory(catName) {
  articleStore.setFilterCategory(
    articleStore.filterCategory === catName ? '' : catName
  )
  currentPage.value = 1
}

function selectTag(tag) {
  articleStore.setFilterTag(
    articleStore.filterTag === tag ? '' : tag
  )
  currentPage.value = 1
}

function clearFilters() {
  articleStore.clearFilters()
  currentPage.value = 1
}

function handleSizeChange(size) {
  pageSize.value = size
  currentPage.value = 1
}

onMounted(async () => {
  loading.value = true
  try {
    await articleStore.fetchArticles()
    await articleStore.fetchCategories()
  } finally {
    loading.value = false
  }
})

watch(() => articleStore.searchKeyword, () => {
  currentPage.value = 1
})
</script>

<template>
  <div class="home-page">
    <!-- Hero 欢迎区域 -->
    <HeroSection v-if="!articleStore.searchKeyword && !articleStore.filterCategory && !articleStore.filterTag" />

    <!-- 搜索提示 -->
    <div v-if="articleStore.searchKeyword" class="search-notice">
      搜索 "<em>{{ articleStore.searchKeyword }}</em>"，找到 {{ total }} 篇文章
    </div>

    <!-- 横向筛选栏 -->
    <div class="filter-bar">
      <!-- 分类 -->
      <div class="filter-group">
        <span class="filter-label">分类</span>
        <div class="filter-chips">
          <button
            :class="['chip', { active: !articleStore.filterCategory }]"
            @click="articleStore.setFilterCategory('')"
          >
            全部
            <span class="chip-count">{{ articleStore.articleList.length }}</span>
          </button>
          <button
            v-for="cat in articleStore.categoryList"
            :key="cat.id"
            :class="['chip', { active: articleStore.filterCategory === cat.name }]"
            @click="selectCategory(cat.name)"
          >
            {{ cat.name }}
            <span class="chip-count">{{ cat.articleCount }}</span>
          </button>
        </div>
      </div>

      <!-- 标签 -->
      <div v-if="articleStore.allTags.length" class="filter-group filter-tags">
        <span class="filter-label">标签</span>
        <div class="filter-chips">
          <button
            v-for="tag in articleStore.allTags"
            :key="tag"
            :class="['chip chip-tag', { active: articleStore.filterTag === tag }]"
            @click="selectTag(tag)"
          >
            {{ tag }}
          </button>
        </div>
      </div>

      <!-- 清除 -->
      <div v-if="hasActiveFilters" class="filter-clear">
        <el-button size="small" text type="primary" @click="clearFilters">
          清除全部筛选 →
        </el-button>
      </div>
    </div>

    <!-- 文章列表 -->
    <div class="article-list">
      <!-- 骨架屏 -->
      <template v-if="loading">
        <SkeletonCard v-for="n in 3" :key="n" />
      </template>

      <template v-else-if="pagedArticles.length > 0">
        <ArticleCard
          v-for="article in pagedArticles"
          :key="article.id"
          :article="article"
        />
      </template>
      <div v-else class="empty-state">
        <p class="empty-title">暂无文章</p>
        <p class="empty-desc">还没有找到匹配的内容</p>
      </div>
    </div>

    <!-- 分页 -->
    <div v-if="total > pageSize" class="pagination-wrap">
      <el-pagination
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="total"
        :page-sizes="pageSizeOptions"
        layout="total, sizes, prev, pager, next"
        @size-change="handleSizeChange"
      />
    </div>

    <BackToTop />
  </div>
</template>

<style scoped>
.home-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 28px;
}

/* 搜索通知 */
.search-notice {
  margin-bottom: 24px;
  padding: 14px 20px;
  background: var(--color-primary-soft);
  border-radius: 8px;
  font-size: 0.9rem;
  color: var(--text-secondary);
}

.search-notice em {
  color: var(--color-primary);
  font-style: normal;
  font-weight: 600;
}

/* 筛选栏 */
.filter-bar {
  margin-bottom: 12px;
}

.filter-group {
  margin-bottom: 16px;
}

.filter-label {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.06em;
  margin-bottom: 8px;
}

.filter-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 14px;
  border-radius: 20px;
  border: 1px solid var(--border-color);
  background: transparent;
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-family: var(--font-body);
  cursor: pointer;
  transition: all 0.2s ease;
  white-space: nowrap;
}

.chip:hover {
  border-color: var(--color-primary);
  color: var(--color-primary);
}

.chip.active {
  background: var(--color-primary);
  color: #fff;
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(217, 68, 58, 0.3);
}

.chip-count {
  font-size: 0.7rem;
  opacity: 0.7;
}

.chip.active .chip-count {
  opacity: 0.9;
}

.chip-tag {
  font-size: 0.8rem;
  padding: 4px 12px;
}

.filter-tags {
  margin-bottom: 8px;
}

.filter-clear {
  margin-top: 4px;
}

/* 文章列表 */
.article-list {
  min-height: 300px;
}

/* 空状态 */
.empty-state {
  text-align: center;
  padding: 80px 0;
}

.empty-title {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-desc {
  font-size: 0.9rem;
  color: var(--text-muted);
}

/* 分页 */
.pagination-wrap {
  margin-top: 40px;
  padding-top: 24px;
  border-top: 1px solid var(--border-light);
  display: flex;
  justify-content: center;
}

/* 响应式 */
@media (max-width: 640px) {
  .home-page {
    padding: 24px 16px;
  }

  .chip {
    font-size: 0.8rem;
    padding: 4px 10px;
  }
}
</style>
