import { Router } from "express";
import { isAdmin, protect } from "../middlewares/authMiddleware.js";
import { changeOrderStatus, confirmSessionId, createOrderAndCheckoutSession, getAllOrders, getOrderByUser } from "../controllers/order.js";
import { confirmSessionIdValidator, createOrderValidator, orderIdValidator, orderStatusValidator } from "../validators/order.js";
import { validateRequest } from "../middlewares/validateRequest.js";

const router = Router()

router.post("/create-order", protect, createOrderValidator, validateRequest, createOrderAndCheckoutSession);
router.get("/confirm-order/:session_id", protect, confirmSessionIdValidator, validateRequest, confirmSessionId);
router.get("/orders", protect, getOrderByUser)
router.get("/orders/all", protect, isAdmin, getAllOrders)
router.put("/orders/:orderId", orderIdValidator, orderStatusValidator, validateRequest, protect, isAdmin, changeOrderStatus)

export default router;