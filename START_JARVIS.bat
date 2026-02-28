@echo off
REM =========================================
REM J.A.R.V.I.S. Startup Script for Windows
REM =========================================

echo.
echo =======================================
echo  🤖 J.A.R.V.I.S. SYSTEM INITIALIZING
echo =======================================
echo.

REM Check if Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ ERROR: Node.js not found!
    echo Please install Node.js from https://nodejs.org/
    echo.
    pause
    exit /b 1
)

echo ✅ Node.js detected
echo.

REM Check if backend .env exists
if not exist "backend\.env" (
    echo ⚠️  WARNING: .env file not found in backend folder
    echo.
    echo Please follow these steps:
    echo 1. Copy backend\.env.example to backend\.env
    echo 2. Edit backend\.env with your API keys:
    echo    - OPENAI_API_KEY (from https://platform.openai.com/account/api-keys)
    echo    - ELEVENLABS_API_KEY (from https://elevenlabs.io/)
    echo.
    pause
    exit /b 1
)

echo ✅ .env file detected
echo.

REM Install backend dependencies
echo 📦 Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo ❌ ERROR: npm install failed
    pause
    exit /b 1
)
cd ..

echo ✅ Dependencies installed
echo.

REM Start backend in new window
echo 🚀 Starting J.A.R.V.I.S. Backend...
start cmd /k "cd backend && npm start"

REM Wait for backend to start
echo ⏳ Waiting for backend to initialize...
timeout /t 3 /nobreak

echo.
echo ✅ Backend started on http://localhost:5000
echo.
echo 🌐 Starting frontend on http://localhost:3000
echo    Press Ctrl+C in the terminal above to stop the server
echo.
echo 📖 Open browser at: http://localhost:3000
echo.
pause

REM Start frontend in new window
cd frontend
start "J.A.R.V.I.S. Frontend" cmd /k "python -m http.server 3000 || npx http-server -p 3000"

echo.
echo ✅ All systems online!
echo.
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend API: http://localhost:5000/api/health
echo.
echo Press any key to close this window...
pause
