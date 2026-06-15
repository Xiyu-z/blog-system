import request from './request'

// ==================== 用户相关 ====================
export function loginAPI(data) {
  return request.post('/login', data)
}

export function getUserInfoAPI() {
  return request.get('/user/info')
}

export function updateUserInfoAPI(data) {
  return request.put('/user/update', data)
}

// ==================== 文章相关 ====================
export function getArticlesAPI() {
  return request.get('/articles')
}

export function getArticleByIdAPI(id) {
  return request.get(`/article/${id}`)
}

export function createArticleAPI(data) {
  return request.post('/article', data)
}

export function updateArticleAPI(id, data) {
  return request.put(`/article/${id}`, data)
}

export function deleteArticleAPI(id) {
  return request.delete(`/article/${id}`)
}

export function pinArticleAPI(id) {
  return request.put('/article/pin', { id })
}

// ==================== 分类相关 ====================
export function getCategoriesAPI() {
  return request.get('/categories')
}

export function createCategoryAPI(data) {
  return request.post('/category', data)
}

export function deleteCategoryAPI(id) {
  return request.delete(`/category/${id}`)
}

// ==================== 评论相关 ====================
export function getCommentsAPI(articleId) {
  return request.get(`/comments/${articleId}`)
}

export function createCommentAPI(data) {
  return request.post('/comment', data)
}

export function deleteCommentAPI(id) {
  return request.delete(`/comment/${id}`)
}
