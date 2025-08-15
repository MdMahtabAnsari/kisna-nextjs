@echo off
REM Kisna Reward Card System - Quick Setup Script (Windows)
REM This script helps set up the development environment quickly

echo 🎯 Kisna Reward Card System - Quick Setup
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js is not installed. Please install Node.js 18+ first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✅ Node.js detected
echo.

echo 📦 Installing dependencies...
call npm install

if errorlevel 1 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)

echo ✅ Dependencies installed successfully
echo.

echo 📄 Setting up environment variables...

if not exist ".env.local" (
    copy ".env.example" ".env.local" >nul
    echo ✅ Created .env.local from template
    echo ⚠️  Please update .env.local with your Supabase credentials
) else (
    echo ⚠️  .env.local already exists. Please verify your configuration.
)

echo.
echo 📚 Setup Instructions:
echo ======================
echo.
echo 1. 🗄️  Database Setup:
echo    • Create a new Supabase project at https://supabase.com
echo    • Go to SQL Editor in your Supabase dashboard
echo    • Run the script from: database\setup.sql
echo    • Optionally run: database\sample-data.sql (for test data)
echo.
echo 2. 🔧 Environment Configuration:
echo    • Open .env.local in your editor
echo    • Add your Supabase URL and keys
echo    • Generate NEXTAUTH_SECRET using online generator
echo.
echo 3. 🚀 Start Development Server:
echo    npm run dev
echo.
echo 4. 🌐 Access Application:
echo    Open http://localhost:3000 in your browser
echo.
echo 📋 Default Login Credentials:
echo ==============================
echo Admin: admin@kisna.com / admin123
echo Customer: john@example.com / customer123
echo Shop Owner: owner1@shop.com / shop123
echo.
echo ⚠️  Important: Change default passwords before production!
echo.
echo 📖 Documentation:
echo ==================
echo • Database Setup: database\README.md
echo • Deployment Guide: DEPLOYMENT.md
echo • Project README: README.md
echo.

REM Check if .env.local has been configured
findstr /C:"your_supabase" .env.local >nul 2>&1
if not errorlevel 1 (
    echo 🔧 Next Steps:
    echo ==============
    echo 1. Configure your .env.local file with Supabase credentials
    echo 2. Set up your Supabase database using database\setup.sql
    echo 3. Run 'npm run dev' to start the development server
) else (
    echo 🎉 Setup Complete!
    echo ==================
    echo Your environment appears to be configured.
    echo Run 'npm run dev' to start the development server.
)

echo.
echo 🆘 Need Help?
echo =============
echo • Check the README.md for detailed instructions
echo • Review database\README.md for database setup
echo • Visit the Supabase documentation: https://supabase.com/docs
echo.

echo.
pause
