import { body, param } from "express-validator";
import mongoose from "mongoose";

// export const createProductValidator = [
//   body("name").notEmpty().withMessage("Name is required."),
//   body("description").notEmpty().withMessage("Description is required."),
//   body("price").isNumeric().withMessage("Price is required."),
//   body("instock_count").isInt().withMessage("Instock_count must be integer."),
//   body("category").notEmpty().withMessage("Category is required."),
//   body("sizes").isArray({ min: 1 }).withMessage("Sizes must be array."),
//   body("colors").isArray({ min: 1 }).withMessage("Colors must be array."),
//   body("images").isArray({ min: 1 }).withMessage("Images must be array."),
//   body("images.*.file").notEmpty().withMessage("Each image must have file."),
//   body("images.*.preview").notEmpty().withMessage("Each image must have preview."),
//   body("is_new_arrival").isBoolean().withMessage("Is_new_arrival is required"),
//   body("is_feature").isBoolean().withMessage("Is_feature is required."),
//   body("rating_count").isInt().withMessage("Rating_count must be integer."),
// ];

export const updateProductValidator = [
  body("name").optional().notEmpty().withMessage("Name cannot be empty."),

  body("description")
    .optional()
    .notEmpty()
    .withMessage("Description cannot be empty."),

  body("price").optional().isNumeric().withMessage("Price must be numeric."),

  body("instock_count")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Instock_count must be a non-negative integer."),

  body("category")
    .optional()
    .notEmpty()
    .withMessage("Category cannot be empty."),

  body("sizes")
    .optional()
    .isArray({ min: 1 })
    .withMessage("Sizes must be a non-empty array."),

  body("colors")
    .optional()
    .isArray({ min: 1 })
    .withMessage("Colors must be a non-empty array."),

  body("images")
    .optional()
    .isArray({ min: 1 })
    .withMessage("Images must be a non-empty array."),

  body("images.*.url")
    .if(body("images").exists())
    .notEmpty()
    .withMessage("Each image must have a URL."),

  body("images.*.public_alt")
    .if(body("images").exists())
    .notEmpty()
    .withMessage("Each image must have public_alt."),

  body("is_new_arrival")
    .optional()
    .isBoolean()
    .withMessage("Is_new_arrival must be a boolean."),

  body("is_feature")
    .optional()
    .isBoolean()
    .withMessage("Is_feature must be a boolean."),

  body("rating_count")
    .optional()
    .isInt({ min: 0 })
    .withMessage("Rating_count must be a non-negative integer."),
];

export const deleteProductValidator = [
  param("id").notEmpty().withMessage("Product ID is required.").custom((value)=> mongoose.Types.ObjectId.isValid(value)).withMessage("Invalid product ID.")
];


