<template>
  <div class="profile-container">
    <template v-if="isLoggedIn">
      <!-- 页面标题 -->
      <div class="page-header">
        <h1 class="page-title">
          <span class="title-icon">🌸</span>
          个人资料
          <span class="title-icon">🌸</span>
        </h1>
        <p class="page-subtitle">完善你的信息，让更多人了解你</p>
      </div>

      <!-- 资料卡片 -->
      <div class="profile-card">
        <div class="card-decoration">
          <span class="deco-sakura">🌸</span>
          <span class="deco-heart">💕</span>
          <span class="deco-sakura">🌸</span>
        </div>

        <div class="profile-header">
          <div class="avatar-section">
            <div class="avatar-wrapper">
              <img 
                :src="form.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + (currentUser?.username || 'user')" 
                class="profile-avatar"
                alt="头像"
              />
              <div class="avatar-ring"></div>
              <div class="avatar-badge">
                <span>✨</span>
              </div>
            </div>
            <p class="avatar-tip">点击更换头像</p>
          </div>
        </div>

        <el-form :model="form" :rules="rules" ref="formRef" class="profile-form">
          <div class="form-row">
            <el-form-item label="头像链接" class="form-item-full">
              <div class="input-with-icon">
                <span class="field-icon">📷</span>
                <el-input 
                  v-model="form.avatar" 
                  placeholder="输入头像图片URL"
                  class="styled-input"
                />
              </div>
            </el-form-item>
          </div>

          <div class="form-row">
            <el-form-item label="性别" prop="gender" class="form-item-half">
              <div class="input-with-icon">
                <span class="field-icon">💝</span>
                <el-select 
                  v-model="form.gender" 
                  class="styled-select"
                  placeholder="选择性别"
                >
                  <el-option label="👦 男生" value="男" />
                  <el-option label="👧 女生" value="女" />
                </el-select>
              </div>
            </el-form-item>

            <el-form-item label="出生日期" prop="birthDate" class="form-item-half">
              <div class="input-with-icon">
                <span class="field-icon">🎂</span>
                <el-date-picker
                  v-model="form.birthDate"
                  type="date"
                  placeholder="选择出生日期"
                  class="styled-date"
                  value-format="YYYY-MM-DD"
                  style="width: 100%"
                />
              </div>
            </el-form-item>
          </div>

          <div class="form-row">
            <el-form-item label="学院" class="form-item-full">
              <div class="input-with-icon">
                <span class="field-icon">🏫</span>
                <el-input 
                  v-model="form.college" 
                  placeholder="输入你的学院"
                  class="styled-input"
                />
              </div>
            </el-form-item>
          </div>

          <div class="form-row">
            <el-form-item label="个人简介" class="form-item-full">
              <div class="textarea-wrapper">
                <span class="field-icon textarea-icon">✍️</span>
                <el-input 
                  v-model="form.bio" 
                  type="textarea" 
                  :rows="4" 
                  placeholder="介绍一下自己，让更多人了解你..."
                  class="styled-textarea"
                  maxlength="200"
                  show-word-limit
                />
              </div>
            </el-form-item>
          </div>

          <div class="form-row">
            <el-form-item label="兴趣爱好" class="form-item-full">
              <div class="textarea-wrapper">
                <span class="field-icon textarea-icon">🎨</span>
                <el-input 
                  v-model="form.hobbies" 
                  type="textarea" 
                  :rows="2" 
                  placeholder="你的兴趣爱好是什么？用逗号分隔..."
                  class="styled-textarea"
                  maxlength="100"
                  show-word-limit
                />
              </div>
            </el-form-item>
          </div>

          <div class="form-actions">
            <button type="button" class="btn-save" @click="handleUpdate" :disabled="saving">
              <span v-if="saving" class="loading-spinner"></span>
              <span v-else>💾 保存资料</span>
            </button>
            <button type="button" class="btn-back" @click="goBack">
              <span>↩️ 返回首页</span>
            </button>
          </div>
        </el-form>
      </div>

      <!-- 提示卡片 -->
      <div class="tips-card">
        <div class="tips-header">
          <span class="tips-icon">💡</span>
          <span class="tips-title">完善资料小贴士</span>
        </div>
        <ul class="tips-list">
          <li>
            <span class="tip-bullet">🌸</span>
            <span>上传一张清晰的头像，让更多人记住你</span>
          </li>
          <li>
            <span class="tip-bullet">💕</span>
            <span>写一段有趣的个人简介，展示你的个性</span>
          </li>
          <li>
            <span class="tip-bullet">✨</span>
            <span>填写兴趣爱好，找到志同道合的朋友</span>
          </li>
        </ul>
      </div>
    </template>

    <!-- 未登录状态 -->
    <template v-else>
      <div class="login-prompt">
        <div class="prompt-card">
          <div class="prompt-icon">🌸</div>
          <h2>请先登录</h2>
          <p>登录后可以查看和编辑个人资料</p>
          <button class="btn-login" @click="navigateTo('/login')">
            <span>🌸 去登录</span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../utils/api'

