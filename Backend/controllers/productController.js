const Product = require("../models/Product");

// GET ALL PRODUCTS
const getProducts = async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json({
      success: true,
      count: products.length,
      products
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch products.",
      error: error.message
    });
  }
};

// GET SINGLE PRODUCT
const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    res.status(200).json({
      success: true,
      product
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch product.",
      error: error.message
    });
  }
};

// ADD NEW PRODUCT
const createProduct = async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      deposit,
      image,
      description
    } = req.body;

    const product = await Product.create({
      name,
      category,
      price,
      deposit,
      image,
      description
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully!",
      product
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add product.",
      error: error.message
    });
  }
};

// ADMIN: UPDATE PRODUCT
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully!",
      product
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to update product.",
      error: error.message
    });
  }
};

// ADMIN: DELETE PRODUCT
const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found."
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully!"
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to delete product.",
      error: error.message
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};