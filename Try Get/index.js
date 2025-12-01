import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/"){
    res.end("<h1>Welcome to home server</h1>")
  }else if(req.url === "/about"){
    res.end("<h1>About us page</h1>")
  }else{
    res.end("<h1>404 Page Not Found</h1>")
  }
});

server.listen(7000, () => {
  console.log("Server is listening on port 7000...");
})