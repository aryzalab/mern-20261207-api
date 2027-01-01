import fs from "node:fs";

const fetchProducts = () => {
  const products = fs.readFileSync("src/data/products.json", "utf-8");

  return JSON.parse(products);
};

const fetchProductById = (productId) => {
  const productsRaw = fs.readFileSync("src/data/products.json", "utf-8");

  const products = JSON.parse(productsRaw);

  const productById = products.find((product) => product.id == productId);

  if (!productById) {
    throw "Product not found.";
  }

  return productById;
};

export default { fetchProducts, fetchProductById };
