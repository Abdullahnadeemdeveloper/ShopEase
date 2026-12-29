
import { useMemo } from "react";
import { useSelector } from "react-redux";

const CartSummary = () => {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalQuantity = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }, [cartItems]);

  const totalPrice = useMemo(() => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }, [cartItems]);

  return (
    <div className="bg-white shadow-md rounded-lg p-6 mt-8">
      <h2 className="text-2xl font-bold mb-5">
        Cart Summary
      </h2>

      <div className="flex justify-between mb-4">
        <span className="text-gray-600">
          Total Quantity:
        </span>

        <span className="font-semibold">
          {totalQuantity}
        </span>
      </div>

      <div className="flex justify-between border-t pt-4">
        <span className="text-gray-600">
          Total Price:
        </span>

        <span className="font-bold text-blue-600 text-xl">
          PKR {totalPrice.toLocaleString()}
        </span>
      </div>
    </div>
  );
};

export default CartSummary;
