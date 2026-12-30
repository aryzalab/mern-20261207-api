import express from "express";
import fs from "node:fs";

import config from "./config/config.js";

const app = express();

app.get("/", (req, res) => {
  res.send({
    status: "OK",
    name: config.name,
    version: config.version,
  });
});

app.get("/contact", (req, res) => {
  res.send("<h1>Contact page</h1>");
});

app.get("/products", (req, res) => {
  const products = fs.readFileSync("src/data/products.json", "utf-8");

  res.json(JSON.parse(products));
});

app.post("/products", (req, res) => {
  // code
  res.send("Create product");
});

app.put("/products", (req, res) => {
  res.send("Update product");
});

app.get("/products/:id", (req, res) => {
  const productsRaw = fs.readFileSync("src/data/products.json", "utf-8");

  const products = JSON.parse(productsRaw);

  const productById = products.find((product) => product.id == req.params.id);

  if (!productById) {
    res.send("Product not found.");
  }

  res.json(productById);
});

app.listen(config.port, () => {
  console.log("Server is running...");
});
