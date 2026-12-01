import { Router } from "express";
import {
  authenticate,
  authenticateSeller,
} from "../middlewares/auth.middleware.js";
import {
  createProduct,
  getAllProducts,
  listProduct,
  unlistProduct,
} from "../controllers/product.controller.js";
import upload from "../config/multer.js";
import {
  createProductValidator,
  unlistProductValidator,
} from "../validators/product.validator.js";

const router = Router();

/**
 * @method POST
 * @access protected - seller only
 * @route /api/products/create
 * @description create a new product in the database
 *
 */
router.post(
  "/create",
  authenticate,
  authenticateSeller,
  upload.array("images"),
  (req, res, next) => {
    req.body?.price && (req.body.price = JSON.parse(req.body.price));
    req.body?.sizes && (req.body.sizes = JSON.parse(req.body.sizes));
    next();
  },
  createProductValidator,
  createProduct,
);

/**
 *
 * @endpoint //api/products
 * @access //users
 * @description get all published products - users only
 */
router.get("/", authenticate, getAllProducts);

/**
 *
 * @endpoint //api/products/seller
 * @access //seller
 * @description get all published and unPublished products - seller only
 */
router.get("/seller", authenticate, authenticateSeller, listProduct);

/**
 * @method Get
 * @access protected admin only
 * @route /unlist/:id
 * @description unlist a product from the store
 */

router.get(
  "/unlist/:id",
  authenticate,
  authenticateSeller,
  unlistProductValidator,
  unlistProduct,
);
export default router;
