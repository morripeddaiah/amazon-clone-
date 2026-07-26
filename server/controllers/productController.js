const Product = require("../models/Product");

// ======================================
// Get All Products
// ======================================
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.status(200).json(products);
  } catch (error) {
    console.error("GET PRODUCTS ERROR");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Get Single Product
// ======================================
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json(product);

  } catch (error) {
    console.error("GET PRODUCT ERROR");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// Create Product
// ======================================
exports.createProduct = async (req, res) => {
  try {

    console.log("========== CREATE PRODUCT ==========");
    console.log("BODY =>", req.body);
    console.log("FILE =>", req.file);

    let imageUrl = "";
    if (req.file) {
      if (req.file.path.startsWith("http")) {
        imageUrl = req.file.path;
      } else {
        imageUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      }
    }

    const product = new Product({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      brand: req.body.brand || "Generic",
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      rating: Number(req.body.rating || 0),
      image: imageUrl,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: "Product Added Successfully",
      product,
    });

  } catch (error) {

    console.error("========== CREATE PRODUCT ERROR ==========");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
      body: req.body,
      file: req.file,
    });

  }
};

// ======================================
// Update Product
// ======================================
exports.updateProduct = async (req, res) => {
  try {

    const updateData = {
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      brand: req.body.brand,
      price: Number(req.body.price),
      stock: Number(req.body.stock),
      rating: Number(req.body.rating),
    };

    if (req.file) {
      if (req.file.path.startsWith("http")) {
        updateData.image = req.file.path;
      } else {
        updateData.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
      }
    }

    const product = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
      }
    );

    res.status(200).json({
      success: true,
      message: "Product Updated Successfully",
      product,
    });

  } catch (error) {

    console.error("UPDATE PRODUCT ERROR");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ======================================
// Delete Product
// ======================================
exports.deleteProduct = async (req, res) => {
  try {

    await Product.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Product Deleted Successfully",
    });

  } catch (error) {

    console.error("DELETE PRODUCT ERROR");
    console.error(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
