const express = require('express')
const router = express.Router()
const jwt = require('jsonwebtoken')
const JWT_SECRET = 'campus-love-secret-key-2024'

let users = []

router.post('/register', (req, res) => {
  const { username, password, gender, birthDate } = req.body
  
  // 验证用户名是否存在
  if (users.find(u => u.username === username)) {
    return res.status(400).json({ message: '用户名已存在' })
  }
  
  // 验证年龄是否满18周岁
  if (!birthDate) {
    return res.status(400).json({ message: '请选择出生日期' })
  }
  
  const birth = new Date(birthDate)
  const today = new Date()
  let age = today.getFullYear() - birth.getFullYear()
  const monthDiff = today.getMonth() - birth.getMonth()
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
    age--
  }
  
  if (age < 18) {
    return res.status(400).json({ message: '年龄未满18周岁，无法注册' })
  }
  
  // 所有验证通过后创建用户
  const user = {
    id: Date.now().toString(),
    username,
    password,
    gender,
    birthDate,
    college: '',
    bio: '',
    hobbies: '',
    avatar: '',
    likes: [],
    createdAt: new Date()
  }
  
  users.push(user)
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
  
  res.json({ token, user: { ...user, password: undefined } })
})

router.post('/login', (req, res) => {
  const { username, password } = req.body
  
  const user = users.find(u => u.username === username && u.password === password)
  if (!user) {
    return res.status(401).json({ message: '用户名或密码错误' })
  }
  
  const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' })
  
  res.json({ token, user: { ...user, password: undefined } })
})

module.exports = router
module.exports.getUsers = () => users
