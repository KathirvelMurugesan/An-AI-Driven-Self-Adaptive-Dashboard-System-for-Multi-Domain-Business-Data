@echo off
echo Starting LLM Data Pipeline Agent and Unified Business Suite Frontend...

cd /d "d:\Finall year project froend\backend"
echo Starting Backend Agent on Port 8000...
start "Unified Business Suite Backend" cmd /c "venv\Scripts\activate & uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload"

timeout /t 2 /nobreak >nul

cd /d "d:\Finall year project froend"
echo Starting Frontend Application...
start "Unified Business Suite Frontend" cmd /c "npm run dev"

echo Both services have been started in separate windows.
pause
