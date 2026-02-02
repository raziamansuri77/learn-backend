const http = require("http");
const server = http.createServer((req, res) => {
  if (req.url == "/users") {
    res.write("you are getting a user in response. ");
    res.end();
  } else if (req.url == "/products") {
    res.write("You are getting products in response.");
    res.end();
  } else if (req.url == "/orders") {
    res.write("You are getting products in response.");
    res.end();
  } else {
    res.statusCode = 404;
    res.write("Invalid URL");
    res.end();
  }
});
const port = 8080;
server.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
