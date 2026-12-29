
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-16 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">
            Shop<span className="text-blue-400">Sphere</span>
          </h2>
          <p className="mt-4 text-sm leading-6 text-gray-400">
            Your one-stop destination for quality products
            at great prices. Shop smart, shop easy!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-blue-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-blue-400">
                Shopping Cart
              </Link>
            </li>
            <li>
              <Link to="/my-orders" className="hover:text-blue-400">
                My Orders
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Categories
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Electronics</li>
            <li>Fashion</li>
            <li>Accessories</li>
            <li>Home & Lifestyle</li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-4 font-semibold text-white">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Email: support@shopsphere.com</li>
            <li>Customer Support</li>
            <li>Online Shopping</li>
          </ul>
        </div>

      </div>

      <div className="border-t border-gray-800 px-6 py-5 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} ShopSphere. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
