@echo off
title PABW DB Mastery - Kursus Interaktif Database
set "PATH=%LOCALAPPDATA%\Programs\nodejs;%PATH%"
cd /d "%~dp0"
echo Menjalankan PABW DB Mastery...
echo Aplikasi akan terbuka di browser (http://localhost:5173)
start "" http://localhost:5173
npm run dev
pause
