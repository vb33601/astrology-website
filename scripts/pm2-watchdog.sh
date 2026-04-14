#!/bin/bash
# PM2 Watchdog - Ensures apps run 24/7 even if manually stopped
# This script runs every minute via cron and restarts apps if they're not running

export PATH="/root/.local/bin:$PATH"
PROJECT_DIR="/root/projects/astrology-website"
LOG_FILE="$PROJECT_DIR/logs/watchdog.log"

cd "$PROJECT_DIR" || exit 1

# Check if backend is running
if ! /root/.local/bin/npx pm2 show jyotish-backend | grep -q "online"; then
    echo "[$(date)] Backend not running - restarting..." >> "$LOG_FILE"
    /root/.local/bin/npx pm2 start ecosystem.config.cjs --only jyotish-backend >> "$LOG_FILE" 2>&1
fi

# Check if frontend is running
if ! /root/.local/bin/npx pm2 show jyotish-frontend | grep -q "online"; then
    echo "[$(date)] Frontend not running - restarting..." >> "$LOG_FILE"
    /root/.local/bin/npx pm2 start ecosystem.config.cjs --only jyotish-frontend >> "$LOG_FILE" 2>&1
fi

# Ensure PM2 daemon is running
if ! /root/.local/bin/npx pm2 ping > /dev/null 2>&1; then
    echo "[$(date)] PM2 daemon not running - restarting..." >> "$LOG_FILE"
    /root/.local/bin/npx pm2 resurrect >> "$LOG_FILE" 2>&1
fi
