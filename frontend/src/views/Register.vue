<template>
  <div class="auth-container">
    <!-- 背景装饰 -->
    <div class="bg-decoration">
      <div class="floating-hearts">
        <span v-for="n in 15" :key="n" class="heart">💕</span>
      </div>
      <div class="sakura-bg">
        <span v-for="n in 20" :key="n" class="sakura-flower">🌸</span>
      </div>
    </div>

    <!-- 注册卡片 -->
    <div class="auth-card">
      <div class="card-header">
        <div class="logo-section">
          <span class="logo-icon">🌸</span>
          <h1 class="logo-text">樱之恋</h1>
        </div>
        <p class="welcome-text">开启你的浪漫之旅</p>
      </div>

      <div class="card-body">
        <el-form :model="form" :rules="rules" ref="formRef" class="auth-form">
          <el-form-item prop="username">
            <div class="input-wrapper">
              <span class="input-icon">👤</span>
              <el-input 
                v-model="form.username" 
                placeholder="请输入用户名" 
                class="auth-input"
                size="large"
              />
            </div>
          </el-form-item>
          
          <el-form-item prop="password">
            <div class="input-wrapper">
              <span class="input-icon">🔒</span>
              <el-input 
                v-model="form.password" 
                type="password" 
                placeholder="请输入密码" 
                class="auth-input"
                size="large"
                show-password
              />
            </div>
          </el-form-item>

          <el-form-item prop="gender">
            <div class="input-wrapper">
              <span class="input-icon">💝</span>
              <el-select 
                v-model="form.gender" 
                placeholder="请选择性别" 
                class="auth-select"
                size="large"
              >
                <el-option label="👦 男生" value="男" />
                <el-option label="👧 女生" value="女" />
              </el-select>
            </div>
          </el-form-item>

          <el-form-item prop="birthDate">
            <div class="input-wrapper">
              <span class="input-icon">🎂</span>
              <el-date-picker
                v-model="form.birthDate"
                type="date"
                placeholder="请选择出生日期"
                class="auth-date"
                size="large"
                value-format="YYYY-MM-DD"
                style="width: 100%"
              />
            </div>
          </el-form-item>

          <el-form-item>
            <button type="button" class="btn-submit" @click="handleRegister" :disabled="loading">
              <span v-if="loading" class="loading-spinner"></span>
              <span v-else>✨ 注册</span>
            </button>
          </el-form-item>
        </el-form>

        <div class="divider">
          <span class="divider-line"></span>
          <span class="divider-text">已有账号？</span>
          <span class="divider-line"></span>
        </div>

        <div class="auth-footer">
          <router-link to="/login" class="btn-link">
            <span>🌸 立即登录</span>
          </router-link>
        </div>
      </div>

      <!-- 装饰元素 -->
      <div class="card-decoration decoration-top">
        <span class="deco-icon">💕</span>
        <span class="deco-icon">🌸</span>
        <span class="deco-icon">💕</span>
      </div>
      <div class="card-decoration decoration-bottom">
        <span class="deco-icon">🌸</span>
        <span class="deco-icon">💕</span>
        <span class="deco-icon">🌸</span>
      </div>
    </div>

    <!-- 底部文案 -->
    <div class="footer-text">
      <p>在樱花盛开的季节，遇见心动的那个TA 💕</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../utils/api'

const router = useRouter()
const formRef = ref(null)
const loading = ref(false)
const form = ref({
  username: '',
  password: '',
  gender: '',
  birthDate: ''
})

