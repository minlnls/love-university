<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-content">
        <div class="logo">
          <span class="logo-icon">🌸</span>
          <span class="logo-text">樱之恋</span>
        </div>
        <nav class="nav-menu">
          <router-link to="/" class="nav-item" :class="{ active: route.path === '/' }">
            <span class="nav-icon">🏠</span>首页
          </router-link>
          <router-link to="/match" class="nav-item" :class="{ active: route.path === '/match' }" v-if="isLoggedIn">
            <span class="nav-icon">💕</span>心动匹配
          </router-link>
          <router-link to="/profile" class="nav-item" :class="{ active: route.path === '/profile' }" v-if="isLoggedIn">
            <span class="nav-icon">👤</span>个人资料
          </router-link>
        </nav>
        <div class="user-section">
          <template v-if="isLoggedIn">
            <div class="user-info">
              <el-avatar :size="32" :src="currentUser?.avatar" class="user-avatar">
                {{ currentUser?.username?.charAt(0) }}
              </el-avatar>
              <span class="username">{{ currentUser?.username }}</span>
            </div>
            <button class="btn-logout" @click="logout">
              <span>退出</span>
            </button>
          </template>
          <template v-else>
            <button class="btn-login" @click="navigateTo('/login')">登录</button>
            <button class="btn-register" @click="navigateTo('/register')">注册</button>
          </template>
        </div>
      </div>
    </el-header>
    <el-main class="app-main">
      <router-view />
    </el-main>
    <div class="sakura-decoration">
      <div class="sakura" v-for="n in 20" :key="n"></div>
    </div>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()
const currentUser = computed(() => JSON.parse(localStorage.getItem('currentUser') || 'null'))
const isLoggedIn = computed(() => !!localStorage.getItem('token'))

const navigateTo = (path) => {
  router.push(path)
}

const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('currentUser')
  router.push('/')
}
</script>

<style>
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@300;400;500;700&display=swap');

:root {
  --primary-pink: #FFB7C5;
  --light-pink: #FFE4E9;
  --dark-pink: #FF8FA3;
  --soft-white: #FFFCFD;
  --warm-white: #FFF9FA;
  --text-primary: #5A4A4A;
  --text-secondary: #8B7B7B;
  --accent-coral: #FF9AA2;
  --accent-peach: #FFB7B2;
  --shadow-soft: 0 4px 20px rgba(255, 183, 197, 0.2);
  --shadow-hover: 0 8px 30px rgba(255, 183, 197, 0.3);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif;
  background: linear-gradient(135deg, var(--warm-white) 0%, var(--light-pink) 100%);
  min-height: 100vh;
  color: var(--text-primary);
}

.app-container {
  min-height: 100vh;
  background: transparent;
}

.app-header {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 228, 233, 0.95) 100%);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-soft);
  height: 70px !important;
  padding: 0 !important;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.logo-icon {
  font-size: 28px;
  animation: float 3s ease-in-out infinite;
}

.logo-text {
  font-size: 24px;
  font-weight: 700;
  background: linear-gradient(135deg, var(--dark-pink) 0%, var(--accent-coral) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-menu {
  display: flex;
  gap: 10px;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 10px 20px;
  border-radius: 25px;
  text-decoration: none;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all 0.3s ease;
}

.nav-item:hover {
  background: var(--light-pink);
  color: var(--dark-pink);
}

.nav-item.active {
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  color: white;
  box-shadow: var(--shadow-soft);
}

.nav-icon {
  font-size: 16px;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 12px;
  background: var(--soft-white);
  border-radius: 20px;
  border: 2px solid var(--light-pink);
}

.user-avatar {
  border: 2px solid var(--primary-pink);
}

.username {
  font-weight: 500;
  color: var(--text-primary);
}

.btn-login, .btn-register, .btn-logout {
  padding: 10px 24px;
  border-radius: 25px;
  border: none;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 14px;
}

.btn-login {
  background: transparent;
  color: var(--dark-pink);
  border: 2px solid var(--primary-pink);
}

.btn-login:hover {
  background: var(--light-pink);
}

.btn-register, .btn-logout {
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  color: white;
  box-shadow: var(--shadow-soft);
}

.btn-register:hover, .btn-logout:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

.app-main {
  margin-top: 70px;
  padding: 30px 40px !important;
  background: transparent;
  min-height: calc(100vh - 70px);
}

/* 樱花飘落动画 */
.sakura-decoration {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
}

.sakura {
  position: absolute;
  width: 15px;
  height: 15px;
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--light-pink) 100%);
  border-radius: 50% 0 50% 50%;
  opacity: 0.6;
  animation: fall linear infinite;
}

