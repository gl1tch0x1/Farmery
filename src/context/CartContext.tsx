import React, { createContext, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category?: string;
  unit?: string;
  stock?: number;
}

interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  loading: boolean;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, quantity?: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchCart = async () => {
    if (!isAuthenticated) return setCart([]);
    setLoading(true);
    try {
      const res = await axios.get('/api/cart');
      setCart(res.data.items || []);
    } catch {
      setCart([]);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = async (productId: string, quantity = 1) => {
    await axios.post('/api/cart', { productId, quantity });
    await fetchCart();
  };

  const removeFromCart = async (productId: string) => {
    await axios.delete(`/api/cart/${productId}`);
    await fetchCart();
  };

  const clearCart = async () => {
    await axios.delete('/api/cart');
    await fetchCart();
  };

  useEffect(() => {
    fetchCart();
    // eslint-disable-next-line
  }, [isAuthenticated]);

  return (
    <CartContext.Provider value={{ cart, loading, fetchCart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}; 