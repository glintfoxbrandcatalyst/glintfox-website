@echo off
title GLINTFOX Website Server
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
start "" "http://localhost:4173/"
node.exe server.mjs
pause
