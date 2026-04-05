@echo off
REM Playwright Framework Setup Script for Windows

echo.
echo ========================================
echo Playwright Hybrid Framework Setup
echo ========================================

REM Step 1: Install dependencies
echo.
echo [*] Step 1: Installing NPM dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] NPM installation failed
    exit /b 1
)
echo [OK] Dependencies installed

REM Step 2: Install Playwright browsers
echo.
echo [*] Step 2: Installing Playwright browsers...
call npx playwright install
if %errorlevel% neq 0 (
    echo [ERROR] Playwright installation failed
    exit /b 1
)
echo [OK] Browsers installed

REM Step 3: Create env file
echo.
echo [*] Step 3: Setting up environment file...
if exist ".env.qa" (
    echo [!] .env.qa already exists, skipping
) else (
    copy ".env.qa.example" ".env.qa"
    echo [OK] .env.qa created
)

REM Step 4: TypeScript check
echo.
echo [*] Step 4: Running TypeScript check...
call npm run type-check
if %errorlevel% neq 0 (
    echo [ERROR] TypeScript check failed
    exit /b 1
)
echo [OK] TypeScript check passed

REM Step 5: Lint check
echo.
echo [*] Step 5: Running linter...
call npm run lint
if %errorlevel% neq 0 (
    echo [!] Linter warnings found (non-critical)
)

echo.
echo ========================================
echo Setup completed successfully!
echo ========================================
echo.
echo Next steps:
echo 1. Run UI tests:  npm run test:ui
echo 2. Run API tests: npm run test:api
echo 3. View report:   npm run test:report
echo.
echo Quick guide: type QUICKSTART.md
