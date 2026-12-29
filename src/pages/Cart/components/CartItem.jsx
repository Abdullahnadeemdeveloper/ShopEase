import { useDispatch } from "react-redux";
import Button from "../../../components/Button/Button";
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from "../../../store/slices/cartSlice";

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const lineTotal = item.price * item.quantity;

  return (
    <div className="flex flex-col sm:flex-row gap-5 bg-white p-5 rounded-lg shadow-md">
      <img
        src={item.thumbnail}
        alt={item.title}
        className="w-full sm:w-32 h-32 object-contain"
      />

      <div className="flex-1">
        <h2 className="text-lg font-semibold">{item.title}</h2>

        <p className="text-gray-600 mt-2">Unit Price: PKR {item.price}</p>

        <p className="font-semibold mt-2">Line Total: PKR {lineTotal}</p>

        <div className="flex items-center gap-3 mt-4 mb-4">
          <button
            onClick={() => dispatch(decreaseQuantity(item.id))}
            disabled={item.quantity <= 1}
            className="bg-gray-200 px-3 py-1 rounded disabled:opacity-40"
          >
            -
          </button>

          <span className="font-semibold">{item.quantity}</span>

          <button
            onClick={() => dispatch(increaseQuantity(item.id))}
            disabled={item.quantity >= item.stock}
            className="bg-gray-200 px-3 py-1 rounded disabled:opacity-40"
          >
            +
          </button>
        </div>

        <Button onClick={() => dispatch(removeFromCart(item.id))}>
          Remove
        </Button>
      </div>
    </div>
  );
};

export default CartItem;
