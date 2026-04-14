module.exports = {
  apps: [
    {
      name: 'jyotish-frontend',
      cwd: '/root/projects/astrology-website',
      script: './node_modules/.bin/vite',
      args: 'preview --port 4178 --host 0.0.0.0 --strictPort',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        HOST: '0.0.0.0',
        PORT: 4178
      },
      autorestart: true,
      max_restarts: 10,
      min_uptime: '5s',
      restart_delay: 2000,
      log_file: './logs/frontend.log',
      out_file: './logs/frontend-out.log',
      err_file: './logs/frontend-err.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      max_memory_restart: '300M',
      watch: false,
      kill_timeout: 5000,
      listen_timeout: 10000,
    },
    {
      name: 'jyotish-backend',
      cwd: '/root/projects/astrology-website/server',
      script: './server.js',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
        HOST: '0.0.0.0'
      },
      autorestart: true,
      max_restarts: 10,
      min_uptime: '5s',
      restart_delay: 1000,
      log_file: '../logs/backend.log',
      out_file: '../logs/backend-out.log',
      err_file: '../logs/backend-err.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      max_memory_restart: '500M',
      watch: false,
      kill_timeout: 5000,
    }
  ]
};
