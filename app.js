const http = require('http');

const server =http.createServer((req, res) => {
  console.log(req);
  process.exit();
});
PORT = 3007;
server.listen(PORT, () => {
  console.log('Server is running on the address http://localhost:${PORT}')
});