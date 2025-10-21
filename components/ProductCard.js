"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function ProductCard({ product, featured = false }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);
  const [isMounted, setIsMounted] = useState(false);

  // Client-side only calculations
  useEffect(() => {
    setIsMounted(true);
    // Generate stable but unique ratings based on product ID
    const stableRating = (product.id * 1.3 % 2) + 3; // Between 3-5 based on product ID
    const stableReviewCount = Math.floor((product.id * 50) % 100) + 20; // Between 20-120
    
    setRating(Number(stableRating.toFixed(1)));
    setReviewCount(stableReviewCount);
  }, [product.id]);

  const isNew = product.id % 3 === 0; // Every 3rd product is "new"
  const discount = product.id % 2 === 0 ? Math.floor((product.id * 5) % 30) + 10 : 0;
  const originalPrice = discount ? (product.price * 100) / (100 - discount) : null;

  const renderStars = (currentRating) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <span
        key={index}
        className={`text-sm ${
          index < Math.floor(currentRating) 
            ? 'text-yellow-400' 
            : index < currentRating 
            ? 'text-yellow-400 opacity-50' 
            : 'text-gray-300'
        }`}
      >
        ★
      </span>
    ));
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const toggleLike = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  // Don't render dynamic content until mounted
  if (!isMounted) {
    return (
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 h-full flex flex-col animate-pulse">
        <div className="relative overflow-hidden bg-gray-200 aspect-square rounded-t-2xl"></div>
        <div className="p-5 flex-grow flex flex-col">
          <div className="h-4 bg-gray-200 rounded mb-2"></div>
          <div className="h-3 bg-gray-200 rounded mb-3"></div>
          <div className="flex items-center gap-2 mb-3">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-3 h-3 bg-gray-200 rounded"></div>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between mt-auto">
            <div className="h-6 w-16 bg-gray-200 rounded"></div>
            <div className="h-8 w-20 bg-gray-200 rounded-xl"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`group relative bg-white rounded-3xl transition-all duration-500 overflow-hidden border h-full flex flex-col ${
        featured 
          ? 'shadow-2xl border-gray-300 bg-gradient-to-br from-white to-gray-50' 
          : 'shadow-lg hover:shadow-2xl border-gray-200 hover:border-gray-400'
      } ${isHovered ? 'transform hover:scale-105' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container with Enhanced Effects */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-square">
        <img 
          src={imageError ? '/api/placeholder/400/400' : product.image} 
          alt={product.name}
          onError={handleImageError}
          className={`w-full h-full object-cover transition-all duration-700 ${
            isHovered ? 'scale-110 rotate-1' : 'scale-100'
          }`}
        />
        
        {/* Overlay Gradient */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isNew && (
            <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              NEW
            </span>
          )}
          {discount > 0 && (
            <span className="bg-gray-700 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              -{discount}%
            </span>
          )}
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-3 py-1 rounded-full text-xs font-medium shadow-sm border border-gray-300">
            {product.category}
          </span>
        </div>

        {/* Quick Action Buttons */}
        <div className={`absolute top-3 right-3 flex flex-col gap-2 transform ${
          isHovered ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
        } transition-all duration-300`}>
          <button 
            onClick={toggleLike}
            className={`p-2 rounded-full backdrop-blur-sm shadow-lg transition-all duration-300 transform hover:scale-110 border ${
              isLiked 
                ? 'bg-gray-900 text-white border-gray-900' 
                : 'bg-white/90 text-gray-600 hover:bg-white border-gray-300'
            }`}
          >
            {isLiked ? '❤️' : '🤍'}
          </button>
          <button className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-gray-600 shadow-lg hover:bg-white hover:scale-110 transition-all duration-200 border border-gray-300">
            👁️
          </button>
        </div>

        {/* Quick Add to Cart Button */}
        <div className={`absolute bottom-3 left-1/2 transform -translate-x-1/2 ${
          isHovered ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        } transition-all duration-300`}>
          <Link
            href={`/product/${product.id}`}
            className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 whitespace-nowrap text-sm border border-gray-800"
          >
            Quick View 🛒
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-grow flex flex-col">
        <h3 className="font-semibold text-lg mb-2 text-gray-800 group-hover:text-gray-900 transition-colors duration-300 line-clamp-2 flex-grow">
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 flex-grow">
          {product.description}
        </p>
        
        {/* Rating and Reviews */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {renderStars(rating)}
            </div>
            <span className="text-sm text-gray-500">({rating})</span>
          </div>
          <span className="text-xs text-gray-400">{reviewCount} reviews</span>
        </div>
        
        {/* Price Section */}
        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              ${product.price}
            </span>
            {originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          
          <Link
            href={`/product/${product.id}`}
            className="bg-gray-900 text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-300 text-sm flex items-center gap-1 border border-gray-800"
          >
            Details
            <span className={`transform transition-transform duration-300 ${
              isHovered ? 'translate-x-1' : ''
            }`}>→</span>
          </Link>
        </div>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gray-400 transition-all duration-500 pointer-events-none" />
    </div>
  );
}