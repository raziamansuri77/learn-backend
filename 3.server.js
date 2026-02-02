let http = require("http");
let server = http.createServer((req, res) => {
  res.write("<h1>Hello from server.</h1>");
  res.end();
});
let port = 8080;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
