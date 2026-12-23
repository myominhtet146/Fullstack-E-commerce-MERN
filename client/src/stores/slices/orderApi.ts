import type { Order, OrderItem } from "@/types/order";
import { apiSlice } from "./api";

export type ConfirmOrderResponse =
  | {
      status: "processing";
      message: string;
    }
  | {
      status: "completed";
      order: Order;
    };

export const orderApiSlice = apiSlice.injectEndpoints({
    endpoints : (builder)=>({
        createCheckoutSession : builder.mutation<{url : string}, {items : OrderItem[], bill : Number}>({
            query : (data)=>({
                url : "/create-order",
                method : "post",
                body : data
            })
        }),
        confirmSession : builder.query<ConfirmOrderResponse, string>({
            query : (session_id)=> ({
                url : `/confirm-order/${session_id}`
            })
        }),
        getOrderByUserId : builder.query<Order[], undefined>({
            query : ()=> "/orders",
            providesTags : ["Order"]
        }),
        getAllOrders : builder.query<Order[], undefined>({
            query : ()=> "/orders/all",
            providesTags : ["Order"]
        }),
        changeOrderStatus : builder.mutation({
            query : ({orderId, status})=>({
                url : `/orders/${orderId}`,
                method : "put",
                body : {status}
            }),
            invalidatesTags : ["Order"]
        })
    })
})

export const {useCreateCheckoutSessionMutation, useConfirmSessionQuery, useGetOrderByUserIdQuery, useGetAllOrdersQuery, useChangeOrderStatusMutation} = orderApiSlice