// app/basket/page.js - Enhanced with Animations
"use client";
import { useContext, useState, useEffect } from "react";
import { BasketContext } from "../../contexts/BasketContext";
import { AuthContext } from "../../contexts/AuthContext";
import { useRouter } from "next/navigation";

export default function BasketPage() {
  const { basket, removeFromBasket, clearBasket, updateQuantity, totalPrice } = useContext(BasketContext);
  const { user } = useContext(AuthContext);
  const router = useRouter();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const safeBasket = isClient ? basket : [];
  const basketItems = Array.isArray(safeBasket) ? safeBasket : [];
  const discount = couponApplied ? totalPrice * 0.1 : 0;
  const finalTotal = totalPrice - discount;
  const shipping = finalTotal > 50 ? 0 : 9.99;

  const handleCheckout = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    setIsCheckingOut(true);
    await new Promise(resolve => setTimeout(resolve, 3000));
    clearBasket();
    setIsCheckingOut(false);
    
    // Success animation
    setTimeout(() => {
      alert("🎉 Order placed successfully! Thank you for your purchase.");
      router.push("/");
    }, 500);
  };

  const applyCoupon = () => {
    if (couponCode.toUpperCase() === "WELCOME10") {
      setCouponApplied(true);
    } else {
      alert("Invalid coupon code. Try 'WELCOME10' for 10% off!");
    }
  };

  if (!isClient) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center animate-pulse">
          <div className="w-20 h-20 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading your basket...</p>
        </div>
      </div>
    );
  }

  if (basketItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="text-center animate-bounce-in">
          <div className="text-8xl mb-6 animate-float">🛒</div>
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Your basket is empty</h2>
          <p className="text-gray-600 mb-8 text-lg">Discover amazing products and add them to your basket!</p>
          <button
            onClick={() => router.push("/")}
            className="btn-primary text-lg px-8 py-4"
          >
            Start Shopping Now
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in-down">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Your Shopping Basket
          </h1>
          <p className="text-xl text-gray-600">
            Review your items and proceed to checkout
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Basket Items */}
          <div className="lg:col-span-2 space-y-6">
            {basketItems.map((item, index) => (
              <div 
                key={item.id}
                className="bg-white rounded-3xl shadow-xl overflow-hidden animate-fade-in-up border-2 border-transparent hover:border-blue-200 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="p-6">
                  <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                    {/* Product Image */}
                    <div className="relative">
                      <img 
                        src={item.image} 
                        alt={item.name}
                        className="w-24 h-24 sm:w-32 sm:h-32 object-cover rounded-2xl shadow-lg"
                      />
                      <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">
                        {item.qty}
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="flex-grow text-center sm:text-left">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.name}</h3>
                      <p className="text-gray-600 mb-3 line-clamp-2">{item.description}</p>
                      <div className="flex items-center justify-center sm:justify-start space-x-2 mb-3">
                        <span className="text-2xl font-bold text-gradient">${item.price}</span>
                        <span className="text-gray-500">each</span>
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-3 bg-gray-100 rounded-2xl p-2">
                        <button 
                          onClick={() => updateQuantity(item.id, Math.max(1, item.qty - 1))}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-gray-600 hover:text-blue-600"
                        >
                          −
                        </button>
                        <span className="text-xl font-bold min-w-8 text-center">{item.qty}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.qty + 1)}
                          className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 text-gray-600 hover:text-blue-600"
                        >
                          +
                        </button>
                      </div>
                      
                      {/* Item Total */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-gray-900">
                          ${(item.price * item.qty).toFixed(2)}
                        </p>
                      </div>
                      
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromBasket(item.id)}
                        className="p-3 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                        title="Remove item"
                      >
                        <span className="text-xl">🗑️</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-3xl shadow-xl p-6 sticky top-6 animate-fade-in-right">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Order Summary</h2>
              
              {/* Coupon Code */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Coupon Code
                </label>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Enter coupon"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                  />
                  <button
                    onClick={applyCoupon}
                    disabled={couponApplied}
                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                      couponApplied
                        ? 'bg-green-500 text-white'
                        : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white hover:shadow-lg transform hover:scale-105'
                    }`}
                  >
                    {couponApplied ? 'Applied!' : 'Apply'}
                  </button>
                </div>
                {!couponApplied && (
                  <p className="text-xs text-gray-500 mt-2">
                    Try code: <span className="font-mono">WELCOME10</span>
                  </p>
                )}
              </div>

              {/* Price Breakdown */}
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal ({basketItems.length} items)</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                
                {couponApplied && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount (10%)</span>
                    <span>-${discount.toFixed(2)}</span>
                  </div>
                )}
                
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                
                {shipping > 0 && (
                  <div className="text-sm text-blue-600 text-center">
                    Add ${(50 - finalTotal).toFixed(2)} more for FREE shipping!
                  </div>
                )}
                
                <div className="border-t pt-3">
                  <div className="flex justify-between text-lg font-bold text-gray-900">
                    <span>Total</span>
                    <span>${(finalTotal + shipping).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={handleCheckout}
                disabled={isCheckingOut}
                className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-500 transform hover:scale-105 ${
                  isCheckingOut 
                    ? 'bg-gray-400 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:shadow-2xl'
                } text-white mb-4`}
              >
                {isCheckingOut ? (
                  <span className="flex items-center justify-center space-x-2">
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Processing Order...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <span>🚀 Secure Checkout</span>
                    <span>•</span>
                    <span>${(finalTotal + shipping).toFixed(2)}</span>
                  </span>
                )}
              </button>

              {/* Continue Shopping */}
              <button
                onClick={() => router.push("/")}
                className="w-full py-3 px-6 border-2 border-gray-300 text-gray-700 rounded-2xl font-semibold hover:border-blue-500 hover:text-blue-600 transition-all duration-300 transform hover:scale-105"
              >
                Continue Shopping
              </button>

              {/* Security Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <div className="flex justify-center space-x-6 text-gray-500">
                  <div className="text-center">
                    <div className="text-2xl">🔒</div>
                    <div className="text-xs mt-1">Secure</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl">💳</div>
                    <div className="text-xs mt-1">SSL</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl">🛡️</div>
                    <div className="text-xs mt-1">Safe</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}