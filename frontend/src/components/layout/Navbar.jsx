// import { Link, useNavigate } from "react-router-dom";
// import { useAuth } from "../../context/AuthContext";

// const Navbar = () => {
//   const { user, isAuthenticated, loading, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate("/");
//   };

//   return (
//     <nav className="bg-white shadow">
//       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
//         <Link to="/" className="text-xl font-bold text-blue-600">
//           ShopSphere
//         </Link>

//         <div className="flex items-center gap-6">
//           <Link to="/" className="text-gray-700 hover:text-blue-600">
//             Home
//           </Link>

//           {!loading && isAuthenticated && (
//             <>
//               <span className="text-gray-700">Hi, {user?.name}</span>
//               <button
//                 onClick={handleLogout}
//                 className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
//               >
//                 Logout
//               </button>
//             </>
//           )}

//           {!loading && !isAuthenticated && (
//             <>
//               <Link to="/login" className="text-gray-700 hover:text-blue-600">
//                 Login
//               </Link>
//               <Link
//                 to="/signup"
//                 className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
//               >
//                 Sign up
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const Navbar = () => {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-white shadow">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center justify-between py-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="text-xl font-bold text-blue-600"
          >
            ShopSphere
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="rounded-md border border-gray-300 px-3 py-2 text-gray-700 hover:bg-gray-100 md:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className="hidden items-center gap-6 md:flex">
            <Link to="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>

            {!loading && isAuthenticated && (
              <>
                <Link to="/cart" className="flex items-center text-gray-700 hover:text-blue-600">
                  Cart
                  {cartCount > 0 && (
                    <span className="ml-1.5 inline-flex min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-semibold text-white">
                      {cartCount > 99 ? "99+" : cartCount}
                    </span>
                  )}
                </Link>

                <Link to="/my-orders" className="text-gray-700 hover:text-blue-600">
                  My Orders
                </Link>

                <span className="text-gray-700">Hi, {user?.name}</span>

                <button
                  onClick={handleLogout}
                  className="rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            )}

            {!loading && !isAuthenticated && (
              <>
                <Link to="/login" className="text-gray-700 hover:text-blue-600">
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>

        {menuOpen && (
          <div className="flex flex-col gap-4 border-t border-gray-200 py-4 md:hidden">
            <Link to="/" onClick={closeMenu} className="text-gray-700 hover:text-blue-600">
              Home
            </Link>

            {!loading && isAuthenticated && (
              <>
                <Link to="/cart" onClick={closeMenu} className="text-gray-700 hover:text-blue-600">
                  Cart {cartCount > 0 ? `(${cartCount > 99 ? "99+" : cartCount})` : ""}
                </Link>

                <Link to="/my-orders" onClick={closeMenu} className="text-gray-700 hover:text-blue-600">
                  My Orders
                </Link>

                <span className="text-gray-700">Hi, {user?.name}</span>

                <button
                  onClick={handleLogout}
                  className="w-fit rounded border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
                >
                  Logout
                </button>
              </>
            )}

            {!loading && !isAuthenticated && (
              <>
                <Link to="/login" onClick={closeMenu} className="text-gray-700 hover:text-blue-600">
                  Login
                </Link>

                <Link
                  to="/signup"
                  onClick={closeMenu}
                  className="w-fit rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
