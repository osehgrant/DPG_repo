import http from "http";
import fs from "fs/promises";

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/students") {
      const data = await fs.readFile("students.json", "utf-8");
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    } else if (req.url === "/") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ message: "Welcome to Alimamy's Node.js API" }));
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Route not found" }));
    }
  } catch (err) {
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Server error", details: err.message }));
  }
});

server.listen(3000, () => {
  console.log("✅ Server running at http://localhost:3000");
});
