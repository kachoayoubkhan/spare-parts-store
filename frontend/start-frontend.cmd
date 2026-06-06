@echo off
setlocal

cd /d "%~dp0"

if not exist ".\node_modules" (
  echo Missing frontend dependencies.
  echo Run: npm.cmd install
  exit /b 1
)

npm.cmd run dev
