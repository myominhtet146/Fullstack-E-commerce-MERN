import mongoose, { Schema } from "mongoose";
import { OrderItemSchema } from "./order.js";

const tempCartSchema = new Schema({
    userId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    items : {
        type : [OrderItemSchema],
        required : true
    },
    expiresAt : {
        type : Date,
        default : ()=> new Date(Date.now() + 30 * 60 * 1000),
        index : {expires : 0}
    }
})

export const TempCart = mongoose.model("TempCart", tempCartSchema)