#!/bin/bash

# Kisna Reward Card System - Quick Setup Script
# This script helps set up the development environment quickly

echo "🎯 Kisna Reward Card System - Quick Setup"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    echo "Download from: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2)
REQUIRED_VERSION="18.0.0"

if [ "$(printf '%s\n' "$REQUIRED_VERSION" "$NODE_VERSION" | sort -V | head -n1)" = "$REQUIRED_VERSION" ]; then
    echo "✅ Node.js version $NODE_VERSION detected"
else
    echo "❌ Node.js version 18+ required. Current version: $NODE_VERSION"
    exit 1
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""
echo "📄 Setting up environment variables..."

if [ ! -f ".env.local" ]; then
    cp .env.example .env.local
    echo "✅ Created .env.local from template"
    echo "⚠️  Please update .env.local with your Supabase credentials"
else
    echo "⚠️  .env.local already exists. Please verify your configuration."
fi

echo ""
echo "📚 Setup Instructions:"
echo "======================"
echo ""
echo "1. 🗄️  Database Setup:"
echo "   • Create a new Supabase project at https://supabase.com"
echo "   • Go to SQL Editor in your Supabase dashboard"
echo "   • Run the script from: database/setup.sql"
echo "   • Optionally run: database/sample-data.sql (for test data)"
echo ""
echo "2. 🔧 Environment Configuration:"
echo "   • Open .env.local in your editor"
echo "   • Add your Supabase URL and keys"
echo "   • Generate NEXTAUTH_SECRET: openssl rand -base64 32"
echo ""
echo "3. 🚀 Start Development Server:"
echo "   npm run dev"
echo ""
echo "4. 🌐 Access Application:"
echo "   Open http://localhost:3000 in your browser"
echo ""
echo "📋 Default Login Credentials:"
echo "=============================="
echo "Admin: admin@kisna.com / admin123"
echo "Customer: john@example.com / customer123"
echo "Shop Owner: owner1@shop.com / shop123"
echo ""
echo "⚠️  Important: Change default passwords before production!"
echo ""
echo "📖 Documentation:"
echo "=================="
echo "• Database Setup: database/README.md"
echo "• Deployment Guide: DEPLOYMENT.md"
echo "• Project README: README.md"
echo ""

# Check if .env.local has been configured
if grep -q "your_supabase" .env.local 2>/dev/null; then
    echo "🔧 Next Steps:"
    echo "=============="
    echo "1. Configure your .env.local file with Supabase credentials"
    echo "2. Set up your Supabase database using database/setup.sql"
    echo "3. Run 'npm run dev' to start the development server"
else
    echo "🎉 Setup Complete!"
    echo "=================="
    echo "Your environment appears to be configured."
    echo "Run 'npm run dev' to start the development server."
fi

echo ""
echo "🆘 Need Help?"
echo "============="
echo "• Check the README.md for detailed instructions"
echo "• Review database/README.md for database setup"
echo "• Visit the Supabase documentation: https://supabase.com/docs"
echo ""
echo "Happy coding! 🚀"
