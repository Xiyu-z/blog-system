import { defineStore } from 'pinia'
import { loginAPI, getUserInfoAPI, updateUserInfoAPI } from '../api'

export const useUserStore = defineStore('user', {
  state: () => ({
    isLogin: !!localStorage.getItem('blog-token'),
    userInfo: JSON.parse(localStorage.getItem('blog-current-user') || 'null')
  }),

  actions: {
    // 登录
    async login(credentials) {
      const res = await loginAPI(credentials)
      localStorage.setItem('blog-token', res.data.token)
      this.isLogin = true
      this.userInfo = {
        userId: res.data.userId,
        email: res.data.email,
        nickname: res.data.nickname,
        avatar: res.data.avatar
      }
      localStorage.setItem('blog-current-user', JSON.stringify(this.userInfo))
      return res
    },

    // 退出登录
    logout() {
      localStorage.removeItem('blog-token')
      localStorage.removeItem('blog-current-user')
      this.isLogin = false
      this.userInfo = null
    },

    // 获取用户信息
    async fetchUserInfo() {
      const res = await getUserInfoAPI()
      this.userInfo = {
        userId: res.data.userId,
        email: res.data.email,
        nickname: res.data.nickname,
        avatar: res.data.avatar
      }
      localStorage.setItem('blog-current-user', JSON.stringify(this.userInfo))
    },

    // 更新用户信息
    async updateUserInfo(data) {
      const res = await updateUserInfoAPI(data)
      this.userInfo = {
        ...this.userInfo,
        nickname: res.data.nickname,
        avatar: res.data.avatar
      }
      localStorage.setItem('blog-current-user', JSON.stringify(this.userInfo))
      return res
    },

    // 检查登录状态（刷新页面时恢复）
    checkLoginStatus() {
      const token = localStorage.getItem('blog-token')
      if (token) {
        this.isLogin = true
        const saved = localStorage.getItem('blog-current-user')
        if (saved) {
          this.userInfo = JSON.parse(saved)
        }
      }
    }
  }
})
