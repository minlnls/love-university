<template>
  <div class="home-container">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">
        <span class="title-icon">🌸</span>
        遇见你的那个TA
        <span class="title-icon">🌸</span>
      </h1>
      <p class="page-subtitle">在樱花盛开的季节，遇见心动的瞬间</p>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-section">
      <div class="filter-card">
        <div class="filter-title">
          <span class="filter-icon">🔍</span>
          寻找心仪的TA
        </div>
        <div class="filter-form">
          <div class="filter-item">
            <label>性别</label>
            <el-select v-model="filters.gender" placeholder="全部" clearable class="filter-select">
              <el-option label="男生" value="男">
                <span class="option-icon">👦</span> 男生
              </el-option>
              <el-option label="女生" value="女">
                <span class="option-icon">👧</span> 女生
              </el-option>
            </el-select>
          </div>
          <div class="filter-item">
            <label>学院</label>
            <el-input v-model="filters.college" placeholder="输入学院" clearable class="filter-input">
              <template #prefix>
                <span class="input-icon">🏫</span>
              </template>
            </el-input>
          </div>
          <div class="filter-item">
            <label>兴趣爱好</label>
            <el-input v-model="filters.hobby" placeholder="输入兴趣" clearable class="filter-input">
              <template #prefix>
                <span class="input-icon">💝</span>
              </template>
            </el-input>
          </div>
          <div class="filter-actions">
            <button class="btn-search" @click="fetchUsers">
              <span>搜索</span>
            </button>
            <button class="btn-reset" @click="resetFilters">
              <span>重置</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 用户列表 -->
    <div class="users-section">
      <div v-if="users.length === 0" class="empty-state">
        <div class="empty-icon">🌸</div>
        <p>还没有匹配的用户哦~</p>
        <p class="empty-hint">试着调整筛选条件，寻找你的那个TA</p>
      </div>
      <div v-else class="users-grid">
        <div v-for="user in users" :key="user.id" class="user-card" @click="viewProfile(user.id)">
          <div class="card-decoration">
            <div class="sakura-petal petal-1">🌸</div>
            <div class="sakura-petal petal-2">🌸</div>
            <div class="sakura-petal petal-3">🌸</div>
          </div>
          <div class="card-header">
            <div class="avatar-container">
              <img 
                :src="user.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + user.username" 
                :alt="user.username"
                class="user-avatar"
              />
              <div class="avatar-ring"></div>
            </div>
            <div class="user-tags">
              <span class="tag gender-tag" :class="user.gender === '男' ? 'male' : 'female'">
                {{ user.gender === '男' ? '👦' : '👧' }} {{ user.gender }}
              </span>
            </div>
          </div>
          <div class="card-body">
            <h3 class="user-name">{{ user.username }}</h3>
            <p class="user-college" v-if="user.college">
              <span class="icon">🏫</span> {{ user.college }}
            </p>
            <p class="user-bio">{{ user.bio || '期待与你相遇，一起书写属于我们的故事...' }}</p>
            <div class="user-hobbies" v-if="user.hobbies">
              <span v-for="(hobby, index) in user.hobbies.split(',').slice(0, 3)" :key="index" class="hobby-tag">
                {{ hobby.trim() }}
              </span>
            </div>
          </div>
          <div class="card-footer">
            <button class="btn-like" @click.stop="handleLike(user.id)">
              <span class="like-icon">💕</span>
              <span>心动</span>
            </button>
            <button class="btn-chat" @click.stop="startChat(user.id)">
              <span class="chat-icon">💌</span>
              <span>私信</span>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- 心动提示弹窗 -->
    <transition name="fade">
      <div v-if="showLikeModal" class="like-modal">
        <div class="modal-content">
          <div class="heart-animation">💕</div>
          <p class="modal-text">已添加到心动列表！</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../utils/api'

const router = useRouter()
const users = ref([])
const filters = ref({ gender: '', college: '', hobby: '' })
const showLikeModal = ref(false)

