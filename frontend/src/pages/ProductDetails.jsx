import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../services/productService";
import { addToCart } from "../services/cartService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuthenticated, logout } = useAuth();
  const { fetchCartCount } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notFound, setNotFound] = useState(false);

  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [cartSuccess, setCartSuccess] = useState("");
  const [cartError, setCartError] = useState("");
  const [needsLogin, setNeedsLogin] = useState(false);

  useEffect(() => {
    let ignore = false;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");
        setNotFound(false);
        setProduct(null);
        setQuantity(1);
        setCartSuccess("");
        setCartError("");
        setNeedsLogin(false);

        const data = await getProductById(id);

        if (!ignore) {
          setProduct(data.product);
        }
      } catch (err) {
        if (!ignore) {
          const status = err.response?.status;

          if (status === 404 || status === 400) {
            setNotFound(true);
          } else {
            setError(
              err.response?.data?.message ||
                "Could not load this product. Please try again."
            );
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      ignore = true;
    };
  }, [id]);

  const clearCartMessages = () => {
    setCartSuccess("");
    setCartError("");
    setNeedsLogin(false);
  };

  const decreaseQuantity = () => {
    clearCartMessages();
    setQuantity((current) => Math.max(1, current - 1));
  };

  const increaseQuantity = () => {
    clearCartMessages();
    setQuantity((current) => Math.min(product.stock, current + 1));
  };


  const handleAddToCart = async () => {
    clearCartMessages();

    if (!isAuthenticated) {
      setNeedsLogin(true);
      return;
    }

    if (
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > product.stock
    ) {
      setCartError(
        `Please choose a quantity between 1 and ${product.stock}.`
      );
      return;
    }

    try {
      setAdding(true);
      await addToCart(product._id, quantity);
      await fetchCartCount();

      setCartSuccess(
        `Added ${quantity} ${quantity === 1 ? "item" : "items"} to your cart.`
      );
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        setNeedsLogin(true);
      } else {
        setCartError(
          err.response?.data?.message ||
            "Could not add to cart. Please try again."
        );
      }
    } finally {
      setAdding(false);
    }
  };


  let ratingText = null;

  if (product) {
    if (typeof product.ratings === "number" && product.ratings > 0) {
      ratingText = `★ ${product.ratings.toFixed(1)}`;
    } else if (
      Array.isArray(product.ratings) &&
      product.ratings.length > 0
    ) {
      ratingText = `${product.ratings.length} reviews`;
    }
  }

  const outOfStock = product && product.stock <= 0;

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to products
        </Link>

        {loading && (
          <p className="mt-10 text-center text-gray-600">
            Loading product...
          </p>
        )}

        {!loading && notFound && (
          <div className="mt-10 rounded-xl bg-white p-10 text-center shadow-sm">
            <h1 className="text-2xl font-bold text-gray-900">
              Product not found
            </h1>
            <p className="mt-2 text-gray-600">
              This product doesn't exist or may have been removed.
            </p>
            <Link
              to="/"
              className="mt-5 inline-block rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse products
            </Link>
          </div>
        )}

        {!loading && error && (
          <div className="mt-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {!loading && product && (
          <div className="mt-6 grid gap-8 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm md:grid-cols-2 md:gap-12 md:p-8">
            <div className="flex min-h-80 items-center justify-center overflow-hidden rounded-xl bg-gray-50 p-6 md:min-h-112.5">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-105 max-w-full object-contain transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <div className="text-gray-400">No image available</div>
              )}
            </div>

            <div className="flex flex-col py-2">
              <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-600">
                {product.category}
              </span>

              <h1 className="mt-4 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
                {product.name}
              </h1>

              {product.brand && (
                <p className="mt-2 text-sm text-gray-500">
                  Brand: {product.brand}
                </p>
              )}

              {ratingText && (
                <p className="mt-3 text-sm font-medium text-yellow-600">
                  {ratingText}
                </p>
              )}

              <div className="my-5 border-t border-gray-100" />

              <p className="text-3xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </p>

              <p
                className={`mt-3 flex items-center gap-2 text-sm font-semibold ${
                  outOfStock ? "text-red-600" : "text-green-600"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    outOfStock ? "bg-red-500" : "bg-green-500"
                  }`}
                />
                {outOfStock
                  ? "Out of stock"
                  : `In stock — ${product.stock} available`}
              </p>

              <div className="mt-7">
                {!outOfStock && (
                  <div>
                    <p className="mb-3 text-sm font-semibold text-gray-700">
                      Select Quantity
                    </p>

                    <div className="flex w-fit items-center overflow-hidden rounded-lg border border-gray-300">
                      <button
                        type="button"
                        onClick={decreaseQuantity}
                        disabled={quantity <= 1 || adding}
                        aria-label="Decrease quantity"
                        className="px-4 py-2.5 text-lg text-gray-700 hover:bg-gray-100 disabled:opacity-40"
                      >
                        −
                      </button>

                      <span className="min-w-12 text-center font-semibold text-gray-900">
                        {quantity}
                      </span>

                      <button
                        type="button"
                        onClick={increaseQuantity}
                        disabled={quantity >= product.stock || adding}
                        aria-label="Increase quantity"
                        className="px-4 py-2.5 text-lg text-gray-700 hover:bg-gray-100 disabled:opacity-40"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={outOfStock || adding}
                  className="mt-5 w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white shadow-sm transition hover:bg-blue-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {outOfStock
                    ? "Out of Stock"
                    : adding
                    ? "Adding to Cart..."
                    : "Add to Cart"}
                </button>

                {cartSuccess && (
                  <div className="mt-4 rounded-lg border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                    {cartSuccess}
                  </div>
                )}

                {cartError && (
                  <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {cartError}
                  </div>
                )}

                {needsLogin && (
                  <div className="mt-4 rounded-lg border border-yellow-200 bg-yellow-50 px-4 py-3 text-sm text-yellow-800">
                    Please{" "}
                    <Link to="/login" className="font-semibold underline">
                      log in
                    </Link>{" "}
                    to add items to your cart.
                  </div>
                )}
              </div>

              <div className="mt-8 border-t border-gray-100 pt-6">
                <h2 className="text-lg font-bold text-gray-900">
                  Product Description
                </h2>
                <p className="mt-3 whitespace-pre-line text-sm leading-7 text-gray-600">
                  {product.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;
