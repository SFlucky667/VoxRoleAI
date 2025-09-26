<template>
    <div class="create-agent-page">
       <!--顶部导航-->
      <div class="header">
         <button class="back-btn" @click="$router.back()">
           <span><--</span>
         </button>
        <h1>创建AI智能体</h1>
      </div>
        <!--头像区域 -->
        <div class="avatar-section">
          <div class="avatar-preview" :style="{backgroundImage:`url(${avatarUrl})`}">
            <img v-if="!avatarUrl" src="@/assets/logo.png" alt="默认头像"/>
          </div>
          <button class="upload-btn" @click="triggerFileInput">
             <i class="icon-plus">+</i>
          </button>
          <input ref="fileInput" type="file" accept="image/*" @change="handleAvatarUpload" style="display:none"/>
        </div>
      <!-- 一键完善 -->
      <div class="quick-fill">
        <span class="sparkle">✨</span>
        <a href="#" @click.prevent="fillExample">一键完善</a>
      </div>
       <!--名称输入 -->
      <div class="form-group">
        <label for="name">名称</label>
        <input id="name" v-model="formData.name"
        type="text" placeholder="输入名称" class="form-input"/>
      </div>
        <!-- 描述输入-->
      <div class="form-group">
        <label for="description">设定描述</label>
        <textarea id="description"
                  v-model="formData.description" placeholder="示例：你是一个经验丰富的人"
        class="form-textarea">
        </textarea>
      </div>
      <!-- 权限设置 -->
      <div class="form-group">
        <label>权限设置</label>
        <div class="permission-selector" @click="showPermissionModal = true">
          <div class="selected-permission">
            <i class="icon-globe"></i>
            {{ permissionText }}
          </div>
          <i class="icon-chevron-right"></i>
        </div>
      </div>
       <!-- 创建按钮-->
      <button class="create-btn" @click="createAgent">创建AI智能体</button>
    </div>
  <!-- 权限选择弹窗 -->
  <div v-if="showPermissionModal" class="modal-overlay" @click="showPermissionModal = false">
    <div class="modal-content" @click.stop>
      <h3>权限设置</h3>
      <div
          v-for="(perm, index) in permissions"
          :key="index"
          class="permission-option"
          @click="selectPermission(perm)"
      >
        <div class="radio">
          <div :class="{ checked: selectedPermission === perm.value }"></div>
        </div>
        <div class="text">
          <strong>{{ perm.label }}</strong>
          <p>{{ perm.desc }}</p>
        </div>
      </div>
      <button class="modal-close" @click="showPermissionModal = false">关闭</button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()

// 表单数据
const formData = ref({
  name: '',
  description: '',
  permission: 'public' // public / private
})

// 头像相关
const avatarUrl = ref('')
const fileInput = ref(null)

const triggerFileInput = () => {
  fileInput.value.click()
}

const handleAvatarUpload = (e) => {
  const file = e.target.files[0]
  if (file) {
    const reader = new FileReader()
    reader.onload = (event) => {
      avatarUrl.value = event.target.result
    }
    reader.readAsDataURL(file)
  }
}

// 权限设置
const showPermissionModal = ref(false)
const selectedPermission = ref('public')

const permissions = [
  {
    value: 'public',
    label: '公开 · 所有人可对话',
    desc: '任何人都可以与该智能体对话'
  },
  {
    value: 'private',
    label: '私有 · 仅自己可对话',
    desc: '只有你自己可以与该智能体对话'
  }
]

const permissionText = computed(() => {
  return permissions.find(p => p.value === selectedPermission.value)?.label || '公开 · 所有人可对话'
})

const selectPermission = (perm) => {
  selectedPermission.value = perm.value
  formData.value.permission = perm.value
  showPermissionModal.value = false
}

