@echo off
echo ========================================
echo   MindCare - Mental Health Tracker
echo   CPSC 3720 Project
echo ========================================
echo.

:: Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies...
    echo This may take a few minutes...
    echo.
    call npm run install-all
    echo.
)

if not exist "client\node_modules\" (
    echo Installing client dependencies...
    cd client
    call npm install
    cd ..
    echo.
)

echo Starting MindCare application...
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Press Ctrl+C to stop the application
echo ========================================
echo.

:: Start the application
call npm run dev
