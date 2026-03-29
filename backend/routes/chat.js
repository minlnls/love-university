const express = require('express')
const router = express.Router()

let messages = []

router.get('/messages', (req, res) => {
  const { targetUserId } = req.query
  const userId = req.userId
  
  const chatMessages = messages.filter(m => 
    (m.fromUserId === userId && m.toUserId === targetUserId) ||
    (m.fromUserId === targetUserId && m.toUserId === userId)
  ).sort((a, b) => new Date(a.time) - new Date(b.time))
  
  res.json(chatMessages)
})

router.post('/send', (req, res) => {
  const { targetUserId, content } = req.body
  const userId = req.userId
  
  if (!targetUserId || !content) {
    return res.status(400).json({ message: '参数不完整' })
  }
  
  const message = {
    id: Date.now().toString(),
    fromUserId: userId,
    toUserId: targetUserId,
    content,
    time: new Date().toISOString()
  }
  
  messages.push(message)
  res.json(message)
})

module.exports = router
