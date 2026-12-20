
import { useChangeOrderStatusMutation } from "@/stores/slices/orderApi";
import { useEffect, useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Check, Loader2 } from "lucide-react";
import { toast } from "react-toastify";

type OrderStatus =
  | "pending"
  | "paid"
  | "shipped"
  | "delivered"
  | "cancelled";

interface OrderStatusDropDownProps {
  orderId: string;
  orderStatus: OrderStatus;
}

const statusOptions: {
  value: OrderStatus;
  label: string;
}[] = [
  { value: "pending", label: "Pending" },
  { value: "paid", label: "Paid" },
  { value: "shipped", label: "Shipped" },
  { value: "delivered", label: "Delivered" },
  { value: "cancelled", label: "Cancelled" },
];

const statusStyles: Record<OrderStatus, string> = {
  pending: "text-amber-700",
  paid: "text-green-700",
  shipped: "text-blue-700",
  delivered: "text-emerald-700",
  cancelled: "text-red-700",
};

function OrderStatusDropDown({
  orderId,
  orderStatus,
}: OrderStatusDropDownProps) {
  const [selectedStatus, setSelectedStatus] =
    useState<OrderStatus>(orderStatus);

  const [changeOrderStatus, { isLoading }] =
    useChangeOrderStatusMutation();

  useEffect(() => {
    setSelectedStatus(orderStatus);
  }, [orderStatus]);

  const handleChange = async (newStatus: OrderStatus) => {
    if (newStatus === selectedStatus) return;

    const previousStatus = selectedStatus;
    setSelectedStatus(newStatus);

    try {
      await changeOrderStatus({
        orderId,
        status: newStatus,
      }).unwrap();

      toast.success("Order status updated successfully");
    } catch (error) {
      setSelectedStatus(previousStatus);
      console.error("Failed to update order status:", error);
      toast.error("Failed to update order status");
    }
  };

  return (
    <Select
      value={selectedStatus}
      onValueChange={(value) => handleChange(value as OrderStatus)}
      disabled={isLoading}
    >
      <SelectTrigger className="w-full min-w-[145px] bg-white">
        <div className="flex items-center gap-2">
          {isLoading && (
            <Loader2 className="h-4 w-4 animate-spin text-gray-400" />
          )}

          <SelectValue placeholder="Select status" />
        </div>
      </SelectTrigger>

      <SelectContent>
        {statusOptions.map((item) => (
          <SelectItem value={item.value} key={item.value}>
            <span className={`flex items-center gap-2 capitalize ${statusStyles[item.value]}`}>
              {item.label}

              {selectedStatus === item.value && (
                <Check className="h-4 w-4 text-green-500" />
              )}
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

export default OrderStatusDropDown;
