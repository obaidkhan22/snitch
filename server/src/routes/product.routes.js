import { Router } from "express";
import { authenticate } from "../middlewares/auth.middleware.js";
import {
  createProduct,
  getAllProducts,
} from "../controllers/product.controller.js";
import upload from "../config/multer.js";
import { createProductValidator } from "../validators/product.validator.js";

const router = Router();

router.post(
  "/create",
  authenticate,
  (req, res, next) => {
    if (req.user.role !== "seller")
      return res
        .status(403)
        .json({ message: "You don't have the permission to create product" });
    next();
  },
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
 *
 */

router.get("/", authenticate, getAllProducts);
export default router;
