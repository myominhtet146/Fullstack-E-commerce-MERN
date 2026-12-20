import express, {
  json,
  urlencoded,
  type Request,
  type Response,
} from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";
import { connectDB } from "./db/dbConnect.js";
import userRoutes from "./routes/user.js";
import productRoutes from "./routes/product.js";
import orderRoutes from './routes/order.js'
import errorHandler from "./middlewares/errorHandler.js";
import Stripe from "stripe";
import { Order } from "./models/order.js";
import { TempCart } from "./models/tempCart.js";
import mongoose from "mongoose";
import { Product } from "./models/product.js";

dotenv.config({
  path: ".env",
});

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);

const stripeClient = new Stripe(
  process.env.STRIPE_SECRET_KEY!
);

const endpointSecret = process.env.WEBHOOK_SECRET;

app.post(
  "/stripe/webhook",
  express.raw({ type: "application/json" }),
  async(req: Request, res: Response) => {
    let notification = req.body;
    if (endpointSecret) {
      const signature = req.headers["stripe-signature"];

      try {
        if (!signature) {
          throw new Error("Signature not found.");
        }
        notification = stripeClient.parseEventNotification(
          req.body,
          signature,
          endpointSecret,
        );
      } catch (err: any) {
        console.log(`Webhook signature verification failed.`, err.message);
        return res.sendStatus(400);
      }
    }

    try {
      switch (notification.type) {
        case "v1.checkout.session.completed": {
          // Fetch the current version of the related object
          const session = await notification.fetchRelatedObject();

          const userId = session.metadata.customerId
          const email = session.metadata.customer
          const bill = Number(session.metadata.bill)
          const tempCartId = session.metadata.tempCartId

          if(!userId || !email || !bill || !tempCartId){
            throw new Error("Missing some metadata.")
          }

          const existingOrder = await Order.findOne({
            stripeSessionId : session.id
          })

          if(existingOrder){
            return res.send()
          }

          const dbSession = await mongoose.startSession()
          dbSession.startTransaction()

          try {
            const tempCart = await TempCart.findById(tempCartId).session(dbSession)

            if (!tempCart || !tempCart.items.length) {
              throw new Error("TempCart not found or empty.");
            }

            for(const item of tempCart.items){
              const updatedProduct = await Product.findOneAndUpdate(
                {
                  _id : item.productId,
                  instock_count : {$gte : item.quantity}
                },
                {
                  $inc : {instock_count : -item.quantity}
                },
                {session : dbSession, new : true}
              );

              if (!updatedProduct) {
                throw new Error(`Product ${item.productId} is out of stock.`);
              }
            }

            await Order.create(
              [
                {
                  userId,
                  customer : email,
                  bill,
                  paymentIntentId : session.payment_intent,
                  stripeSessionId : session.id,
                  items : tempCart?.items!,
                  status : "paid"
                }
              ],
              {session : dbSession}
            );

            await TempCart.findByIdAndDelete(tempCartId).session(dbSession)

            await dbSession.commitTransaction()
          } catch (error) {
            await dbSession.abortTransaction()
            throw error
          } finally{
            dbSession.endSession()
          }

          break;
        }

        default:
          console.log(`Unhandled event type ${notification.type}.`);
      }
    } catch (err : any) {
      console.log(`Webhook handler failed.`, err.message);
      return res.sendStatus(500);
    }

    res.send();
  },
);


app.use(json({ limit: "10mb" }));
app.use(urlencoded({ extended: true, limit: "10mb" }));
app.use(cookieParser());


// user routes
app.use("/api", userRoutes);
// product routes
app.use("/api", productRoutes);
// order routes
app.use("/api", orderRoutes)

app.use(errorHandler);

const PORT = process.env.PORT || "4000";

app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on PORT : ${PORT}`);
});
