@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 暖语手账 SoftSpeak...
start "" "http://localhost:5178"
npm run preview -- --port 5178
pause
