import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import { addToCartValidator } from "../validators/cart.validator.js";
const router = Router();

/**
 * @method POST
 * @route api/cart
 * @access protected
 * @description add a product into cart
 *
 *
 */

router.post("/", authenticate, addToCartValidator, (req, res) => {});

export default router;
