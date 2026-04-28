@echo off
REM Shot to Note - Quick Start Script for Windows

echo.
echo 📸 Shot to Note - Setup Script
echo ==============================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Python is not installed. Please install Python 3.8+
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 16+
    exit /b 1
)

echo ✅ Python and Node.js are installed
echo.

REM Setup Backend
echo 🔧 Setting up Backend...
cd backend

REM Create virtual environment
python -m venv venv
call venv\Scripts\activate.bat

REM Install dependencies
echo 📦 Installing Python dependencies...
pip install -r requirements.txt

REM Copy env file
if not exist ".env" (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ⚠️  Please update backend\.env with your settings
)

cd ..

REM Setup Frontend
echo.
echo 🎨 Setting up Frontend...
cd frontend

REM Install dependencies
echo 📦 Installing Node dependencies...
call npm install

REM Copy env file
if not exist ".env" (
    echo 📝 Creating .env file...
    copy .env.example .env
    echo ⚠️  Please update frontend\.env with your settings
)

cd ..

echo.
echo ✅ Setup Complete!
echo.
echo 🚀 To start the development environment:
echo.
echo Terminal 1 - Backend:
echo   cd backend
echo   venv\Scripts\activate.bat
echo   uvicorn app.main:app --reload
echo.
echo Terminal 2 - Frontend:
echo   cd frontend
echo   npm run dev
echo.
echo Then open http://localhost:3000 in your browser
echo.
pause
