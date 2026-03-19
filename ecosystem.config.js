module.exports = {
  apps: [
    {
      name: "spkconstruction",
      cwd: "/var/www/spkconstruction.co.th/web/public",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3100
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      out_file: "/var/log/pm2/spkconstruction-out.log",
      error_file: "/var/log/pm2/spkconstruction-error.log",
      merge_logs: true,
      time: true
    },
    {
      name: "d-cem",
      cwd: "/var/www/d-cem.co.th/web/public",
      script: "npm",
      args: "start",
      env: {
        NODE_ENV: "production",
        PORT: 3200
      },
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      out_file: "/var/log/pm2/d-cem-out.log",
      error_file: "/var/log/pm2/d-cem-error.log",
      merge_logs: true,
      time: true
    }
  ]
};
