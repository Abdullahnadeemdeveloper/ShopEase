import { useEffect, useState } from "react";

import { getProducts } from "../../../services/productService";
import ProductCard from "../../../components/ProductCard/ProductCard";

function FeaturedProducts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((res) => setItems(res.data.products.slice(0, 8)))
      .catch(() => setError("Failed to load products. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="py-16 px-6">
      <h2 className="text-3xl font-bold text-center mb-8">Featured Products</h2>

      {loading && <p className="text-center">Loading...</p>}
      {error && <p className="text-center text-red-600">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {items.map((item) => (
          <ProductCard key={item.id} products={item} />
        ))}
      </div>
    </section>
  );
}

export default FeaturedProducts;