const router = useRouter()
const formRef = ref(null)
const saving = ref(false)
const currentUser = computed(() => JSON.parse(localStorage.getItem('currentUser') || 'null'))
const isLoggedIn = computed(() => !!localStorage.getItem('token'))

const form = ref({
  avatar: '',
  gender: '',
  birthDate: '',
  college: '',
  bio: '',
  hobbies: ''
})

const rules = {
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
          callback(new Error('年龄未满18周岁'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}

const fetchProfile = async () => {
  try {
    const res = await api.get('/user/profile')
    form.value = res.data
  } catch (error) {
    ElMessage.error('获取个人资料失败')
  }
}

const handleUpdate = async () => {
  try {
    await formRef.value.validate()
    saving.value = true
    
    await api.put('/user/profile', form.value)
    localStorage.setItem('currentUser', JSON.stringify({ 
      ...currentUser.value, 
      ...form.value 
    }))
    
    ElMessage.success({
      message: '资料保存成功！🌸',
      duration: 2000
    })
  } catch (error) {
    ElMessage.error('保存失败，请重试')
  } finally {
    saving.value = false
  }
}

const goBack = () => {
  router.push('/')
}

const navigateTo = (path) => {
  router.push(path)
}

onMounted(() => {
  if (isLoggedIn.value) {
    fetchProfile()
  }
})
</script>

<style scoped>
.profile-container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

/* 页面标题 */
.page-header {
  text-align: center;
  margin-bottom: 35px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

.title-icon {
  font-size: 24px;
  animation: float 3s ease-in-out infinite;
}

.page-subtitle {
  font-size: 15px;
  color: var(--text-secondary);
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}

/* 资料卡片 */
.profile-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 30px;
  padding: 40px;
  box-shadow: var(--shadow-soft);
  border: 2px solid var(--light-pink);
  position: relative;
  overflow: hidden;
  margin-bottom: 30px;
}

.card-decoration {
  position: absolute;
  top: 20px;
  right: 20px;
  display: flex;
  gap: 8px;
  opacity: 0.5;
}

.deco-sakura,
.deco-heart {
  font-size: 18px;
  animation: gentle-float 3s ease-in-out infinite;
}

.deco-heart {
  animation-delay: 0.5s;
}

@keyframes gentle-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-5px) rotate(5deg); }
}

/* 头像区域 */
.profile-header {
  display: flex;
  justify-content: center;
  margin-bottom: 35px;
}

.avatar-section {
  text-align: center;
}

.avatar-wrapper {
  position: relative;
  width: 120px;
  height: 120px;
  margin: 0 auto 12px;
}

.profile-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 4px 20px rgba(255, 183, 197, 0.4);
}

.avatar-ring {
  position: absolute;
  top: -8px;
  left: -8px;
  right: -8px;
  bottom: -8px;
  border: 3px solid var(--primary-pink);
  border-radius: 50%;
  border-top-color: transparent;
  border-bottom-color: transparent;
  animation: ring-rotate 10s linear infinite;
}

@keyframes ring-rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.avatar-badge {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 36px;
  height: 36px;
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 3px solid white;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.4);
}

.avatar-badge span {
  font-size: 16px;
}

.avatar-tip {
  font-size: 13px;
  color: var(--text-secondary);
}

/* 表单样式 */
.profile-form {
  margin-top: 20px;
}

.form-row {
  display: flex;
  gap: 20px;
  margin-bottom: 5px;
}

.form-item-full {
  flex: 1;
  width: 100%;
}

