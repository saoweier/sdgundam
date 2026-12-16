@echo off
cd /d "%~dp0"
chcp 65001 >nul
node serve.cjs
if errorlevel 1 pause
