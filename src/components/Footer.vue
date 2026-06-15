<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="footer">
    <div class="footer-inner">
      <div class="footer-line" />
      <p class="footer-brand">朱墨笔记</p>
      <p class="footer-sub">用文字记录思考 · {{ currentYear }}</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 20px 0 36px;
  margin-top: auto;
}

.footer-inner {
  max-width: 720px;
  margin: 0 auto;
  padding: 0 28px;
  text-align: center;
}

.footer-line {
  width: 32px;
  height: 2px;
  background: var(--color-primary);
  margin: 0 auto 20px;
  opacity: 0.5;
  border-radius: 1px;
}

.footer-brand {
  font-family: var(--font-display);
  font-size: 0.95rem;
  color: var(--text-secondary);
  margin: 0 0 4px;
}

.footer-sub {
  font-size: 0.75rem;
  color: var(--text-muted);
  margin: 0;
}
</style>
