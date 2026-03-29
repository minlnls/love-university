<template>
  <div class="chat-page">
    <template v-if="isLoggedIn">
      <!-- 聊天容器 -->
      <div class="chat-container">
        <!-- 聊天头部 -->
        <div class="chat-header">
          <button class="btn-back" @click="goBack">
            <span>←</span>
          </button>
          <div class="user-info">
            <div class="avatar-wrapper">
              <img 
                :src="chatUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + (chatUser?.username || 'user')" 
                class="user-avatar"
                alt="头像"
              />
              <div class="online-indicator"></div>
            </div>
            <div class="user-details">
              <h3 class="user-name">{{ chatUser?.username || '加载中...' }}</h3>
              <span class="user-status">
                <span class="status-dot"></span>
                在线
              </span>
            </div>
          </div>
          <div class="header-actions">
            <button class="btn-action">
              <span>📞</span>
            </button>
            <button class="btn-action">
              <span>📹</span>
            </button>
          </div>
        </div>

        <!-- 消息区域 -->
        <div class="chat-messages" ref="messagesContainer">
          <div v-if="messages.length === 0" class="empty-chat">
            <div class="empty-illustration">
              <span class="empty-icon">💌</span>
              <div class="empty-hearts">
                <span>💕</span>
                <span>🌸</span>
                <span>💕</span>
              </div>
            </div>
            <p class="empty-title">开始你们的对话吧</p>
            <p class="empty-subtitle">发送一条消息，开启美好的缘分</p>
          </div>

          <div v-else class="messages-list">
            <div 
              v-for="(msg, index) in messages" 
              :key="index" 
              :class="['message-wrapper', msg.isSelf ? 'self' : 'other']"
            >
              <!-- 时间分隔线 -->
              <div v-if="shouldShowTime(index)" class="time-divider">
                <span>{{ formatDate(msg.time) }}</span>
              </div>

              <div class="message-content">
                <div class="avatar-bubble" v-if="!msg.isSelf">
                  <img 
                    :src="chatUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + (chatUser?.username || 'user')" 
                    class="message-avatar"
                  />
                </div>

                <div class="message-bubble-wrapper">
                  <div :class="['message-bubble', msg.isSelf ? 'self-bubble' : 'other-bubble']">
                    <p class="message-text">{{ msg.content }}</p>
                    <div class="message-meta">
                      <span class="message-time">{{ formatTime(msg.time) }}</span>
                      <span v-if="msg.isSelf" class="read-status">
                        {{ msg.isRead ? '✓✓' : '✓' }}
                      </span>
                    </div>
                  </div>
                </div>

                <div class="avatar-bubble self-avatar" v-if="msg.isSelf">
                  <img 
                    :src="currentUser?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=' + (currentUser?.username || 'user')" 
                    class="message-avatar"
                  />
                </div>
              </div>
            </div>
          </div>

          <!-- 正在输入提示 -->
          <div v-if="isTyping" class="typing-indicator">
            <div class="typing-bubble">
              <span class="typing-text">对方正在输入</span>
              <span class="typing-dots">
                <span class="dot"></span>
                <span class="dot"></span>
                <span class="dot"></span>
              </span>
            </div>
          </div>
        </div>

        <!-- 输入区域 -->
        <div class="chat-input-area">
          <div class="input-toolbar">
            <button class="toolbar-btn">
              <span>😊</span>
            </button>
            <button class="toolbar-btn">
              <span>📷</span>
            </button>
            <button class="toolbar-btn">
              <span>🎁</span>
            </button>
          </div>
          <div class="input-wrapper">
            <div class="input-container">
              <textarea
                v-model="inputMessage"
                placeholder="输入你想说的话..."
                class="message-input"
                rows="1"
                @keydown.enter.prevent="sendMessage"
                @input="autoResize"
                ref="inputRef"
              ></textarea>
            </div>
            <button 
              class="btn-send" 
              @click="sendMessage"
              :disabled="!inputMessage.trim()"
              :class="{ 'can-send': inputMessage.trim() }"
            >
              <span class="send-icon">➤</span>
            </button>
          </div>
        </div>
      </div>

      <!-- 装饰元素 -->
      <div class="chat-decoration">
        <div class="floating-sakura" v-for="n in 10" :key="n">🌸</div>
      </div>
    </template>

    <!-- 未登录状态 -->
    <template v-else>
      <div class="login-prompt">
        <div class="prompt-card">
          <div class="prompt-icon">💌</div>
          <h2>请先登录</h2>
          <p>登录后可以开始聊天</p>
          <button class="btn-login" @click="navigateTo('/login')">
            <span>🌸 去登录</span>
          </button>
        </div>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '../utils/api'

