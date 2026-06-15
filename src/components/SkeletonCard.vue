<template>
  <div class="skeleton-card">
    <div class="skeleton-inner">
      <div class="skeleton-line skeleton-tag" />
      <div class="skeleton-line skeleton-title" />
      <div class="skeleton-line skeleton-text" />
      <div class="skeleton-line skeleton-text skeleton-text-short" />
      <div class="skeleton-footer">
        <div class="skeleton-line skeleton-meta" />
        <div class="skeleton-line skeleton-meta skeleton-meta-short" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-card {
  margin-bottom: 20px;
}

.skeleton-inner {
  background: var(--card-bg);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: 28px 32px;
}

.skeleton-line {
  height: 14px;
  background: var(--border-light);
  border-radius: 4px;
  animation: shimmer 1.5s ease-in-out infinite;
}

.skeleton-tag {
  width: 60px;
  height: 20px;
  border-radius: 4px;
  margin-bottom: 16px;
}

.skeleton-title {
  width: 70%;
  height: 22px;
  margin-bottom: 12px;
}

.skeleton-text {
  width: 100%;
  margin-bottom: 8px;
}

.skeleton-text-short {
  width: 55%;
}

.skeleton-footer {
  display: flex;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid var(--border-light);
  margin-top: 8px;
}

.skeleton-meta {
  width: 80px;
  height: 12px;
}

.skeleton-meta-short {
  width: 50px;
}

@keyframes shimmer {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.4; }
}
</style>
