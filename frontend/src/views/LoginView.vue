<template>
  <div class="login-container">
    <!-- 左侧品牌介绍 -->
    <div class="left-panel">
      <div class="logo">
        <img src="" alt="Logo" />
      </div>
      <h1>VoxRoleAI</h1>
      <p>你的助手</p>
      <p class="desc">xxxxxxxxxxxxx<br />小xxxxxxxxx</p>
      <ul class="features">
        <li>xxxxx</li>
        <li>xxxxxxx</li>
        <li>xxxxxxx</li>
      </ul>
    </div>

    <!-- 右侧表单区域 -->
    <div class="right-panel">
      <div class="header">
        <h2>欢迎加入我们</h2>
        <p>注册账户，开通更多AI创作功能</p>
      </div>

      <div class="tabs">
        <button
            :class="{ active: currentTab === 'login' }"
            @click="currentTab = 'login'"
        >
          登录账户
        </button>
        <button
            :class="{ active: currentTab === 'register' }"
            @click="currentTab = 'register'"
        >
          创建账户
        </button>
      </div>

      <LoginForm
          v-if="currentTab === 'register'"
          :type="'register'"
          @submit="handleRegister"
      />

      <LoginForm
          v-else
          :type="'login'"
          @submit="handleLogin"
      />

      <div class="footer">
        <p class="terms">
          注册即表示您同意我们的 <a href="#">服务条款</a> 和 <a href="#">隐私政策</a>
        </p>
        <p class="note">
          免费用户每日可使用10次 • 升级获取更多功能
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import LoginForm from '@/components/LoginForm.vue'

const currentTab = ref('register')

const handleLogin = (data) => {
  console.log('登录:', data)
  // 调用登录接口
}

const handleRegister = (data) => {
  console.log('注册:', data)
  // 调用注册接口
}
</script>

<style scoped>
.login-container {
  display: flex;
  height: 100vh;
  background: linear-gradient(135deg, #fdbc00, #3dbbfd);
  color: white;
}

.left-panel {
  flex: 1;
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  background: linear-gradient(135deg, #3dbbfd, #3dbbfd);
  position: relative;
  overflow: hidden;
}

.left-panel::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('https://via.placeholder.com/150');
  opacity: 0.1;
  background-size: cover;
}

.logo {
  margin-bottom: 1.5rem;
}

.logo img {
  width: 60px;
  height: 60px;
}

.left-panel h1 {
  font-size: 2.5rem;
  margin-bottom: 0.5rem;
}

.left-panel p {
  margin-bottom: 1rem;
  font-size: 1.1rem;
}

.desc {
  font-size: 1rem;
  line-height: 1.5;
  margin-bottom: 2rem;
}

.features {
  list-style: none;
  padding: 0;
  margin: 0;
}

.features li {
  background: rgba(255, 255, 255, 0.1);
  padding: 0.5rem 1rem;
  margin: 0.5rem 0;
  border-radius: 6px;
  font-size: 0.9rem;
}

.right-panel {
  flex: 1;
  background: white;
  padding: 3rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  box-shadow: -10px 0 30px rgba(0, 0, 0, 0.1);
}

.header h2 {
  text-align: center;
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.header p {
  text-align: center;
  color: #666;
}

.tabs {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  justify-content: center;
}

.tabs button {
  padding: 0.5rem 1.5rem;
  border: 1px solid #e0e0e0;
  background: #f9f9f9;
  cursor: pointer;
  border-radius: 6px;
  transition: all 0.3s;
}

.tabs button.active {
  background: #fdbc00;
  color: white;
  border-color: #fdbc00;
}

.footer {
  margin-top: 2rem;
  text-align: center;
  font-size: 0.8rem;
  color: #999;
}

.terms a {
  color: #fdbc00;
  text-decoration: underline;
}

.note {
  margin-top: 1rem;
}
</style>