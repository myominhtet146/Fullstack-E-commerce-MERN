import { ArrowUpRight } from "lucide-react";
import RatingCoveter from "../../common/RatingCoveter";
import { Link } from "react-router-dom";

interface ProductCardProps {
  name: string;
  price: number;
  image: string;
  category: string;
  ratingCount: number;
  id : string,
}

function ProductCard({
  name,
  price,
  image,
  category,
  ratingCount,
  id,
}: ProductCardProps) {
  return (
    <article className="group min-w-0">
      <div className="relative aspect-3/4 overflow-hidden rounded-xl bg-gray-100 sm:rounded-2xl border-2 border-gray-300">
        <Link to={`/products/${id}`} className="h-full w-full">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>


        <Link
          to={`/products/${id}`}
          className="absolute bottom-2 left-2 right-2 flex items-center justify-center gap-2 rounded-lg bg-gray-200 py-2.5 text-xs font-semibold text-gray-900 shadow-xs transition hover:bg-orange-500 hover:text-white sm:bottom-3 sm:left-3 sm:right-3 sm:text-sm"
        >
          View Product <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="pt-3 sm:pt-4">
        <p className="text-gray-500 sm:text-xs text-[11px]">{category}</p>
        <p className="my-2 text-gray-900 font-semibold text-sm transition hover:text-orange-500 sm:text-base leading-5">
          {name.length > 35 ? name.slice(0,35) + "..." : name}
        </p>
        <RatingCoveter count={ratingCount} />
        <span className="text-lg font-bold text-gray-900 sm:text-base mt-2">
          $ {price}
        </span>
      </div>
    </article>
  );
}

export default ProductCard;
