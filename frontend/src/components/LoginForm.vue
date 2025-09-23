<template>
  <el-form :model="form" :rules="rules" ref="formRef">
    <el-form-item label="用户名" prop="name">
      <el-input
          v-model="form.name"
          placeholder="请输入用户名"
          prefix-icon="User"
      />
    </el-form-item>

    <el-form-item v-if="type === 'register'"  label="邮箱地址" prop="email">
      <el-input
          v-model="form.email"
          placeholder="请输入邮箱"
          prefix-icon="Message"
      />
    </el-form-item>

    <el-form-item label="密码" prop="password">
      <el-input
          v-model="form.password"
          type="password"
          placeholder="请输入密码"
          prefix-icon="Lock"
          show-password
      />
    </el-form-item>

    <el-form-item v-if="type === 'register'" label="确认密码" prop="confirmPassword">
      <el-input
          v-model="form.confirmPassword"
          type="password"
          placeholder="请再次输入密码"
          prefix-icon="Lock"
          show-password
      />
    </el-form-item>

    <el-form-item>
      <el-button
          type="primary"
          style="width: 100%; background:#fdbc00; border: none;"
          @click="onSubmit"
      >
        {{ type === 'register' ? '创建账户' : '登录账户' }}
      </el-button>
    </el-form-item>
  </el-form>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  type: {
    type: String,
    default: 'login'
  }
})

const emit = defineEmits(['submit'])

const formRef = ref(null)

const form = reactive({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确邮箱格式', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== form.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
}

const onSubmit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      emit('submit', form)
    } else {
      ElMessage.error('请填写完整信息')
    }
  })
}
</script>