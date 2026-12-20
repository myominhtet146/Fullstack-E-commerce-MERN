import { ArrowRight, ShieldCheck, ShoppingBag, Truck, X } from "lucide-react";
import CartItem from "./CartItem";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/stores";
import { clearCart } from "@/stores/slices/cart";
import { Button } from "../ui/button";
import { useCreateCheckoutSessionMutation } from "@/stores/slices/orderApi";

interface CartDrawerProps {
  isCartOpen: boolean;
  toggleCart(): void;
}

function CartDrawer({ isCartOpen, toggleCart }: CartDrawerProps) {
  const products = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();
  const [createCheckoutSession, { isLoading }] =
    useCreateCheckoutSessionMutation();

  const subtotal = products.reduce((total, product) => {
    return total + Number(product.price) * Number(product.quantity);
  }, 0);

  const subitem = products.reduce((total, product) => {
    return total + Number(product.quantity);
  }, 0);

  const bill = products.reduce(
    (sum, item) => sum + Number(item.price) * item.quantity,
    0,
  );

  const checkoutHandler = async () => {
    try {
      const items = products.map((product) => ({
        productId: product.productId,
        name: product.name,
        price: Number(product.price),
        instock_count : Number(product.instock_count),
        quantity: Number(product.quantity),
        size: product.size,
        color: product.color,
      }));

      const {url} = await createCheckoutSession({
        items,
        bill,
      }).unwrap();

      window.location.href = url
    } catch (error) {
      console.error("Checkout Error:", error);
    }
  };

  return (
    <>
      {/* background */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-black/50 backdrop-blur-[0.5px] transition-opacity duration-300 ${isCartOpen ? "visible opacity-100" : "invisible opacity-0 pointer-events-none"}`}
      >
        {/* cart drawer */}
        <aside
          className={`fixed top-0 right-0 z-50 flex w-full h-dvh flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out sm:max-w-md lg:max-w-lg ${isCartOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          {/* header */}
          <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-4 py-5 sm:px-7">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-gray-900">
                YOUR CART
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {products.length > 0 ? products.length : "No"} items in your
                cart
              </p>
            </div>

            <div className="flex items-center gap-3">
              {products.length > 2 && (
                <Button
                  type="button"
                  size={"sm"}
                  variant={"destructive"}
                  onClick={() => dispatch(clearCart())}
                  className="p-2 text-sm font-semibold bg-red-500 hover:bg-red-600 transition-colors text-white cursor-pointer"
                >
                  Clear All
                </Button>
              )}

              <button
                type="button"
                onClick={toggleCart}
                aria-label="Close cart"
                className="rounded-full bg-gray-50 p-2 transition-colors duration-300 hover:bg-gray-200 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* scroll products */}
          <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-7">
            {products.length === 0 ? (
              <div className="flex flex-col min-h-[55vh] items-center justify-center text-center gap-3">
                <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
                  <ShoppingBag size={34} className="text-gray-500" />
                </div>
                <h3 className="text-gray-900 text-lg font-bold mb-2">
                  Your cart is empty
                </h3>
                <p className="max-w-xs text-sm leading-6 text-gray-500">
                  Looks like you haven't added anything to your bag yet.
                </p>
                <Link
                  to={"/products/filter"}
                  onClick={toggleCart}
                  className=" inline-flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800"
                >
                  Explore Products <ArrowRight size={16} />
                </Link>
              </div>
            ) : (
              <>
                {/* Shipping message */}
                <div className="mb-5 flex items-start gap-3 rounded-xl bg-gray-50 p-3.5">
                  <Truck size={20} className="mt-0.5 shrink-0 text-gray-700" />
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      Your style, delivered
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-500">
                      Shipping fees will be calculated at checkout.
                    </p>
                  </div>
                </div>

                {/* cart items */}
                <div className="divided-y divide-gray-100">
                  {products.map((product) => (
                    <CartItem
                      name={product.name}
                      image={product.image}
                      price={Number(product.price)}
                      size={product.size}
                      color={product.color}
                      key={product.key!}
                      productKey={product.key!}
                      quantity={product.quantity}
                      instock_count={product.instock_count}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* checkout summary */}
          {products.length > 0 && (
            <div className="shrink-0 border-t border-gray-200 bg-white px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:px-7">
              <div className="mb-4 space-y-3">
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Subitems</span>
                  <span className="font-medium text-gray-900">{subitem}</span>
                </div>

                {/* Subtotal */}
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">
                    {subtotal.toLocaleString()} MMK
                  </span>
                </div>

                {/* Shipping */}
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900">
                    Calculated at checkout
                  </span>
                </div>

                {/* Total */}
                <div className="flex justify-between border-t border-gray-100 pt-3">
                  <span className="text-base font-bold text-gray-900">
                    Total
                  </span>
                  <span className="text-lg font-bold text-gray-900">
                    {bill.toLocaleString()} MMK
                  </span>
                </div>
              </div>

              <button
                className="flex items-center justify-center gap-2 bg-black text-white w-full rounded-full py-4 px-5 text-sm font-semibold transition hover:bg-gray-800 cursor-pointer"
                onClick={checkoutHandler}
                disabled={isLoading}
              >
                {isLoading ? "Processing to Checkout" : "Proceed to Checkout"}
                <ArrowRight size={18} />
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-gray-500">
                <ShieldCheck size={15} />
                Secure checkout
              </p>
            </div>
          )}
        </aside>
      </div>
    </>
  );
}

export default CartDrawer;
