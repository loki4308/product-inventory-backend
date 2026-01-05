import { saveProduct, fetchAllProduct, updateProductById, deleteProductById } from "../services/productService.js";
import AppError from "../utils/AppError.js";

export const addProduct =  async (req, res) => {
  const product = req.body;

  const savedProduct = await saveProduct(product);

  res.status(201).json({
    message: "Product added successfully",
    savedProduct
  });
};

export const getAllProducts = async (req, res, next) => {
    try{
        const user = req.user;
        const products = await fetchAllProduct();

        if (!products || products.length === 0) {
            throw new AppError("Product not found", 404);
          }

        res.status(200).json({
            message: `Welcome ${user.role} ${user.username}`,
            products: products
        });
    }
    catch (error){
        next(error)
    }
}

export const updateProduct = async (req, res, next) => {
    try {
        const productId = Number(req.params.id);
        const updateData = req.body;
    
        const updatedProduct = await updateProductById(
          productId,
          updateData
        );

        if (!updatedProduct) {
          throw new AppError("Product not found", 404);
        }

        res.status(200).json({
          message: "Product updated successfully",
          product: updatedProduct
        });
      } catch (error) {
        next(error);
      }
}

export const deleteProduct = async (req, res, next) => {
    try {
      const productId = Number(req.params.id);
  
      const deleted = await deleteProductById(productId);
  
      if (!deleted) {
        throw new AppError("Product not found", 404);
      }
  
      res.status(200).json({
        message: "Product deleted successfully"
      });
    } catch (error) {
      next(error);
    }
  };