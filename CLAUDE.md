# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
yarn          # Install dependencies
yarn dev      # Start dev server (http://localhost:5173)
yarn build    # Production build to dist/
yarn preview  # Preview production build locally
```

## Architecture

轻量化个人博客系统 — a single-page personal blog built with Vue 3 + Vite, using Mock.js to simulate a backend so the app runs fully in the browser with no server.

**Layered structure (build bottom-up):**

```
src/
  mock/mock.js        # Mock.js intercepts — simulates REST API, persists to localStorage
  api/
    request.js        # Axios instance with baseURL, auth header, response/error interceptors
    index.js          # All endpoint functions (articles, comments, categories, user)
  store/
    user.js           # Auth state (isLogin, userInfo), login/logout/updateUserInfo
    article.js        # Article CRUD, comments, categories, tags, filtering, search
  router/index.js     # 9 routes (incl. / → /home redirect) + 404 catch-all, createWebHistory, beforeEach guard
  components/         # Reusable: NavBar, Footer, ArticleCard, CommentItem, SearchBar
  views/              # 8 page components (see below)
  utils/
    helpers.js        # generateId(), formatTime(), formatDate()
    theme.js          # Dark/light toggle — ref + watchEffect, persisted to localStorage['blog-theme']
  assets/styles/
    global.css        # CSS custom properties (:root light, [data-theme='dark'] dark), Element Plus overrides
  App.vue             # Root layout: NavBar + router-view + Footer + floating theme toggle
  main.js             # Creates app, installs pinia/router/element-plus, imports mock + global CSS
```

**Routes (Vue Router 4, history mode):**

| Path | View | Auth Required |
|------|------|---------------|
| `/` | — | Redirects to `/home` |
| `/login` | Login.vue | No (redirects to /home if logged in) |
| `/home` | Home.vue | No |
| `/article/:id` | ArticleDetail.vue | No |
| `/publish` | ArticlePublish.vue | **Yes** |
| `/edit/:id` | ArticleEdit.vue | **Yes** |
| `/user` | UserCenter.vue | **Yes** |
| `/category` | CategoryManage.vue | **Yes** |
| `/:pathMatch(.*)*` | NotFound.vue | No |

All page components use lazy loading: `() => import(...)`.

**Navigation guard (`beforeEach`):** Checks `localStorage['blog-token']` — redirects to `/login` if `meta.requiresAuth` is true and no token is present. Redirects to `/home` if visiting `/login` with a token.

**Pinia stores (2):**

- `useUserStore` — `isLogin` (derived from token existence), `userInfo`; methods `login()`, `logout()`, `fetchUserInfo()`, `updateUserInfo()`, `checkLoginStatus()`. Persists token to `localStorage['blog-token']` and user info to `localStorage['blog-current-user']`.

- `useArticleStore` — `articleList`, `currentArticle`, `categoryList`, `tagList`, `commentList`, plus filter state (`searchKeyword`, `filterCategory`, `filterTag`). Getters: `sortedArticles` (pinned first, then by `createdAt` desc; filtered by keyword/category/tag), `allTags` (collected from all articles). Full CRUD actions for articles, categories, and comments. Internal helpers `_syncCategoryCounts()` and `_extractTags()` run after every `fetchArticles()`. Syncs to `localStorage['blog-articles']`, `localStorage['blog-categories']`, and `localStorage['blog-comments']`.

**Data flow:** Component → Pinia action → API function → Mock.js intercepts (200-500ms simulated delay) → reads/writes localStorage → returns mock response → Pinia updates state → component re-renders.

**Mock API conventions:**
- All responses follow `{ code: 200, message: string, data: any }` format.
- Non-200 `code` values (e.g., 401, 404, 400) are treated as errors by the Axios response interceptor and surfaced via `ElMessage.error()`.
- Auth-protected mock endpoints check `localStorage['blog-token']` and derive `userId` from the token format (`mock-token-{userId}`).
- Dynamic path segments use regex matching (e.g., `/\/api\/article\/[^/]+$/` for GET/PUT/DELETE by id).
- `GET /api/article/:id` increments `viewCount` on the matching article.
- Deleting an article cascades to delete its associated comments.
- Mock user account: `test@example.com` / `123456`.

**localStorage keys used:**
- `blog-token` — auth token (string, `mock-token-user-001` format)
- `blog-current-user` — logged-in user info object
- `blog-users` — all user records
- `blog-articles` — all articles
- `blog-categories` — all categories
- `blog-comments` — all comments
- `blog-theme` — theme preference (`'dark'` or `'light'`)

**Theme:** CSS custom properties on `:root` (light) and `[data-theme="dark"]` (dark) in `global.css`. Managed by `utils/theme.js` via a `ref` + `watchEffect` that sets/removes the `data-theme` attribute on `<html>` and persists to `localStorage['blog-theme']`. Element Plus CSS variables are overridden inside `[data-theme='dark']` for component dark-mode support. Toggle button in `App.vue`.

**UI library:** Element Plus (full import with `{ size: 'default' }`). Custom styles override Element Plus CSS variables to match the theme.

## Component Conventions

- All components use `<script setup>` syntax (Options API is prohibited)
- Component names: PascalCase (e.g., `ArticleCard.vue`)
- Styles: `<style scoped>` to avoid leakage; global theme variables in `src/assets/styles/`
- Communication: `props`/`emit` for parent-child; Pinia for cross-page/cross-component
