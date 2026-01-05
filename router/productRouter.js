import express from "express";
import { addProduct, getAllProducts, updateProduct, deleteProduct } from "../controllers/productController.js";
import authenticateToken from "../middlewares/authMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /products:
 *   post:
 *     summary: Add a new product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Laptop
 *               price:
 *                 type: number
 *                 example: 75000
 *     responses:
 *       201:
 *         description: Product created successfully
 *       403:
 *         description: Access denied
 */
// POST
router.post("/",authenticateToken, addProduct);


/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get all products
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of products
 *       401:
 *         description: Unauthorized
 */
// GET
router.get("/", authenticateToken, getAllProducts);

/**
 * @swagger
 * /products/{id}:
 *   put:
 *     summary: Update an existing product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Product ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Updated Laptop
 *               price:
 *                 type: number
 *                 example: 72000
 *     responses:
 *       200:
 *         description: Product updated successfully
 *       400:
 *         description: Invalid product id
 *       401:
 *         description: Unauthorized (token missing or invalid)
 *       403:
 *         description: Access denied
 *       404:
 *         description: Product not found
 */
// PUT
router.put("/:id",authenticateToken, updateProduct);

/**
 * @swagger
 * /products/{id}:
 *   delete:
 *     summary: Delete a product
 *     tags: [Products]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Product ID
 *     responses:
 *       200:
 *         description: Product deleted successfully
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Access denied
 *       404:
 *         description: Product not found
 */
// DELETE
router.delete("/:id",authenticateToken, deleteProduct);

export default router;
