import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getCart,
  updateCartItem,
  removeFromCart,
} from "../services/cartService";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const Cart = () => {
  const { isAuthenticated, loading: authLoading, logout } = useAuth();
  const { fetchCartCount } = useCart();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    if (authLoading) return;

    if (!isAuthenticated) {
      setLoading(false);
      return;
    }

    let ignore = false;

    const fetchCart = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getCart();

        if (!ignore) {
          setCart(data);
        }
      } catch (err) {
        if (!ignore) {
          if (err.response?.status === 401) {
            logout();
          } else {
            setError(
              err.response?.data?.message ||
                "Could not load your cart. Please try again."
            );
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchCart();

    return () => {
      ignore = true;
    };
  }, [authLoading, isAuthenticated]);

  const handleQuantityChange = async (item, newQuantity) => {
    const stock = item.product.stock;

    if (newQuantity < 1 || newQuantity > stock) {
      return;
    }

    try {
      setBusyId(item.product._id);
      setActionError("");

      const data = await updateCartItem(item.product._id, newQuantity);
      setCart(data);
      await fetchCartCount();
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      } else {
        setActionError(
          err.response?.data?.message ||
            "Could not update the quantity. Please try again."
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleRemove = async (item) => {
    try {
      setBusyId(item.product._id);
      setActionError("");

      const data = await removeFromCart(item.product._id);
      setCart(data);
      await fetchCartCount();
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
      } else {
        setActionError(
          err.response?.data?.message ||
            "Could not remove the item. Please try again."
        );
      }
    } finally {
      setBusyId(null);
    }
  };

  const items = (cart?.items || []).filter((item) => item.product);
  const totalUnits = items.reduce((sum, item) => sum + item.quantity, 0);
  const isBusy = busyId !== null;

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">Your Cart</h1>

        {(authLoading || loading) && (
          <p className="mt-8 text-center text-gray-600">Loading your cart...</p>
        )}

        {!authLoading && !loading && !isAuthenticated && (
          <div className="mt-8 rounded-lg bg-white p-8 text-center shadow">
            <p className="text-gray-700">Please log in to see your cart.</p>
            <Link
              to="/login"
              className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
            >
              Go to Login
            </Link>
          </div>
        )}

        {!authLoading && !loading && isAuthenticated && error && (
          <div className="mt-8 rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {!authLoading &&
          !loading &&
          isAuthenticated &&
          !error &&
          items.length === 0 && (
            <div className="mt-8 rounded-lg bg-white p-8 text-center shadow">
              <p className="text-lg font-semibold text-gray-900">
                Your cart is empty
              </p>
              <p className="mt-1 text-gray-600">
                Add some products and they will show up here.
              </p>
              <Link
                to="/"
                className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
              >
                Browse products
              </Link>
            </div>
          )}

        {!authLoading &&
          !loading &&
          isAuthenticated &&
          !error &&
          items.length > 0 && (
            <>
              {actionError && (
                <div className="mt-4 rounded border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {actionError}
                </div>
              )}

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                <ul className="space-y-4 lg:col-span-2">
                  {items.map((item) => {
                    const { product, quantity } = item;
                    const subtotal = product.price * quantity;
                    const overStock = quantity > product.stock;

                    return (
                      <li
                        key={product._id}
                        className="flex gap-4 rounded-lg bg-white p-4 shadow"
                      >
                        <Link
                          to={`/products/${product._id}`}
                          className="h-24 w-24 shrink-0 overflow-hidden  rounded bg-gray-100"
                        >
                          {product.image ? (
                            <img
                              src={product.image}
                              alt={product.name}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full items-center justify-center text-xs text-gray-400">
                              No image
                            </div>
                          )}
                        </Link>

                        <div className="flex flex-1 flex-col">
                          <Link
                            to={`/products/${product._id}`}
                            className="line-clamp-2 font-semibold text-gray-900 hover:text-blue-600"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-1 text-sm text-gray-500">
                            {formatPrice(product.price)} each
                          </p>

                          {overStock && (
                            <p className="mt-1 text-xs font-semibold text-red-600">
                              Only {product.stock} left in stock. Please lower
                              the quantity.
                            </p>
                          )}

                          <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                            <div className="flex items-center rounded border border-gray-300">
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(item, quantity - 1)
                                }
                                disabled={quantity <= 1 || isBusy}
                                aria-label={`Decrease quantity of ${product.name}`}
                                className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                −
                              </button>
                              <span className="min-w-10 px-2 text-center font-semibold text-gray-900">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuantityChange(item, quantity + 1)
                                }
                                disabled={quantity >= product.stock || isBusy}
                                aria-label={`Increase quantity of ${product.name}`}
                                className="px-3 py-1 text-lg text-gray-700 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                +
                              </button>
                            </div>

                            <p className="text-lg font-bold text-gray-900">
                              {formatPrice(subtotal)}
                            </p>

                            <button
                              type="button"
                              onClick={() => handleRemove(item)}
                              disabled={isBusy}
                              className="text-sm text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-40"
                            >
                              {busyId === product._id ? "Working..." : "Remove"}
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                
                <div className="h-fit rounded-lg bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold text-gray-900">
                        Order Summary
                    </h2>

                    <div className="mt-4 flex justify-between text-gray-700">
                        <span>Items</span>
                        <span>{totalUnits}</span>
                    </div>

                    <div className="mt-2 flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-gray-900">
                        <span>Total</span>
                        <span>{formatPrice(cart.total)}</span>
                    </div>

                    <Link
                        to="/checkout"
                        className="mt-6 block w-full rounded-lg bg-blue-600 px-4 py-3 text-center font-semibold text-white hover:bg-blue-700"
                    >
                        Proceed to Checkout
                    </Link>
                </div>

            </div>
            </>
          )}
      </div>
    </div>
  );
};

export default Cart;