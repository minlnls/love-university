const express = require('express')
const cors = require('cors')
const jwt = require('jsonwebtoken')

const app = express()
const PORT = 5000
const JWT_SECRET = 'campus-love-secret-key-2024'

app.use(cors())
app.use(express.json())

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`)
  next()
})

const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1]
  if (!token) {
    return res.status(401).json({ message: '未提供token' })
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    next()
  } catch (error) {
    return res.status(401).json({ message: 'token无效' })
  }
}

app.use('/api/auth', require('./routes/auth'))
app.use('/api/user', verifyToken, require('./routes/user'))
app.use('/api/users', require('./routes/users'))
app.use('/api/match', verifyToken, require('./routes/match'))
app.use('/api/chat', verifyToken, require('./routes/chat'))

app.listen(PORT, () => {
  console.log(`后端服务运行在 http://localhost:${PORT}`)
})

module.exports = { JWT_SECRET }
