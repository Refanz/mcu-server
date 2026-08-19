const fastify = require('fastify');
const db = require('./config/db');

function buildApp(opts = {}) {
  const app = fastify(opts);

  // Setup Global Error Handler
  app.setErrorHandler((error, request, reply) => {
    app.log.error(error);
    
    const statusCode = error.statusCode || 500;
    const message = statusCode === 500 
      ? 'Internal Server Error' 
      : error.message;

    reply.status(statusCode).send({
      success: false,
      error: message,
      code: error.code || 'INTERNAL_ERROR'
    });
  });

  // Base/Healthcheck Route
  app.get('/ping', async (request, reply) => {
    return {
      success: true,
      message: 'pong'
    };
  });

  // Standard Not Found Handler
  app.setNotFoundHandler((request, reply) => {
    reply.status(404).send({
      success: false,
      error: `Route ${request.method} ${request.url} not found`,
      code: 'NOT_FOUND'
    });
  });

  return app;
}

module.exports = buildApp;
