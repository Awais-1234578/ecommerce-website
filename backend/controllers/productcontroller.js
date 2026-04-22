const Product = require("../Models/Product");

const getAllProducts = async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getHomeProducts = async (_req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).limit(4);
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found." });
    res.status(200).json(product);
  } catch (error) {
    res.status(500).json({ message: "Server error.", error: error.message });
  }
};

const createProduct = async (req, res) => {
  try {
    const { title, category, price, description } = req.body;
    if (!req.file) return res.status(400).json({ message: "Image is required." });

    const imagePath = req.file.path.replace(/\\/g, "/");
    const product = await Product.create({
      title, category, price, description, image: imagePath,
    });
    res.status(201).json({ message: "Created!", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    // Check if ID is valid
    let product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found in DB." });

    // Fields update karein
    const updateData = {
      title: req.body.title || product.title,
      category: req.body.category || product.category,
      price: req.body.price || product.price,
      description: req.body.description || product.description,
    };

    if (req.file) {
      updateData.image = req.file.path.replace(/\\/g, "/");
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true }
    );

    res.status(200).json({ message: "Updated!", product: updatedProduct });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) return res.status(404).json({ message: "Not found." });
    res.status(200).json({ message: "Deleted!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getAllProducts, getHomeProducts, getProductById, createProduct, updateProduct, deleteProduct };