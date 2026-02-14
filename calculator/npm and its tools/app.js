const http = require('http');

const server = http.createServer((req, res) => {
  consolelog(req);

});
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server running on the address of http://localhost:${PORT}`)
});