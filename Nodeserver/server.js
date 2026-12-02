// server.mjs
import { createServer } from 'node:http';

const server = createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Hello World!, this is a new node.js sever...!\n');
});

// starts a simple http server locally on port 3000
server.listen(3000, '127.0.0.3', () => {
  console.log('Listening on 127.0.0.3:3000');
});

// run with `node server.mjs`