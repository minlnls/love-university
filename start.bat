@echo off
chcp 65001 >nul
echo ========================================
echo    校园恋爱平台 - 一键启动
echo ========================================
echo.

set NODE_PATH=C:\Program Files\nodejs
set NPM_CMD=%NODE_PATH%\npm.cmd

echo [1/3] 检查并安装后端依赖...
cd /d "%~dp0backend"
if not exist "node_modules" (
    echo 正在安装后端依赖...
    call %NPM_CMD% install
) else (
    echo 后端依赖已安装
)
echo.

echo [2/3] 检查并安装前端依赖...
cd /d "%~dp0frontend"
if not exist "node_modules" (
    echo 正在安装前端依赖...
    call %NPM_CMD% install
) else (
    echo 前端依赖已安装
)
echo.

echo [3/3] 启动服务...
echo 正在启动后端服务 (端口 5000)...
start "后端服务" cmd /k "cd /d %~dp0backend && %NPM_CMD% start"

timeout /t 3 /nobreak >nul

echo 正在启动前端服务 (端口 3000)...
start "前端服务" cmd /k "cd /d %~dp0frontend && %NPM_CMD% run dev"

echo.
echo ========================================
echo    启动完成！
echo ========================================
echo 前端地址: http://localhost:3000
echo 后端地址: http://localhost:5000
echo.
echo 按任意键关闭此窗口（服务将继续运行）
pause >nul
