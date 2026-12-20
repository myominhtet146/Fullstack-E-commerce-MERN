export type OrderItem = {
    productId : string
    name : string
    quantity : number
    price : number
    color : string
    size : string
} 

export type Order = {
    _id : string
    userId : string
    items : OrderItem[]
    bill : number
    status : "pending" | "paid" | "delivered" | "cancelled"
    createdAt : string
    updatedAt : string
    customer : string
}