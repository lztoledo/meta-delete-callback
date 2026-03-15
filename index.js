const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, {'Content-Type': 'application/json'});
  res.end(JSON.stringify({
    url: 'https://meta-delete-callback.onrender.com/status',
    confirmation_code: 'exclusao_confirmada'
  }));
});

server.listen(process.env.PORT || 3000);
