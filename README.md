# 校园恋爱平台 Demo

一个基于 Vue3 + Vite + Element Plus（前端）和 Node.js + Express（后端）的校园恋爱社交平台演示项目。

## 功能特性

- 用户注册与登录
- 个人资料编辑（头像、昵称、性别、专业、年级、个人简介、兴趣爱好）
- 用户列表浏览与筛选（按性别、专业、年级）
- 心动匹配功能（随机推荐用户）
- 简易文字聊天功能

## 技术栈

### 前端
- Vue 3 - 渐进式 JavaScript 框架
- Vite - 下一代前端构建工具
- Vue Router - Vue.js 官方路由管理器
- Element Plus - Vue 3 组件库
- Axios - HTTP 客户端

### 后端
- Node.js - JavaScript 运行环境
- Express - Web 应用框架
- JWT - JSON Web Token 身份认证
- CORS - 跨域资源共享

## 项目结构

```
campus-love-platform/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── views/           # 页面组件
│   │   │   ├── Login.vue    # 登录页
│   │   │   ├── Register.vue # 注册页
│   │   │   ├── Home.vue     # 首页（用户列表）
│   │   │   ├── Profile.vue  # 个人资料
│   │   │   ├── Match.vue    # 心动匹配
│   │   │   └── Chat.vue     # 聊天页
│   │   ├── router/          # 路由配置
│   │   ├── utils/           # 工具函数
│   │   ├── App.vue          # 根组件
│   │   └── main.js          # 入口文件
│   ├── index.html           # HTML 模板
│   ├── vite.config.js       # Vite 配置
│   └── package.json         # 前端依赖
├── backend/                 # 后端项目
│   ├── routes/              # 路由模块
│   │   ├── auth.js          # 认证路由
│   │   ├── user.js          # 用户路由
│   │   ├── users.js         # 用户列表路由
│   │   ├── match.js         # 匹配路由
│   │   └── chat.js          # 聊天路由
│   ├── server.js            # 服务器入口
│   └── package.json         # 后端依赖
├── start.bat                # Windows 启动脚本
├── stop.bat                 # Windows 停止脚本
└── README.md                # 项目说明
```

## 快速开始

### 环境要求

- Node.js 16+ 
- npm 或 yarn

### 一键启动（Windows）

1. 双击运行 `start.bat` 文件
2. 等待依赖安装完成
3. 浏览器自动打开 http://localhost:3000

### 手动启动

#### 安装依赖

```bash
# 安装后端依赖
cd backend
npm install

# 安装前端依赖
cd ../frontend
npm install
```

#### 启动服务

**终端 1 - 启动后端：**
```bash
cd backend
npm start
```
后端服务运行在 http://localhost:5000

**终端 2 - 启动前端：**
```bash
cd frontend
npm run dev
```
前端服务运行在 http://localhost:3000

## 使用说明

### 1. 注册账号
- 访问 http://localhost:3000
- 点击"立即注册"
- 填写用户名、密码、昵称、性别、专业、年级等信息
- 提交后自动登录

### 2. 浏览用户
- 登录后进入首页，查看所有注册用户
- 使用筛选功能按性别、专业、年级查找用户
- 点击"心动"按钮表达喜欢
- 点击"聊天"按钮开始对话

### 3. 心动匹配
- 点击顶部导航"心动匹配"
- 系统随机推荐一位用户
- 可以开始聊天或换一个

### 4. 编辑资料
- 点击顶部导航"个人资料"
- 修改头像URL、昵称、性别、专业、年级
- 添加个人简介和兴趣爱好
- 点击"保存修改"

### 5. 聊天功能
- 在用户列表点击"聊天"按钮
- 或在心动匹配页面点击"开始聊天"
- 输入消息并发送
- 消息每2秒自动刷新

## 数据存储

- 前端：使用 localStorage 存储用户 token 和当前用户信息
- 后端：使用内存存储（服务器重启后数据清空）

## API 接口

### 认证接口
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录

### 用户接口
- `GET /api/user/profile` - 获取个人资料
- `PUT /api/user/profile` - 更新个人资料
- `GET /api/users` - 获取用户列表（支持筛选）
- `GET /api/users/:userId` - 获取指定用户信息

### 匹配接口
- `POST /api/match/like` - 心动操作
- `GET /api/match/random` - 随机匹配

### 聊天接口
- `GET /api/chat/messages` - 获取聊天消息
- `POST /api/chat/send` - 发送消息

## 停止服务

### Windows
双击运行 `stop.bat` 文件

### 手动停止
在终端按 `Ctrl + C` 停止服务

## 注意事项

1. 本项目为演示项目，数据存储在内存中，重启服务器后数据会丢失
2. 生产环境请使用真实数据库（如 MongoDB、MySQL）
3. 密码未加密，生产环境需要加密存储
4. JWT 密钥应使用环境变量配置

## 开发说明

### 前端开发
```bash
cd frontend
npm run dev    # 开发模式
npm run build  # 生产构建
npm run preview # 预览构建结果
```

### 后端开发
```bash
cd backend
npm start      # 启动服务
npm run dev    # 使用 nodemon 自动重启
```

## 许可证

MIT License

## 作者

Campus Love Platform Demo Team
