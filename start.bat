@echo off
echo.
echo ========================================
echo    FinanceBot - AI Financial Assistant
echo ========================================
echo.
echo Starting FinanceBot development server...
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo Installing dependencies...
    echo.
    npm install
    if %errorlevel% neq 0 (
        echo ERROR: Failed to install dependencies
        echo.
        pause
        exit /b 1
    )
)

echo.
echo Starting development server...
echo The application will open at http://localhost:5173
echo.
echo Press Ctrl+C to stop the server
echo.

npm start

pause