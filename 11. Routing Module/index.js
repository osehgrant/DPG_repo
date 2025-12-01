import  http  from "http";

const server = http.createServer((req, res) => {
  if (req.url === "/"){
    res.end("<h1>Welcome to the Homepage</h1>")
  } else if (req.url === "/about"){
    res.end("<h1>Welcome to the Aboutpage</h1>")
  } else if (req.url === "/content"){
    res.end("<h1>Welcome to the Contentpage</h1>")
  }else {
    res.end("<h1>404 Page Not Found :)</h1>")
  }
})

server.listen(8000, () => console.log("Server up.."))