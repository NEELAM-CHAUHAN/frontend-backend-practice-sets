const http = require('http');
const {requestHandler} = require('./handler');
console.log(requestHandler);


const server = http.createServer();
const PORT = 3000;
server.listen(PORT, () => {
  console.log(`server running on the address of http://localhost:${PORT}`)
});