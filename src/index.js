const dotenv = require('dotenv');
const buildApp = require('./app');

// Load environment variables
dotenv.config();

const port = process.env.PORT || 3000;
const host = process.env.HOST || '0.0.0.0';

const app = buildApp({
  logger: {
    level: process.env.NODE_ENV === 'development' ? 'info' : 'warn',
    transport: process.env.NODE_ENV === 'development' 
      ? { target: 'pino-pretty' } 
      : undefined
  }
});

const start = async () => {
  try {
    await app.listen({ port: parseInt(port, 10), host });
    console.log(`[Server] Fastify is running on http://${host}:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
};

start();
