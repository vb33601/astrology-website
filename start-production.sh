#!/bin/bash

# Jyotish Seva - Production Startup Script
# This script starts both frontend and backend in the background using PM2
# The services will continue running even after terminal closes (Ctrl+C)

echo "🙏 Jyotish Seva - Production Startup"
echo "=================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Check if PM2 is installed
if ! command_exists pm2; then
    echo -e "${YELLOW}PM2 not found. Installing...${NC}"
    npm install -g pm2
fi

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing frontend dependencies...${NC}"
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo -e "${YELLOW}Installing backend dependencies...${NC}"
    cd server && npm install && cd ..
fi

# Create logs directory if not exists
mkdir -p logs

# Build the frontend
echo -e "${YELLOW}Building frontend...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}Build failed! Please check for errors.${NC}"
    exit 1
fi

# Stop any existing PM2 processes
echo -e "${YELLOW}Stopping any existing processes...${NC}"
pm2 stop ecosystem.config.js 2>/dev/null

# Start with PM2
echo -e "${GREEN}Starting services with PM2...${NC}"
pm2 start ecosystem.config.js --daemon

# Save PM2 config to restart on boot
echo -e "${YELLOW}Saving PM2 configuration...${NC}"
pm2 save

echo ""
echo -e "${GREEN}✅ Jyotish Seva is now running!${NC}"
echo ""
echo "📊 Status:"
pm2 status

echo ""
echo "🔗 Access Points:"
echo "   Frontend: http://localhost:4173 (or your server IP)"
echo "   Backend API: http://localhost:3001"
echo ""
echo "📋 Useful Commands:"
echo "   View logs:         npm run logs"
echo "   Backend logs:      npm run logs:backend"
echo "   Frontend logs:     npm run logs:frontend"
echo "   Monitor (UI):      npm run monitor"
echo "   Check status:      npm run status"
echo "   Stop services:     npm run stop"
echo "   Restart services:  npm run restart"
echo ""
echo "💡 To auto-start on system boot, run:"
echo "   pm2 startup"
echo "   (Follow the command output from above)"
echo ""
echo -e "${GREEN}🙏 Services are running in background. You can close this terminal.${NC}"
