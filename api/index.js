const http = require("http");
const data = require("./data");
const server = http.createServer((req, res) => {
  //   res.write("Hello from server");
  //   res.end();
  res.writeHead(200, { "content-type": "application\json" });
  res.write(JSON.stringify(data));
  res.end();
});
const port = 3000;
server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
