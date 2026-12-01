import Product from "../models/product.model.js";
import Cart from "../models/cart.model.js";
export const addToCart = async (req, res) => {
  try {
    const { product: productId, quantity, size } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const selectedSize = product.sizes.find((s) => s.size === size);
    if (!selectedSize) return res.status(404).json({ message: "Invalid Size" });
    console.log(selectedSize);
    if (selectedSize.stock < quantity) {
      return res.status(400).json({ message: "Insufficient stock" });
    }

    let cart =
      (await Cart.findOne({ user: req.user.userId })) ??
      (await Cart.create({ user: req.user.userId }));
    const productInCart = cart.products.find(
      (p) => p.product.toString === productId && p.size === size,
    );

    if (productInCart) {
      if (productInCart.quantity + quantity > selectedSize.stock)
        return res.status(400).json({ message: "Insufficient stock" });

      await Cart.updateOne(
        {
          user: req.user.userId,
          "products.product": productId,
          "products.size": size,
        },
        { $inc: { "products.&.product": quantity } },
      );
    }

    await Cart.findOneAndUpdate(
      { user: req.user.userId },
      {
        $push: {
          products: {
            product: productId,
            quantity,
            size,
          },
        },
      },
    );

    return res
      .status(200)
      .json({ message: "Product added to cart successfully" });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal server error", error });
  }
};

export const getCart = async (req, res) => {
  try {
    const cart =
      (await Cart.findOne({ user: req.user.userId })) ??
      (await Cart.create({ user: req.user.userId }));
    return res
      .status(200)
      .json({ message: "Cart data retrived successfully", cart: { cart } });
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
};
