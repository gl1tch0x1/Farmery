import React, { useEffect, useState } from 'react';
import { Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

const API_URL = import.meta.env.VITE_API_URL || '';

interface Order {
  _id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
  orderItems: { product: { name: string; image?: string; }; qty: number; price: number; }[];
}

interface Product {
  _id: string;
  name: string;
  price: number;
  image?: string;
  category: string;
  unit?: string;
  stock: number;
}

const StatCard = ({ title, value, icon, color }: { title: string; value: string | number; icon: React.ReactNode; color: string }) => (
  <div className="bg-white rounded-lg shadow px-5 py-6 sm:px-6">
    <div className="flex items-center">
      <div className={`flex-shrink-0 rounded-md p-3 ${color}`}>
        {icon}
      </div>
      <div className="ml-5 w-0 flex-1">
        <dl>
          <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
          <dd>
            <div className="text-lg font-medium text-gray-900">{value}</div>
          </dd>
        </dl>
      </div>
    </div>
  </div>
);

const BuyerDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartMsg, setCartMsg] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ordersRes, productsRes] = await Promise.all([
          axios.get(`${API_URL}/api/orders`),
          axios.get(`${API_URL}/api/products`),
        ]);
        setOrders(ordersRes.data);
        setProducts(productsRes.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const totalSpent = orders.reduce((sum, o) => sum + o.totalPrice, 0);
  const recentOrders = orders.slice(-5).reverse();

  const handleAddToCart = async (productId: string) => {
    try {
      await addToCart(productId, 1);
      setCartMsg('Added to cart!');
      setTimeout(() => setCartMsg(null), 1500);
    } catch {
      setCartMsg('Failed to add to cart');
      setTimeout(() => setCartMsg(null), 1500);
    }
  };

  if (loading) return <div className="p-8">Loading dashboard...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name}!</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Total Orders"
          value={orders.length}
          icon={<ShoppingCart className="h-6 w-6 text-white" />}
          color="bg-primary-600"
        />
        <StatCard
          title="Total Spent"
          value={`$${totalSpent.toFixed(2)}`}
          icon={<TrendingUp className="h-6 w-6 text-white" />}
          color="bg-accent-600"
        />
        <StatCard
          title="Products Available"
          value={products.length}
          icon={<Package className="h-6 w-6 text-white" />}
          color="bg-green-500"
        />
      </div>
      <h2 className="text-xl font-semibold mb-2">Products</h2>
      <div className="bg-white shadow rounded-lg p-4 mb-8">
        {cartMsg && <div className="mb-2 text-green-600">{cartMsg}</div>}
        {products.length === 0 ? (
          <div>No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.slice(0, 4).map((product) => (
              <div
                key={product._id}
                className="bg-gray-50 rounded-lg shadow p-4 flex flex-col cursor-pointer hover:bg-primary-50 transition"
                onClick={() => navigate(`/dashboard/products/${product._id}`)}
              >
                {product.image && (
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-32 w-full object-cover rounded mb-2"
                  />
                )}
                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                <div className="text-gray-600 mb-1">Category: {product.category}</div>
                <div className="text-gray-900 font-semibold mb-1">
                  ${typeof product.price === 'number' ? product.price.toFixed(2) : 'N/A'}{' '}
                  {product.unit && (
                    <span className="text-xs text-gray-500">/ {product.unit}</span>
                  )}
                </div>
                <div className="text-gray-500 mb-2">Stock: {product.stock}</div>
                <button
                  className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 mt-auto"
                  onClick={e => {
                    e.stopPropagation();
                    handleAddToCart(product._id);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <h2 className="text-xl font-semibold mb-2">Recent Orders</h2>
      <div className="bg-white shadow rounded-lg p-4">
        {recentOrders.length === 0 ? (
          <div>No recent orders.</div>
        ) : (
          <ul>
            {recentOrders.map((order) => (
              <li key={order._id} className="py-2 border-b last:border-b-0 flex flex-col sm:flex-row sm:justify-between sm:items-center">
                <div>
                  <span className="font-semibold">Order #{order._id.slice(-6)}</span>
                  <span className="ml-2 text-gray-500">{new Date(order.createdAt).toLocaleDateString()}</span>
                  <div className="text-xs text-gray-600 mt-1">
                    {order.orderItems.map(item => (
                      <span key={item.product.name} className="mr-2">
                        {item.product.name} x{item.qty}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-4 mt-2 sm:mt-0">
                  <span>${typeof order.totalPrice === 'number' ? order.totalPrice.toFixed(2) : 'N/A'}</span>
                  <span className="capitalize">{order.status}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default BuyerDashboard; 