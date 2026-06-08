module.exports = {
  apps: [
    {
      name: 'dcc-api',
      script: './server/server.js',
      instances: 'max',            // PM2 cluster — 1 per CPU core
      exec_mode: 'cluster',
      watch: false,
      env: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
      error_file: '/var/log/dcc-api/error.log',
      out_file:   '/var/log/dcc-api/combined.log',
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss',
      max_memory_restart: '500M',
      restart_delay: 3000,
    },
  ],
};
