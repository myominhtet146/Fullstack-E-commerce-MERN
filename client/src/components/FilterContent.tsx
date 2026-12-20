import { Check, RotateCcw } from "lucide-react";

interface FilterContentProps {
  clearFilter: () => void;
  product_meta?: {
    colors?: string[];
    sizes?: string[];
    minPrice?: number;
    maxPrice?: number;
  };
  selectedColor: string;
  selectedSize: string;
  updateFilter: (key: string, value: string) => void;
  minPrice: string;
  maxPrice: string;
  setMinPrice: (value: string) => void;
  setMaxPrice: (value: string) => void;
  handlePriceChange: () => void;
}

function FilterContent({
  clearFilter,
  product_meta,
  selectedColor,
  selectedSize,
  updateFilter,
  minPrice,
  maxPrice,
  setMinPrice,
  setMaxPrice,
  handlePriceChange,
}: FilterContentProps) {
  return (
    <div className="space-y-7">
      {/* Filter Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-wide">Filters</h2>

        <button 
          className="flex items-center gap-1 text-sm text-gray-500 transition hover:text-black cursor-pointer"
          onClick={clearFilter}
        >
          <RotateCcw size={14} />
          Clear All
        </button>
      </div>

      {/* Colors */}
      <section>
        <h3 className="mb-4 font-semibold">Colors</h3>

        <div className="flex flex-wrap gap-3">
          {product_meta?.colors?.map((color: string) => {
            const active = selectedColor === color;

            return (
              <button
                key={color}
                type="button"
                onClick={() => {
                  updateFilter("color", active ? "" : color);
                }}
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition ${
                  active
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-gray-700 hover:border-black"
                }
                }`}
                style={{ backgroundColor: color }}
              >
                {active && (
                  <Check
                    size={16}
                    className={
                      ["White", "#fff", "Yellow"].includes(color)
                        ? "text-black"
                        : "text-white"
                    }
                  />
                )}
              </button>
            );
          })}
        </div>
        {selectedColor && (
          <p className="mt-3 text-xs text-gray-500">
            Selected: {selectedColor}
          </p>
        )}
      </section>

      {/* Sizes */}
      <section>
        <h3 className="mb-4 font-semibold">Sizes</h3>

        <div className="flex flex-wrap gap-2">
          {product_meta?.sizes?.map((size: string) => {
            const active = selectedSize === size;

            return (
              <button
                key={size}
                type="button"
                onClick={()=> updateFilter("size", active ? "" : size)}
                className={`flex h-10 min-w-12 items-center justify-center rounded-md border px-3 text-sm font-medium transition ${
                  active ? "border-black bg-black text-white" : "border-gray-200 bg-white text-gray-700 hover:border-black"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
        {selectedSize && (
          <p className="mt-3 text-xs text-gray-500">
            Selected: {selectedSize}
          </p>
        )}
      </section>

      {/* Price */}
      <section>
        <h3 className="mb-4 font-semibold">Price Range</h3>

        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={product_meta?.minPrice ?? 0}
            placeholder={`Min ${product_meta?.minPrice ?? 0}`}
            value={minPrice}
            onChange={(e)=>setMinPrice(e.target.value)}
            className=" rounded-md border border-gray-300 p-2 text-sm outline-none focus:border-black"
          />

          <input
            type="number"
            min={product_meta?.minPrice ?? 0}
            placeholder={`Max ${product_meta?.maxPrice ?? "Price"}`}
            value={maxPrice}
            onChange={(e)=>setMaxPrice(e.target.value)}
            className=" rounded-md border border-gray-300 p-2 text-sm outline-none focus:border-black"
          />
        </div>

        <button 
          type="button"
          className="mt-3 w-full rounded-md bg-black py-2 text-sm font-medium text-white transition hover:bg-gray-800"
          onClick={handlePriceChange}
        >
          Apply Price
        </button>
      </section>
    </div>
  )
}

export default FilterContent