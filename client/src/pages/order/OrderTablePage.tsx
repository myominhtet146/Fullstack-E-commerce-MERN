
import Loader from "@/components/Loader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetOrderByUserIdQuery } from "@/stores/slices/orderApi";
import { Eye, ShoppingBag } from "lucide-react";

type OrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

const statusStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  paid: "bg-green-50 text-green-700 border-green-200",
  shipped: "bg-blue-50 text-blue-700 border-blue-200",
  delivered: "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled: "bg-red-50 text-red-700 border-red-200",
};

function OrderTablePage() {
  const { data, isLoading, isError } =
    useGetOrderByUserIdQuery(undefined);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-16 text-center">
        <p className="text-red-500">
          Failed to load your orders. Please try again.
        </p>
      </div>
    );
  }

  const formatPrice = (price: number | string) =>
    Number(price).toLocaleString("en-US");

  const getStatusStyle = (status: string) =>
    statusStyles[status as OrderStatus] ??
    "bg-gray-100 text-gray-700 border-gray-200";

  const renderOrderItems = (items: typeof data extends (infer T)[] | undefined
    ? T extends { items: (infer I)[] }
      ? I[]
      : never
    : never) =>
    items.map((item, index) => (
      <div
        key={index}
        className="flex items-center justify-between gap-4 border-b border-gray-100 py-3 last:border-0"
      >
        <div className="min-w-0">
          <h3 className="truncate font-medium text-gray-900">
            {item.name}
          </h3>

          <div className="mt-2 flex flex-wrap items-center gap-2">
            {item.color && (
              <div className="flex items-center gap-1.5">
                <span
                  className="h-4 w-4 rounded-full border border-gray-300"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-500">
                  {item.color}
                </span>
              </div>
            )}
            <Badge variant="secondary" className="text-xs">
              {item.size}
            </Badge>
            <span className="text-xs text-gray-500">
              Qty: {item.quantity}
            </span>
          </div>
        </div>

        <p className="shrink-0 text-sm font-semibold text-gray-900">
          {formatPrice(item.price)}
        </p>
      </div>
    ));

  return (
    <div className="min-h-screen bg-gray-50/70 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6 text-gray-800" />
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                My Orders
              </h1>
            </div>
            <p className="mt-2 text-sm text-gray-500">
              Track and manage your recent purchases.
            </p>
          </div>

          <Badge variant="secondary" className="w-fit px-3 py-1 text-sm">
            {data?.length ?? 0} Orders
          </Badge>
        </div>

        {!data || data.length === 0 ? (
          <div className="rounded-2xl border border-dashed bg-white px-4 py-16 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-gray-300" />
            <h2 className="mt-4 text-lg font-semibold text-gray-800">
              No orders yet
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Your orders will appear here after you make a purchase.
            </p>
          </div>
        ) : (
          <>
            {/* Mobile Order Cards */}
            <div className="space-y-4 md:hidden">
              {data.map((order) => (
                <div
                  key={order._id}
                  className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs text-gray-500">
                        Order ID
                      </p>
                      <p className="mt-1 break-all text-sm font-semibold text-gray-900">
                        ORD - {order._id}
                      </p>
                    </div>

                    <Badge
                      variant="outline"
                      className={`shrink-0 capitalize ${getStatusStyle(order.status)}`}
                    >
                      {order.status}
                    </Badge>
                  </div>

                  <div className="my-4 grid grid-cols-2 gap-4 border-y border-gray-100 py-4">
                    <div>
                      <p className="text-xs text-gray-500">Items</p>
                      <p className="mt-1 font-semibold text-gray-900">
                        {order.items.reduce(
                          (total, item) => total + Number(item.quantity),
                          0
                        )}
                      </p>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-gray-500">Total Amount</p>
                      <p className="mt-1 font-bold text-gray-900">
                        {formatPrice(order.bill)}
                      </p>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </Button>
                      </DialogTrigger>

                      <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Order Items</DialogTitle>
                        </DialogHeader>

                        {renderOrderItems(order.items)}

                        <div className="mt-3 flex items-center justify-between border-t pt-4">
                          <span className="font-medium text-gray-600">
                            Total Amount
                          </span>
                          <span className="text-lg font-bold text-gray-900">
                            {formatPrice(order.bill)}
                          </span>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop / Tablet Table */}
            <div className="hidden overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm md:block">
              <Table>
                <TableHeader>
                  <TableRow className="bg-gray-50 hover:bg-gray-50">
                    <TableHead className="py-4 pl-6">
                      Order ID
                    </TableHead>
                    <TableHead className="text-center">
                      Price
                    </TableHead>
                    <TableHead className="text-center">
                      Quantity
                    </TableHead>
                    <TableHead className="text-right">
                      Amount
                    </TableHead>
                    <TableHead className="text-center">
                      Status
                    </TableHead>
                    <TableHead className="pr-6 text-right">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {data.map((order) => (
                    <TableRow key={order._id}>
                      <TableCell className="py-5 pl-6 font-medium text-gray-900">
                        <span className="block max-w-[150px]">
                          ORD - {order._id}
                        </span>
                      </TableCell>

                      <TableCell className="text-center">
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <p key={index} className="text-sm text-gray-600">
                              {formatPrice(item.price)}
                            </p>
                          ))}
                        </div>
                      </TableCell>

                      <TableCell className="text-center">
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <p key={index} className="text-sm text-gray-600">
                              {item.quantity}
                            </p>
                          ))}
                        </div>
                      </TableCell>

                      <TableCell className="text-right font-semibold text-gray-900">
                        {formatPrice(order.bill)}
                      </TableCell>

                      <TableCell className="text-center">
                        <Badge
                          variant="outline"
                          className={`capitalize ${getStatusStyle(order.status)}`}
                        >
                          {order.status}
                        </Badge>
                      </TableCell>

                      <TableCell className="pr-6 text-right">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" variant="outline">
                              <Eye className="mr-2 h-4 w-4" />
                              View
                            </Button>
                          </DialogTrigger>

                          <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
                            <DialogHeader>
                              <DialogTitle>Order Items</DialogTitle>
                            </DialogHeader>

                            {renderOrderItems(order.items)}

                            <div className="mt-3 flex items-center justify-between border-t pt-4">
                              <span className="font-medium text-gray-600">
                                Total Amount
                              </span>
                              <span className="text-lg font-bold text-gray-900">
                                {formatPrice(order.bill)}
                              </span>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default OrderTablePage;
