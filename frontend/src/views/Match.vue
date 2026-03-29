<template>
  <div class="match-container">
    <el-card v-if="isLoggedIn">
      <h2>💕 心动匹配</h2>
      <div v-if="matchedUser" class="match-result">
        <el-avatar :size="120" :src="matchedUser.avatar || 'https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png'">
          {{ matchedUser.username?.charAt(0) }}
        </el-avatar>
        <h3>{{ matchedUser.username }}</h3>
        <p class="match-info">{{ matchedUser.gender }} | {{ matchedUser.birthDate }}</p>
        <p class="match-bio">{{ matchedUser.bio || '这个人很懒，什么都没写' }}</p>
        <div class="match-actions">
          <el-button type="success" size="large" @click="startChat(matchedUser.id)">💬 开始聊天</el-button>
          <el-button type="primary" size="large" @click="findMatch">🔄 换一个</el-button>
        </div>
      </div>
      <div v-else class="loading">
        <el-button type="primary" @click="findMatch" :loading="loading">开始匹配</el-button>
      </div>
    </el-card>
    <el-card v-else>
      <div class="login-tip">
        <el-empty description="请先登录" />
        <el-button type="primary" @click="navigateTo('/login')">去登录</el-button>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../utils/api'

const router = useRouter()
const matchedUser = ref(null)
const loading = ref(false)
const isLoggedIn = computed(() => !!localStorage.getItem('token'))

const findMatch = async () => {
  loading.value = true
  try {
    const res = await api.get('/match/random')
    matchedUser.value = res.data
    ElMessage.success('匹配成功！')
  } catch (error) {
    ElMessage.error('匹配失败，请重试')
  } finally {
    loading.value = false
  }
}

const startChat = (userId) => {
  router.push(`/chat/${userId}`)
}

const navigateTo = (path) => {
  router.push(path)
}
</script>

<style scoped>
.login-tip {
  text-align: center;
  padding: 50px 0;
}
</style>

<style scoped>
.match-container {
  max-width: 500px;
  margin: 20px auto;
  padding: 20px;
}
.match-result {
  text-align: center;
  padding: 30px 0;
}
.match-info {
  color: #666;
  font-size: 16px;
  margin: 15px 0;
}
.match-bio {
  color: #999;
  font-size: 14px;
  margin: 15px 0;
  min-height: 60px;
}
.match-actions {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 30px;
}
.loading {
  text-align: center;
  padding: 50px 0;
}
</style>
