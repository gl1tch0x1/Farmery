import React, { useState, useEffect } from 'react';
import { Package, ShoppingCart, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

interface Order {
  _id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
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

const API_URL = import.meta.env.VITE_API_URL || '';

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

const FarmerDashboard: React.FC = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [productsRes, ordersRes] = await Promise.all([
          axios.get(`${API_URL}/api/products`),
          axios.get(`${API_URL}/api/orders/farmer`),
        ]);
        const ownedProducts = productsRes.data.filter((p: any) => p.farmer?._id === user?._id);
        setProducts(ownedProducts);
        setOrders(ordersRes.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load dashboard');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user?._id]);

  const totalQuantity = products.reduce((sum, p) => sum + (p.stock || 0), 0);
  const recentOrders = orders.slice(-5).reverse();

  if (loading) return <div className="p-8">Loading dashboard...</div>;
  if (error) return <div className="p-8 text-red-600">{error}</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Welcome, {user?.name}!</h1>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
        <StatCard
          title="Products"
          value={products.length}
          icon={<Package className="h-6 w-6 text-white" />}
          color="bg-primary-600"
        />
        <StatCard
          title="Total Quantity"
          value={totalQuantity}
          icon={<ShoppingCart className="h-6 w-6 text-white" />}
          color="bg-accent-600"
        />
        <StatCard
          title="Orders"
          value={orders.length}
          icon={<TrendingUp className="h-6 w-6 text-white" />}
          color="bg-green-500"
        />
      </div>
      <h2 className="text-xl font-semibold mb-2">Products</h2>
      <div className="bg-white shadow rounded-lg p-4 mb-8">
        {products.length === 0 ? (
          <div>No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.slice(0, 4).map((product) => (
              <div key={product._id} className="bg-gray-50 rounded-lg shadow p-4 flex flex-col">
                {product.image && <img src={product.image} alt={product.name} className="h-32 w-full object-cover rounded mb-2" />}
                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                <div className="text-gray-600 mb-1">Category: {product.category}</div>
                <div className="text-gray-900 font-semibold mb-1">
                  ${typeof product.price === 'number' ? product.price.toFixed(2) : 'N/A'} {product.unit && <span className="text-xs text-gray-500">/ {product.unit}</span>}
                </div>
                <div className="text-gray-500 mb-2">Stock: {product.stock}</div>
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
              <li key={order._id} className="py-2 border-b last:border-b-0 flex justify-between items-center">
                <span>Order #{order._id.slice(-6)}</span>
                <span>${typeof order.totalPrice === 'number' ? order.totalPrice.toFixed(2) : 'N/A'}</span>
                <span className="capitalize">{order.status}</span>
                <span className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default FarmerDashboard;