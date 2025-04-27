import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || '';

interface Product {
  _id: string;
  name: string;
  price: number;
  category: string;
  stock: number;
  image?: string;
  description?: string;
  unit?: string;
}

const CATEGORIES = [
  { value: 'vegetables', label: 'Vegetables' },
  { value: 'fruits', label: 'Fruits' },
  { value: 'dairy', label: 'Dairy' },
  { value: 'eggs', label: 'Eggs' },
  { value: 'meat', label: 'Meat' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'herbs', label: 'Herbs' },
  { value: 'honey', label: 'Honey' },
  { value: 'other', label: 'Other' },
];

const UNITS = [
  { value: 'kg', label: 'Kilogram (kg)' },
  { value: 'lb', label: 'Pound (lb)' },
  { value: 'g', label: 'Gram (g)' },
  { value: 'oz', label: 'Ounce (oz)' },
  { value: 'bunch', label: 'Bunch' },
  { value: 'piece', label: 'Piece' },
  { value: 'dozen', label: 'Dozen' },
];

const ProductManagement: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({
    name: '',
    price: '',
    category: '',
    unit: '',
    stock: '',
    image: '',
    description: '',
  });
  const [addLoading, setAddLoading] = useState(false);
  const [addError, setAddError] = useState<string | null>(null);
  const [showEdit, setShowEdit] = useState(false);
  const [editForm, setEditForm] = useState({
    _id: '',
    name: '',
    price: '',
    category: '',
    unit: '',
    stock: '',
    image: '',
    description: '',
  });
  const [editLoading, setEditLoading] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);
  const [cartMsg, setCartMsg] = useState<string | null>(null);
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/api/products`);
      setProducts(res.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line
  }, [user?._id]);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API_URL}/api/products/${id}`);
      setProducts(products.filter((p) => p._id !== id));
    } catch (err: any) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleAddProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddLoading(true);
    setAddError(null);
    try {
      const res = await axios.post(`${API_URL}/api/products`, {
        name: addForm.name,
        price: Number(addForm.price),
        category: addForm.category,
        unit: addForm.unit,
        stock: Number(addForm.stock),
        image: addForm.image,
        description: addForm.description,
      });
      setProducts([res.data, ...products]);
      setShowAdd(false);
      setAddForm({ name: '', price: '', category: '', unit: '', stock: '', image: '', description: '' });
    } catch (err: any) {
      setAddError(err.response?.data?.message || 'Add product failed');
    } finally {
      setAddLoading(false);
    }
  };

  const handleEditClick = (product: Product) => {
    setEditForm({
      _id: product._id,
      name: product.name,
      price: String(product.price),
      category: product.category,
      unit: product.unit || '',
      stock: String(product.stock),
      image: product.image || '',
      description: product.description || '',
    });
    setShowEdit(true);
  };

  const handleEditProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditLoading(true);
    setEditError(null);
    try {
      const res = await axios.put(`${API_URL}/api/products/${editForm._id}`, {
        name: editForm.name,
        price: Number(editForm.price),
        category: editForm.category,
        unit: editForm.unit,
        stock: Number(editForm.stock),
        image: editForm.image,
        description: editForm.description,
      });
      setProducts(products.map((p) => (p._id === editForm._id ? res.data : p)));
      setShowEdit(false);
    } catch (err: any) {
      setEditError(err.response?.data?.message || 'Edit product failed');
    } finally {
      setEditLoading(false);
    }
  };

  const handleAddToCart = async (productId: string) => {
    try {
      await axios.post('/api/cart', { productId, quantity: 1 });
      setCartMsg('Added to cart!');
      setTimeout(() => setCartMsg(null), 1500);
    } catch (err: any) {
      setCartMsg('Failed to add to cart');
      setTimeout(() => setCartMsg(null), 1500);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Product Management</h1>
      {user?.role === 'farmer' && (
        <div className="mb-4">
          <button
            onClick={() => setShowAdd(true)}
            className="inline-block px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700"
          >
            Add Product
          </button>
        </div>
      )}
      {showAdd && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-500" onClick={() => setShowAdd(false)}>&times;</button>
            <h2 className="text-xl font-bold mb-4">Add Product</h2>
            <form onSubmit={handleAddProduct} className="space-y-3">
              <input required className="w-full border rounded p-2" placeholder="Name" value={addForm.name} onChange={e => setAddForm(f => ({ ...f, name: e.target.value }))} />
              <input required type="number" className="w-full border rounded p-2" placeholder="Price" value={addForm.price} onChange={e => setAddForm(f => ({ ...f, price: e.target.value }))} />
              <select required className="w-full border rounded p-2" value={addForm.category} onChange={e => setAddForm(f => ({ ...f, category: e.target.value }))}>
                <option value="">Select Category</option>
                {CATEGORIES.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
              </select>
              <select required className="w-full border rounded p-2" value={addForm.unit} onChange={e => setAddForm(f => ({ ...f, unit: e.target.value }))}>
                <option value="">Select Unit</option>
                {UNITS.map(unit => <option key={unit.value} value={unit.value}>{unit.label}</option>)}
              </select>
              <input required type="number" className="w-full border rounded p-2" placeholder="Stock" value={addForm.stock} onChange={e => setAddForm(f => ({ ...f, stock: e.target.value }))} />
              <input className="w-full border rounded p-2" placeholder="Image URL" value={addForm.image} onChange={e => setAddForm(f => ({ ...f, image: e.target.value }))} />
              <textarea className="w-full border rounded p-2" placeholder="Description" value={addForm.description} onChange={e => setAddForm(f => ({ ...f, description: e.target.value }))} />
              {addError && <div className="text-red-600">{addError}</div>}
              <button type="submit" disabled={addLoading} className="w-full bg-primary-600 text-white py-2 rounded hover:bg-primary-700">
                {addLoading ? 'Adding...' : 'Add Product'}
              </button>
            </form>
          </div>
        </div>
      )}
      <div className="bg-white rounded-lg shadow p-6">
        {cartMsg && <div className="mb-2 text-green-600">{cartMsg}</div>}
        {loading ? (
          <div>Loading...</div>
        ) : error ? (
          <div className="text-red-600">{error}</div>
        ) : products.length === 0 ? (
          <div>No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <div
                key={product._id}
                className="bg-gray-50 rounded-lg shadow p-4 flex flex-col cursor-pointer hover:bg-primary-50 transition"
                onClick={() => navigate(`/dashboard/products/${product._id}`)}
              >
                {product.image && <img src={product.image} alt={product.name} className="h-32 w-full object-cover rounded mb-2" />}
                <h3 className="text-lg font-bold mb-1">{product.name}</h3>
                <div className="text-gray-600 mb-1">Category: {product.category}</div>
                <div className="text-gray-900 font-semibold mb-1">
                  {typeof product.price === 'number' ? product.price.toFixed(2) : 'N/A'}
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
                {user?.role === 'farmer' && (
                  <>
                    <div className="flex-1" />
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleEditClick(product)}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded hover:bg-blue-200"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product._id)}
                        className="bg-red-100 text-red-700 px-3 py-1 rounded hover:bg-red-200"
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      {showEdit && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
            <button className="absolute top-2 right-2 text-gray-500" onClick={() => setShowEdit(false)}>&times;</button>
            <h2 className="text-xl font-bold mb-4">Edit Product</h2>
            <form onSubmit={handleEditProduct} className="space-y-3">
              <input required className="w-full border rounded p-2" placeholder="Name" value={editForm.name} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} />
              <input required type="number" className="w-full border rounded p-2" placeholder="Price" value={editForm.price} onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))} />
              <select required className="w-full border rounded p-2" value={editForm.category} onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))}>
                <option value="">Select Category</option>
                {CATEGORIES.map(cat => <option key={cat.value} value={cat.value}>{cat.label}</option>)}
              </select>
              <select required className="w-full border rounded p-2" value={editForm.unit} onChange={e => setEditForm(f => ({ ...f, unit: e.target.value }))}>
                <option value="">Select Unit</option>
                {UNITS.map(unit => <option key={unit.value} value={unit.value}>{unit.label}</option>)}
              </select>
              <input required type="number" className="w-full border rounded p-2" placeholder="Stock" value={editForm.stock} onChange={e => setEditForm(f => ({ ...f, stock: e.target.value }))} />
              <input className="w-full border rounded p-2" placeholder="Image URL" value={editForm.image} onChange={e => setEditForm(f => ({ ...f, image: e.target.value }))} />
              <textarea className="w-full border rounded p-2" placeholder="Description" value={editForm.description} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} />
              {editError && <div className="text-red-600">{editError}</div>}
              <button type="submit" disabled={editLoading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">
                {editLoading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManagement;