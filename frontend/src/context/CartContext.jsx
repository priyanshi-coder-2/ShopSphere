
import { createContext, useContext, useEffect, useState } from "react";
import { getCart } from "../services/cartService";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { isAuthenticated, loading, logout } = useAuth();

  const [cartCount, setCartCount] = useState(0);

  const fetchCartCount = async () => {
    try {
      const data = await getCart();

      const count = (data?.items || [])
        .filter((item) => item.product)
        .reduce((sum, item) => sum + item.quantity, 0);

      setCartCount(count);
    } catch (error) {
      if (error.response?.status === 401) {
        logout();
      }
      setCartCount(0);
    }
  };

  useEffect(() => {
    if (loading) return;

    if (isAuthenticated) {
      fetchCartCount();
    } else {
      setCartCount(0);
    }
  }, [loading, isAuthenticated]);

  return (
    <CartContext.Provider value={{ cartCount, setCartCount, fetchCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
