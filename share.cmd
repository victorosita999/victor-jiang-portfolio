@echo off
cd /d "%~dp0"
set "PORT=3280"
where node.exe >nul 2>nul
if not errorlevel 1 (
 node.exe guestbook.cjs
) else (
 "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" guestbook.cjs
)
pause
