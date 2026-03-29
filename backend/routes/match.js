const express = require('express')
const router = express.Router()
const { getUsers } = require('./auth')

router.post('/like', (req, res) => {
  const users = getUsers()
  const userIndex = users.findIndex(u => u.id === req.userId)
  const targetUserId = req.body.targetUserId
  
  if (userIndex === -1) {
    return res.status(404).json({ message: '用户不存在' })
  }
  
  if (!users[userIndex].likes.includes(targetUserId)) {
    users[userIndex].likes.push(targetUserId)
  }
  
  res.json({ message: '心动成功' })
})

router.get('/random', (req, res) => {
  const users = getUsers()
  const availableUsers = users.filter(u => u.id !== req.userId)
  
  if (availableUsers.length === 0) {
    return res.status(404).json({ message: '暂无匹配用户' })
  }
  
  const randomIndex = Math.floor(Math.random() * availableUsers.length)
  res.json({ ...availableUsers[randomIndex], password: undefined })
})

router.get('/likes', (req, res) => {
  const users = getUsers()
  const userIndex = users.findIndex(u => u.id === req.userId)
  
  if (userIndex === -1) {
    return res.status(404).json({ message: '用户不存在' })
  }
  
  const likedUserIds = users[userIndex].likes
  const likedUsers = users.filter(u => likedUserIds.includes(u.id))
  
  res.json(likedUsers.map(u => ({ ...u, password: undefined })))
})

module.exports = router
