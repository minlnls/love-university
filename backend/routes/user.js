const express = require('express')
const router = express.Router()
const { getUsers } = require('./auth')

router.get('/profile', (req, res) => {
  const users = getUsers()
  const user = users.find(u => u.id === req.userId)
  if (!user) {
    return res.status(404).json({ message: '用户不存在' })
  }
  res.json({ ...user, password: undefined })
})

router.put('/profile', (req, res) => {
  const users = getUsers()
  const userIndex = users.findIndex(u => u.id === req.userId)
  if (userIndex === -1) {
    return res.status(404).json({ message: '用户不存在' })
  }
  
  const { avatar, gender, birthDate, college, bio, hobbies } = req.body
  users[userIndex] = { ...users[userIndex], avatar, gender, birthDate, college, bio, hobbies }
  
  res.json({ ...users[userIndex], password: undefined })
})

module.exports = router