const router = useRouter()
const route = useRoute()
const messagesContainer = ref(null)
const inputRef = ref(null)
const messages = ref([])
const inputMessage = ref('')
const chatUser = ref(null)
const currentUser = computed(() => JSON.parse(localStorage.getItem('currentUser') || 'null'))
const isLoggedIn = computed(() => !!localStorage.getItem('token'))
const isTyping = ref(false)
let messageInterval = null

const fetchChatUser = async () => {
  try {
    const res = await api.get(`/users/${route.params.userId}`)
    chatUser.value = res.data
  } catch (error) {
    ElMessage.error('获取用户信息失败')
  }
}

const fetchMessages = async () => {
  try {
    const res = await api.get('/chat/messages', { params: { targetUserId: route.params.userId } })
    const newMessages = res.data.map(msg => ({
      ...msg,
      isSelf: msg.fromUserId === currentUser.value?.id
    }))
    
    // 检查是否有新消息
    if (newMessages.length > messages.value.length) {
      messages.value = newMessages
      scrollToBottom()
    }
  } catch (error) {
    console.error('获取消息失败')
  }
}

const sendMessage = async () => {
  if (!inputMessage.value.trim()) return
  
  const content = inputMessage.value.trim()
  inputMessage.value = ''
  autoResize()
  
  try {
    await api.post('/chat/send', {
      targetUserId: route.params.userId,
      content
    })
    fetchMessages()
  } catch (error) {
    ElMessage.error('发送失败')
  }
}

const autoResize = () => {
  nextTick(() => {
    const textarea = inputRef.value
    if (textarea) {
      textarea.style.height = 'auto'
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px'
    }
  })
}