const fetchUsers = async () => {
  try {
    const res = await api.get('/users', { params: filters.value })
    users.value = res.data
  } catch (error) {
    console.log('获取用户列表失败:', error)
    users.value = []
  }
}

const resetFilters = () => {
  filters.value = { gender: '', college: '', hobby: '' }
  fetchUsers()
}

const handleLike = async (userId) => {
  try {
    await api.post('/match/like', { targetUserId: userId })
    showLikeModal.value = true
    setTimeout(() => {
      showLikeModal.value = false
    }, 1500)
  } catch (error) {
    ElMessage.error(error.response?.data?.message || '请先登录后再心动~')
  }
}

const startChat = (userId) => {
  const token = localStorage.getItem('token')
  if (!token) {
    ElMessage.info('请先登录后再聊天~')
    return
  }
  router.push(`/chat/${userId}`)
}

const viewProfile = (userId) => {
  router.push(`/profile?userId=${userId}`)
}

onMounted(() => {
  fetchUsers()
})
</script>

<style scoped>
.home-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 20px;
}

/* 页面标题 */
.page-header {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px 0;
}

.page-title {
  font-size: 32px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 15px;
}

.title-icon {
  font-size: 28px;
  animation: float 3s ease-in-out infinite;
}

.page-subtitle {
  font-size: 16px;
  color: var(--text-secondary);
  font-weight: 400;
}

/* 筛选栏 */
.filter-section {
  margin-bottom: 40px;
}

.filter-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  padding: 30px;
  box-shadow: var(--shadow-soft);
  border: 2px solid var(--light-pink);
}

.filter-title {
  font-size: 18px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.filter-icon {
  font-size: 20px;
}

.filter-form {
  display: flex;
  gap: 20px;
  align-items: flex-end;
  flex-wrap: wrap;
}

.filter-item {
  flex: 1;
  min-width: 180px;
}

.filter-item label {
  display: block;
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 8px;
  font-weight: 500;
}

.filter-select,
.filter-input {
  width: 100%;
}

.option-icon,
.input-icon {
  margin-right: 5px;
}

.filter-actions {
  display: flex;
  gap: 12px;
}

.btn-search,
.btn-reset {
  padding: 12px 28px;
  border-radius: 25px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.btn-search {
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  color: white;
  box-shadow: var(--shadow-soft);
}

.btn-search:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.btn-reset {
  background: var(--soft-white);
  color: var(--text-secondary);
  border: 2px solid var(--light-pink);
}

.btn-reset:hover {
  background: var(--light-pink);
  color: var(--dark-pink);
}

/* 用户列表 */
.users-section {
  min-height: 400px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 24px;
  backdrop-filter: blur(10px);
}

.empty-icon {
  font-size: 60px;
  margin-bottom: 20px;
  animation: float 3s ease-in-out infinite;
}

.empty-state p {
  font-size: 18px;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.empty-hint {
  font-size: 14px !important;
  color: var(--text-secondary);
  opacity: 0.7;
}

.users-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 30px;
}

/* 用户卡片 */
.user-card {
  background: rgba(255, 255, 255, 0.95);
  border-radius: 24px;
  padding: 25px;
  box-shadow: var(--shadow-soft);
  border: 2px solid transparent;
  transition: all 0.4s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.user-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
  border-color: var(--primary-pink);
}

.card-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 80px;
  background: linear-gradient(135deg, var(--light-pink) 0%, var(--soft-white) 100%);
  opacity: 0.5;
}

.sakura-petal {
  position: absolute;
  font-size: 16px;
  opacity: 0.6;
  animation: petal-float 4s ease-in-out infinite;
}

.petal-1 { top: 10px; right: 20px; animation-delay: 0s; }
.petal-2 { top: 30px; right: 50px; animation-delay: 1s; }
.petal-3 { top: 15px; right: 80px; animation-delay: 2s; }

@keyframes petal-float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-10px) rotate(15deg); }
}

