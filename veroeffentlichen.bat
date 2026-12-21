@echo off
chcp 65001 >nul
title Binieck Family veroeffentlichen
cd /d "%~dp0"
echo.
echo === Binieck Family veroeffentlichen ===
echo.
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js fehlt noch. Die Download-Seite wird geoeffnet.
  echo Bitte Node.js LTS installieren und danach diese Datei erneut starten.
  start https://nodejs.org/de/download
  pause
  exit /b
)
where firebase >nul 2>nul
if errorlevel 1 (
  echo Firebase-Werkzeug wird einmalig installiert ...
  call npm install -g firebase-tools
)
echo Anmeldung bei Firebase pruefen ...
call firebase login
echo.
echo App wird hochgeladen ...
call firebase deploy
echo.
echo Fertig! Deine App: https://einkaufsliste-b33f9.web.app
pause