.form-item-half {
  flex: 1;
  min-width: 0;
}

:deep(.el-form-item__label) {
  font-weight: 500;
  color: var(--text-primary);
  padding-bottom: 8px;
}

.input-with-icon {
  position: relative;
  display: flex;
  align-items: center;
}

.field-icon {
  position: absolute;
  left: 15px;
  font-size: 18px;
  z-index: 1;
}

.textarea-wrapper {
  position: relative;
}

.textarea-icon {
  top: 12px;
}

:deep(.styled-input .el-input__wrapper,
.styled-select .el-input__wrapper,
.styled-date .el-input__wrapper) {
  padding-left: 45px !important;
  border-radius: 15px;
  height: 50px;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.15);
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

:deep(.styled-input .el-input__wrapper:hover,
.styled-input .el-input__wrapper.is-focus,
.styled-select .el-input__wrapper:hover,
.styled-select .el-input__wrapper.is-focus,
.styled-date .el-input__wrapper:hover,
.styled-date .el-input__wrapper.is-focus) {
  border-color: var(--primary-pink);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.25);
}

:deep(.styled-textarea .el-textarea__inner) {
  padding-left: 45px;
  padding-top: 12px;
  border-radius: 15px;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.15);
  border: 2px solid transparent;
  transition: all 0.3s ease;
  resize: none;
}

:deep(.styled-textarea .el-textarea__inner:hover,
.styled-textarea .el-textarea__inner:focus) {
  border-color: var(--primary-pink);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.25);
}

:deep(.styled-textarea .el-input__count) {
  right: 12px;
  bottom: 8px;
  background: transparent;
  color: var(--text-secondary);
}

/* 按钮 */
.form-actions {
  display: flex;
  gap: 15px;
  margin-top: 30px;
  justify-content: center;
}

.btn-save,
.btn-back {
  padding: 14px 40px;
  border-radius: 25px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 15px;
  display: flex;
  align-items: center;
  gap: 8px;
}

.btn-save {
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.4);
}

.btn-save:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 183, 197, 0.5);
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-back {
  background: var(--soft-white);
  color: var(--text-secondary);
  border: 2px solid var(--light-pink);
}

.btn-back:hover {
  background: var(--light-pink);
  color: var(--dark-pink);
  transform: translateY(-2px);
}

.loading-spinner {
  width: 18px;
  height: 18px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* 提示卡片 */
.tips-card {
  background: linear-gradient(135deg, rgba(255, 228, 233, 0.8) 0%, rgba(255, 252, 253, 0.8) 100%);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  padding: 25px 30px;
  border: 2px solid var(--light-pink);
}

.tips-header {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 15px;
}

.tips-icon {
  font-size: 22px;
}

.tips-title {
  font-size: 16px;
  font-weight: 600;
  color: var(--text-primary);
}

.tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  color: var(--text-secondary);
  font-size: 14px;
  border-bottom: 1px dashed rgba(255, 183, 197, 0.3);
}

.tips-list li:last-child {
  border-bottom: none;
}

.tip-bullet {
  font-size: 16px;
}

/* 未登录提示 */
.login-prompt {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 500px;
}

.prompt-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 30px;
  padding: 60px 50px;
  text-align: center;
  box-shadow: var(--shadow-soft);
  border: 2px solid var(--light-pink);
}

.prompt-icon {
  font-size: 60px;
  margin-bottom: 20px;
  animation: gentle-bounce 2s ease-in-out infinite;
}

@keyframes gentle-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.prompt-card h2 {
  font-size: 24px;
  color: var(--text-primary);
  margin-bottom: 10px;
}

.prompt-card p {
  color: var(--text-secondary);
  margin-bottom: 25px;
}

.btn-login {
  padding: 14px 40px;
  border-radius: 25px;
  border: none;
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  color: white;
  font-weight: 600;
  font-size: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.4);
}

.btn-login:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 183, 197, 0.5);
}

/* 响应式 */
@media (max-width: 768px) {
  .profile-card {
    padding: 30px 20px;
  }
  
  .form-row {
    flex-direction: column;
    gap: 0;
  }
  
  .form-actions {
    flex-direction: column;
  }
  
  .btn-save,
  .btn-back {
    width: 100%;
    justify-content: center;
  }
}
</style>
