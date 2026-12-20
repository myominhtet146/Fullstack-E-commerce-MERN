import type { Product } from "@/types/products";
import { createColumnHelper } from "@tanstack/react-table";
import { type DataTableFeatures } from "../products/DataTableFeature";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import { Badge } from "../ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";
import { Button } from "../ui/button";
import { ArrowUpDown, Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import { toast } from "react-toastify";
import { useDeleteProductMutation } from "@/stores/slices/productApi";

const columnHelper = createColumnHelper<DataTableFeatures, Product>();

function useProductColumn() {
  const [deleteProductMutation, { isLoading }] = useDeleteProductMutation();
  const navigate = useNavigate();

  const deleteProduct = async (id: string, name: string) => {
    if (window.confirm("Are you sure want to delete " + name + "?")) {
      try {
        await deleteProductMutation({ id }).unwrap();
        toast.success(`${name} is deleted successful`);
      } catch (error) {
        toast.error("Failed to delete product");
      }
    }
  };

  return columnHelper.columns([
    columnHelper.display({
      id: "no",
      header: "No.",
      cell: ({ row }) => {
        return <div>{row.index + 1}</div>;
      },
    }),
    columnHelper.accessor("images", {
      header: "Image",
      cell: ({ row }) => {
        const product = row.original;
        const image = product.images?.[0];

        return (
          <Avatar className="h-12 w-12 rounded-lg border border-slate-200">
            <AvatarImage
              src={image.url}
              alt={product.name}
              className="rounded-lg object-cover"
            />
            <AvatarFallback className="rounded-lg bg-slate-100 text-sm font-semibold text-slate-600">
              {product.name.slice(0.2).toUpperCase()}
            </AvatarFallback>
          </Avatar>
        );
      },
      enableSorting: false,
    }),
    columnHelper.accessor("name", {
      header: "Product Name",
      cell: ({ row }) => {
        const product = row.original;

        return <div className="font-medium text-slate-800">{product.name}</div>;
      },
    }),
    columnHelper.accessor("category", {
      header: "Category",
      cell: ({ getValue }) => {
        return <Badge variant={"secondary"}>{getValue() as string}</Badge>;
      },
    }),
    columnHelper.accessor("price", {
      header: "Price",
      cell: ({ getValue }) => {
        const price = getValue() as number;
        return (
          <div className="font-semibold tabular-nums text-slate-800">
            {price.toFixed(2)}
          </div>
        );
      },
    }),
    columnHelper.accessor("instock_count", {
      header: "Stock",
      cell: ({ getValue }) => {
        const stock = getValue() as number;
        return (
          <Badge
            variant="outline"
            className={
              stock > 10
                ? "border-green-200 bg-green-50 text-green-700"
                : stock > 0
                  ? "border-orange-200 bg-orange-50 text-orange-700"
                  : "border-red-200 bg-red-50 text-red-700"
            }
          >
            {stock > 0 ? `${stock} in stock` : "Out of stock"}
          </Badge>
        );
      },
    }),
    columnHelper.accessor("createdAt", {
      header: ({ column }) => {
        return (
          <div className="flex justify-center">
            <Button
              variant="ghost"
              onClick={() =>
                column.toggleSorting(column.getIsSorted() === "asc")
              }
            >
              Created
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>
        );
      },
      cell: ({ getValue }) => {
        const date = new Date(getValue() as string);
        return (
          <div className="text-center w-full">{date.toLocaleDateString()}</div>
        );
      },
    }),
    columnHelper.display({
      id: "actions",
      enableHiding: false,
      cell: ({ row }) => {
        const product = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="h-9 w-9 rounded-lg text-slate-500 transition-all hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-500"
              >
                <MoreHorizontal className="h-5 w-5" />
                <span className="sr-only">Open product actions</span>
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-52 rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl shadow-slate-200/60"
            >
              <DropdownMenuLabel className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                Product Actions
              </DropdownMenuLabel>

              <DropdownMenuSeparator className="bg-slate-100" />

              {/* View Product */}
              <DropdownMenuItem
                onClick={() => navigate(`/products/${product._id}`)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition-colors focus:bg-blue-50 focus:text-blue-700"
              >
                <Eye className="h-4 w-4 text-blue-500" />
                <span>View Product</span>
              </DropdownMenuItem>

              {/* Edit Product */}
              <DropdownMenuItem
                onClick={() => navigate(`/admin/edit-product/${product._id}`)}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 outline-none transition-colors focus:bg-amber-50 focus:text-amber-700"
              >
                <Edit className="h-4 w-4 text-amber-500" />
                <span>Edit Product</span>
              </DropdownMenuItem>

              <DropdownMenuSeparator className="my-1 bg-slate-100" />

              {/* Delete Product */}
              <DropdownMenuItem
                onClick={() => deleteProduct(product._id, product.name)}
                disabled={isLoading}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-red-600 outline-none transition-colors focus:bg-red-50 focus:text-red-700 data-disabled:pointer-events-none data-disabled:opacity-50"
              >
                <Trash className="h-4 w-4" />
                <span>{isLoading ? "Deleting..." : "Delete Product"}</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ]);
}

export default useProductColumn;
