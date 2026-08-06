const express = require('express');
const WebSocket = require('ws');
const http = require('http');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

const ws_clients = new Set();

wss.on('connection', (ws) => {
  console.log('New client connected');
  ws_clients.add(ws);

  ws.on('close', () => {
    console.log('Client disconnected');
    ws_clients.delete(ws);
  });

  ws.on('message', (message) => {
    console.log(`Received message: ${message}`);
    console.log(`Broadcasting message to ${ws_clients.size - 1} clients`);
    ws_clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send("some on said: " + message);
      }
    });
  });
ws.send("welcome to the server");
});

server.listen(3000, () => {
  console.log('Server is listening on port 3000');
});