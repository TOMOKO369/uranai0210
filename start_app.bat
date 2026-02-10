@echo off
echo Starting Backend...
start "Backend Server" cmd /k "cd backend && python -m uvicorn main:app --reload"

echo Starting Frontend...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================================
echo App is starting up!
echo Please open your browser to: http://localhost:5173
echo ========================================================
echo.
pause
