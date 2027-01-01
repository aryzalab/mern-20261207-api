import express from "express";

import config from "./config/config.js";

import productRoutes from "./routes/product.route.js";

const app = express();

app.get("/", (req, res) => {
  res.send({
    status: "OK",
    name: config.name,
    version: config.version,
  });
});

// app.get("/contact", (req, res) => {
//   res.send("<h1>Contact page</h1>");
// });

// Importing routes
app.use("/products", productRoutes);

app.listen(config.port, () => {
  console.log("Server is running...");
});
