import { clearCart } from "@/stores/slices/cart"
import { ArrowLeft, CircleX, ShoppingBag } from "lucide-react"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { Link } from "react-router-dom"

function Cancelled() {
    const dispatch = useDispatch()

    useEffect(()=>{
        dispatch(clearCart())
    },[dispatch])
  return (
     <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-6 sm:px-6">

      <div className="w-full max-w-xl">

        <div className="overflow-hidden rounded-2xl bg-white shadow-lg shadow-slate-200/60">

          {/* Cancel Header */}
          <div className="px-3 py-6 text-center sm:px-4 sm:py-8">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-red-50 sm:h-24 sm:w-24">
              <CircleX
                className="h-12 w-12 text-red-500 sm:h-16 sm:w-16"
                strokeWidth={1.8}
              />
            </div>

            <span className="mt-6 inline-flex rounded-full bg-red-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-red-600">
              Payment Cancelled
            </span>

            <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Your Order Was Cancelled
            </h1>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
              Your checkout process was cancelled. Don't worry, your shopping
              cart items are still available. You can continue shopping or
              try checking out again.
            </p>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col gap-3">
              <Link
                to="/products/filter"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                <ArrowLeft size={18} />
                Continue Shopping
              </Link>
            </div>
          </div>

          {/* Bottom Information */}
          <div className="border-t border-slate-100 bg-slate-50 px-5 py-6 text-center sm:px-10">
            <p className="mt-2 text-xs leading-6 text-slate-500 sm:text-sm">
              If you experienced any problems during checkout, please contact
              our customer support team.
            </p>

            <Link
              to="/"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 underline underline-offset-4 hover:text-slate-600"
            >
              <ShoppingBag size={16} />
              Back to FASHION VIBE
            </Link>
          </div>

        </div>

      </div>
    </div>
  )
}

export default Cancelled