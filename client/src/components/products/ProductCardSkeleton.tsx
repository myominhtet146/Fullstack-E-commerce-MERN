
import { Skeleton } from "@/components/ui/skeleton";

function ProductCardSkeleton() {
  return (
    <article className="group min-w-0">
      {/* Image Skeleton */}
      <div className="relative aspect-3/4 overflow-hidden rounded-xl border-2 border-gray-200 bg-gray-100 sm:rounded-2xl">
        <Skeleton className="h-full w-full rounded-none" />

        {/* View Product Button Skeleton */}
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-3 sm:left-3 sm:right-3">
          <Skeleton className="h-9 w-full rounded-lg" />
        </div>
      </div>

      {/* Product Information Skeleton */}
      <div className="space-y-3 pt-3 sm:pt-4">
        {/* Category */}
        <Skeleton className="h-3 w-20" />

        {/* Product Name */}
        <Skeleton className="h-5 w-4/5" />

        {/* Rating */}
        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-24" />
          <Skeleton className="h-3 w-8" />
        </div>

        {/* Price */}
        <Skeleton className="mt-2 h-6 w-20" />
      </div>
    </article>
  );
}

export default ProductCardSkeleton;
