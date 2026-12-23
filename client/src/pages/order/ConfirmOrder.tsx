import Loader from "@/components/Loader";
import { clearCart } from "@/stores/slices/cart";
import { useConfirmSessionQuery } from "@/stores/slices/orderApi";
import {
  AlertCircle,
  ArrowRight,
  CircleCheck,
  Home,
  Package,
  ShoppingBag,
} from "lucide-react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";

function ConfirmOrder() {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const dispatch = useDispatch();

  const { data, isLoading, isError, error } = useConfirmSessionQuery(
    sessionId ?? "",
    {
      skip: !sessionId,
    },
  );

  useEffect(() => {
    if (data) {
      dispatch(clearCart());
    }

    if (isError) {
      console.error("Confirm order error : ", error);
    }
  }, [data, dispatch, isError, error]);

  if (isLoading) {
    return <Loader />;
  }

  if (!sessionId) {
    return <p>Session ID is missing.</p>;
  }

  if (isLoading || data?.status === "processing") {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center gap-3">
        <Loader />
        <p className="text-sm text-gray-500">
          Your payment was received. We are confirming your order...
        </p>
      </div>
    );
  }

  // Missing session ID or failed confirmation
  if (isError || !data) {
    return (
      <div className="min-h-[70vh] bg-slate-50 px-4 py-12 flex items-center justify-center">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg">
          <AlertCircle className="mx-auto mb-4 h-16 w-16 text-red-500" />

          <h1 className="text-2xl font-bold text-slate-900">
            Unable to Confirm Order
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            We couldn't verify your payment or order. Please check your order
            history before trying again.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white transition hover:bg-slate-800"
          >
            <Home size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  if (data.status === "completed") {
    const order = data.order;

    return (
      <div className="min-h-screen bg-slate-50 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Success Section */}
          <div className="rounded-2xl bg-white px-5 py-10 text-center shadow-sm sm:px-10 sm:py-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 sm:h-24 sm:w-24">
              <CircleCheck
                className="h-12 w-12 text-green-600 sm:h-16 sm:w-16"
                strokeWidth={1.8}
              />
            </div>

            <span className="mt-6 inline-flex items-center rounded-full bg-green-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-green-700">
              Payment Successful
            </span>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Thank You for Your Purchase!
            </h1>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
              Your order has been successfully placed. We're getting your items
              ready and will notify you when your order is on its way.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                <ShoppingBag size={18} />
                Continue Shopping
              </Link>

              <Link
                to="/orders"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                View My Orders
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>

          {/* Order Summary */}
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="border-b border-slate-100 p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100">
                  <Package className="h-5 w-5 text-slate-700" />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                    Order Summary
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Thank you for shopping with FASHION VIBE.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-7">
              <h3 className="mb-4 text-sm font-semibold text-slate-500">
                ORDER ITEMS ({order.items.length})
              </h3>

              <div className="space-y-4">
                {order?.items.map((product, index) => {
                  const subtotal = product.price * product.quantity;

                  return (
                    <div
                      key={index}
                      className="flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      {/* Product Information */}
                      <div className="min-w-0 flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {product.name}
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Unit Price: $ {product.price.toLocaleString()}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          Quantity: {product.quantity}
                        </p>
                      </div>

                      {/* Subtotal */}
                      <div className="text-left sm:text-right">
                        <p className="text-xs text-gray-500">Subtotal</p>

                        <p className="font-bold text-gray-900">
                          $ {subtotal.toLocaleString()}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 border-t border-dashed border-slate-200 pt-5">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-base font-semibold text-slate-700">
                    Total Amount
                  </span>

                  <span className="text-xl font-bold text-slate-950 sm:text-2xl">
                    $ {Number(order.bill)}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 px-5 py-4 text-center sm:px-7">
              <p className="text-xs leading-6 text-slate-500">
                Thank you for choosing FASHION VIBE. We appreciate your
                business!
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default ConfirmOrder;
