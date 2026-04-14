#!/bin/bash

# Jyotish Seva - Full Stack Setup Script
echo "╔════════════════════════════════════════════════════════════╗"
echo "║         JYOTISH SEVA - SETUP SCRIPT                        ║"
echo "║         Vedic Astrology Consultancy Platform             ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}Error: Node.js is not installed${NC}"
    echo "Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo ""

# Install frontend dependencies
echo -e "${YELLOW}📦 Installing frontend dependencies...${NC}"
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install frontend dependencies${NC}"
    exit 1
fi
echo ""

# Install backend dependencies
echo -e "${YELLOW}📦 Installing backend dependencies...${NC}"
cd server
npm install
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Backend dependencies installed${NC}"
else
    echo -e "${RED}✗ Failed to install backend dependencies${NC}"
    exit 1
fi
cd ..
echo ""

# Create .env if it doesn't exist
if [ ! -f server/.env ]; then
    echo -e "${YELLOW}⚙️  Creating backend .env file...${NC}"
    cp server/.env.example server/.env
    echo -e "${GREEN}✓ Created server/.env${NC}"
    echo -e "${YELLOW}⚠️  IMPORTANT: Edit server/.env with your SMTP credentials${NC}"
fi
echo ""

# Build frontend
echo -e "${YELLOW}🔨 Building frontend...${NC}"
npm run build
if [ $? -eq 0 ]; then
    echo -e "${GREEN}✓ Frontend built successfully${NC}"
else
    echo -e "${RED}✗ Frontend build failed${NC}"
    exit 1
fi
echo ""

# Success message
echo "╔════════════════════════════════════════════════════════════╗"
echo "║              ✅ SETUP COMPLETE!                            ║"
echo "╠════════════════════════════════════════════════════════════╣"
echo "║                                                            ║"
echo "║  Next steps:                                               ║"
echo "║                                                            ║"
echo "║  1. Edit server/.env with your SMTP credentials           ║"
echo "║     - Get Gmail App Password from:                        ║"
echo "║       https://myaccount.google.com/apppasswords           ║"
echo "║                                                            ║"
echo "║  2. Start the backend server:                             ║"
echo "║     npm run server                                         ║"
echo "║     or: cd server && npm start                             ║"
echo "║                                                            ║"
echo "║  3. In a new terminal, start the frontend:                 ║"
echo "║     npm run dev                                            ║"
echo "║                                                            ║"
echo "║  4. Or start both together:                               ║"
echo "║     npm run dev:full                                       ║"
echo "║                                                            ║"
echo "║  5. Open http://localhost:5173 in your browser            ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
echo -e "${GREEN}Team Members configured:${NC}"
echo "  • Dr. Ramadevi A - rama.rao.devi@gmail.com"
echo "  • Vikas S Bhardwaj - vikas24@gmail.com"
echo "  • Vaibhav S Bhardwaj - vb33601@outlook.com"
echo "  • Seshagiri Rao - snsrao@gmail.com"
echo ""
echo -e "${YELLOW}For detailed instructions, see README.md${NC}"
