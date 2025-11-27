# NyayaMitra Service Checker
# Run this in PowerShell to diagnose service issues

Write-Host "🔍 NyayaMitra Service Diagnostic" -ForegroundColor Cyan
Write-Host "=================================" -ForegroundColor Cyan
Write-Host ""

# Check MongoDB
Write-Host "📦 Checking MongoDB..." -ForegroundColor Yellow
$mongod = Get-Process mongod -ErrorAction SilentlyContinue
if ($mongod) {
    Write-Host "✓ MongoDB is RUNNING (PID: $($mongod.Id))" -ForegroundColor Green
} else {
    Write-Host "✗ MongoDB is NOT running" -ForegroundColor Red
    Write-Host "  → Start with: mongod" -ForegroundColor Yellow
}
Write-Host ""

# Check port 27017 (MongoDB)
Write-Host "🔌 Checking port 27017 (MongoDB)..." -ForegroundColor Yellow
$mongo_port = Get-NetTCPConnection -LocalPort 27017 -ErrorAction SilentlyContinue
if ($mongo_port) {
    Write-Host "✓ Port 27017 is OPEN" -ForegroundColor Green
} else {
    Write-Host "✗ Port 27017 is CLOSED" -ForegroundColor Red
}
Write-Host ""

# Check Node.js processes
Write-Host "⚙️  Checking Node.js processes..." -ForegroundColor Yellow
$nodes = Get-Process node -ErrorAction SilentlyContinue
if ($nodes) {
    Write-Host "✓ Node.js is running ($($nodes.Count) process(es))" -ForegroundColor Green
    $nodes | ForEach-Object { Write-Host "  - PID: $($_.Id)" }
} else {
    Write-Host "✗ No Node.js processes running" -ForegroundColor Red
}
Write-Host ""

# Check port 3000 (Backend)
Write-Host "🔌 Checking port 3000 (Backend)..." -ForegroundColor Yellow
$backend_port = Get-NetTCPConnection -LocalPort 3000 -ErrorAction SilentlyContinue
if ($backend_port) {
    Write-Host "✓ Port 3000 is OPEN (Backend running)" -ForegroundColor Green
} else {
    Write-Host "✗ Port 3000 is CLOSED (Backend NOT running)" -ForegroundColor Red
    Write-Host "  → Start with: cd Backend && npm start" -ForegroundColor Yellow
}
Write-Host ""

# Check port 5173 (Frontend)
Write-Host "🔌 Checking port 5173 (Frontend)..." -ForegroundColor Yellow
$frontend_port = Get-NetTCPConnection -LocalPort 5173 -ErrorAction SilentlyContinue
if ($frontend_port) {
    Write-Host "✓ Port 5173 is OPEN (Frontend running)" -ForegroundColor Green
} else {
    Write-Host "✗ Port 5173 is CLOSED (Frontend NOT running)" -ForegroundColor Red
    Write-Host "  → Start with: cd FrontEnd && npm run dev" -ForegroundColor Yellow
}
Write-Host ""

# Test backend connectivity
Write-Host "🌐 Testing backend connectivity..." -ForegroundColor Yellow
try {
    $response = Invoke-WebRequest -Uri "http://localhost:3000/users/lawyers" -TimeoutSec 2 -ErrorAction Stop
    Write-Host "✓ Backend is RESPONDING" -ForegroundColor Green
} catch {
    Write-Host "✗ Backend is NOT responding" -ForegroundColor Red
    Write-Host "  → Make sure: mongod && npm start (Backend) are running" -ForegroundColor Yellow
}
Write-Host ""

# Summary
Write-Host "=================================" -ForegroundColor Cyan
Write-Host "📊 Summary:" -ForegroundColor Cyan
Write-Host "  For the app to work, you need:" -ForegroundColor White
Write-Host "  1. ✓ MongoDB running (mongod)" -ForegroundColor White
Write-Host "  2. ✓ Backend running (npm start in Backend/)" -ForegroundColor White
Write-Host "  3. ✓ Frontend running (npm run dev in FrontEnd/)" -ForegroundColor White
Write-Host ""
Write-Host "See FIX_ECONNREFUSED.md for detailed troubleshooting" -ForegroundColor Cyan
