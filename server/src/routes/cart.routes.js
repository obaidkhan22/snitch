import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { addToCartValidator } from "../validators/cart.validator.js";
import { addToCart, getCart } from "../controllers/cart.controller.js";
const router = Router();

/**
 * @method POST
 * @route api/cart
 * @access protected
 * @description add a product into cart
 *
 *
 */

router.post("/", authenticate, addToCartValidator, addToCart);

/**
 * @method GET
 * @route /api/cart
 * @access protected
 * @description get user's cart data
 */

router.get("/", authenticate, getCart);

export default router;
