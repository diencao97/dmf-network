@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Khong tim thay Node.js.
  echo Hay cai Node.js tu https://nodejs.org/ roi bam lai file nay.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo Dang cai thu vien lan dau, vui long cho mot luc...
  call npm install
  if errorlevel 1 (
    echo Cai thu vien that bai. Hay kiem tra ket noi Internet va bam lai file.
    pause
    exit /b 1
  )
)

start "DMF Network Dev Server" cmd /k "cd /d "%~dp0" && npm run dev -- --host 127.0.0.1 --port 5174"
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:5174/"
exit /b 0
