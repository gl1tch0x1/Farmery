import React, { useEffect, useState } from 'react';
import axios from 'axios';

interface Order {
  _id: string;
  totalPrice: number;
  status: string;
  createdAt: string;
  orderItems: {
    product: { name: string };
    qty: number;
    price: number;
  }[];
}

const MyOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await axios.get('/api/orders/myorders');
        setOrders(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load orders');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  return (
    <div className="max-w-3xl mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">My Orders</h1>
      {loading ? (
        <div>Loading...</div>
      ) : error ? (
        <div className="text-red-600">{error}</div>
      ) : orders.length === 0 ? (
        <div>No orders found.</div>
      ) : (
        <div className="space-y-6">
          {orders.map(order => (
            <div key={order._id} className="bg-white rounded-lg shadow p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Order #{order._id.slice(-6)}</span>
                <span className="capitalize text-sm">{order.status}</span>
                <span className="text-gray-400 text-xs">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <ul className="mb-2">
                {order.orderItems.map((item, idx) => (
                  <li key={idx} className="flex justify-between text-sm">
                    <span>{item.product.name} x{item.qty}</span>
                    <span>${(item.price * item.qty).toFixed(2)}</span>
                  </li>
                ))}
              </ul>
              <div className="font-bold">Total: ${order.totalPrice.toFixed(2)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage; 