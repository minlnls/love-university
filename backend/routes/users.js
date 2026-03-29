const express = require('express')
const router = express.Router()
const { getUsers } = require('./auth')

router.get('/', (req, res) => {
  const users = getUsers()
  const { gender, college, hobby } = req.query
  
  let filteredUsers = users
  if (req.userId) {
    filteredUsers = filteredUsers.filter(u => u.id !== req.userId)
  }
  
  if (gender) filteredUsers = filteredUsers.filter(u => u.gender === gender)
  if (college) filteredUsers = filteredUsers.filter(u => u.college?.includes(college))
  if (hobby) filteredUsers = filteredUsers.filter(u => u.hobbies?.includes(hobby))
  
  res.json(filteredUsers.map(u => ({ ...u, password: undefined })))
})

router.get('/:userId', (req, res) => {
  const users = getUsers()
  const user = users.find(u => u.id === req.params.userId)
  if (!user) {
    return res.status(404).json({ message: '用户不存在' })
  }
  res.json({ ...user, password: undefined })
})

module.exports = router
