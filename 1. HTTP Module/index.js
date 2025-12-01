import http from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/") {
    res.end("<h1>Welcome to our home page</h1>");
  }else if (req.url === "/about"){
    res.end("<h1>Here is our short history</h1>");
    res.end("<a href='/'>back home</a>");
  }else{
    res.end("<h1>Ooops!</h1><p>We can't seem to find the page you are looking for</p><a href='/'>back home</a>");
  }
});
server.listen(5000);
console.log("Server listening on port 5000...");

