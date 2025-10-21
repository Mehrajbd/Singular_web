// contexts/BasketContext.js - Final
"use client";
import { createContext, useState, useEffect } from "react";

export const BasketContext = createContext();

export function BasketProvider({ children }) {
  const [basket, setBasket] = useState([]);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedBasket = localStorage.getItem("basket");
      if (savedBasket) {
        try {
          setBasket(JSON.parse(savedBasket));
        } catch (error) {
          console.error("Error parsing basket from localStorage:", error);
          setBasket([]);
        }
      }
      setIsInitialized(true);
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && isInitialized) {
      localStorage.setItem("basket", JSON.stringify(basket));
    }
  }, [basket, isInitialized]);

  const addToBasket = (product) => {
    if (!product || !product.id) {
      console.error("Invalid product:", product);
      return;
    }
    
    setBasket((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) => 
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });

    // Dispatch custom event for animations
    window.dispatchEvent(new CustomEvent('basketUpdate', { detail: product }));
  };

  const removeFromBasket = (id) => {
    setBasket(prev => prev.filter(p => p.id !== id));
  };

  const updateQuantity = (id, newQty) => {
    if (newQty < 1) {
      removeFromBasket(id);
      return;
    }
    setBasket(prev => 
      prev.map(p => p.id === id ? { ...p, qty: newQty } : p)
    );
  };

  const clearBasket = () => setBasket([]);

  const getTotalItems = () => {
    if (!basket || !Array.isArray(basket)) return 0;
    return basket.reduce((total, item) => total + (item.qty || 0), 0);
  };

  const getTotalPrice = () => {
    if (!basket || !Array.isArray(basket)) return 0;
    return basket.reduce((total, item) => total + ((item.price || 0) * (item.qty || 0)), 0);
  };

  return (
    <BasketContext.Provider value={{ 
      basket: isInitialized ? basket : [], 
      addToBasket, 
      removeFromBasket, 
      updateQuantity,
      clearBasket,
      totalItems: getTotalItems(),
      totalPrice: getTotalPrice(),
      isInitialized
    }}>
      {children}
    </BasketContext.Provider>
  );
}