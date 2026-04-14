#!/bin/bash
# Setup script for 24/7 operation with auto-respawn even if manually stopped

set -e

PROJECT_DIR="/root/projects/astrology-website"
cd "$PROJECT_DIR"

echo "=== Setting up 24/7 PM2 Operation ==="
echo ""

# 1. Build the project
echo "[1/5] Building project..."
npm run build

# 2. Start PM2 apps
echo "[2/5] Starting PM2 apps..."
npx pm2 start ecosystem.config.cjs

# 3. Save PM2 process list
echo "[3/5] Saving PM2 process list..."
npx pm2 save

# 4. Setup PM2 startup (auto-start on boot)
echo "[4/5] Setting up PM2 startup..."
npx pm2 startup systemd -u root --hp /root

# 5. Setup cron watchdog for 24/7 enforcement
echo "[5/5] Setting up watchdog cron job..."
chmod +x "$PROJECT_DIR/scripts/pm2-watchdog.sh"

# Add cron job if not already present
CRON_JOB="* * * * * cd $PROJECT_DIR && bash scripts/pm2-watchdog.sh >/dev/null 2>&1"
if ! crontab -l 2>/dev/null | grep -q "pm2-watchdog.sh"; then
    (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -
    echo "    ✓ Watchdog cron job added (runs every minute)"
else
    echo "    ✓ Watchdog cron job already exists"
fi

echo ""
echo "=== Setup Complete ==="
echo ""
echo "Your app is now configured for 24/7 operation:"
echo "  • PM2 will auto-start on system boot"
echo "  • Apps will auto-restart on crashes"
echo "  • Apps will auto-restart every 6 hours (cron_restart)"
echo "  • Watchdog ensures apps restart even if manually stopped"
echo ""
echo "Useful commands:"
echo "  npm run status     - Check app status"
echo "  npm run logs       - View all logs"
echo "  npm run stop       - Stop apps (watchdog will restart within 1 min)"
echo "  npm run delete     - Permanently remove from PM2"
echo ""
echo "To disable 24/7 watchdog:"
echo "  crontab -l | grep -v pm2-watchdog | crontab -"
echo ""

# Show current status
npx pm2 status
