import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "@/stores/slices/cart";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";

interface CartItemProps {
  name: string;
  image: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  instock_count : number;
  productKey: string;
}

function CartItem({
  name,
  image,
  size,
  color,
  price,
  quantity,
  instock_count,
  productKey,
}: CartItemProps) {
  const dispatch = useDispatch();
  const isMaxStock = quantity >= instock_count

  return (
    <article className="flex gap-3 py-5 sm:gap-4">
      {/* image */}
      <div className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-gray-100 sm:h-32 sm:w-28">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition duration-300 hover:scale-105"
        />
      </div>

      {/* details */}
      <div className="flex flex-col flex-1 justify-between min-w-0">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm line-clamp-2 font-semibold leading-5 text-gray-900 sm:text-base">
              {name}
            </h3>
            <button
              type="button"
              className="shrink-0 text-gray-400 rounded-full p-2 transition hover:bg-red-50 hover:text-red-600 cursor-pointer"
            >
              <Trash2 size={17} onClick={() => dispatch(removeFromCart(productKey))} />
            </button>
          </div>

          <p className="mt-1.5 text-xs text-gray-500 sm:text-sm">
            Size : {size} <span className="mx-2 text-gray-300">|</span> Color :{" "}
            {color}
          </p>
        </div>

        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 text-sm font-bold text-gray-900 sm:text-base">
              {price} MMK
            </p>
          </div>

          {/* Quantity controls */}
          <div className="flex h-9 items-center rounded-full border border-gray-200 bg-white">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30"
              onClick={() => dispatch(decreaseQuantity(productKey))}
            >
              <Minus size={14} />
            </button>

            <span className="min-w-6 text-center text-sm font-semibold text-gray-900">
              {quantity}
            </span>

            <button
              type="button"
              disabled={isMaxStock}
              className="flex h-9 w-9 items-center justify-center rounded-full text-gray-700 transition hover:bg-gray-100"
              onClick={() => dispatch(increaseQuantity(productKey))}
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

export default CartItem;
