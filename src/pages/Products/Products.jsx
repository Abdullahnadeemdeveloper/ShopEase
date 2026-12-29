
import React, { useEffect, useState, useCallback } from "react";
import { getProducts } from "../../services/productService";
import ProductCard from "../../components/ProductCard/ProductCard";
import Button from "../../components/Button/Button";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getProducts()
      .then((res) => {
        setProducts(res.data.products);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchSearch = product.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "all" || product.category === category;

    return matchSearch && matchCategory;
  });

  // useCallback
  const clearFilters = useCallback(() => {
    setSearch("");
    setCategory("all");
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">
          Loading Products...
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl text-red-600 font-semibold">
          Error: {error}
        </h2>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 pt-30!">

      <h1 className="text-3xl font-bold mb-6 text-center">
        All Products
      </h1>

      <div className="flex justify-center flex-col md:flex-row gap-4 mb-10 mt-10">

        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-70 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full outline-none md:w-64 border border-gray-300 rounded-lg px-4 py-3"
        >
          <option value="all">All Categories</option>

          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <Button onClick={clearFilters}>
          Clear Filters
        </Button>

      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-2xl font-semibold text-gray-600">
            No Products Found
          </h2>

          <p className="text-gray-500 mt-2">
            Try another search or category.
          </p>
        </div>
      ) : (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              products={product}
            />
          ))}

        </div>
      )}

    </div>
  );
};

export default Products;
