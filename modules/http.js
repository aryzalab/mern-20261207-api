// http: create server

import http from "node:http";
import fs from "node:fs";

const server = http.createServer((request, response) => {
  console.log(request.url);
  console.log(request.method);

  switch (request.url) {
    case "/about":
      response.writeHead(200, { "content-type": "text/html" });
      return response.end("<h1>About page</h1>");

    case "/contact":
      response.writeHead(200, { "content-type": "text/html" });
      return response.end("<h1>Contact page</h1>");

    case "/":
      response.writeHead(200, { "content-type": "text/html" });
      return response.end("<h1>Home page</h1>");

    case "/products":
      response.writeHead(200, { "content-type": "application/json" });
      const products = fs.readFileSync("data/products.json", "utf-8");
      return response.end(products);

    default:
      response.writeHead(404, { "content-type": "text/html" });
      return response.end("<h1>Page not found</h1>");
  }

  //   response.writeHead(200, { "content-type": "application/json" });
  //   response.end(JSON.stringify({ status: "OK" }));

  //   response.writeHead(401, { "content-type": "text/html" });
  //   response.end("<h1>Hello world</h1>"); // give response with some data
});

server.listen(8000, "localhost", () => {
  console.log("Server is running...");
});
