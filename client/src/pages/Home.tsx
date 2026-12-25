import { ArrowRight } from "lucide-react";
import ProductList from "../components/products/ProductList";
import { useGetFeaturedQuery, useGetNewArrivalsQuery } from "@/stores/slices/productApi";

function Home() {
  const {data : newArrivals = [], isLoading : arrivalLoading} = useGetNewArrivalsQuery(undefined);
  const {data : featured = [], isLoading : featuredLoading}= useGetFeaturedQuery(undefined);

  return (
    <main className="min-h-screen bg-white">
      {/* { Hero banner} */}
      <section className="px-4 pt-5 sm:px-6 lg:px-8">
        <div
          className="relative mx-auto flex min-h-95 max-w-7xl
            items-center overflow-hidden rounded-2xl bg-gray-900
            bg-cover bg-center sm:min-h-115 lg:min-h-130"
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgba(0,0,0,0.78), rgba(0,0,0,0.12)), url('https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800&auto=format&fit=crop')",
          }}
        >
          <div className="max-w-xl text-white px-6 py-12 sm:px-12 lg:px-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-orange-400 sm:text-sm leading-tight">
              New Season . New Style
            </p>
            <h1 className="text-4xl font-extrabold sm:text-5xl lg:text-6xl">
              Find Your <span className="block text-orange-400">Own Style</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-6 text-gray-200 sm:text-base sm:leading-7">
              Discover the latest fashion essentials and refresh your wardrobe
              with Fashion Vibe.
            </p>
            <a
              href="/products/filter"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-orange-500 text-white px-6 py-3 text-sm font-bold transition hover:bg-orange-600 sm:px-8 sm:py-4"
            >
              Shop Now <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="mt-16">
        <h1 className="font-bold text-2xl mb-6 text-center">NEW ARRIVALS</h1>
        <ProductList products={newArrivals} isLoading={arrivalLoading}/>
      </section>

      <section className="mt-16">
        <h1 className="font-bold text-2xl mb-6 text-center">BEST DEALS</h1>
        <ProductList products={featured} isLoading={featuredLoading}/>
      </section>
    </main>
  );
}

export default Home;
