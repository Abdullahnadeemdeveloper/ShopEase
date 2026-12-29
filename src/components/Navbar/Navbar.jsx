
import { NavLink, Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector(
    (state) => state.cart.cartItems
  );

  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center fixed w-full">

      <Link to="/" className="text-2xl font-bold text-blue-600">
       <img src="/logo.png" className="w-20"/>
      </Link>

      <div className="flex gap-8 items-center">

        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : "text-gray-600"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : "text-gray-600"
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "text-blue-600 font-bold" : "text-gray-600"
          }
        >
          Cart

          <span className="ml-2 bg-blue-600 text-white px-2 py-1 rounded-full text-xs">
            {totalQuantity}
          </span>
        </NavLink>

      </div>

    </nav>
  );
}

export default Navbar;
