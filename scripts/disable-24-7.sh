#!/bin/bash
# Disable 24/7 watchdog (stop auto-restart behavior)

PROJECT_DIR="/root/projects/astrology-website"
cd "$PROJECT_DIR"

echo "=== Disabling 24/7 Watchdog ==="

# Remove cron job
crontab -l 2>/dev/null | grep -v "pm2-watchdog.sh" | crontab -
echo "✓ Watchdog cron job removed"

# Stop PM2 apps
npx pm2 stop ecosystem.config.cjs
echo "✓ PM2 apps stopped"

echo ""
echo "24/7 mode is now disabled. Apps will NOT auto-restart if stopped."
echo "To re-enable: bash scripts/setup-24-7.sh"
