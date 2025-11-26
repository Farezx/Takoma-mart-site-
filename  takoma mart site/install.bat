#!/bin/bash
# Windows batch file - use install.bat on Windows

@echo off
setlocal enabledelayedexpansion

echo ========================================
echo Takoma Mart - Installation
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Detected Node.js: 
node --version
echo.

REM Install Backend
echo Installing Backend...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend
    cd ..
    pause
    exit /b 1
)
cd ..
echo Backend installed successfully!
echo.

REM Install Frontend
echo Installing Frontend...
cd frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend
    cd ..
    pause
    exit /b 1
)
cd ..
echo Frontend installed successfully!
echo.

REM Install Admin
echo Installing Admin Dashboard...
cd admin
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install admin
    cd ..
    pause
    exit /b 1
)
cd ..
echo Admin installed successfully!
echo.

REM Install Staff
echo Installing Staff Dashboard...
cd staff
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install staff
    cd ..
    pause
    exit /b 1
)
cd ..
echo Staff installed successfully!
echo.

REM Create .env if not exists
if not exist "backend\.env" (
    echo Creating .env file...
    copy backend\.env.example backend\.env
    echo .env file created. Please edit it with your configuration.
)

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Edit backend\.env with your configuration
echo 2. Start MongoDB: mongod
echo 3. Run: npm run dev
echo.
pause
