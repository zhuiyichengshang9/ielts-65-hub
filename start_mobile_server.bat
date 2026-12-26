@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo 正在启动 IELTS 6.5 手机端局域网与自动同步服务...
python server.py
pause
