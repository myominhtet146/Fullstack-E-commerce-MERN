import type { Request, Response } from "express";
import type { AuthRequest } from "../middlewares/authMiddleware.js";
import asyncHandler from "../utils/asyncHandler.js";
import Stripe from "stripe";
import { Order, type OrderItem } from "../models/order.js";
import { TempCart } from "../models/tempCart.js";
import { Types } from "mongoose";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-10-28.endive",
});

// @route post -> api/create-order
// @desc add new order and request stripe session
// @access private/user
export const createOrderAndCheckoutSession = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const { items, bill } = req.body;
    const customer = req.user;

    const line_items = items.map((item: OrderItem) => ({
      price_data: {
        currency: "usd",
        product_data: {
          name: item.name,
          metadata: {
            productId: item.productId,
            color: item.color,
            size: item.size,
          },
        },
        unit_amount: Math.round(item.price * 100),
      },
      quantity: item.quantity,
    }));

    const tempCart = await TempCart.create({
      items,
      userId: customer?._id.toString()!,
    });

    const session = await stripe.checkout.sessions.create({
      allowed_payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: `${process.env.CLIENT_URL}/order-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/order-cancelled`,
      metadata: {
        customerId: customer?._id.toString()!,
        bill: bill.toString(),
        customer: customer?.email.toString()!,
        tempCartId: tempCart.id,
      },
    });

    res.status(200).json({ url: session.url });
  },
);

// @route get -> api/confirm-order/session_id
// @desc confirm session id and send back order information
// @access private/user
export const confirmSessionId = asyncHandler(
  async (req: Request, res: Response) => {
    const session_id = req.params.session_id;
    const session = await stripe.checkout.sessions.retrieve(
      session_id as string,
    );

    if (!session || session.payment_status !== "paid") {
      res.status(200).json({
        status: "processing",
        message: "Payment is being verified.",
      });
      return
      
    }

    const order = await Order.findOne({ stripeSessionId: session.id });

    if (!order) {
      res.status(200).json({
        status: "processing",
        message: "Your order is being created.",
      });
      return
    }

    res.status(200).json({status : "completed", order});
  },
);

// @route get -> api/orders
// @desc get user by current user id
// @access private/user
export const getOrderByUser = asyncHandler(
  async (req: AuthRequest, res: Response) => {
    const userId = req.user?._id;

    if (!userId) {
      res.status(401).json({ message: "User not authorized." });
    }

    const orders = await Order.find({
      userId: new Types.ObjectId(userId?.toString()),
    }).sort({ createdAt: -1 });
    res.status(200).json(orders);
  },
);

// @route get -> api/orders/all
// @desc get all orders
// @access private/admin
export const getAllOrders = asyncHandler(
  async (req: Request, res: Response) => {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.status(200).json(orders);
  },
);

// @route put -> api/orders/:orderId
// @desc change order status
// @access private/admin
export const changeOrderStatus = asyncHandler(
  async (req: Request, res: Response) => {
    const { orderId } = req.params;
    const { status } = req.body;

    const updatedOrder = await Order.findByIdAndUpdate(
      orderId,
      { status },
      { returnDocument: "after" },
    );

    if (!updatedOrder) {
      throw new Error("Order not found.");
    }

    res.status(200).json(updatedOrder);
  },
);
