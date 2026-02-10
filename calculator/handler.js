const requestHandler = (req, res) => {

  console.log(req.url, req.method);
  res.writeHead(200, {'Content-Type': 'text/html'});
  res.end('helo world');
};
module.exports = requestHandler;