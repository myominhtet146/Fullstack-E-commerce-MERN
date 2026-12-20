
import type { Product } from "@/types/products";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Badge } from "../ui/badge";
import { Package, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";
import { Link } from "react-router-dom";

interface RecentProductsProps {
  data: Product[];
}

function RecentProducts({ data }: RecentProductsProps) {
  const recentProducts = [...data]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 4);

  return (
    <Card className="h-full overflow-hidden rounded-2xl border-slate-200 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between gap-3 space-y-0 border-b border-slate-100 px-5 py-5">
        <div className="space-y-1">
          <CardTitle className="text-lg font-bold text-slate-900">
            Recent Products
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm">
            Latest products added to your store
          </CardDescription>
        </div>

        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-200">
          <Package size={20} />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {recentProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <Package className="mb-3 h-10 w-10 text-slate-300" />
            <p className="font-semibold text-slate-700">
              No products yet
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Your latest products will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentProducts.map((product) => {
              const stock = product.instock_count;
              const image = product.images?.[0]?.url;

              return (
                <div
                  key={product._id}
                  className="flex items-center gap-3 px-4 py-4 transition hover:bg-slate-50 sm:px-5"
                >
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-slate-100 bg-slate-100">
                    {image ? (
                      <img
                        src={image}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-slate-400">
                        <Package size={22} />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-semibold text-slate-800">
                      {product.name}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      {product.category}
                    </p>

                    <p className="mt-1 text-sm font-bold text-slate-900">
                      {Number(product.price).toLocaleString()} MMK
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-2">
                    <Badge
                      variant="outline"
                      className={
                        stock === 0
                          ? "border-red-200 bg-red-50 text-red-600"
                          : stock <= 10
                            ? "border-amber-200 bg-amber-50 text-amber-700"
                            : "border-green-200 bg-green-50 text-green-700"
                      }
                    >
                      {stock === 0
                        ? "Out of Stock"
                        : stock <= 10
                          ? "Low Stock"
                          : "In Stock"}
                    </Badge>

                    <span className="text-xs text-slate-400">
                      Qty: {stock}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="border-t border-slate-100 p-4">
          <Button
            asChild
            variant="outline"
            className="w-full h-10 items-center justify-items-start text-sm font-semibold text-slate-600 "
          >
            <Link to="/admin/product-management">
              View All Products
              <ArrowRight size={16} />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

export default RecentProducts;
