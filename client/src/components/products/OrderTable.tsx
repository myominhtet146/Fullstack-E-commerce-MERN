import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { ShoppingBag, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";
import { useGetAllOrdersQuery } from "@/stores/slices/orderApi";

type OrderStatus = "pending" | "paid" | "delivered" | "cancelled";

const statusStyles: Record<OrderStatus, string> = {
  pending: "border-amber-200 bg-amber-50 text-amber-700",
  paid: "border-green-200 bg-green-50 text-green-700",
  delivered: "border-blue-200 bg-blue-50 text-blue-700",
  cancelled: "border-red-200 bg-red-50 text-red-700",
};

function OrderTable() {
  const { data } = useGetAllOrdersQuery(undefined);
  return (
    <Card className="h-full overflow-hidden rounded-2xl border-slate-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 border-b border-slate-100 px-5 py-5">
        <div className="space-y-1">
          <CardTitle className="text-lg font-bold text-slate-900">
            Recent Orders
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Latest customer orders and their status
          </CardDescription>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
          <ShoppingBag size={20} />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {data?.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <ShoppingBag className="mb-3 h-10 w-10 text-slate-300" />
            <p className="font-semibold text-slate-700">No orders yet</p>
            <p className="mt-1 text-sm text-slate-400">
              Customer orders will appear here.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile layout */}
            <div className="divide-y divide-slate-100 md:hidden">
              {data?.slice(0, 5).map((order) => (
                <div key={order._id} className="space-y-3 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <Badge
                      variant="outline"
                      className={statusStyles[order.status as OrderStatus]}
                    >
                      {order.status}
                    </Badge>
                  </div>

                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-700">
                        {order.customer}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    <p className="shrink-0 text-sm font-bold text-slate-900">
                      {Number(order.bill).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet table */}
            <div className="md:block mb-2">
              <table className="w-full min-w-100 text-sm">
                <thead>
                  <tr className="bg-slate-50 text-left text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-5 py-4 font-semibold">Customer Email</th>
                    <th className="px-5 py-4 font-semibold">Date</th>
                    <th className="px-5 py-4 font-semibold">Amount</th>
                    <th className="px-5 py-4 font-semibold">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {data?.slice(0, 5).map((order) => (
                    <tr
                      key={order._id}
                      className="transition hover:bg-slate-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                        {order.customer}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-slate-500">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-slate-800">
                        {Number(order.bill).toLocaleString()}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <Badge
                          variant="outline"
                          className={statusStyles[order.status as OrderStatus]}
                        >
                          {order.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        <div className="border-t border-slate-100 p-4">
          <Button
            asChild
            variant="default"
            className="w-full h-10 items-center justify-center text-sm font-semibold text-slate-50"
          >
            <Link to="/admin/order-management">
              View All Orders
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default OrderTable;
