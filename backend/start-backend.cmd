@echo off
setlocal

cd /d "%~dp0"

if not exist ".\venv\Scripts\uvicorn.exe" (
  echo Missing backend dependencies in venv.
  echo Run: .\venv\Scripts\python.exe -m pip install -r requirements.txt
  exit /b 1
)

if not exist ".\.env" (
  echo Missing backend .env file.
  exit /b 1
)

.\venv\Scripts\uvicorn.exe app.main:app --reload
