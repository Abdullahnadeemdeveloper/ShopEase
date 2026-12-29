
import { Link } from "react-router-dom";

function HeroSection() {
  return (

    <section className="bg-blue-50 py-20 px-8 text-center pt-40!">

      <h1 className="text-4xl font-bold text-gray-900">
        Welcome to ShopEase
      </h1>

      <p className="text-gray-600 mt-4 text-lg">
        Discover amazing products at the best prices.
        Shop your favorite products with ease.
      </p>

      <Link
        to="/products"
        className="inline-block bg-blue-600 text-white px-6 py-3 rounded-md mt-6 hover:bg-blue-700"
      >
        Shop Now
      </Link>

    </section>
  );
}

export default HeroSection;
