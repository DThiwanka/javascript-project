import { app } from './app.js';
import { env } from './config/env.js';
import { database } from './config/database.js';

const server = app.listen(env.PORT, () => {
  console.log(`API listening at http://localhost:${env.PORT}`);
});

const shutdown = (signal) => {
  console.log(`${signal} received; closing server`);
  server.close(() => {
    database.close();
    process.exit(0);
  });
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
