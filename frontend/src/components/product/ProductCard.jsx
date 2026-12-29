
import { Link } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const ProductCard = ({ product }) => {
  const hasRating =
    typeof product.rating === "number" && product.rating > 0;

  const outOfStock = product.stock === 0;

  return (
    <Link
      to={`/products/${product._id}`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-gray-400">
            No image available
          </div>
        )}

        {outOfStock && (
          <span className="absolute left-3 top-3 rounded-md bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Out of Stock
          </span>
        )}

        {!outOfStock && product.stock <= 5 && (
          <span className="absolute left-3 top-3 rounded-md bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-sm">
            Only {product.stock} left
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
          {product.category}
        </p>

        <h2 className="mt-2 line-clamp-2 min-h-12 text-base font-semibold text-gray-900 transition-colors group-hover:text-blue-600">
          {product.name}
        </h2>

        {hasRating && (
          <p className="mt-2 flex items-center gap-1 text-sm text-yellow-600">
            <span>★</span>
            <span className="font-medium">
              {product.rating.toFixed(1)}
            </span>
          </p>
        )}

        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-xl font-bold text-gray-900">
            {formatPrice(product.price)}
          </p>

          <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
            View Details
          </span>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