.sakura:nth-child(1) { left: 10%; animation-duration: 8s; animation-delay: 0s; }
.sakura:nth-child(2) { left: 20%; animation-duration: 10s; animation-delay: 1s; }
.sakura:nth-child(3) { left: 30%; animation-duration: 9s; animation-delay: 2s; }
.sakura:nth-child(4) { left: 40%; animation-duration: 11s; animation-delay: 0.5s; }
.sakura:nth-child(5) { left: 50%; animation-duration: 8s; animation-delay: 1.5s; }
.sakura:nth-child(6) { left: 60%; animation-duration: 10s; animation-delay: 2.5s; }
.sakura:nth-child(7) { left: 70%; animation-duration: 9s; animation-delay: 0.8s; }
.sakura:nth-child(8) { left: 80%; animation-duration: 11s; animation-delay: 1.2s; }
.sakura:nth-child(9) { left: 90%; animation-duration: 8s; animation-delay: 2s; }
.sakura:nth-child(10) { left: 15%; animation-duration: 10s; animation-delay: 3s; }
.sakura:nth-child(11) { left: 25%; animation-duration: 9s; animation-delay: 0.3s; }
.sakura:nth-child(12) { left: 35%; animation-duration: 11s; animation-delay: 1.8s; }
.sakura:nth-child(13) { left: 45%; animation-duration: 8s; animation-delay: 2.3s; }
.sakura:nth-child(14) { left: 55%; animation-duration: 10s; animation-delay: 0.7s; }
.sakura:nth-child(15) { left: 65%; animation-duration: 9s; animation-delay: 1.4s; }
.sakura:nth-child(16) { left: 75%; animation-duration: 11s; animation-delay: 2.8s; }
.sakura:nth-child(17) { left: 85%; animation-duration: 8s; animation-delay: 0.2s; }
.sakura:nth-child(18) { left: 5%; animation-duration: 10s; animation-delay: 1.9s; }
.sakura:nth-child(19) { left: 95%; animation-duration: 9s; animation-delay: 3.2s; }
.sakura:nth-child(20) { left: 50%; animation-duration: 11s; animation-delay: 0.9s; }

@keyframes fall {
  0% {
    transform: translateY(-100px) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.6;
  }
  90% {
    opacity: 0.6;
  }
  100% {
    transform: translateY(calc(100vh + 100px)) rotate(720deg);
    opacity: 0;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* Element Plus 主题覆盖 */
:deep(.el-card) {
  border-radius: 20px;
  border: none;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  box-shadow: var(--shadow-soft);
}

:deep(.el-button--primary) {
  background: linear-gradient(135deg, var(--primary-pink) 0%, var(--dark-pink) 100%);
  border: none;
  border-radius: 25px;
  padding: 12px 30px;
  font-weight: 500;
  transition: all 0.3s ease;
}

:deep(.el-button--primary:hover) {
  transform: translateY(-2px);
  box-shadow: var(--shadow-hover);
}

:deep(.el-input__wrapper) {
  border-radius: 25px;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.15);
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper:hover, .el-input__wrapper.is-focus) {
  border-color: var(--primary-pink);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.25);
}

:deep(.el-select .el-input__wrapper) {
  border-radius: 25px;
}

@media (max-width: 768px) {
  .header-content {
    padding: 0 20px;
  }
  
  .logo-text {
    font-size: 18px;
  }
  
  .nav-item {
    padding: 8px 12px;
    font-size: 13px;
  }
  
  .nav-icon {
    display: none;
  }
  
  .app-main {
    padding: 20px !important;
  }
}
</style>
