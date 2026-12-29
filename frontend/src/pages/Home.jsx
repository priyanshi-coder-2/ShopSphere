import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";
import ProductCard from "../components/product/ProductCard";

const categories = [
  "All",
  "Electronics",
  "Fashion",
  "Accessories",
  "Home & Lifestyle",
];

const Home = () => {
  const [products, setProducts] = useState([]);
  const [totalProducts, setTotalProducts] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const params = { limit: 20 };

        if (selectedCategory !== "All") {
          params.category = selectedCategory;
        }

        if (searchTerm.trim()) {
          params.keyword = searchTerm.trim();
        }

        const data = await getProducts(params);

        if (!ignore) {
          setProducts(data.products);
          setTotalProducts(data.totalProducts);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.response?.data?.message ||
              "Could not load products. Please try again."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    const timer = setTimeout(fetchProducts, 300);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [selectedCategory, searchTerm]);

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900">Our Products</h1>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Search products by name or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                selectedCategory === category
                  ? "bg-blue-600 text-white"
                  : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && (
          <p className="mt-8 text-center text-gray-600">
            Loading products...
          </p>
        )}

        {!loading && error && (
          <div className="mt-8 rounded border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="mt-8 text-center text-gray-600">
            No products found. Try another search.
          </p>
        )}

        {!loading && !error && products.length > 0 && (
          <>
            <p className="mt-4 text-sm text-gray-500">
              Showing {products.length} of {totalProducts} products
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