const scrollToBottom = async () => {
  await nextTick()
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

const shouldShowTime = (index) => {
  if (index === 0) return true
  const current = new Date(messages.value[index].time)
  const prev = new Date(messages.value[index - 1].time)
  return current - prev > 5 * 60 * 1000 // 5分钟以上显示时间
}

const formatTime = (time) => {
  const date = new Date(time)
  return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`
}

const formatDate = (time) => {
  const date = new Date(time)
  const now = new Date()
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
  const msgDate = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  
  if (msgDate.getTime() === today.getTime()) {
    return '今天 ' + formatTime(time)
  } else if (msgDate.getTime() === today.getTime() - 86400000) {
    return '昨天 ' + formatTime(time)
  } else {
    return `${date.getMonth() + 1}月${date.getDate()}日 ${formatTime(time)}`
  }
}

const goBack = () => {
  router.push('/')
}

const navigateTo = (path) => {
  router.push(path)
}

onMounted(async () => {
  if (isLoggedIn.value) {
    await fetchChatUser()
    await fetchMessages()
    messageInterval = setInterval(fetchMessages, 3000)
    scrollToBottom()
  }
})

onUnmounted(() => {
  if (messageInterval) {
    clearInterval(messageInterval)
  }
})
</script>

<style scoped>
.chat-page {
  height: calc(100vh - 70px);
  position: relative;
  overflow: hidden;
}

.chat-container {
  max-width: 900px;
  margin: 0 auto;
  height: 100%;
  display: flex;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  border-radius: 0;
  box-shadow: var(--shadow-soft);
  position: relative;
  z-index: 10;
}

/* 聊天头部 */
.chat-header {
  display: flex;
  align-items: center;
  padding: 15px 25px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(255, 228, 233, 0.9) 100%);
  border-bottom: 2px solid var(--light-pink);
  backdrop-filter: blur(10px);
}

.btn-back {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--soft-white);
  color: var(--text-secondary);
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 15px;
}

.btn-back:hover {
  background: var(--light-pink);
  color: var(--dark-pink);
  transform: translateX(-3px);
}

.user-info {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 12px;
}

.avatar-wrapper {
  position: relative;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  border: 3px solid white;
  box-shadow: 0 2px 10px rgba(255, 183, 197, 0.3);
}

.online-indicator {
  position: absolute;
  bottom: 2px;
  right: 2px;
  width: 12px;
  height: 12px;
  background: #4CAF50;
  border-radius: 50%;
  border: 2px solid white;
}

.user-details {
  display: flex;
  flex-direction: column;
  gap: 3px;
}

.user-name {
  font-size: 17px;
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.user-status {
  font-size: 12px;
  color: #4CAF50;
  display: flex;
  align-items: center;
  gap: 5px;
}

.status-dot {
  width: 6px;
  height: 6px;
  background: #4CAF50;
  border-radius: 50%;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.header-actions {
  display: flex;
  gap: 10px;
}

.btn-action {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: none;
  background: var(--soft-white);
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-action:hover {
  background: var(--light-pink);
  transform: scale(1.1);
}

/* 消息区域 */
.chat-messages {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
  background: linear-gradient(180deg, rgba(255, 252, 253, 0.5) 0%, rgba(255, 248, 250, 0.5) 100%);
}

.empty-chat {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.empty-illustration {
  position: relative;
  margin-bottom: 25px;
}

.empty-icon {
  font-size: 80px;
  animation: gentle-float 3s ease-in-out infinite;
}

.empty-hearts {
  position: absolute;
  top: -10px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 15px;
}

.empty-hearts span {
  font-size: 20px;
  opacity: 0.6;
  animation: float-up-down 2s ease-in-out infinite;
}

.empty-hearts span:nth-child(2) { animation-delay: 0.3s; }
.empty-hearts span:nth-child(3) { animation-delay: 0.6s; }

@keyframes gentle-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

@keyframes float-up-down {
  0%, 100% { transform: translateY(0); opacity: 0.6; }
  50% { transform: translateY(-15px); opacity: 1; }
}

.empty-title {
  font-size: 20px;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 8px;
}

.empty-subtitle {
  font-size: 14px;
  color: var(--text-secondary);
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: 5px;
}

.message-wrapper {
  display: flex;
  flex-direction: column;
}

.time-divider {
  text-align: center;
  margin: 20px 0;
}

.time-divider span {
  font-size: 12px;
  color: var(--text-secondary);
  background: rgba(255, 183, 197, 0.2);
  padding: 5px 15px;
  border-radius: 15px;
}

.message-content {
  display: flex;
  align-items: flex-end;
  gap: 10px;
  max-width: 80%;
}

.message-wrapper.self {
  align-items: flex-end;
}

.message-wrapper.self .message-content {
  flex-direction: row-reverse;
}

.message-wrapper.other {
  align-items: flex-start;
}

.avatar-bubble {
  flex-shrink: 0;
}

.message-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid white;
  box-shadow: 0 2px 8px rgba(255, 183, 197, 0.3);
}

.message-bubble-wrapper {
  max-width: calc(100% - 50px);
}

.message-bubble {
  padding: 12px 16px;
  border-radius: 20px;
  position: relative;
  word-wrap: break-word;
}

.self-bubble {
  background: linear-gradient(135deg, #FFB7C5 0%, #FF8FA3 100%);
  color: white;
  border-bottom-right-radius: 5px;
  box-shadow: 0 3px 10px rgba(255, 183, 197, 0.4);
}

.other-bubble {
  background: white;
  color: var(--text-primary);
  border-bottom-left-radius: 5px;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--light-pink);
}

.message-text {
  font-size: 15px;
  line-height: 1.5;
  margin: 0 0 5px 0;
}

.message-meta {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  opacity: 0.8;
}

.self-bubble .message-meta {
  justify-content: flex-end;
  color: rgba(255, 255, 255, 0.9);
}

.other-bubble .message-meta {
  color: var(--text-secondary);
}

.read-status {
  font-size: 10px;
  letter-spacing: -1px;
}

/* 正在输入 */
.typing-indicator {
  display: flex;
  justify-content: flex-start;
  margin-top: 10px;
}

.typing-bubble {
  background: white;
  padding: 12px 18px;
  border-radius: 20px;
  border-bottom-left-radius: 5px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border: 1px solid var(--light-pink);
  display: flex;
  align-items: center;
  gap: 8px;
}

.typing-text {
  font-size: 13px;
  color: var(--text-secondary);
}

.typing-dots {
  display: flex;
  gap: 4px;
}

.dot {
  width: 6px;
  height: 6px;
  background: var(--primary-pink);
  border-radius: 50%;
  animation: typing-bounce 1.4s ease-in-out infinite;
}

.dot:nth-child(2) { animation-delay: 0.2s; }
.dot:nth-child(3) { animation-delay: 0.4s; }

@keyframes typing-bounce {
  0%, 60%, 100% { transform: translateY(0); }
  30% { transform: translateY(-5px); }
}

/* 输入区域 */
.chat-input-area {
  padding: 15px 25px 25px;
  background: white;
  border-top: 2px solid var(--light-pink);
}

.input-toolbar {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
}

.toolbar-btn {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: var(--soft-white);
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.toolbar-btn:hover {
  background: var(--light-pink);
  transform: scale(1.1);
}

.input-wrapper {
  display: flex;
  gap: 12px;
  align-items: flex-end;
}

.input-container {
  flex: 1;
  background: var(--soft-white);
  border-radius: 25px;
  padding: 5px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.input-container:focus-within {
  border-color: var(--primary-pink);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.2);
}

.message-input {
  width: 100%;
  border: none;
  background: transparent;
  padding: 12px 18px;
  font-size: 15px;
  color: var(--text-primary);
  resize: none;
  outline: none;
  font-family: inherit;
  max-height: 120px;
  min-height: 24px;
}

.message-input::placeholder {
  color: var(--text-secondary);
  opacity: 0.6;
}

.btn-send {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  border: none;
  background: var(--light-pink);
  color: white;
  font-size: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.btn-send.can-send {
  background: linear-gradient(135deg, #FFB7C5 0%, #FF8FA3 100%);
  box-shadow: 0 4px 15px rgba(255, 183, 197, 0.4);
}

.btn-send.can-send:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 20px rgba(255, 183, 197, 0.5);
}

.btn-send:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.send-icon {
  margin-left: 3px;
}

/* 装饰元素 */
.chat-decoration {
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.floating-sakura {
  position: absolute;
  font-size: 20px;
  opacity: 0.2;
  animation: sakura-fall 15s linear infinite;
}

.floating-sakura:nth-child(1) { left: 10%; animation-delay: 0s; }
.floating-sakura:nth-child(2) { left: 25%; animation-delay: 2s; }
.floating-sakura:nth-child(3) { left: 40%; animation-delay: 4s; }
.floating-sakura:nth-child(4) { left: 55%; animation-delay: 6s; }
.floating-sakura:nth-child(5) { left: 70%; animation-delay: 8s; }
.floating-sakura:nth-child(6) { left: 85%; animation-delay: 10s; }
.floating-sakura:nth-child(7) { left: 15%; animation-delay: 12s; }
.floating-sakura:nth-child(8) { left: 30%; animation-delay: 1s; }
.floating-sakura:nth-child(9) { left: 60%; animation-delay: 3s; }
.floating-sakura:nth-child(10) { left: 80%; animation-delay: 5s; }

@keyframes sakura-fall {
  0% {
    transform: translateY(-50px) rotate(0deg);
    opacity: 0;
  }
  10% {
    opacity: 0.2;
  }
  90% {
    opacity: 0.2;
  }
  100% {
    transform: translateY(calc(100vh - 70px)) rotate(720deg);
    opacity: 0;
  }
}

/* 未登录提示 */
.login-prompt {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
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
  .chat-container {
    border-radius: 0;
    margin: 0;
  }
  
  .chat-header {
    padding: 12px 15px;
  }
  
  .chat-messages {
    padding: 15px;
  }
  
  .message-content {
    max-width: 90%;
  }
  
  .chat-input-area {
    padding: 12px 15px 20px;
  }
}
</style>
