import { body, param } from "express-validator";

export const createOrderValidator = [
  body("items")
    .isArray({ min: 1 })
    .withMessage("items must be a non-empty array"),

  body("items.*.productId")
    .notEmpty()
    .withMessage("productId is required for each item")
    .isMongoId()
    .withMessage("productId must be a valid MongoDB ObjectId"),

  body("items.*.name")
    .trim()
    .notEmpty()
    .withMessage("Item name is required")
    .isString()
    .withMessage("Item name must be a string"),

  body("items.*.price")
    .notEmpty()
    .withMessage("Item price is required")
    .isFloat({ min: 0 })
    .withMessage("Item price must be a non-negative number"),

  body("items.*.quantity")
    .notEmpty()
    .withMessage("Item quantity is required")
    .isInt({ min: 1 })
    .withMessage("Item quantity must be an integer of at least 1"),

  body("items.*.size")
    .trim()
    .notEmpty()
    .withMessage("Item size is required")
    .isString()
    .withMessage("Item size must be a string"),

  body("items.*.color")
    .trim()
    .notEmpty()
    .withMessage("Item color is required")
    .isString()
    .withMessage("Item color must be a string"),

  body("bill")
    .notEmpty()
    .withMessage("bill is required")
    .isFloat({ min: 0 })
    .withMessage("bill must be a non-negative number"),
];

export const confirmSessionIdValidator = [
  param("session_id").notEmpty().withMessage("Valid session id is required.")
];

export const orderIdValidator = [
  param("orderId").isMongoId().withMessage("Invalid order id")
];

export const orderStatusValidator = [
  body("status").notEmpty().isIn(["pending", "paid", "shipped", "delivered", "cancelled"]).withMessage("Invalid order status")
]