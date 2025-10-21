"use client";
import { useParams, useRouter } from "next/navigation";
import { useContext, useState, useEffect } from "react";
import products from "../../../Mock/products";
import { BasketContext } from "../../../contexts/BasketContext";
import { AuthContext } from "../../../contexts/AuthContext";
import ProductCard from "../../../components/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToBasket } = useContext(BasketContext);
  const { user } = useContext(AuthContext);
  const [isAdding, setIsAdding] = useState(false);
  const [selectedColor, setSelectedColor] = useState("Black");
  const [selectedShipping, setSelectedShipping] = useState("premium");
  const [quantity, setQuantity] = useState(200);
  const [activeTab, setActiveTab] = useState("details");
  const [selectedImage, setSelectedImage] = useState(0);

  const product = products.find((p) => p.id == id);

  // Mock product images for gallery
  const productImages = [
    product?.image,
    "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop&auto=format",
    "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop&auto=format"
  ];

  // Dynamic product details based on your mock data
  const productDetails = {
    title: product?.name || "Premium Product",
    description: product?.description || "High-quality product with excellent features",
    supplier: "Singularbd Your Trusted  Supplier",
    businessType: "Verified Business",
    supplierSince: `${Math.floor(Math.random() * 5) + 1} yr`,
    location: "Global",
    reviews: {
      product: Math.floor(Math.random() * 50),
      store: Math.floor(Math.random() * 100) + 50,
      rating: (Math.random() * 1 + 4).toFixed(1), // 4.0 - 5.0
      verifiedPurchases: Math.floor(Math.random() * 100) + 20
    },
    supplierHighlights: "This supplier maintains excellent quality standards and fast shipping worldwide",
    pricing: [
      { range: "2 - 199 pieces", price: `$${(product?.price * 0.9).toFixed(2)}` },
      { range: "200 - 799 pieces", price: `$${(product?.price * 0.85).toFixed(2)}` },
      { range: "800 - 1999 pieces", price: `$${(product?.price * 0.8).toFixed(2)}` },
      { range: ">= 2000 pieces", price: `$${(product?.price * 0.75).toFixed(2)}` }
    ],
    colors: ["Black", "Navy Blue", "Gray", "Brown", "Red", "White"],
    shippingOptions: [
      { 
        type: "Express Shipping", 
        service: "Singular Logistics", 
        fee: "FREE shipping", 
        delivery: "Guaranteed delivery within 3-5 days" 
      },
      { 
        type: "Standard Shipping", 
        service: "Standard Delivery", 
        fee: "$5.99", 
        delivery: "Delivery within 7-10 days" 
      }
    ],
    attributes: [
      { Material: "Premium Quality", "Pattern Type": "Modern Design" },
      { Style: "Contemporary", "Applicable scene": "Daily Use" },
      { "Compatibility": "Universal", "Age Group": "Adults" },
      { Brand: "Singular", "Warranty": "1 Year" },
      { "Package Includes": "Product + Manual", "Model Number": `SGL-${product?.id || "001"}` }
    ],
    storeRatings: [
      { category: "Supplier service", rating: 4.9 },
      { category: "On-time shipment", rating: 4.8 },
      { category: "Product quality", rating: 4.7 }
    ]
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      localStorage.setItem("pendingItem", JSON.stringify({...product, qty: 1}));
      router.push("/login");
      return;
    }

    setIsAdding(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    addToBasket(product);
    setIsAdding(false);
  };

  const handleStartOrder = () => {
    // Handle bulk order
    alert(`Starting bulk order for ${quantity} pieces at ${productDetails.pricing.find(p => p.range.includes(quantity))?.price || productDetails.pricing[0].price} each`);
  };

  const increaseQuantity = () => setQuantity(prev => prev + 100);
  const decreaseQuantity = () => setQuantity(prev => Math.max(200, prev - 100));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center animate-fade-in-up">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h2>
          <button 
            onClick={() => router.push("/")}
            className="bg-gray-900 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-800 transition-colors"
          >
            Back to Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <button onClick={() => router.push("/")} className="hover:text-gray-900 transition-colors">Home</button>
            <span>/</span>
            <button onClick={() => router.push("/")} className="hover:text-gray-900 transition-colors">All categories</button>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.category}</span>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate">{product.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Product Images & Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg border border-gray-200 p-6 animate-fade-in-up">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Product Images */}
                <div className="space-y-4">
                  {/* Main Image */}
                  <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden group">
                    <img 
                      src={productImages[selectedImage]} 
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    
                    {/* Image Overlay Actions */}
                    <div className="absolute top-4 right-4 flex space-x-2">
                      <button className="p-3 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 shadow-lg hover:bg-white hover:scale-110 transition-all duration-200">
                        ❤️
                      </button>
                      <button className="p-3 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 shadow-lg hover:bg-white hover:scale-110 transition-all duration-200">
                        📷
                      </button>
                    </div>

                    {/* Popular Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        🔥 Popular
                      </span>
                    </div>
                  </div>

                  {/* Image Thumbnails */}
                  <div className="grid grid-cols-4 gap-2">
                    {productImages.map((img, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedImage(index)}
                        className={`aspect-square rounded border-2 overflow-hidden transition-all duration-300 ${
                          selectedImage === index 
                            ? 'border-gray-900 scale-105 shadow-md' 
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <img 
                          src={img} 
                          alt={`${product.name} view ${index + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-6">
                  {/* Title and Basic Info */}
                  <div>
                    <h1 className="text-2xl font-semibold text-gray-900 mb-3 leading-tight">
                      {product.name}
                    </h1>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-4">
                        <span>{productDetails.reviews.product} reviews</span>
                        <span>•</span>
                        <span>{productDetails.reviews.verifiedPurchases} orders</span>
                        <span>•</span>
                        <span className="text-green-600 font-semibold">#1 in {product.category}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold text-gray-900">{productDetails.supplier}</span>
                        <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs">
                          {productDetails.businessType}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4 text-xs">
                        <span>Supplier since {productDetails.supplierSince}</span>
                        <span>•</span>
                        <span>{productDetails.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Product Description */}
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                    <h3 className="font-semibold text-gray-900 mb-2">Product Description</h3>
                    <p className="text-sm text-gray-700">
                      {product.description}
                    </p>
                  </div>

                  {/* Free Shipping Banner */}
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-green-900">FREE shipping on orders over $50</h3>
                        <p className="text-sm text-green-700">Fast dispatch & delivery</p>
                      </div>
                    </div>
                  </div>

                  {/* Quantity Selector */}
                  <div className="flex items-center space-x-4">
                    <span className="text-lg font-semibold text-gray-700">Quantity:</span>
                    <div className="flex items-center space-x-3 bg-gray-100 rounded-lg p-2">
                      <button 
                        onClick={decreaseQuantity}
                        disabled={quantity <= 200}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-300 hover:border-gray-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        −
                      </button>
                      <span className="text-lg font-bold min-w-12 text-center">{quantity}+</span>
                      <button 
                        onClick={increaseQuantity}
                        className="w-8 h-8 flex items-center justify-center bg-white rounded border border-gray-300 hover:border-gray-400 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-gray-600">pieces</span>
                  </div>

                  {/* Pricing Table */}
                  <div className="border border-gray-200 rounded-lg">
                    <table className="w-full text-sm">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left font-semibold text-gray-900 border-b border-gray-200">
                            Quantity Discount
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {productDetails.pricing.map((item, index) => (
                          <tr key={index} className="border-b border-gray-200 last:border-b-0">
                            <td className="px-4 py-3">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-700">{item.range}</span>
                                <span className="font-semibold text-gray-900">{item.price}</span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                      <p className="text-xs text-gray-600">
                        *Prices include all taxes. Shipping calculated at checkout.
                      </p>
                    </div>
                  </div>

                  {/* Variations */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Color</h4>
                      <div className="flex flex-wrap gap-2">
                        {productDetails.colors.map((color) => (
                          <button
                            key={color}
                            onClick={() => setSelectedColor(color)}
                            className={`px-4 py-2 rounded border text-sm font-medium transition-colors ${
                              selectedColor === color
                                ? "bg-gray-900 text-white border-gray-900"
                                : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
                            }`}
                          >
                            {color}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Shipping</h4>
                      <div className="space-y-2">
                        {productDetails.shippingOptions.map((option, index) => (
                          <button
                            key={index}
                            onClick={() => setSelectedShipping(option.type.toLowerCase())}
                            className={`w-full text-left border rounded-lg p-4 transition-colors ${
                              selectedShipping === option.type.toLowerCase()
                                ? "border-gray-900 bg-gray-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <div className="font-semibold text-gray-900">{option.type}</div>
                                <div className="text-sm text-gray-600">{option.service}</div>
                              </div>
                              <div className="text-right">
                                <div className={`font-semibold ${option.fee.includes("FREE") ? "text-green-600" : "text-gray-900"}`}>
                                  {option.fee}
                                </div>
                                <div className="text-sm text-gray-600">{option.delivery}</div>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={handleStartOrder}
                      className="flex-1 bg-orange-500 text-white py-3 px-6 rounded-lg font-semibold hover:bg-orange-600 transition-colors text-center"
                    >
                      Start order
                    </button>
                    <button
                      onClick={handleAddToCart}
                      disabled={isAdding}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-center disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isAdding ? "Adding..." : "Add to cart"}
                    </button>
                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 py-3 px-6 rounded-lg font-semibold hover:bg-gray-50 transition-colors text-center">
                      Chat now
                    </button>
                  </div>

                  {/* Payment Options */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                      <span>4 interest-free payments available</span>
                      <span className="font-semibold">💳</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs Section */}
            <div className="mt-8 bg-white rounded-lg border border-gray-200 animate-fade-in-up animation-delay-200">
              {/* Tab Headers */}
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  {[
                    { id: "details", label: "Key attributes" },
                    { id: "reviews", label: "Ratings & Reviews" },
                    { id: "recommendations", label: "Other recommendations" }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                        activeTab === tab.id
                          ? "border-gray-900 text-gray-900"
                          : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Tab Content */}
              <div className="p-6">
                {activeTab === "details" && (
                  <div className="space-y-6 animate-fade-in-up">
                    {/* Key Attributes Table */}
                    <div className="overflow-hidden border border-gray-200 rounded-lg">
                      <table className="w-full text-sm">
                        <tbody>
                          {productDetails.attributes.map((attr, index) => (
                            <tr key={index} className="border-b border-gray-200 last:border-b-0">
                              {Object.entries(attr).map(([key, value], cellIndex) => (
                                <td key={cellIndex} className="px-4 py-3 border-r border-gray-200 last:border-r-0">
                                  <div className="flex justify-between">
                                    <span className="font-medium text-gray-700">{key}</span>
                                    <span className="text-gray-900">{value}</span>
                                  </div>
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    <button className="text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors">
                      Show more
                    </button>

                    {/* Lead Time */}
                    <div className="border-t border-gray-200 pt-6">
                      <h3 className="font-semibold text-gray-900 mb-4">Lead time</h3>
                      <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                        <p className="text-sm text-gray-600">Quantity: 200 - 1999 pieces</p>
                        <p className="text-sm text-gray-600">Lead time: 7-10 days</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "reviews" && (
                  <div className="space-y-6 animate-fade-in-up">
                    {/* Reviews Header */}
                    <div className="flex items-center space-x-6">
                      <button className="font-semibold text-gray-900 border-b-2 border-gray-900 pb-1">
                        Product reviews ({productDetails.reviews.product})
                      </button>
                      <button className="text-gray-600 pb-1 hover:text-gray-700 transition-colors">
                        Store reviews ({productDetails.reviews.store})
                      </button>
                    </div>

                    {/* Rating Summary */}
                    <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="text-3xl font-bold text-gray-900">{productDetails.reviews.rating}</div>
                        <div className="flex items-center space-x-1">
                          {"★★★★★".split("").map((star, i) => (
                            <span key={i} className="text-yellow-400 text-xl">{star}</span>
                          ))}
                        </div>
                        <div className="text-sm text-gray-600">
                          Excellent rating
                        </div>
                      </div>
                      <p className="text-sm text-gray-600">
                        Based on {productDetails.reviews.verifiedPurchases} verified purchases
                      </p>
                    </div>

                    {/* Store Ratings */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {productDetails.storeRatings.map((rating, index) => (
                        <div key={index} className="border border-gray-200 rounded-lg p-4">
                          <div className="text-sm text-gray-600 mb-2">{rating.category}</div>
                          <div className="text-2xl font-bold text-gray-900">{rating.rating}</div>
                        </div>
                      ))}
                    </div>

                    {/* Review Filters */}
                    <div className="flex flex-wrap items-center gap-4">
                      <span className="text-sm text-gray-600">[All]</span>
                      <span className="text-sm text-gray-600">[With photos/videos (3)]</span>
                      <span className="text-sm text-gray-600">[Rating]</span>
                      <span className="text-sm text-gray-600">Sort by: Most relevant</span>
                    </div>

                    <div className="text-sm text-gray-600">
                      Showing all reviews in your chosen language
                    </div>
                    <button className="text-blue-600 hover:text-blue-800 text-sm transition-colors">
                      Show original
                    </button>
                  </div>
                )}

                {activeTab === "recommendations" && (
                  <div className="animate-fade-in-up">
                    <h3 className="font-semibold text-gray-900 mb-4">Other recommendations for your business</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {products
                        .filter(p => p.id !== product.id && p.category === product.category)
                        .slice(0, 6)
                        .map((relatedProduct, index) => (
                          <div key={relatedProduct.id} className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors cursor-pointer">
                            <img 
                              src={relatedProduct.image} 
                              alt={relatedProduct.name}
                              className="w-full h-32 object-cover rounded mb-3"
                            />
                            <h4 className="font-medium text-gray-900 text-sm mb-2 line-clamp-2">{relatedProduct.name}</h4>
                            <p className="text-lg font-semibold text-gray-900">${relatedProduct.price}</p>
                          </div>
                        ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Supplier Info & Related Products */}
          <div className="space-y-6">
            {/* Supplier Card */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 animate-fade-in-right">
              <h3 className="font-semibold text-gray-900 mb-4">Supplier Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Response Time:</span>
                  <span className="text-sm font-medium text-gray-900">≤24h</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Response Rate:</span>
                  <span className="text-sm font-medium text-gray-900">100%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">On-time delivery rate:</span>
                  <span className="text-sm font-medium text-gray-900">100%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Transaction Level:</span>
                  <span className="text-sm font-medium text-gray-900">Gold Supplier</span>
                </div>
              </div>
              <button className="w-full mt-4 bg-gray-900 text-white py-2 px-4 rounded-lg font-semibold hover:bg-gray-800 transition-colors">
                Contact Supplier
              </button>
            </div>

            {/* Related Products */}
            <div className="bg-white rounded-lg border border-gray-200 p-6 animate-fade-in-right animation-delay-100">
              <h3 className="font-semibold text-gray-900 mb-4">You May Also Like</h3>
              <div className="space-y-4">
                {products
                  .filter(p => p.id != product.id)
                  .slice(0, 3)
                  .map((relatedProduct) => (
                    <div key={relatedProduct.id} className="flex space-x-3 border border-gray-200 rounded-lg p-3 hover:border-gray-300 cursor-pointer transition-colors">
                      <img 
                        src={relatedProduct.image} 
                        alt={relatedProduct.name}
                        className="w-16 h-16 object-cover rounded"
                      />
                      <div className="flex-1">
                        <h4 className="text-sm font-medium text-gray-900 line-clamp-2">{relatedProduct.name}</h4>
                        <p className="text-sm font-semibold text-gray-900 mt-1">${relatedProduct.price}</p>
                        <p className="text-xs text-gray-500 mt-1">{relatedProduct.category}</p>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16 animate-fade-in-up animation-delay-300">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products
              .filter(p => p.id != product.id)
              .slice(0, 4)
              .map((relatedProduct, index) => (
                <div
                  key={relatedProduct.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 200}ms` }}
                >
                  <ProductCard product={relatedProduct} />
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div>
  );
}