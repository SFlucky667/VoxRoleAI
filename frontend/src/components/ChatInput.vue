<script setup lang="ts">
import { ref } from 'vue'

const text = ref('')

function onSubmit() {
  if (!text.value.trim()) return
  // 这里先仅做占位，后续可对接实际发送逻辑
  console.log('send:', text.value)
  text.value = ''
}
</script>

<template>
  <div class="chat-input">
    <div class="input-header">
      <button class="chip">2</button>
      <button class="chip">2</button>
      <button class="chip">2</button>
      <button class="chip">2</button>
      <button class="chip">2</button>
      <button class="chip">2</button>
    </div>
    <div class="input-box">
      <textarea
        v-model="text"
        class="textarea"
        placeholder="给我布置一个人物"
        rows="3"
      />
      <div class="toolbar">
        <div class="left">
          <button class="icon-btn" title="选择模型">
            <span class="dot" />
          </button>
          <button class="icon-btn" title="图片">
            <span class="clip" />
          </button>
        </div>
        <button class="send-btn" :disabled="!text.trim()" @click="onSubmit">
          <span class="arrow" />
        </button>
      </div>
    </div>
  </div>
  
</template>

<style scoped>
.chat-input {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.input-header {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.chip {
  background-color: #1f2937; /* gray-800 */
  color: #e5e7eb; /* gray-200 */
  border: 1px solid #374151; /* gray-700 */
  padding: 6px 12px;
  border-radius: 9999px;
  cursor: pointer;
  font-size: 13px;
}

.chip:hover {
  background-color: #374151;
}

.input-box {
  background-color: #111827; /* gray-900 */
  border: 1px solid #374151; /* gray-700 */
  border-radius: 16px;
  padding: 8px;
}

.textarea {
  width: 100%;
  background: transparent;
  color: #e5e7eb;
  border: none;
  outline: none;
  resize: none;
  padding: 12px;
  font-size: 16px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 6px 6px 6px 8px;
}

.left {
  display: flex;
  gap: 6px;
}

.icon-btn {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  border: 1px solid #374151;
  background: #0b1220;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.icon-btn:hover {
  background: #1f2937;
}

.dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: #60a5fa; /* blue-400 */
}

.clip {
  width: 14px;
  height: 14px;
  border: 2px solid #9ca3af;
  border-top-color: transparent;
  border-left-color: transparent;
  transform: rotate(-45deg);
  border-radius: 2px;
}

.send-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: #4f46e5; /* indigo-600 */
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.send-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.send-btn:hover:enabled {
  background: #4338ca; /* indigo-700 */
}

.arrow {
  width: 0;
  height: 0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-top: 10px solid #fff;
}
</style>