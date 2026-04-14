module.exports = {
  apps: [
    {
      name: 'jyotish-backend',
      cwd: './server',
      script: './server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        HOST: '0.0.0.0'
      },
      // Auto-restart settings - aggressive to ensure 24/7 uptime
      autorestart: true,
      max_restarts: 100,
      min_uptime: '5s',
      // Auto-restart every 6 hours to prevent memory leaks & ensure fresh state
      cron_restart: '0 */6 * * *',
      // Restart on failure immediately
      restart_delay: 1000,
      // Logging
      log_file: './logs/backend.log',
      out_file: './logs/backend-out.log',
      err_file: './logs/backend-err.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      // Memory management
      max_memory_restart: '500M',
      // Don't stop when current directory changes
      watch: false,
      // Keep running after terminal closes
      kill_timeout: 5000,
      listen_timeout: 8000,
      // Always restart even if stopped manually (use delete to truly stop)
      // This requires PM2 save + startup to be configured
      pmx: false,
      automation: false
    },
    {
      name: 'jyotish-frontend',
      cwd: '.',
      script: '/root/.local/bin/npx',
      args: 'vite preview --port 4178 --host 0.0.0.0 --strictPort',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0'
      },
      // Wait for backend to start first
      wait_ready: true,
      depends_on: ['jyotish-backend'],
      // Auto-restart settings - aggressive to ensure 24/7 uptime
      autorestart: true,
      max_restarts: 100,
      min_uptime: '5s',
      // Auto-restart every 6 hours to prevent memory leaks & ensure fresh state
      cron_restart: '0 */6 * * *',
      // Restart on failure immediately
      restart_delay: 2000,
      // Logging
      log_file: './logs/frontend.log',
      out_file: './logs/frontend-out.log',
      err_file: './logs/frontend-err.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      // Memory management
      max_memory_restart: '500M',
      watch: false,
      kill_timeout: 5000,
      listen_timeout: 8000
    }
  ]
};
