<!--左侧菜单栏-->
<template>
  <div class="sidebar">
<!-- Logo区域   -->
    <div class="sidebar-header">
      <div class="logo">
         <img src="../assets/logo.png" alt="Logo" class="logo-img" />
        <span class="logo-text">VoxRoleAI</span>
        <span class="logo-badge">QS</span>
      </div>
    </div>
<!-- 新任务按钮   -->
    <div class="new-task-section">
          <button class="new-task-btn" @click="goToCustom">
            <span class="btn-icon">+</span>
            <span class="btn-text">你的智能体</span>
            <span class="btn-shortcut">自定义</span>
          </button>
    </div>
<!-- 菜单栏   -->
    <nav class="menu">
        <div  v-for="(item,index) in menuItems" :key="index" class="menu-item" @click="selectRole(item)" :class="{'menu-item--active':currentRole==item}">
        <div class="menu-item-icon">
          <svg viewBox="0 0 1024 1024" class="icon">
          </svg>
        </div>
          <span class="menu-item">{{item}}</span>
        </div>
    </nav>
<!-- 用户信息   -->
    <div class="user-section">
       <div class="user-info">
          <div class="user-avatar">
          <svg viewBox="0 0 1024 1024" class="user-icon">
          </svg>
          </div>
         <span class="user-name">VoxUser</span>
       </div>
    </div>
  </div>
</template>

<script>
import { useRouter } from 'vue-router'

export default {
  name: "Sidebar",
  setup() {
    const router = useRouter()
    
    const goToCustom = () => {
      router.push('/custom')
    }
    
    return {
      goToCustom
    }
  },
  data(){
    return {
      menuItems: [
        '李白智能体',
        '杜甫',
        '鲁迅'
      ],
      currentRole: 'AI',
    }
  },
  methods:{
    selectRole(role){
      this.currentRole = role;
      this.$emit('selectRole',role);//通知父组件
    }
  }
}

</script>


<style scoped>
/* 深色主题 */
.coze-sidebar {
  width: 256px; /* w-64 = 16rem = 256px */
  height: 100%;
  background-color: #111827; /* bg-gray-900 */
  color: white;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #374151; /* border-gray-700 */
}

/* 实际使用的侧边栏容器 */
.sidebar {
  width: 256px;
  height: 100%;
  background-color: #111827;
  color: white;
  display: flex;
  flex-direction: column;
  border-right: 1px solid #374151; /* 竖向分隔线 */
}

/* Logo 区域 */
.sidebar-header {
  padding: 12px 16px;
  border-bottom: 1px solid #374151;
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  width: 32px;
  height: 32px;
  margin-right: 8px;
}

.logo-text {
  font-size: 1.25rem; /* text-xl */
  font-weight: 700;
}

.logo-badge {
  margin-left: 8px;
  font-size: 0.75rem;
  background-color: #3b82f6; /* bg-blue-500 */
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
}

/* 新任务按钮 */
.new-task-section {
  padding: 12px 16px;
}

.new-task-btn {
  width: 100%;
  background-color: #4f46e5; /* bg-indigo-600 */
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 9999px; /* rounded-full */
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
  cursor: pointer;
  transition: background-color 0.2s;
}

.new-task-btn:hover {
  background-color: #4338ca; /* hover:bg-indigo-700 */
}

.btn-shortcut {
  font-size: 0.75rem;
  opacity: 0.8;
}

/* 菜单 */
.menu {
  flex: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px; /* space-y-2 */
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.menu-item:hover {
  background-color: #1f2937; /* hover:bg-gray-800 */
}

.menu-item--active {
  background-color: #4f46e5;
  color: white;
}

.menu-item-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.icon {
  width: 24px;
  height: 24px;
  fill: currentColor;
}

.menu-item-text {
  font-size: 1rem;
}

/* 用户信息 */
.user-section {
  padding: 16px;
  border-top: 1px solid #374151;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-avatar {
  width: 32px;
  height: 32px;
  background-color: #3b82f6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.avatar-icon {
  width: 20px;
  height: 20px;
  fill: white;
}

.user-name {
  font-size: 0.875rem; /* text-sm */
  color: #d1d5db; /* text-gray-300 */
}
</style>