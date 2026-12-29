
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-8 py-6 mt-10">

      <div className="flex justify-between items-center">

       
        <div>
          <h2 className="text-2xl font-bold text-blue-500">
             <img src="/logo.png" className="w-50"/>  
          </h2>

          <p className="text-gray-400 mt-2">
            Your one-stop online shopping destination.
          </p>
        </div>

       
        <div className="flex gap-6">

          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link to="/products" className="hover:text-blue-400">
            Products
          </Link>

        </div>

      </div>

     
      <div className="border-t border-gray-700 mt-6 pt-4 text-center">

        <p className="text-gray-400 text-sm">
          © {new Date().getFullYear()} ShopEase. All rights reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
