import { useEffect, useState } from "react";
import {
  Minus,
  Plus,
  ShoppingBag,
  Check,
} from "lucide-react";
import RatingCoveter from "../common/RatingCoveter";
import { useParams } from "react-router-dom";
import { useGetProductByIdQuery } from "@/stores/slices/productApi";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/stores/slices/cart";
import { toast } from "react-toastify";
import IsAdmin from "./protector/IsAdmin";
import type { RootState } from "@/stores";
import { useCurrentUserQuery } from "@/stores/slices/userApi";
import Loader from "@/components/Loader";

function ProductDetails() {
  const {id} = useParams();
  const dispatch = useDispatch()
  const {data : product, isLoading} = useGetProductByIdQuery(id as string)

  const [selectedImage, setSelectedImage] = useState<string>();
  const [selectedColor, setSelectedColor] = useState<string>();
  const [selectedSize, setSelectedSize] = useState<string>();
  const [quantity, setQuantity] = useState<number>(1);

  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const { data: currentUser } = useCurrentUserQuery(undefined, {
      skip : !userInfo
    });
  const isAdmin = !!userInfo && currentUser?.role === "admin";

  useEffect(()=>{
    if(product){
      if(product.images.length > 0) setSelectedImage(product.images[0].url);
      if(product.sizes.length > 0) setSelectedSize(product.sizes[0]);
      if(product.colors.length > 0) setSelectedColor(product.colors[0]);
    }
  },[product])

  if(isLoading) return <Loader />
  if(!product) return <p>Products are not found.</p>

  const addToCartHandler = ()=>{
    if(product.instock_count <= 0) return;

    toast.success("Product is added to cart!")
    dispatch(
      addToCart({
        productId : product._id,
        name : product.name,
        image : selectedImage,
        size : selectedSize,
        color : selectedColor,
        price : product.price,
        quantity
      })
    )
  }

  return (
    <section className="bg-white px-4 py-8 sm:px-6 sm:py-12 lg:px-10 lg:py-16">
      <div className="mx-auto max-w-7xl">

        {/* Product layout */}
        <div className="grid grid-cols-1 items-start gap-8 md:gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Image gallery */}
          <div className="min-w-0">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-[88px_minmax(0,1fr)] sm:gap-4">
              {/* Thumbnails */}
              <div className="order-2 flex gap-3 overflow-x-auto pb-2 sm:order-1 sm:flex-col sm:overflow-x-visible sm:pb-0">
                {product.images.map((image, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(image.url)}
                    className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 transition sm:h-24 sm:w-full ${
                      selectedImage === image.url
                        ? "border-black"
                        : "border-gray-200 hover:border-gray-400"
                    }`}
                  >
                    <img
                      src={image.url}
                      alt={`${product.name}`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Main image */}
              <div className="group relative order-1 min-w-0 overflow-hidden border-2 border-gray-200 rounded-2xl bg-gray-100 sm:order-2">
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="aspect-4/5 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </div>

          {/* Product information */}
          <div className="flex min-w-0 flex-col lg:sticky lg:top-8">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
              FASHION VIBE / {product.category}
            </p>

            <h1 className="text-3xl font-bold leading-tight tracking-tight text-gray-900 sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <RatingCoveter count={product.rating_count} />
            </div>

            {/* Price */}
            <span className="text-3xl mt-5 font-bold tracking-tight text-gray-900">
              $ {product.price}
            </span>

            <div className="my-6 border-t border-gray-200" />

            <div dangerouslySetInnerHTML={{__html : product.description}} className="text-sm leading-7 text-gray-600 sm:text-base"/>

            {/* Stock status */}
            <div className="mt-5 flex items-center gap-2 text-sm">
              {product.instock_count > 0 ? (<>
                <span className="h-2 w-2 rounded-full bg-green-500" />
                <span className="font-medium text-green-700">
                  In Stock
                </span>
              </>) : (
                <>
                <span className="h-2 w-2 rounded-full bg-red-500" />
                <span className="font-medium text-red-700">
                  Out of Stock
                </span>
                </>
              )}
              <span className="text-gray-500">
                — {product.instock_count} items available
              </span>
            </div>

            {/* Color selection */}
            <div className="mt-7">
              <span className="text-sm mb-3 flex font-semibold text-gray-900">
                Color
              </span>

              <div className="flex flex-wrap gap-3">
                {product.colors.map((color) => (
                  <button
                    type="button"
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`flex h-10 w-10 items-center justify-center rounded-full border-2 transition ${
                      selectedColor === color
                        ? "border-gray-900"
                        : "border-transparent hover:border-gray-300"
                    }`}
                  >
                    <span
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-black/10"
                      style={{ backgroundColor: color }}
                    >
                      {selectedColor === color && (
                        <Check
                          size={15}
                          className="text-white drop-shadow"
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Size selection */}
            <div className="mt-7">
              <span className="text-sm mb-3 flex font-semibold text-gray-900">
                Select Size
              </span>

              <div className="grid grid-cols-3 gap-3">
                {product.sizes.map((size) => (
                  <button
                    type="button"
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                      selectedSize === size
                        ? "border-black bg-black text-white"
                        : "border-gray-200 bg-white text-gray-700 hover:border-gray-900"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and cart */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 w-fit items-center justify-between gap-5 rounded-full border border-gray-200 px-3">
                <button
                  type="button"
                  disabled={quantity <= 1 }
                  className="p-1 text-gray-700 transition hover:text-black cursor-pointer"
                  onClick={()=> setQuantity((prev)=>{
                    if(prev === 1) return 1
                    return prev -1
                  })}
                >
                  <Minus size={17} />
                </button>

                <span className="min-w-5 text-center text-sm font-semibold">
                  {quantity}
                </span>

                <button
                  type="button"
                  disabled={quantity >= product.instock_count}
                  className="p-1 text-gray-700 transition hover:text-black cursor-pointer disabled:cursor-not-allowed disabled:opacity-30"
                  onClick={()=> setQuantity((prev)=>{
                    if(prev >= product.instock_count) return prev;
                    return prev + 1
                  })}
                >
                  <Plus size={17} />
                </button>
              </div>

              {!isAdmin || !userInfo && <button
                type="button"
                disabled={product.instock_count === 0 && !IsAdmin}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition hover:bg-gray-800 active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500 disabled:hover:bg-gray-300 disabled:active:scale-100"
                onClick={addToCartHandler}
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>}
            </div>

            {/* Selected options summary */}
            <p className="mt-4 text-xs text-gray-500">
              Selected: {selectedSize} · Color {selectedColor} · Qty {quantity}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductDetails;
