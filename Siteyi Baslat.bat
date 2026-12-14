@echo off
chcp 65001 >nul
title Enstruman Rehberi - Sunucu
cd /d "%~dp0"

if not exist node_modules (
    echo Paketler kuruluyor, bu islem ilk seferde biraz surebilir...
    call npm install
)

echo.
echo Site baslatiliyor... Bu pencereyi KAPATIRSANIZ site de kapanir.
echo Site      : http://localhost:3000
echo Admin     : http://localhost:3000/admin
echo.

rem 4 saniye sonra tarayiciyi ac (sunucunun acilmasini bekler)
start "" cmd /c "timeout /t 4 >nul & start http://localhost:3000"

call npm run dev
pause
