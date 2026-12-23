import type { Product } from "@/types/products";
import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

interface ProductListProps {
  products: Product[];
  isLoading: boolean;
}

function ProductList({ products, isLoading }: ProductListProps) {
  return (
    <main className="grid grid-cols-2 px-2 gap-x-3 gap-y-7 sm:grid-cols-3 sm:px-3 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4 lg:gap-x-6 ">
      {isLoading ? (
        Array.from({ length: 8 }).map((_, index) => (
          <ProductCardSkeleton key={index} />
        ))
      ) : products.length > 0 ? (
        products.map((product) => (
          <ProductCard
            name={product.name}
            image={product.images?.[0]?.url || ""}
            price={product.price}
            category={product.category}
            ratingCount={product.rating_count}
            key={product._id}
            id={product._id}
          />
        ))
      ) : (
        <div className="col-span-full py-16 text-center text-gray-500">
          No products found.
        </div>
      )}
    </main>
  );
}

export default ProductList;
