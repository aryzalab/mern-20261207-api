import express from "express";

import productController from "../controllers/product.controller.js";

const router = express.Router();

/**
 * GET /products
 * Fetch all products
 */
router.get("/", productController.fetchProducts);

/**
 * GET /products/:id
 * Params id
 * Fetch product by id
 */
router.get("/:id", productController.fetchProductById);

/**
 * POST /products
 * Create product
 */
router.post("/", productController.createProduct);

/**
 * PUT /products
 * Update product
 */
router.put("/", productController.updateProduct);

/**
 * DELETE /products
 * Delete product
 */
router.delete("/", productController.deleteProduct);

export default router;
