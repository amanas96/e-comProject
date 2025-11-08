import { useState, useEffect } from "react";
import api from "../api";
import type { Product } from "../types";
import { useCart } from "../hooks/useCartHook";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { cart, addToCart, updateQuantity, loading: cartLoading } = useCart(); // Get cart and updateQuantity

  const [addingProductId, setAddingProductId] = useState<number | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const { data } = await api.get<Product[]>("/products");
        setProducts(data);
      } catch (err) {
        setError("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const handleAddToCart = async (product: Product) => {
    setAddingProductId(product.id);
    try {
      await addToCart(product, 1);
    } catch (err) {
      console.error("Failed to add item:", err);
    } finally {
      setAddingProductId(null);
    }
  };

  const handleUpdateQuantity = async (
    productId: number,
    newQuantity: number
  ) => {
    setAddingProductId(productId);
    try {
      await updateQuantity(productId, newQuantity);
    } catch (err) {
      console.error("Failed to update quantity:", err);
    } finally {
      setAddingProductId(null);
    }
  };

  if (loading)
    return (
      <div className="text-center text-lg font-medium">Loading products...</div>
    );
  if (error) return <div className="text-center text-red-500">{error}</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product) => {
        const isUpdating = addingProductId === product.id;

        const cartItem = cart?.items.find(
          (item: any) => item.productId === product.id
        );
        const currentQuantity = cartItem ? cartItem.quantity : 0;

        return (
          <div
            key={product.id}
            className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
          >
            <div className="h-64 w-full flex items-center justify-center p-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
            </div>
            <div className="p-4 flex flex-col flex-grow">
              <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
                {product.title}
              </h3>
              <p className="text-2xl font-bold text-indigo-600 mb-4">
                ${product.price.toFixed(2)}
              </p>

              {currentQuantity === 0 ? (
                <button
                  onClick={() => handleAddToCart(product)}
                  disabled={isUpdating || cartLoading}
                  className="mt-auto w-full px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:bg-gray-400 transition"
                >
                  {isUpdating ? "Adding..." : "Add to Cart"}
                </button>
              ) : (
                <div className="mt-auto flex items-center justify-center space-x-2">
                  <button
                    onClick={() =>
                      handleUpdateQuantity(product.id, currentQuantity - 1)
                    }
                    disabled={isUpdating || cartLoading}
                    className="px-3 py-1 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 disabled:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="font-medium text-lg w-10 text-center">
                    {isUpdating ? "..." : currentQuantity}
                  </span>
                  <button
                    onClick={() =>
                      handleUpdateQuantity(product.id, currentQuantity + 1)
                    }
                    disabled={isUpdating || cartLoading}
                    className="px-3 py-1 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 disabled:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProductList;
