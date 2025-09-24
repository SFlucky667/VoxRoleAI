<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps<{
  title: string
  description?: string
  image?: string
}>()
</script>

<template>
  <div class="card">
    <div class="thumb" :style="props.image ? { backgroundImage: `url(${props.image})` } : {}">
      <div class="thumb-overlay" />
    </div>
    <div class="meta">
      <div class="title">{{ props.title }}</div>
      <div v-if="props.description" class="desc">{{ props.description }}</div>
    </div>
  </div>
</template>

<style scoped>
.card {
  background: #0b1220;
  border: 1px solid #1f2937;
  border-radius: 12px;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.thumb {
  height: 140px;
  background: linear-gradient(135deg, #1f2937, #0b1220);
  background-size: cover;
  background-position: center;
  position: relative;
}

.thumb-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(closest-side, rgba(124,58,237,.35), transparent 70%);
}

.meta {
  padding: 12px;
}

.title {
  font-size: 15px;
  font-weight: 600;
  color: #e5e7eb;
}

.desc {
  margin-top: 6px;
  font-size: 12px;
  color: #9ca3af;
}
</style>