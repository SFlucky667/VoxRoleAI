<template>
    <div class="main-content">
        <div class="header">
          <h2>发现AI智能体</h2>
          <div class="actions">
            <button class="btn btn-secondary">我的智能体</button>
            <button class="btn btn-primary" @click="goTocreate">
              <span>+</span>创建智能体</button>
          </div>
        </div>

      <div class="filters">
        <button v-for="tab in tabs" :key="tab" :class="{active:activeTab==tab}" @click="activeTab=tab">{{tab}}</button>
        <div class="search-box">
          <input type="text" placeholder="搜索智能体"/>
          <i class="icon-search"></i>
        </div>
      </div>

      <div class="card-list">
        <div v-for="(item,index) in filteredCards" :key="index" class="card">
        <div class="avatar">
           <img :src="item.avatar" :alt="item.title"/>
        </div>
          <div class="info">
            <h3>{{item.title}}</h3>
            <p>{{item.description}}</p>
            <div class="meta">
              <span><i class="icon-fire"></i>{{item.chatCount}}万人聊过</span>
              <span>. @{{item.author}}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {useRouter} from "vue-router";

const router = useRouter()
const goTocreate = () => {
  router.push("/create")
}

const tabs = ['解惑', '学习', '陪伴']
const activeTab = ref('解惑')

const cards = [
  {
    title: 'Java架构师',
    description: '一位全能的资深 Java 技术专家，助力解决各类技术难题。',
    avatar: 'https://via.placeholder.com/50?text=Java',
    chatCount: '4.4',
    author: '悠闲葛优躺'
  },

  {
    title: '代码 Debug',
    description: '能助您分析代码、优化性能、解答编程疑问的智能助手',
    avatar: 'https://via.placeholder.com/50?text=Debug',
    chatCount: '4.4',
    author: '斑马在海边'
  }
]

// 这里简化过滤逻辑，实际可按标签筛选
const filteredCards = computed(() => {
  return cards
})
</script>

<style scoped>
.main-content {
  flex: 1;
  padding: 20px;
  background-color: #111827;
  overflow-y: auto;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.header h2 {
  font-size: 24px;
  font-weight: bold;
  color: white;
}

.actions .btn {
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  margin-left: 10px;
}

.btn-secondary {
  background: #4f46e5 ;
  border: 1px solid #ddd;
  color: white;
}

.btn-primary {
  background: #4f46e5;
  color: white;
  border: 1px solid #ddd;
}

.btn-primary span {
  margin-right: 5px;
}

.filters {
  display: flex;
  gap: 15px;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
}

.filters button {
  padding: 8px 16px;
  border: 1px solid white;
  border-radius: 20px;
  background: #333;
  cursor: pointer;
  transition: all 0.2s;
}

.filters button.active {
  background: #4f46e5;
  color: white;
  border-color: #4f46e5
}

.search-box {
  position: relative;
  flex: 1;
  max-width: 300px;
}

.search-box input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #333;
  border-radius: 20px;
  outline: none;
}

.search-box .icon-search {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
}

.card-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.card {
  border: 1px solid white;
  border-radius: 12px;
  padding: 16px;
  display: flex;
  align-items: flex-start;
  background: #333;
  transition: box-shadow 0.2s;
  cursor: pointer;
}

.card:hover {
  box-shadow: 0 4px 12px rgba(0,0,0,0.05);
}

.avatar img {
  width: 50px;
  height: 50px;
  border-radius: 8px;
  margin-right: 12px;
}

.info h3 {
  font-size: 16px;
  margin: 0 0 8px 0;
  color: white;
}

.info p {
  font-size: 14px;
  color: white;
  margin: 0 0 8px 0;
  line-height: 1.4;
}

.meta {
  font-size: 12px;
  color: #999;
  display: flex;
  align-items: center;
}

.meta span {
  margin-right: 8px;
}

.icon-fire {
  color: #ff6b6b;
  font-size: 12px;
  margin-right: 2px;
}
</style>