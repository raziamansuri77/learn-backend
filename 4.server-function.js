let http = require("http");

// create funtion to use in Server
function data(req, res) {
  res.write("<h1>Hello from server. Using function</h1>");
  res.end();
}
http.createServer(data).listen(8080);
