import FilterContent from "@/components/FilterContent";
import ProductCard from "@/components/products/ProductCard";
import {
  useGetProductsMetaQuery,
  useGetProductsQuery,
} from "@/stores/slices/productApi";
import type { Product } from "@/types/products";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";

function ProductsFilter() {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("keyword") || "";
  const category = searchParams.get("category") || "";
  const selectedColor = searchParams.get("color") || "";
  const selectedSize = searchParams.get("size") || "";

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  const filters = {
    keyword,
    category,
    color: selectedColor,
    size : selectedSize,
    minPrice : searchParams.get("minPrice") || "",
    maxPrice : searchParams.get("maxPrice") || "",
  };

  const { data: products = [], isLoading } = useGetProductsQuery(filters) as {
    data: Product[];
    isLoading: boolean;
  };

  const { data: product_meta } = useGetProductsMetaQuery("none");

  // URL update
  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    setSearchParams(params);
  };

  // Price filter
  const handlePriceChange = ()=>{
    
    if(minPrice && maxPrice && Number(minPrice) > Number(maxPrice)){
      alert("Minimum price cannot be greater than maximum price.");
      return;
    }

    const params = new URLSearchParams(searchParams);

    if(minPrice){
      params.set("minPrice", minPrice)
    }else{
      params.delete("minPrice");
    }

    if(maxPrice){
      params.set("maxPrice", maxPrice)
    }else{
      params.delete("maxPrice");
    }

    setSearchParams(params);
    setMobileFilterOpen(false)
  }


  // clear filter
  const clearFilter = ()=>{
    setSearchParams({});
    setMinPrice("")
    setMaxPrice("")
    setMobileFilterOpen(false)
  }

  // filter sidebar
  // const FilterContent = () => (
  //   <div className="space-y-7">
  //     {/* Filter Header */}
  //     <div className="flex items-center justify-between">
  //       <h2 className="text-lg font-bold tracking-wide">Filters</h2>

  //       <button 
  //         className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-black cursor-pointer"
  //         onClick={clearFilter}
  //       >
  //         <RotateCcw size={14} />
  //         Clear All
  //       </button>
  //     </div>

  //     {/* Colors */}
  //     <section>
  //       <h3 className="mb-4 font-semibold">Colors</h3>

  //       <div className="flex flex-wrap gap-3">
  //         {product_meta?.colors?.map((color: string) => {
  //           const active = selectedColor === color;

  //           return (
  //             <button
  //               key={color}
  //               type="button"
  //               onClick={() => {
  //                 updateFilter("color", active ? "" : color);
  //               }}
  //               className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
  //                 active
  //                   ? "border-black bg-black text-white"
  //                   : "border-gray-300 bg-white text-gray-700 hover:border-black"
  //               }
  //               }`}
  //               style={{ backgroundColor: color }}
  //             >
  //               {active && (
  //                 <Check
  //                   size={16}
  //                   className={
  //                     ["White", "#fff", "Yellow"].includes(color)
  //                       ? "text-black"
  //                       : "text-white"
  //                   }
  //                 />
  //               )}
  //             </button>
  //           );
  //         })}
  //       </div>
  //       {selectedColor && (
  //         <p className="mt-3 text-xs text-gray-500">
  //           Selected: {selectedColor}
  //         </p>
  //       )}
  //     </section>

  //     {/* Sizes */}
  //     <section>
  //       <h3 className="mb-4 font-semibold">Sizes</h3>

  //       <div className="flex flex-wrap gap-2">
  //         {product_meta?.sizes?.map((size: string) => {
  //           const active = selectedSize === size;

  //           return (
  //             <button
  //               key={size}
  //               type="button"
  //               onClick={()=> updateFilter("size", active ? "" : size)}
  //               className={`flex h-10 min-w-12 items-center justify-center rounded-md border px-3 text-sm font-medium transition ${
  //                 active ? "border-black bg-black text-white" : "border-gray-200 bg-white text-gray-700 hover:border-black"
  //               }`}
  //             >
  //               {size}
  //             </button>
  //           );
  //         })}
  //       </div>
  //       {selectedSize && (
  //         <p className="mt-3 text-xs text-gray-500">
  //           Selected: {selectedSize}
  //         </p>
  //       )}
  //     </section>

  //     {/* Price */}
  //     <section>
  //       <h3 className="mb-4 font-semibold">Price Range</h3>

  //       <div className="grid grid-cols-2 gap-2">
  //         <input
  //           type="number"
  //           min={product_meta?.minPrice ?? 0}
  //           placeholder={`Min ${product_meta?.minPrice ?? 0}`}
  //           value={minPrice}
  //           onChange={(e)=>setMinPrice(e.target.value)}
  //           className=" rounded-md border border-gray-300 p-2 text-sm outline-none focus:border-black"
  //         />

  //         <input
  //           type="number"
  //           min={product_meta?.minPrice ?? 0}
  //           placeholder={`Max ${product_meta?.maxPrice ?? "Price"}`}
  //           value={maxPrice}
  //           onChange={(e)=>setMaxPrice(e.target.value)}
  //           className=" rounded-md border border-gray-300 p-2 text-sm outline-none focus:border-black"
  //         />
  //       </div>

  //       <button 
  //         type="button"
  //         className="mt-3 w-full rounded-md bg-black py-2 text-sm font-medium text-white transition hover:bg-gray-800"
  //         onClick={handlePriceChange}
  //       >
  //         Apply Price
  //       </button>
  //     </section>
  //   </div>
  // );

  const activeFilterCount = [
    keyword,
    category,
    selectedColor,
    selectedSize,
    searchParams.get("minPrice") || "",
    searchParams.get("maxPrice") || "",
  ].filter(Boolean).length;

  return (
    <div className="max-w-[1600px] mx-auto px-4 py-8 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.25em] text-gray-400">
          Fashion Vibe
        </p>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          {"Explore Products"}
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Discover your favorite styles and find your perfect look.
        </p>
      </div>

      {/* Mobile Filter Button */}
      <div className="mb-5 flex items-center justify-between lg:hidden">
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="flex items-center gap-2 rounded-md border border-gray-300 px-4 py-2 text-sm font-medium"
        >
          <SlidersHorizontal size={17} />
          Filters
          {
            activeFilterCount > 0 && (
              <span className="rounded-full bg-black px-2 py-0.5 text-xs text-white cursor-pointer">
                {activeFilterCount}
              </span>
            )
          }
        </button>

        <span className="text-sm text-gray-500">
          {products.length} Products
        </span>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Desktop sidebar */}
        <aside className="hidden lg:col-span-3 lg:block xl:col-span-2">
          <div className="sticky top-24 rounded-lg border border-gray-300 bg-white p-5">
            <FilterContent 
              clearFilter={clearFilter}
              product_meta={product_meta}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              updateFilter={updateFilter}
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              handlePriceChange={handlePriceChange}/>
          </div>
        </aside>

        {/* Product section */}
        <main className="min-w-0 lg:col-span-9 xl:col-span-10">
          {/* Products Toolbar */}
          <div className="mb-5 hidden items-center justify-between border-b border-gray-200 pb-4 lg:flex">
            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-black">
                {products.length}
              </span>{" "}
              products
            </p>

            <button className="text-sm text-gray-500 underline hover:text-black cursor-pointer" onClick={clearFilter}>
              Clear filters
            </button>
          </div>

          {/* Active Filters */}
          {
            activeFilterCount > 0 && (
              <div className="mb-5 flex flex-wrap gap-2">
                {
                  [
                    ["keyword", keyword],
                    ["category", category],
                    ["color", selectedColor],
                    ["size", selectedSize],
                    ["minPrice", filters.minPrice],
                    ["maxPrice", filters.maxPrice],
                  ].filter((item)=>item[1]).map(([key, value])=>(
                    <button 
                      className="flex items-center gap-2 rounded-full bg-gray-100 px-3 py-1.5 text-xs text-gray-700 hover:bg-gray-200"
                      key={key}
                      onClick={()=>{updateFilter(key, "")
                        if(key === "minPrice") setMinPrice("");
                        if(key === "maxPrice") setMaxPrice("");
                      }}
                    >
                      {key}: {value}
                      <X size={13} className="cursor-pointer" />
                    </button>
                  ))
                }
              </div>
            )
          }

          {/* Loading */}
          {isLoading && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, index) => (
                <div key={index} className="animate-pulse space-y-3">
                  <div className="aspect-3/4 rounded-lg bg-gray-200" />
                  <div className="h-4 w-3/4 rounded bg-gray-200" />
                  <div className="h-4 w-1/2 rounded bg-gray-200" />
                </div>
              ))}
            </div>
          )}

          {/* Empty State */}
          {!isLoading && products.length === 0 && (
            <div className="flex min-h-87.5 flex-col items-center justify-center text-center">
              <div className="mb-4 rounded-full bg-gray-100 p-5">
                <Filter size={30} className="text-gray-400" />
              </div>

              <h2 className="text-xl font-semibold">No Products Found</h2>

              <p className="mt-2 max-w-sm text-sm text-gray-500">
                We couldn't find products matching your filters. Try changing
                your search criteria.
              </p>

              <button 
                className="mt-5 rounded-md bg-black px-6 py-2.5 text-sm text-white hover:bg-gray-800 cursor-pointer"
                onClick={clearFilter}
              >
                Clear All Filters
              </button>
            </div>
          )}

          {/* Product Grid */}
          {!isLoading && products.length > 0 && (
            <div className="grid grid-cols-2 gap-x-3 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard
                  key={product._id}
                  id={product._id}
                  name={product.name}
                  image={product.images[0]?.url}
                  price={product.price}
                  category={product.category}
                  ratingCount={product.rating_count}
                />
              ))}
            </div>
          )}
        </main>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          {/* Overlay */}
          <button
            type="button"
            aria-label="Close filters"
            onClick={() => setMobileFilterOpen(false)}
            className="absolute inset-0 bg-black/50"
          />

          {/* Drawer */}
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-white p-5 shadow-xl">
            <div className="mb-7 flex items-center justify-between">
              <h2 className="text-xl font-bold">Product Filters</h2>

              <button
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <FilterContent clearFilter={clearFilter}
              product_meta={product_meta}
              selectedColor={selectedColor}
              selectedSize={selectedSize}
              updateFilter={updateFilter}
              minPrice={minPrice}
              maxPrice={maxPrice}
              setMinPrice={setMinPrice}
              setMaxPrice={setMaxPrice}
              handlePriceChange={handlePriceChange} />
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductsFilter;
