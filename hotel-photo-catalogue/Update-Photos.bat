@echo off
title Update Hotel Photo Catalogue
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\update-photos.ps1"
echo.
echo Done! Re-upload or redeploy the folder to publish your updated photos.
pause
