<template>
    <div class="create-view">
<!-- 左侧边栏  -->
      <Sidebar/>
<!--  中间部分  -->
      <main class="main-content">
        <CreateAgent />
      </main>
    </div>
</template>

<script setup lang="ts">

import Sidebar from "@/components/Sidebar.vue";
import CreateAgent from "@/components/CreateAgent.vue";
</script>

<style scoped>
.create-view {
  display: flex;
  height: 100vh;
  background-color: #111827;
  width: 100%;
  overflow: hidden;
}

.main-content {
    flex: 1;
    overflow-y: auto;
    width: calc(100% - 256px); /* Sidebar宽度为256px */
  }

/* 响应式适配 */
@media (max-width: 768px) {
  .create-view{
    flex-direction: column;
  }
  
  .main-content {
    width: 100%;
  }
}
</style>