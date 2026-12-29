
import { memo } from "react";
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import { useDispatch } from "react-redux";
import { addToCart } from "../../store/slices/cartSlice";

function ProductCard({ products }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product: products,
        quantity: 1,
      })
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <Link to={`/products/${products.id}`}>
        <img
          src={products.thumbnail}
          alt={products.title}
          className="w-full h-48 object-contain"
        />
      </Link>

      <div className="mt-4">
        <Link to={`/products/${products.id}`}>
          <h2 className="text-lg font-semibold hover:text-blue-600">
            {products.title}
          </h2>
        </Link>

        <p className="text-gray-600 mt-2">
          Price: ${products.price}
        </p>

        <p className="text-yellow-500 mt-2 mb-4">
          ⭐ {products.rating}
        </p>

        <Button
          onClick={handleAddToCart}
          disabled={products.stock === 0}
        >
          {products.stock === 0 ? "Out of Stock" : "Add to Cart"}
        </Button>
      </div>
    </div>
  );
}

export default memo(ProductCard);
