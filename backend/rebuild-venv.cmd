@echo off
setlocal

cd /d "%~dp0"

if exist ".\venv" rmdir /s /q ".\venv"

python -m venv venv
if errorlevel 1 exit /b 1

.\venv\Scripts\python.exe -m pip install -r requirements.txt
