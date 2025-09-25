<template>
<div class="custom-view">
<!-- 左侧边栏  -->
  <Sidebar/>
<!--  中间内容-->
  <MainContent/>
</div>
</template>
<script setup lang="ts">

import Sidebar from "@/components/Sidebar.vue";
import MainContent from "@/components/MainContent.vue";
</script>

<style scoped>
.custom-view {
  display: flex;
  height: 100vh;
  background-color: #111827;
}

/* 响应式适配 */
@media (max-width: 768px) {
  .custom-view{
    flex-direction: column;
  }
}
</style>