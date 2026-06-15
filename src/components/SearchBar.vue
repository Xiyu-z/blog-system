<script setup>
import { ref } from 'vue'

const emit = defineEmits(['search'])

const keyword = ref('')

function handleSearch() {
  emit('search', keyword.value)
}

function handleClear() {
  keyword.value = ''
  emit('search', '')
}
</script>

<template>
  <div class="search-bar-wrapper">
    <el-input
      v-model="keyword"
      placeholder="搜索文章标题、内容或标签..."
      size="large"
      clearable
      @keydown.enter="handleSearch"
      @clear="handleClear"
    >
      <template #prefix>
        <el-icon><span>🔍</span></el-icon>
      </template>
      <template #append>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
      </template>
    </el-input>
  </div>
</template>

<style scoped>
.search-bar-wrapper {
  width: 100%;
  max-width: 600px;
}
</style>
