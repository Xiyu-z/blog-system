<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-top">
        <div class="footer-brand-section">
          <span class="footer-logo">朱</span>
          <span class="footer-name">墨笔记</span>
        </div>
        <p class="footer-tagline">用文字记录思考</p>
      </div>
      <div class="footer-bottom">
        <span class="footer-copy">&copy; {{ currentYear }} 朱墨笔记</span>
        <span class="footer-dot">·</span>
        <span class="footer-icp">个人博客</span>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 40px 0 28px;
  margin-top: auto;
  border-top: 1px solid var(--border-light);
}

.footer-inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 28px;
  text-align: center;
}

.footer-top {
  margin-bottom: 20px;
}

.footer-brand-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-bottom: 6px;
}

.footer-logo {
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  color: var(--color-primary);
}

.footer-name {
  font-family: var(--font-display);
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.footer-tagline {
  font-size: 0.85rem;
  color: var(--text-muted);
  margin: 0;
}

.footer-bottom {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.75rem;
  color: var(--text-muted);
}

.footer-dot {
  color: var(--border-color);
}
</style>