const rules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
  gender: [{ required: true, message: '请选择性别', trigger: 'change' }],
  birthDate: [
    { required: true, message: '请选择出生日期', trigger: 'change' },
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback()
          return
        }
        const birthDate = new Date(value)
        const today = new Date()
        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          age--
        }
        if (age < 18) {
          callback(new Error('年龄未满18周岁，无法注册'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}

const handleRegister = async () => {
  try {
    await formRef.value.validate()
    loading.value = true
    
    const res = await api.post('/auth/register', form.value)
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('currentUser', JSON.stringify(res.data.user))
    
    ElMessage.success({
      message: '注册成功！欢迎加入樱之恋 🌸',
      duration: 2000
    })
    
    router.push('/')
  } catch (error) {
    ElMessage.error(error.response?.data?.message || '注册失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #FFE4E9 0%, #FFF0F3 50%, #FFE8EC 100%);
  position: relative;
  overflow: hidden;
  padding: 20px;
}

/* 背景装饰 */
.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
}

.floating-hearts .heart {
  position: absolute;
  font-size: 24px;
  opacity: 0.4;
  animation: float-up 8s ease-in-out infinite;
}

.floating-hearts .heart:nth-child(1) { left: 10%; animation-delay: 0s; }
.floating-hearts .heart:nth-child(2) { left: 20%; animation-delay: 1s; }
.floating-hearts .heart:nth-child(3) { left: 30%; animation-delay: 2s; }
.floating-hearts .heart:nth-child(4) { left: 40%; animation-delay: 3s; }
.floating-hearts .heart:nth-child(5) { left: 50%; animation-delay: 4s; }
.floating-hearts .heart:nth-child(6) { left: 60%; animation-delay: 5s; }
.floating-hearts .heart:nth-child(7) { left: 70%; animation-delay: 6s; }
.floating-hearts .heart:nth-child(8) { left: 80%; animation-delay: 7s; }
.floating-hearts .heart:nth-child(9) { left: 90%; animation-delay: 0.5s; }
.floating-hearts .heart:nth-child(10) { left: 15%; animation-delay: 1.5s; }
.floating-hearts .heart:nth-child(11) { left: 25%; animation-delay: 2.5s; }
.floating-hearts .heart:nth-child(12) { left: 35%; animation-delay: 3.5s; }
.floating-hearts .heart:nth-child(13) { left: 45%; animation-delay: 4.5s; }
.floating-hearts .heart:nth-child(14) { left: 55%; animation-delay: 5.5s; }
.floating-hearts .heart:nth-child(15) { left: 75%; animation-delay: 6.5s; }

@keyframes float-up {
  0%, 100% {
    transform: translateY(100vh) scale(0.5);
    opacity: 0;
  }
  10% {
    opacity: 0.4;
  }
  90% {
    opacity: 0.4;
  }
  100% {
    transform: translateY(-100px) scale(1);
    opacity: 0;
  }
}

.sakura-bg .sakura-flower {
  position: absolute;
  font-size: 20px;
  opacity: 0.3;
  animation: sakura-fall 12s linear infinite;
}

.sakura-bg .sakura-flower:nth-child(1) { left: 5%; animation-delay: 0s; }
.sakura-bg .sakura-flower:nth-child(2) { left: 15%; animation-delay: 1s; }
.sakura-bg .sakura-flower:nth-child(3) { left: 25%; animation-delay: 2s; }
.sakura-bg .sakura-flower:nth-child(4) { left: 35%; animation-delay: 3s; }
.sakura-bg .sakura-flower:nth-child(5) { left: 45%; animation-delay: 4s; }
.sakura-bg .sakura-flower:nth-child(6) { left: 55%; animation-delay: 5s; }
.sakura-bg .sakura-flower:nth-child(7) { left: 65%; animation-delay: 6s; }
.sakura-bg .sakura-flower:nth-child(8) { left: 75%; animation-delay: 7s; }
.sakura-bg .sakura-flower:nth-child(9) { left: 85%; animation-delay: 8s; }
.sakura-bg .sakura-flower:nth-child(10) { left: 95%; animation-delay: 9s; }
.sakura-bg .sakura-flower:nth-child(11) { left: 10%; animation-delay: 10s; }
.sakura-bg .sakura-flower:nth-child(12) { left: 30%; animation-delay: 11s; }
.sakura-bg .sakura-flower:nth-child(13) { left: 50%; animation-delay: 0.5s; }
.sakura-bg .sakura-flower:nth-child(14) { left: 70%; animation-delay: 1.5s; }
.sakura-bg .sakura-flower:nth-child(15) { left: 90%; animation-delay: 2.5s; }
.sakura-bg .sakura-flower:nth-child(16) { left: 20%; animation-delay: 3.5s; }
.sakura-bg .sakura-flower:nth-child(17) { left: 40%; animation-delay: 4.5s; }
.sakura-bg .sakura-flower:nth-child(18) { left: 60%; animation-delay: 5.5s; }
.sakura-bg .sakura-flower:nth-child(19) { left: 80%; animation-delay: 6.5s; }
.sakura-bg .sakura-flower:nth-child(20) { left: 3%; animation-delay: 7.5s; }

@keyframes sakura-fall {
  0% {
    transform: translateY(-50px) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.3;
  }
  90% {
    opacity: 0.3;
  }
  100% {
    transform: translateY(calc(100vh + 50px)) rotate(720deg);
    opacity: 0;
  }
}

/* 注册卡片 */
.auth-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 30px;
  padding: 50px 45px;
  width: 100%;
  max-width: 420px;
  box-shadow: 0 20px 60px rgba(255, 183, 197, 0.3);
  border: 2px solid rgba(255, 183, 197, 0.3);
  position: relative;
  z-index: 10;
}

.card-header {
  text-align: center;
  margin-bottom: 35px;
}

.logo-section {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  margin-bottom: 12px;
}

.logo-icon {
  font-size: 36px;
  animation: gentle-bounce 2s ease-in-out infinite;
}

@keyframes gentle-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

.logo-text {
  font-size: 28px;
  font-weight: 700;
  background: linear-gradient(135deg, #FF8FA3 0%, #FFB7C5 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-text {
  font-size: 15px;
  color: #8B7B7B;
  font-weight: 400;
}

/* 表单样式 */
.card-body {
  position: relative;
}

.auth-form {
  margin-bottom: 25px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.input-icon {
  position: absolute;
  left: 15px;
  font-size: 18px;
  z-index: 1;
}

:deep(.auth-input .el-input__wrapper),
:deep(.auth-select .el-input__wrapper),
:deep(.auth-date .el-input__wrapper) {
  padding-left: 45px !important;
  border-radius: 15px;
  height: 50px;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.15);
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

:deep(.auth-input .el-input__wrapper:hover,
.auth-input .el-input__wrapper.is-focus,
.auth-select .el-input__wrapper:hover,
.auth-select .el-input__wrapper.is-focus,
.auth-date .el-input__wrapper:hover,
.auth-date .el-input__wrapper.is-focus) {
  border-color: #FFB7C5;
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.25);
}

:deep(.auth-input .el-input__inner,
.auth-select .el-input__inner,
.auth-date .el-input__inner) {
  font-size: 15px;
}

.btn-submit {
  width: 100%;
  height: 52px;
  border: none;
  border-radius: 15px;
  background: linear-gradient(135deg, #FFB7C5 0%, #FF8FA3 100%);
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 183, 197, 0.5);
}

.btn-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 分隔线 */
.divider {
  display: flex;
  align-items: center;
  gap: 15px;
  margin: 25px 0;
}

.divider-line {
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, #FFB7C5, transparent);
}

.divider-text {
  font-size: 13px;
  color: #8B7B7B;
  white-space: nowrap;
}

/* 底部链接 */
.auth-footer {
  text-align: center;
}

.btn-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 12px 30px;
  border-radius: 25px;
  background: transparent;
  border: 2px solid #FFB7C5;
  color: #FF8FA3;
  text-decoration: none;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.3s ease;
}

.btn-link:hover {
  background: #FFB7C5;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.3);
}

/* 卡片装饰 */
.card-decoration {
  position: absolute;
  display: flex;
  gap: 10px;
  opacity: 0.6;
}

.decoration-top {
  top: 20px;
  right: 20px;
}

.decoration-bottom {
  bottom: 20px;
  left: 20px;
}

.deco-icon {
  font-size: 16px;
  animation: float 3s ease-in-out infinite;
}

.deco-icon:nth-child(2) { animation-delay: 0.5s; }
.deco-icon:nth-child(3) { animation-delay: 1s; }

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

/* 底部文案 */
.footer-text {
  margin-top: 30px;
  text-align: center;
  color: #8B7B7B;
  font-size: 14px;
  z-index: 10;
}

.footer-text p {
  display: flex;
  align-items: center;
  gap: 8px;
}

/* 响应式 */
@media (max-width: 480px) {
  .auth-card {
    padding: 40px 25px;
    margin: 10px;
  }
  
  .logo-text {
    font-size: 24px;
  }
  
  .welcome-text {
    font-size: 14px;
  }
}
</style>
