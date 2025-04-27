import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

interface Product {
  _id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  farmer: { name: string };
  category: string;
  isOrganic?: boolean;
  stock?: number;
}

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  console.log(id);
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cartQty, setCartQty] = useState(1);
  const [cartMsg, setCartMsg] = useState<string | null>(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`/api/products/${id}`);
        console.log(res
        );
        setProduct(res.data);
      } catch (err: any) {
        setError(err.response?.data?.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!product) return;
    try {
      await addToCart(product._id, cartQty);
      setCartMsg('Added to cart!');
      setTimeout(() => setCartMsg(null), 1500);
    } catch {
      setCartMsg('Failed to add to cart');
      setTimeout(() => setCartMsg(null), 1500);
    }
  };

  const handleBuyNow = async () => {
    if (!product) return;
    try {
      await addToCart(product._id, cartQty);
      navigate('/checkout');
    } catch {}
  };

  if (loading) return <div className="p-8">Loading...</div>;
  if (error || !product) return <div className="p-8 text-red-600">{error || 'Product not found.'}</div>;

  return (
    <div className="max-w-3xl mx-auto p-8">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={product.image} alt={product.name} className="w-full md:w-1/2 h-80 object-cover rounded-lg shadow" />
        <div className="flex-1">
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
          <div className="mb-2 text-gray-600">By {product.farmer?.name || 'Unknown'}</div>
          <div className="mb-2 text-lg font-bold text-primary-700">
            ${typeof product.price === 'number' ? product.price.toFixed(2) : 'N/A'}
          </div>
          <div className="mb-2">Category: {product.category}</div>
          {product.isOrganic && <div className="mb-2 text-green-700 font-medium">Organic</div>}
          <div className="mb-4 text-gray-700">{product.description}</div>
          <div className="flex items-center gap-2 mb-4">
            <label htmlFor="qty" className="font-medium">Qty:</label>
            <input
              id="qty"
              type="number"
              min={1}
              max={product.stock || 99}
              value={cartQty}
              onChange={e => setCartQty(Number(e.target.value))}
              className="w-16 border rounded p-1"
            />
            <button
              className="ml-4 bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <button
              className="ml-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
              onClick={handleBuyNow}
            >
              Buy Now
            </button>
          </div>
          {cartMsg && <div className="mb-2 text-green-600">{cartMsg}</div>}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage; 