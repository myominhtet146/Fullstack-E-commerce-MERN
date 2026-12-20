import { Router } from "express";
import {
  createProduct,
  deleteProduct,
  getFeaturedProducts,
  getNewProducts,
  getProductsById,
  getProductsMeta,
  getProductsWithFilters,
  updateProduct,
} from "../controllers/product.js";
import { isAdmin, protect } from "../middlewares/authMiddleware.js";
import {
  deleteProductValidator,
  updateProductValidator,
} from "../validators/product.js";
import { validateRequest } from "../middlewares/validateRequest.js";
import { upload } from "../utils/upload.js";

const router = Router();

router.post(
  "/products",
  protect,
  isAdmin,
  upload.array("images"),
  createProduct,
);
router.put(
  "/products/:id",
  protect,
  isAdmin,
  upload.array("images"),
  updateProduct,
);
router.delete("/products/:id", protect, isAdmin, deleteProductValidator, validateRequest, deleteProduct);
router.get("/products", getProductsWithFilters);
router.get("/products/new", getNewProducts);
router.get("/products/featured", getFeaturedProducts);
router.get("/products/:id", getProductsById);
router.get("/filters/meta", getProductsMeta)

export default router;
