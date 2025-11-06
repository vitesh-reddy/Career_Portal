# Career Portal - Quick Start Script
# Run this script to set up and start both client and server

Write-Host "🚀 Career Portal - Quick Start Setup" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking prerequisites..." -ForegroundColor Yellow
$nodeVersion = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Node.js is not installed. Please install from https://nodejs.org/" -ForegroundColor Red
    exit 1
}
Write-Host "✅ Node.js $nodeVersion detected" -ForegroundColor Green

# Setup Server
Write-Host ""
Write-Host "📦 Setting up server..." -ForegroundColor Yellow
Set-Location server

if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created server/.env file" -ForegroundColor Green
    Write-Host "⚠️  Please edit server/.env with your MongoDB URI and JWT secret" -ForegroundColor Yellow
} else {
    Write-Host "✅ server/.env already exists" -ForegroundColor Green
}

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing server dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Server dependencies installed" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install server dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ Server dependencies already installed" -ForegroundColor Green
}

Set-Location ..

# Setup Client
Write-Host ""
Write-Host "📦 Setting up client..." -ForegroundColor Yellow
Set-Location client

if (-not (Test-Path ".env")) {
    Copy-Item ".env.example" ".env"
    Write-Host "✅ Created client/.env file" -ForegroundColor Green
} else {
    Write-Host "✅ client/.env already exists" -ForegroundColor Green
}

if (-not (Test-Path "node_modules")) {
    Write-Host "Installing client dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Client dependencies installed" -ForegroundColor Green
    } else {
        Write-Host "❌ Failed to install client dependencies" -ForegroundColor Red
        exit 1
    }
} else {
    Write-Host "✅ Client dependencies already installed" -ForegroundColor Green
}

Set-Location ..

# Summary
Write-Host ""
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "✅ Setup Complete!" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Yellow
Write-Host "1. Ensure MongoDB is running"
Write-Host "2. Edit server/.env with your MongoDB URI"
Write-Host "3. Open TWO terminals:"
Write-Host ""
Write-Host "   Terminal 1 (Server):" -ForegroundColor Cyan
Write-Host "   cd server"
Write-Host "   npm run dev"
Write-Host ""
Write-Host "   Terminal 2 (Client):" -ForegroundColor Cyan
Write-Host "   cd client"
Write-Host "   npm run dev"
Write-Host ""
Write-Host "4. Create admin account (see SETUP_GUIDE.md)"
Write-Host "5. Open http://localhost:5175 in your browser"
Write-Host ""
Write-Host "📖 For detailed instructions, see SETUP_GUIDE.md" -ForegroundColor Yellow
Write-Host ""
