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
    const products = await Product.find();
    return res
      .status(200)
      .json({ message: "Products fetched successfully", data: { products } });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};
