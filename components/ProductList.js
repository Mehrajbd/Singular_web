// components/ProductList.js - Updated
import ProductCard from "./ProductCard";

export default function ProductList({ products, featured = false }) {
  if (!products || products.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in-up">
        <div className="text-6xl mb-4">😔</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-2">No products available</h3>
        <p className="text-gray-600">Check back later for new arrivals!</p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 ${
      featured ? 'featured-products' : ''
    }`}>
      {products.map((product, index) => (
        <div
          key={product.id}
          className="animate-fade-in-up"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <ProductCard product={product} featured={featured} />
        </div>
      ))}
    </div>
  );
}