
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../Cart/components/CartItem";
import CartSummary from "./components/CartSummary";

const Cart = () => {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mt-3">
          You haven't added any products yet.
        </p>

        <Link
          to="/products"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-8">
        Shopping Cart
      </h1>

      <div className="space-y-5">
        {cartItems.map((item) => (
          <CartItem key={item.id} item={item} />
        ))}
      </div>
      <CartSummary/>
    </div>
  );
};

export default Cart;
