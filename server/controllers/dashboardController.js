import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// Buyer dashboard summary
export const getBuyerDashboard = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id });
    const totalOrders = orders.length;
    const totalSpent = orders.reduce((sum, order) => sum + order.totalPrice, 0);
    const recentOrders = orders.slice(-5).reverse();
    res.json({ totalOrders, totalSpent, recentOrders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Farmer dashboard summary
export const getFarmerDashboard = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.user._id });
    const totalProducts = products.length;
    // Find all orders containing this farmer's products
    const orders = await Order.find({ 'orderItems.product': { $exists: true } }).populate('orderItems.product');
    let totalSales = 0;
    let farmerOrders = [];
    orders.forEach(order => {
      let farmerItems = order.orderItems.filter(item => item.product.farmer.toString() === req.user._id.toString());
      if (farmerItems.length > 0) {
        farmerOrders.push({ ...order.toObject(), orderItems: farmerItems });
        totalSales += farmerItems.reduce((sum, item) => sum + item.price * item.qty, 0);
      }
    });
    const recentOrders = farmerOrders.slice(-5).reverse();
    res.json({ totalProducts, totalSales, recentOrders });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 