// 一键完善示例
const fillExample = () => {
  formData.value.name = '英语教学助手'
  formData.value.description = '你是一位经验丰富的英语老师，拥有激发学生学习热情的教学方法。你善于运用幽默和实际应用案例，使对话充满趣味。'
}

// 创建智能体
const createAgent = () => {
  if (!formData.value.name.trim()) {
    alert('请输入名称')
    return
  }

  console.log('创建智能体数据:', {
    ...formData.value,
    avatar: avatarUrl.value
  })

  // 这里可以调用 API 或跳转到成功页
  alert('✅ AI 智能体创建成功！')
  router.push('/discover') // 假设跳转回发现页
}
</script>

<style scoped>
.create-agent-page {
  max-width: 900px;
  margin: 0 auto;
  padding: 20px 30px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  background-color: #fff;
  min-height: 100vh;
  width: 100%;
  flex: 1;
  box-sizing: border-box;
}

.header {
  display: flex;
  align-items: center;
  margin-bottom: 30px;
}

.back-btn {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: #666;
  margin-right: 15px;
}

.header h1 {
  font-size: 18px;
  font-weight: bold;
  color: #333;
  flex: 1;
  text-align: center;
}

.avatar-section {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.avatar-preview {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: #eef2f7;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.avatar-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.upload-btn {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #007bff;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  font-size: 18px;
}

.quick-fill {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  color: #c97af3;
  font-size: 14px;
  cursor: pointer;
}

.sparkle {
  margin-right: 5px;
  font-size: 16px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  color: #333;
}

.form-input,
.form-textarea {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 14px;
  color: #333;
  background-color: #f8f9fa;
  transition: border-color 0.2s;
}

.form-input:focus,
.form-textarea:focus {
  outline: none;
  border-color: #007bff;
}

.form-textarea {
  min-height: 100px;
  resize: vertical;
}

.permission-selector {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background-color: #f8f9fa;
  cursor: pointer;
  transition: background-color 0.2s;
}

.permission-selector:hover {
  background-color: #e9ecef;
}

.selected-permission {
  display: flex;
  align-items: center;
}

.icon-globe {
  width: 20px;
  height: 20px;
  margin-right: 8px;
  color: #007bff;
}

.icon-chevron-right {
  color: #999;
  font-size: 12px;
}

.create-btn {
  width: 100%;
  padding: 14px;
  background: #b3d9ff;
  color: #007bff;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: 20px;
}

.create-btn:hover {
  background: #99ccff;
}

/* 弹窗样式 */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0,0,0,0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  background: white;
  padding: 20px;
  border-radius: 12px;
  width: 90%;
  max-width: 400px;
  max-height: 80vh;
  overflow-y: auto;
}

.modal-content h3 {
  margin-top: 0;
  margin-bottom: 20px;
  font-size: 18px;
  color: #333;
}

.permission-option {
  display: flex;
  align-items: flex-start;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 10px;
  cursor: pointer;
  transition: background-color 0.2s;
}

.permission-option:hover {
  background-color: #f8f9fa;
}

.radio {
  width: 20px;
  height: 20px;
  border: 2px solid #007bff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
  flex-shrink: 0;
}

.radio .checked {
  width: 10px;
  height: 10px;
  background: #007bff;
  border-radius: 50%;
}

.text strong {
  display: block;
  margin-bottom: 5px;
  color: #333;
}

.text p {
  font-size: 12px;
  color: #666;
  margin: 0;
}

.modal-close {
  width: 100%;
  padding: 10px;
  margin-top: 20px;
  background: #f1f3f5;
  border: none;
  border-radius: 8px;
  color: #333;
  cursor: pointer;
}

/* 图标占位符（实际项目中可替换为 Font Awesome 或 SVG） */
.icon-plus {
  font-size: 18px;
  font-weight: bold;
}

.icon-globe::before {
  content: '🌐';
}

.icon-chevron-right::before {
  content: '›';
}

/* 默认头像图片（你可以替换成真实图片路径） */
.default-avatar {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>