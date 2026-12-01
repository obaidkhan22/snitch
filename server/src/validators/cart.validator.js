import { body, validationResult } from "express-validator";

export const addToCartValidator = [
  body("product")
    .exists()
    .withMessage("Product ID is required")
    .bail()
    .isString()
    .withMessage("Product ID must be a string")
    .bail()
    .isMongoId()
    .withMessage("Product ID must be a valid ID"),
  body("quantity")
    .exists()
    .withMessage("Quantity is required")
    .bail()
    .isInt({ min: 1 })
    .withMessage("Quantity must be an integer bigger than 0")
    .bail(),
  body("size")
    .exists()
    .withMessage("Size is required")
    .bail()
    .isString()
    .withMessage("Size must be a string")
    .isIn(["XS", "S", "M", "L", "XL", "XXL"])
    .withMessage("Size must be one of these. 'XS','S','M','L','XL','XXL'"),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty())
      return res
        .status(400)
        .json({ message: "Invalid cart data", errors: errors.array() });
    next();
  },
];
