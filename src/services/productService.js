import productData from "../../public/api/products.json";

const products = productData.products.map((product) => ({
  ...product,
  title: product.title || product.name,
  rating: product.rating || 4.5,
  thumbnail:
    product.thumbnail ||
    `data:image/svg+xml,${encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#e5e7eb"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="24" fill="#4b5563">${product.name}</text></svg>`
    )}`,
}));

export const getProducts = () => {
  return Promise.resolve({
    data: {
      products,
    },
  });
};

export const getSingleProduct = (id) => {
  const product = products.find((item) => String(item.id) === String(id));

  if (!product) {
    return Promise.reject(new Error("Product not found"));
  }

  return Promise.resolve({
    data: product,
  });
};