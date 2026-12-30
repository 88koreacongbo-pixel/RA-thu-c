@echo off
setlocal
set "PATH=C:\Program Files\nodejs;%PATH%"
cd /d "%~dp0"
echo Dang khoi dong So Tay RA Duoc tai http://localhost:3000 ...
start "" http://localhost:3000
call npm.cmd run dev
pause
