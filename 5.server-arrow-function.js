const http = require("http");
const data = (req, res) => {
  res.write("Server using arrow function.");
  res.end();
};
const server = http.createServer(data);
const port = 8080;
server.listen(port, () => {
  console.log(`Server is runnning on port ${port}`);
});
