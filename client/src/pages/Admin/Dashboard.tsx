import DashoardCard from "@/components/admin/DashoardCard";
import CategoryChart from "@/components/products/CategoryChart";
import OrderTable from "@/components/products/OrderTable";
import ProductChart from "@/components/products/ProductChart";
import RecentProducts from "@/components/products/RecentProducts";
import { useGetAllOrdersQuery } from "@/stores/slices/orderApi";
import { useGetProductsQuery } from "@/stores/slices/productApi";
import type { Product } from "@/types/products";
import { Clock, Package, Tags, Wallet, Warehouse } from "lucide-react";

function Dashboard() {
  const { data: products = [], isLoading } = useGetProductsQuery({}) as {
    data: Product[];
    isLoading: boolean;
  };
  const {data} = useGetAllOrdersQuery(undefined)

  const totalProducts = products.length;
  const totalCategory = new Set(products.map((p) => p.category)).size;
  const totalInstockCount = products.reduce(
    (sum, p) => sum + p.instock_count,
    0,
  );

  // total revenue
  const totalRevenue = data?.filter((order)=> 
    order.status === "paid" || order.status === "delivered"
  ).reduce((total, order)=> total + Number(order.bill), 0) ?? 0

  // pending  orders
  const pendingOrders = data?.filter((order)=>
    order.status === "pending"
  ).length ?? 0

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-8 mb-8">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Welcome back,{" "}
              <span className="font-semibold text-slate-700">Admin!</span>{" "}
              Here's what's happening with your store today.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <DashoardCard
            title="Total Products"
            description="Listed products"
            isLoading={isLoading}
            value={totalProducts}
            iconColor="text-blue-600"
            iconBg="bg-blue-50"
            icon={Package}
          />
          <DashoardCard
            title="Category"
            description="Listed category"
            isLoading={isLoading}
            value={totalCategory}
            icon={Tags}
            iconColor="text-purple-600"
            iconBg="bg-blue-50"
          />
          <DashoardCard
            title="Total Instock"
            description="Listed instock"
            isLoading={isLoading}
            value={totalInstockCount}
            icon={Warehouse}
            iconColor="text-green-600"
            iconBg="bg-blue-50"
          />
          <DashoardCard
            title="Total Revenue"
            description="Total completed sales"
            isLoading={isLoading}
            value={totalRevenue}
            icon={Wallet}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
          />
          <DashoardCard
            title="Pending Orders"
            description="Orders waiting for processing"
            isLoading={isLoading}
            value={pendingOrders}
            icon={Clock}
            iconColor="text-orange-600"
            iconBg="bg-orange-50"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-3 min-w-0">
          <ProductChart data={products} />
        </div>

        <div className="xl:col-span-2 min-w-0">
          <CategoryChart data={products} />
        </div>        
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-5">
        <div className="xl:col-span-2 min-w-0">
          <RecentProducts data={products} />
        </div>

        <div className="xl:col-span-3 min-w-0">
          <OrderTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
