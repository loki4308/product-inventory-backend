import db from "../models/index.js";

//POST METHOD
export const saveProduct = async (product) => {
  const savedProduct = await db.models.Product.create({
    name: product.name,
    price: product.price
  });

  return savedProduct;
};

//GET METHOD
export const fetchAllProduct = async () => {
  const products = await db.models.Product.findAll();
  return products;
}

//PUT Method
export const updateProductById = async (id, updateData) => {
  const product = await db.models.Product.findByPk(id);

  if (!product) {
    return null;
  }

  await product.update({
    name: updateData.name ?? product.name,
    price: updateData.price ?? product.price
  });

  return product;
};

//DELETE Method
export const deleteProductById = async (id) => {
  const product = await db.models.Product.findByPk(id);

  if (!product) {
    return false;
  }

  await product.destroy();
  return true;
};