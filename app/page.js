"use client";
import { useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import products from "../Mock/products";
import ProductCard from "../components/ProductCard";

export default function HomePage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isMounted, setIsMounted] = useState(false);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    setIsMounted(true);
    // Shuffle products for featured section
    setFeaturedProducts([...products].sort(() => 0.5 - Math.random()).slice(0, 4));
  }, []);

  // Get unique categories
  const categories = ["All", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
                         p.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const focusSearch = () => {
    searchRef.current?.focus();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white to-gray-50">
      {/* Enhanced Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border-b border-gray-200 py-20 lg:py-28 px-4">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-32 w-80 h-80 bg-gray-300/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-32 w-80 h-80 bg-gray-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gray-300/10 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-down">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-gray-900">
              Discover{" "}
              <span className="text-gradient">
                Amazing
              </span>{" "}
              Products
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Curated collection of premium products at{" "}
              <span className="font-semibold text-gray-700">unbeatable prices</span> with fast delivery
            </p>
          </div>

          {/* Animated Search Bar */}
          <div className="max-w-2xl mx-auto animate-fade-in-up animation-delay-300">
            <div 
              className="bg-white/80 backdrop-blur-lg rounded-2xl p-2 shadow-2xl border border-gray-300 cursor-pointer transform hover:scale-105 transition-all duration-500"
              onClick={focusSearch}
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 relative">
                  <input
                    ref={searchRef}
                    type="text"
                    placeholder=" Search for products, brands, categories..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full p-4 text-lg text-gray-800 rounded-xl border border-gray-300 focus:ring-2 focus:ring-gray-400 focus:border-gray-400 focus:outline-none transition-all duration-300"
                  />
                  {search && (
                    <button
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700 transition-colors duration-200"
                    >
                      ✕
                    </button>
                  )}
                </div>
                <button className="bg-gray-900 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap border border-gray-800">
                  Search Products
                </button>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-4xl mx-auto animate-fade-in-up animation-delay-500">
            {[
              { number: "500+", label: "Products" },
              { number: "10K+", label: "Customers" },
              { number: "24/7", label: "Support" },
              { number: "🚚", label: "Fast Delivery" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-4 bg-white/80 rounded-2xl backdrop-blur-sm border border-gray-300 transform hover:scale-110 transition-all duration-300">
                <div className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{stat.number}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      {featuredProducts.length > 0 && (
        <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12 animate-fade-in-up">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                🔥 <span className="text-gradient">Featured</span> Products
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Handpicked selection of our most popular and trending items
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {featuredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <ProductCard product={product} featured={true} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Main Products Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
            <div className="animate-slide-in-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                {selectedCategory === "All" ? "All Products" : selectedCategory}
              </h2>
              <p className="text-gray-600">
                {filteredProducts.length} amazing products found
                {search && ` for "${search}"`}
                {selectedCategory !== "All" && ` in ${selectedCategory}`}
              </p>
            </div>

            {/* Category Filter Chips */}
            <div className="flex flex-wrap gap-2 animate-slide-in-right">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 transform hover:scale-105 border ${
                    selectedCategory === category
                      ? "bg-gray-900 text-white shadow-lg scale-105 border-gray-900"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 animate-bounce-in">
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                No products found
              </h3>
              <p className="text-gray-600 mb-8 max-w-md mx-auto">
                {search || selectedCategory !== "All" 
                  ? "Try adjusting your search criteria or browse all categories"
                  : "We're adding new products every day. Check back soon!"
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => setSearch("")}
                  className="btn-primary"
                >
                  Clear Search
                </button>
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="bg-gray-500 text-white px-6 py-3 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 border border-gray-600"
                >
                  Show All Categories
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-gray-900 to-gray-800 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Ready to Start Shopping?
            </h2>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers and discover amazing deals today!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push("/register")}
                className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:shadow-2xl transform hover:scale-105 transition-all duration-300 text-lg border border-white"
              >
                Create Free Account
              </button>
              <button
                onClick={() => router.push("/products")}
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-gray-900 transform hover:scale-105 transition-all duration-300 text-lg"
              >
                Browse Products
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}