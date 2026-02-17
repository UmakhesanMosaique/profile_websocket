module.exports = {
  apps: [
    {
      name: "signaling-server",
      script: "src/signaling-server.cjs",
      env: {
        NODE_ENV: "production",
        PORT: "3001",
        CORS_ORIGIN: "*"
      },
      watch: false,
      max_restarts: 10,
      restart_delay: 3000,
      log_date_format: "YYYY-MM-DD HH:mm:ss Z"
    }
  ]
};

