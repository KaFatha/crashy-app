// app.js
const http = require('http');
let restartCount = 0;

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200);
    res.end('OK');
    return;
  }

  restartCount++;
  console.log(`Request received. Will crash in 5 seconds... (count: ${restartCount})`);

  res.writeHead(200);
  res.end(`Hello! I will crash soon. Restart count: ${restartCount}`);

  // Crash setelah 5 detik
  setTimeout(() => {
    console.log('Crashing now...');
    process.exit(1); // Force crash → pod restart
  }, 5000);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Crashy app running on port ${PORT}`);
});