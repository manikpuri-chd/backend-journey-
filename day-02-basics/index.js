const http = require("http");
const fs = require("fs");
const url = require("url");

const server = http.createServer((req, res) => {
    if (req.url === "/favicon.ico") return res.end();
  const log = `${Date.now()}: ${req.url} New Request\n`;
  const myUrl = url.parse(req.url,true);
  console.log(myUrl);
  fs.appendFile("log.txt", log, (err, data) => {
    switch (myUrl.pathname) {
      case "/":
        res.end("Home Page");
        break;
      case "/about":
        const username = myUrl.query.myname;
        res.end(`Hi - ${username}`);
        break;
      default:
        res.end("404 Page Not Found");
    }
  });
});

server.listen(5000, () => {
  console.log("Server is listening on port 5000");
});
