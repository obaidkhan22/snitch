import { uploadFile } from "../services/storage.service.js";
import Product from "../models/product.model.js";
export const createProduct = async (req, res) => {
  const { title, description, price, sizes } = req.body;
  try {
    const filesURLs = [];
    for (let i = 0; i < req.files.length; i++) {
      const response = await uploadFile({
        buffer: req.files[i].buffer,
        fileName: req.files[i].originalname,
      });
      filesURLs.push(response.url);
    }
    const product = await Product.create({
      title,
      description,
      price: { amount: price.amount, currency: price.currency },
      sizes,
      images: filesURLs,
      seller: req.user.userId,
    });
    return res.status(201).json({
      message: "Product created successfully",
      data: { product },
    });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find({ isPublished: true });
    return res
      .status(200)
      .json({ message: "Products fetched successfully", data: { products } });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const unlistProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById(id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    product.isPublished = false;
    await product.save();
    return res.status(200).json({ message: "Product unlisted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};

export const listProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await Product.findById({});
    if (!product) return res.status(404).json({ message: "Product not found" });
    product.isPublished = false;
    await product.save();
    return res.status(200).json({ message: "Product unlisted successfully" });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
