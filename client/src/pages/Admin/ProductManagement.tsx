import DashoardCard from "@/components/admin/DashoardCard";
import ProductTable from "@/components/products/ProductTable";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useGetProductsQuery } from "@/stores/slices/productApi";
import type { Product } from "@/types/products";
import { Package, PackagePlus } from "lucide-react";
import { Link } from "react-router-dom";

function ProductManagement() {
  const {
    data: response,
    isLoading,
    error,
  } = useGetProductsQuery({}) as {
    data: Product[] | undefined;
    isLoading: boolean;
    error: any;
  };

  const products = response || [];

  const totalProducts = products.length;

  const inStock = products.filter(
    (product) => product.instock_count > 0,
  ).length;

  const outOfStock = products.filter(
    (product) => product.instock_count === 0,
  ).length;

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 p-4 sm:p-6 lg:p-8">
        <Card className="mx-auto max-w-6xl rounded-xl border border-red-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <p className="font-medium text-red-500">
              Failed to load products. Please try again.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1600px] space-y-8 mb-8">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Products
            </h1>

            <p className="mt-2 text-sm text-slate-500 sm:text-base">
              Manage your product inventory and take actions.
            </p>
          </div>

          {/* add new product */}
          <Button asChild>
            <div className="h-10 flex items-center py-2 gap-2 text-sm font-medium">
              <PackagePlus className="w-10 h-10" />
              <Link to={"/admin/create-product"}>Add new product</Link>
            </div>
          </Button>
        </div>

        {/* Statistics Cards */}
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
            title="In Stock"
            description="Available products"
            isLoading={isLoading}
            value={inStock}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
            icon={Package}
          />

          <DashoardCard
            title="Out of Stock"
            description="Needs restocking"
            isLoading={isLoading}
            value={outOfStock}
            iconColor="text-red-600"
            iconBg="bg-red-50"
            icon={Package}
          />
        </div>
      </div>

      <Card className="overflow-hidden rounded-xl border-slate-200 shadow-sm">
        <CardHeader className="flex flex-col gap-1 border-b border-slate-100 bg-white px-5 py-5 sm:px-6">
          <CardTitle className="text-lg font-bold tracking-tight text-slate-900">
            Product Inventory
          </CardTitle>

          <CardDescription className="text-sm text-slate-500">
            Manage and sort your products
          </CardDescription>
        </CardHeader>

        <CardContent className="p-4 sm:p-6">
          <ProductTable data={products} />
        </CardContent>
      </Card>
    </div>
  );
}

export default ProductManagement;
