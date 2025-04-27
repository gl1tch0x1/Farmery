import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  price: number;
}

interface CartItem {
  product: Product;
  qty: number;
}

const CheckoutPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart, clearCart } = useCart();
  const [address, setAddress] = useState({
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAddress({ ...address, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await axios.post('/api/orders', {
        orderItems: cart.map(item => ({ product: item.product._id, qty: item.quantity, price: item.product.price })),
        deliveryAddress: address,
      });
      await clearCart();
      setSuccess(true);
      setTimeout(() => navigate('/dashboard'), 2000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) return <div className="p-8">Your cart is empty.</div>;

  if (success) return <div className="p-8 text-green-600">Order placed successfully! Redirecting...</div>;

  return (
    <div className="max-w-xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Checkout</h1>
      <div className="mb-4">
        <h2 className="font-semibold mb-2">Order Summary</h2>
        <ul>
          {cart.map(item => (
            <li key={item.product._id} className="flex justify-between">
              <span>{item.product.name} x{item.quantity}</span>
              <span>${(item.product.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 font-bold">Total: ${total.toFixed(2)}</div>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4">
        <h2 className="font-semibold">Delivery Address</h2>
        <input name="street" placeholder="Street" value={address.street} onChange={handleChange} required className="w-full border rounded p-2" />
        <input name="city" placeholder="City" value={address.city} onChange={handleChange} required className="w-full border rounded p-2" />
        <input name="state" placeholder="State" value={address.state} onChange={handleChange} required className="w-full border rounded p-2" />
        <input name="zipCode" placeholder="Zip Code" value={address.zipCode} onChange={handleChange} required className="w-full border rounded p-2" />
        <input name="country" placeholder="Country" value={address.country} onChange={handleChange} required className="w-full border rounded p-2" />
        {error && <div className="text-red-600">{error}</div>}
        <button type="submit" disabled={loading} className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700">
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage; 