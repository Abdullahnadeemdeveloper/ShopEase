import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getSingleProduct } from "../../services/productService";
import Button from "../../components/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";

const ProductDetails = () => {
  const { id } = useParams();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleAddToCart = () => {


    console.log("Cart Items:", cartItems);
    dispatch(
      addToCart({
        product: product,
        quantity: quantity,
      }),
    );
  };
  useEffect(() => {
    setLoading(true);
    setError(null);
    setQuantity(1);

    getSingleProduct(id)
      .then((res) => {
        setProduct(res.data);
      })
      .catch((error) => {
        setError(error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };
  if (loading) {
    return (
      <div className="text-center py-20">
        <h2 className="text-xl font-semibold">Loading Product Details...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-red-600">Product Not Found</h2>

        <p className="text-gray-500 mt-2">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10 pt-40!">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="bg-white rounded-lg shadow-md p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="w-full h-96 object-contain"
          />
        </div>

        <div>
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <p className="text-gray-500 mt-4">{product.description}</p>

          <p className="mt-4">Category: {product.category}</p>

          <p className="text-2xl font-bold text-blue-600 mt-4">
            PKR {product.price}
          </p>

          <p className="mt-3 text-yellow-500">⭐ {product.rating}</p>

          <p className="mt-3">Available Stock: {product.stock}</p>

          <div className="mt-6">
            <h3 className="font-semibold mb-3">Select Quantity</h3>

            <div className="flex items-center gap-4">
              <button
                onClick={decreaseQuantity}
                disabled={quantity <= 1 || product.stock === 0}
                className="bg-gray-200 px-4 py-2 rounded-md disabled:opacity-40"
              >
                -
              </button>

              <span className="text-xl font-semibold">{quantity}</span>

              <button
                onClick={increaseQuantity}
                disabled={quantity >= product.stock}
                className="bg-gray-200 px-4 py-2 rounded-md disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>

          <div className="mt-6">
            <Button disabled={product?.stock === 0} onClick={handleAddToCart}>
              Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
