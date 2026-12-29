
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { placeOrder } from "../services/orderService";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const navigate = useNavigate();
  const { fetchCartCount } = useCart();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const data = await placeOrder(formData);

      await fetchCartCount();

      navigate("/order-success", {
        state: { order: data.order },
      });
    } catch (err) {
      console.error("Place Order Error:", err.response?.data || err.message);

      setError(
      err.response?.data?.message || "Failed to place order. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-8 text-3xl font-bold text-gray-900">
          Checkout
        </h1>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl bg-white p-6 shadow-sm"
        >
          <h2 className="mb-6 text-xl font-semibold text-gray-800">
            Shipping Address
          </h2>

          {error && (
            <p className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              { name: "fullName", label: "Full Name" },
              { name: "phone", label: "Phone Number" },
              { name: "address", label: "Full Address", full: true },
              { name: "city", label: "City" },
              { name: "state", label: "State" },
              { name: "pincode", label: "PIN Code" },
            ].map((field) => (
              <div
                key={field.name}
                className={field.full ? "sm:col-span-2" : ""}
              >
                <label
                  htmlFor={field.name}
                  className="mb-2 block text-sm font-medium text-gray-700"
                >
                  {field.label}
                </label>

                <input
                  id={field.name}
                  name={field.name}
                  type="text"
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                />
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-gray-200 p-4">
            <h3 className="font-semibold text-gray-800">
              Payment Method
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              Cash on Delivery (COD)
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/cart"
              className="rounded-lg border border-gray-300 px-6 py-3 text-center font-medium text-gray-700 hover:bg-gray-50"
            >
              Back to Cart
            </Link>

            <button
              type="submit"
              disabled={loading}
              className="flex-1 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Placing Order..." : "Place Order"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
