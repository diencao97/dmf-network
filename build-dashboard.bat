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
    echo Cai thu vien that bai.
    pause
    exit /b 1
  )
)

call npm run build
if errorlevel 1 (
  echo Build that bai.
  pause
  exit /b 1
)

echo.
echo Build thanh cong. File website nam trong thu muc dist.
start "" "%~dp0dist\index.html"
pause