.card-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  position: relative;
  z-index: 1;
}

.avatar-container {
  position: relative;
  width: 90px;
  height: 90px;
}

.user-avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid white;
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.3);
}

.avatar-ring {
  position: absolute;
  top: -5px;
  left: -5px;
  right: -5px;
  bottom: -5px;
  border: 3px solid var(--primary-pink);
  border-radius: 50%;
  border-top-color: transparent;
  border-bottom-color: transparent;
  animation: ring-rotate 8s linear infinite;
}

@keyframes ring-rotate {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.user-tags {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.tag {
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.gender-tag {
  background: var(--light-pink);
  color: var(--dark-pink);
}

.gender-tag.male {
  background: #E3F2FD;
  color: #1976D2;
}

.gender-tag.female {
  background: #FCE4EC;
  color: #C2185B;
}

.card-body {
  position: relative;
  z-index: 1;
}

.user-name {
  font-size: 20px;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.user-college {
  font-size: 14px;
  color: var(--text-secondary);
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 5px;
}

.user-college .icon {
  font-size: 14px;
}

.user-bio {
  font-size: 14px;
  color: var(--text-secondary);
  line-height: 1.6;
  margin-bottom: 15px;
  min-height: 45px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.user-hobbies {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.hobby-tag {
  padding: 6px 12px;
  background: linear-gradient(135deg, var(--light-pink) 0%, var(--soft-white) 100%);
  border-radius: 15px;
  font-size: 12px;
  color: var(--dark-pink);
  font-weight: 500;
  border: 1px solid var(--primary-pink);
}

.card-footer {
  display: flex;
  gap: 12px;
  position: relative;
  z-index: 1;
}

.btn-like,
.btn-chat {
  flex: 1;
  padding: 12px 20px;
  border-radius: 20px;
  border: none;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.btn-like {
  background: linear-gradient(135deg, #FF6B9D 0%, #FF8E8E 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(255, 107, 157, 0.3);
}

.btn-like:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(255, 107, 157, 0.4);
}

.like-icon {
  font-size: 16px;
  animation: heartbeat 1.5s ease-in-out infinite;
}

@keyframes heartbeat {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.2); }
}

.btn-chat {
  background: linear-gradient(135deg, #A8E6CF 0%, #88D8A3 100%);
  color: white;
  box-shadow: 0 4px 15px rgba(168, 230, 207, 0.3);
}

.btn-chat:hover {
  transform: scale(1.05);
  box-shadow: 0 6px 20px rgba(168, 230, 207, 0.4);
}

.chat-icon {
  font-size: 16px;
}

/* 心动弹窗 */
.like-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.3);
  z-index: 2000;
}

.modal-content {
  background: white;
  padding: 40px 60px;
  border-radius: 30px;
  text-align: center;
  box-shadow: 0 20px 60px rgba(255, 107, 157, 0.3);
  animation: modal-pop 0.3s ease;
}

@keyframes modal-pop {
  0% { transform: scale(0.8); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}

.heart-animation {
  font-size: 60px;
  margin-bottom: 15px;
  animation: heart-burst 0.6s ease;
}

@keyframes heart-burst {
  0% { transform: scale(0); }
  50% { transform: scale(1.3); }
  100% { transform: scale(1); }
}

.modal-text {
  font-size: 18px;
  color: var(--text-primary);
  font-weight: 600;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* 响应式 */
@media (max-width: 768px) {
  .page-title {
    font-size: 24px;
  }
  
  .filter-form {
    flex-direction: column;
  }
  
  .filter-item {
    width: 100%;
  }
  
  .filter-actions {
    width: 100%;
    justify-content: stretch;
  }
  
  .btn-search,
  .btn-reset {
    flex: 1;
  }
  
  .users-grid {
    grid-template-columns: 1fr;
  }
}
</style>
