let http = require("http");
// sever without port variable
http
  .createServer((req, res) => {
    res.write("<h1>Hello from server.withou variable port</h1>");
    res.end();
  })
  .listen(8080);
