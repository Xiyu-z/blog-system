import { defineStore } from 'pinia'
import {
  getArticlesAPI,
  getArticleByIdAPI,
  createArticleAPI,
  updateArticleAPI,
  deleteArticleAPI,
  pinArticleAPI,
  getCategoriesAPI,
  createCategoryAPI,
  deleteCategoryAPI,
  getCommentsAPI,
  createCommentAPI,
  deleteCommentAPI
} from '../api'

export const useArticleStore = defineStore('article', {
  state: () => ({
    articleList: [],
    currentArticle: null,
    categoryList: [],
    tagList: [],
    commentList: [],
    searchKeyword: '',
    filterCategory: '',
    filterTag: ''
  }),

  getters: {
    // 排序后的文章列表（置顶在前，按时间倒序）
    sortedArticles: (state) => {
      let list = [...state.articleList]
      if (state.searchKeyword) {
        const kw = state.searchKeyword.toLowerCase()
        list = list.filter(a =>
          a.title.toLowerCase().includes(kw) ||
          a.summary.toLowerCase().includes(kw) ||
          (a.tags && a.tags.some(t => t.toLowerCase().includes(kw)))
        )
      }
      if (state.filterCategory) {
        list = list.filter(a => a.category === state.filterCategory)
      }
      if (state.filterTag) {
        list = list.filter(a => a.tags && a.tags.includes(state.filterTag))
      }
      // 置顶优先，再按创建时间倒序
      list.sort((a, b) => {
        if (a.isPinned && !b.isPinned) return -1
        if (!a.isPinned && b.isPinned) return 1
        return new Date(b.createdAt) - new Date(a.createdAt)
      })
      return list
    },

    // 所有标签（从文章列表中收集）
    allTags: (state) => {
      const tagSet = new Set()
      state.articleList.forEach(a => {
        if (a.tags) {
          a.tags.forEach(t => tagSet.add(t))
        }
      })
      return [...tagSet]
    }
  },

  actions: {
    // ==================== 文章操作 ====================
    async fetchArticles() {
      const res = await getArticlesAPI()
      this.articleList = res.data
      // 同步分类文章数
      this._syncCategoryCounts()
      // 提取所有标签
      this._extractTags()
    },

    async fetchArticleById(id) {
      const res = await getArticleByIdAPI(id)
      this.currentArticle = res.data
      return res.data
    },

    async addArticle(data) {
      const res = await createArticleAPI(data)
      await this.fetchArticles()
      return res
    },

    async editArticle(id, data) {
      const res = await updateArticleAPI(id, data)
      await this.fetchArticles()
      return res
    },

    async removeArticle(id) {
      const res = await deleteArticleAPI(id)
      await this.fetchArticles()
      return res
    },

    async togglePin(id) {
      const res = await pinArticleAPI(id)
      await this.fetchArticles()
      return res
    },

    // ==================== 分类操作 ====================
    async fetchCategories() {
      const res = await getCategoriesAPI()
      this.categoryList = res.data
    },

    async addCategory(name) {
      const res = await createCategoryAPI({ name })
      await this.fetchCategories()
      return res
    },

    async removeCategory(id) {
      const res = await deleteCategoryAPI(id)
      await this.fetchCategories()
      return res
    },

    // ==================== 评论操作 ====================
    async fetchComments(articleId) {
      const res = await getCommentsAPI(articleId)
      this.commentList = res.data
    },

    async addComment(articleId, content) {
      const res = await createCommentAPI({ articleId, content })
      this.commentList.unshift(res.data)
      return res
    },

    async removeComment(id) {
      const res = await deleteCommentAPI(id)
      this.commentList = this.commentList.filter(c => c.id !== id)
      return res
    },

    // ==================== 筛选操作 ====================
    setSearchKeyword(keyword) {
      this.searchKeyword = keyword
    },

    setFilterCategory(category) {
      this.filterCategory = category
    },

    setFilterTag(tag) {
      this.filterTag = tag
    },

    clearFilters() {
      this.searchKeyword = ''
      this.filterCategory = ''
      this.filterTag = ''
    },

    // ==================== 辅助 ====================
    _syncCategoryCounts() {
      this.categoryList.forEach(cat => {
        cat.articleCount = this.articleList.filter(a => a.category === cat.name).length
      })
    },

    _extractTags() {
      const tagSet = new Set()
      this.articleList.forEach(a => {
        if (a.tags) {
          a.tags.forEach(t => tagSet.add(t))
        }
      })
      this.tagList = [...tagSet]
    }
  }
})
