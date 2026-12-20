import { Input } from "@/components/ui/input";
import { productSchema, type ProductFormInputs } from "@/schema/product";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

import ImageUpload from "./ImageUpload";
import CategorySelected from "./CategorySelected";
import ColorPicker from "./ColorPicker";
import SizeSelector from "./SizeSelector";

import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import Tiptap from "../editor/Tiptap";

import {
  Package,
  Image as ImageIcon,
  Tags,
  Settings2,
  Save,
} from "lucide-react";
import { useEffect } from "react";

interface ProductFormProps {
  initialData?: any;
  onSubmit: (data: ProductFormInputs) => void;
  isLoading: boolean;
  isUpdating? : boolean
}

function ProductForm({ initialData, onSubmit, isLoading, isUpdating }: ProductFormProps) {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema),
    defaultValues: initialData
      ? {
          name: initialData.name,
          description: initialData.description,
          price: initialData.price,
          instock_count: initialData.instock_count,
          category: initialData.category,
          sizes: initialData.sizes,
          colors: initialData.colors,
          rating_count: initialData.rating_count,
          is_new_arrival: initialData.is_new_arrival,
          is_feature: initialData.is_feature,
          images: initialData.images.map((img: any) => ({
            url: img.url,
            public_alt: img.public_alt,
          })),
        }
      : {
          name: "",
          description: "",
          price: 0,
          instock_count: 0,
          category: "",
          sizes: [],
          colors: [],
          is_feature: false,
          is_new_arrival: false,
          images: [],
          rating_count: 0,
        },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name,
        description: initialData.description,
        price: initialData.price,
        instock_count: initialData.instock_count,
        category: initialData.category,
        sizes: initialData.sizes,
        colors: initialData.colors,
        rating_count: initialData.rating_count,
        is_new_arrival: initialData.is_new_arrival,
        is_feature: initialData.is_feature,
        images: initialData.images.map((img: any) => ({
          url: img.url,
          public_alt: img.public_alt,
        })),
      });
    }
  }, [reset, initialData]);

  const ErrorMessage = ({ message }: { message?: string }) =>
    message ? (
      <p className="text-sm font-medium text-red-500">{message}</p>
    ) : null;

  return (
    <form
      onSubmit={handleSubmit(onSubmit, (errors) => {
        console.log("Validation Errors:", errors);
      })}
      className="mx-auto w-full max-w-6xl space-y-6 pb-10"
    >
      {/* Header */}
      <div className="border-b border-slate-200 pb-5">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
          {initialData ? "Edit Product" : "Add New Product"}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage your product information and inventory.
        </p>
      </div>

      {/* Basic Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-slate-100 p-2.5">
            <Package className="h-5 w-5 text-slate-700" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Basic Information</h2>
            <p className="text-xs text-slate-500">
              Enter product name, description and pricing.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* Product Name */}
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Product Name
            </label>
            <Input
              {...register("name")}
              placeholder="e.g. Premium Black Hoodie"
              className="h-11 mt-1 rounded-xl border-slate-200"
            />
            <ErrorMessage message={errors.name?.message} />
          </div>

          {/* Description */}
          <div className="space-y-2 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Description
            </label>
            <Controller
              name="description"
              control={control}
              render={({ field }) => (
                <Tiptap value={field.value} onChange={field.onChange} />
              )}
            />
            <ErrorMessage message={errors.description?.message} />
          </div>

          {/* Price */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Product Price
            </label>
            <Input
              type="number"
              min="0"
              placeholder="Enter price"
              className="h-11 rounded-xl mt-1 border-slate-200"
              {...register("price", { valueAsNumber: true })}
            />
            <ErrorMessage message={errors.price?.message} />
          </div>

          {/* Stock */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              In Stock Quantity
            </label>
            <Input
              type="number"
              min="0"
              placeholder="Enter stock quantity"
              className="h-11 rounded-xl mt-1 border-slate-200"
              {...register("instock_count", { valueAsNumber: true })}
            />
            <ErrorMessage message={errors.instock_count?.message} />
          </div>
        </div>
      </section>

      {/* Product Images */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-orange-50 p-2.5">
            <ImageIcon className="h-5 w-5 text-orange-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Product Images</h2>
            <p className="text-xs text-slate-500">
              Upload product photos and preview them here.
            </p>
          </div>
        </div>

        <Controller
          name="images"
          control={control}
          render={({ field }) => (
            <ImageUpload images={field.value} onChange={field.onChange} />
          )}
        />
        <ErrorMessage message={errors.images?.message as string | undefined} />
      </section>

      {/* Product Attributes */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-purple-50 p-2.5">
            <Tags className="h-5 w-5 text-purple-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Product Attributes</h2>
            <p className="text-xs text-slate-500">
              Choose category, available sizes and colors.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Category */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Category
            </label>
            <Controller
              name="category"
              control={control}
              render={({ field }) => (
                <CategorySelected
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
            <ErrorMessage message={errors.category?.message} />
          </div>

          {/* Sizes */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-700">
              Available Sizes
            </label>
            <Controller
              name="sizes"
              control={control}
              render={({ field }) => (
                <SizeSelector sizes={field.value} onChange={field.onChange} />
              )}
            />
            <ErrorMessage
              message={errors.sizes?.message as string | undefined}
            />
          </div>

          {/* Colors */}
          <div className="space-y-3 sm:col-span-2">
            <label className="text-sm font-medium text-slate-700">
              Available Colors
            </label>
            <Controller
              name="colors"
              control={control}
              render={({ field }) => (
                <ColorPicker colors={field.value} onChange={field.onChange} />
              )}
            />
            <ErrorMessage
              message={errors.colors?.message as string | undefined}
            />
          </div>
        </div>
      </section>

      {/* Product Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-2.5">
            <Settings2 className="h-5 w-5 text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">Product Settings</h2>
            <p className="text-xs text-slate-500">
              Configure product visibility and promotions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Controller
            name="is_new_arrival"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-orange-300">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    New Arrival
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Display in new arrivals section.
                  </p>
                </div>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />

          <Controller
            name="is_feature"
            control={control}
            render={({ field }) => (
              <div className="flex items-center justify-between rounded-xl border border-slate-200 p-4 transition hover:border-orange-300">
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    Featured Product
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Highlight this product on the homepage.
                  </p>
                </div>
                <Switch
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </div>
            )}
          />
        </div>
      </section>

      {/* Submit */}
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <Button
          type="submit"
          disabled={isLoading || isUpdating}
          className="h-12 w-full rounded-xl bg-slate-950 px-8 font-semibold text-white shadow-lg transition hover:bg-orange-600 disabled:opacity-60 sm:w-auto"
        >
          <Save className="mr-2 h-4 w-4" />
          {isLoading || isUpdating
            ? "Saving..."
            : initialData
              ? "Update Product"
              : "Create Product"}
        </Button>
      </div>
    </form>
  );
}

export default ProductForm;
