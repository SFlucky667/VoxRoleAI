<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
function toggle() {
  open.value = !open.value
}
</script>

<template>
  <div class="floating">
    <button class="floating-btn" @click="toggle">
      <span class="spark" />
    </button>
    <transition name="fade">
      <div v-if="open" class="panel">
        <div class="row">
          <span class="dot" />
          <span class="label">新对话</span>
        </div>
        <div class="row">
          <span class="dot blue" />
          <span class="label">快捷操作</span>
        </div>
      </div>
    </transition>
  </div>
</template>

<style scoped>
.floating {
  position: fixed;
  right: 20px;
  bottom: 20px;
}

.floating-btn {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  border: none;
  background: linear-gradient(135deg, #7c3aed, #2563eb);
  box-shadow: 0 8px 24px rgba(0,0,0,0.35);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.spark {
  width: 22px;
  height: 22px;
  background: #fff;
  mask: radial-gradient(circle at 50% 50%, #000 60%, transparent 61%);
  -webkit-mask: radial-gradient(circle at 50% 50%, #000 60%, transparent 61%);
  border-radius: 50%;
}

.panel {
  position: absolute;
  right: 0;
  bottom: 70px;
  background: #0b1220;
  border: 1px solid #374151;
  border-radius: 12px;
  padding: 12px;
  color: #e5e7eb;
  min-width: 160px;
}

.row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 4px;
}

.dot {
  width: 8px;
  height: 8px;
  background: #9ca3af;
  border-radius: 50%;
}

.dot.blue {
  background: #60a5fa;
}

.label {
  font-size: 13px;
}

.fade-enter-active, .fade-leave-active { transition: opacity .15s; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>