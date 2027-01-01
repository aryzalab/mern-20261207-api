import productService from "../services/product.service.js";

const fetchProducts = (req, res) => {
  const products = productService.fetchProducts();

  res.json(products);
};

const fetchProductById = (req, res) => {
  try {
    const productById = productService.fetchProductById(req.params.id);

    res.json(productById);
  } catch (error) {
    res.status(400).json({
      message: error,
    });
  }
};

const createProduct = (req, res) => {
  // code
  res.send("Create product");
};

const updateProduct = (req, res) => {
  res.send("Update product");
};

const deleteProduct = (req, res) => {
  res.send("Delete product");
};

export default {
  fetchProducts,
  fetchProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
