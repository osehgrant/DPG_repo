import http from 'http';

const server = http.createServer((req, res) => {
  //res.setHeader("content-Type", "text/html");
  //res.statusCode = 404
  //res.statusMessage = "BAD"
  res.writeHead(200, "Good", {"content-Type": "text/html"});
  res.write("<h1>Hello to my first server</h1>")
})

server.listen(8000, () => console.log("Server up..")) 