import fastify from "fastify"

const server = fastify();

server.get('/ping', async ()  => {
  return 'test';
});