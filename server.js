
const jsonServer = require('json-server');
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const apiPort = process.env.PORT || 3000;

// JSON Server router using db.json in project root
const router = jsonServer.router(path.join(__dirname, 'db.json'));
const middlewares = jsonServer.defaults();

app.use(cors());
app.use(express.json());

// Serve static public files
app.use(express.static(path.join(__dirname, 'public')));

// Mount json-server under /api
app.use('/api', middlewares, router);

// Fallback: serve index.html for root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start app
app.listen(apiPort, () => {
  console.log(`App and JSON Server running on port ${apiPort}`);
  console.log(`API base: http://localhost:${apiPort}/api/pessoas`);
});
