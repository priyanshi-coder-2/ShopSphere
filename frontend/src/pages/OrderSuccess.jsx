
import { Link, useLocation } from "react-router-dom";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  if (!order) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-bold text-gray-900">
          No order details found
        </h1>
        <Link
          to="/"
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] bg-gray-50 px-4 py-12">
      <div className="mx-auto max-w-2xl rounded-xl bg-white p-8 text-center shadow-sm">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
          ✓
        </div>

        <h1 className="mt-5 text-3xl font-bold text-gray-900">
          Order Placed Successfully!
        </h1>

        <p className="mt-3 text-gray-600">
          Thank you for shopping with ShopSphere.
        </p>

        <div className="mt-8 rounded-lg bg-gray-50 p-5 text-left">
          <div className="flex justify-between gap-4">
            <span className="text-gray-600">Order ID</span>
            <span className="break-all text-right font-medium text-gray-900">
              {order._id}
            </span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-gray-600">Total Amount</span>
            <span className="font-bold text-gray-900">
              {formatPrice(order.totalAmount)}
            </span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-gray-600">Payment Method</span>
            <span className="font-medium text-gray-900">
              Cash on Delivery
            </span>
          </div>

          <div className="mt-4 flex justify-between">
            <span className="text-gray-600">Order Status</span>
            <span className="font-medium text-green-600">
              {order.orderStatus}
            </span>
          </div>
        </div>

        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccess;
