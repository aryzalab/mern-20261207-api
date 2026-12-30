import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(
    JSON.stringify({
      status: "Running",
      name: "mern-api",
      port: 5000,
      url: "localhost",
    }),
  );
});

// starts a simple http server locally on port 3000
server.listen(5000, "127.0.0.1", () => {
  console.log("Listening on 127.0.0.1:5000");
});
