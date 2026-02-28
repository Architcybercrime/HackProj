# ========================================
# J.A.R.V.I.S. Startup Script for PowerShell
# ========================================

Write-Host ""
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host " 🤖 J.A.R.V.I.S. SYSTEM INITIALIZING" -ForegroundColor Cyan
Write-Host "=======================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
try {
    $nodeVersion = node -v
    Write-Host "✅ Node.js detected: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: Node.js not found!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
}

Write-Host ""

# Check .env file
if (-not (Test-Path "backend\.env")) {
    Write-Host "⚠️  WARNING: .env file not found in backend folder" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please follow these steps:" -ForegroundColor Yellow
    Write-Host "1. Copy backend\.env.example to backend\.env" -ForegroundColor Yellow
    Write-Host "2. Edit backend\.env with your API keys:" -ForegroundColor Yellow
    Write-Host "   - OPENAI_API_KEY (from https://platform.openai.com/account/api-keys)" -ForegroundColor Yellow
    Write-Host "   - ELEVENLABS_API_KEY (from https://elevenlabs.io/)" -ForegroundColor Yellow
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit
} else {
    Write-Host "✅ .env file detected" -ForegroundColor Green
}

Write-Host ""

# Install backend dependencies
Write-Host "📦 Installing backend dependencies..." -ForegroundColor Cyan
Push-Location backend
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ ERROR: npm install failed" -ForegroundColor Red
    Pop-Location
    Read-Host "Press Enter to exit"
    exit
}
Pop-Location

Write-Host "✅ Dependencies installed" -ForegroundColor Green
Write-Host ""

# Start backend
Write-Host "🚀 Starting J.A.R.V.I.S. Backend..." -ForegroundColor Cyan
Write-Host ""

# Open new PowerShell window for backend
$backendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$pwd\backend'; npm start" -PassThru

Write-Host "⏳ Waiting for backend to initialize..." -ForegroundColor Yellow
Start-Sleep -Seconds 3

Write-Host "✅ Backend started on http://localhost:5000" -ForegroundColor Green
Write-Host ""
Write-Host "🌐 Starting frontend on http://localhost:3000" -ForegroundColor Cyan
Write-Host ""

# Start frontend
Push-Location frontend
$frontendProcess = Start-Process powershell -ArgumentList "-NoExit", "-Command", "python -m http.server 3000" -PassThru
Pop-Location

Write-Host "✅ Frontend server started" -ForegroundColor Green
Write-Host ""
Write-Host "================================================" -ForegroundColor Green
Write-Host "✅ All systems online!" -ForegroundColor Green
Write-Host "================================================" -ForegroundColor Green
Write-Host ""
Write-Host "📍 Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "📍 Backend API: http://localhost:5000/api/health" -ForegroundColor Cyan
Write-Host ""
Write-Host "📖 Open your browser and navigate to:" -ForegroundColor Yellow
Write-Host "   http://localhost:3000" -ForegroundColor Yellow
Write-Host ""
Write-Host "To stop the servers, close both PowerShell windows." -ForegroundColor Gray
Write-Host ""

# Wait for user to close
Read-Host "Press Enter to close this window (servers will continue running)"
