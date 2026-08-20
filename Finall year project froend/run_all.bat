@echo off
echo Starting LLM Data Pipeline Agent and Unified Business Suite Frontend...

cd /d "%~dp0backend"
echo Starting Backend Agent on Port 8001...
start "Unified Business Suite Backend" cmd /c "venv\Scripts\activate & python -m uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload"

timeout /t 2 /nobreak >nul

cd /d "%~dp0"
echo Starting Frontend Application...
start "Unified Business Suite Frontend" cmd /c "npm run dev"

echo Both services have been started in separate windows.
pause
