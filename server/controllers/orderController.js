import Order from '../models/orderModel.js';
import Product from '../models/productModel.js';

// @desc    Create a new order
// @route   POST /api/orders
// @access  Private/Customer
export const createOrder = async (req, res) => {
  try {
    const { orderItems, deliveryAddress } = req.body;
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }
    // Calculate total price
    let totalPrice = 0;
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) return res.status(404).json({ message: 'Product not found' });
      totalPrice += product.price * item.qty;
    }
    const order = new Order({
      buyer: req.user._id,
      orderItems,
      totalPrice,
      deliveryAddress,
    });
    const savedOrder = await order.save();
    // Clear user's cart after order
    const Cart = (await import('../models/cartModel.js')).default;
    await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all orders for a customer
// @route   GET /api/orders
// @access  Private/Customer
export const getBuyerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ buyer: req.user._id }).populate('orderItems.product');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get orders for a farmer (where they have products in the order)
// @route   GET /api/orders/farmer
// @access  Private/Farmer
export const getFarmerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ 'orderItems.product': { $exists: true } })
      .populate('orderItems.product');
    // Filter orders to only those containing products by this farmer
    const filtered = orders.filter(order =>
      order.orderItems.some(item => item.product.farmer.toString() === req.user._id.toString())
    );
    res.json(filtered);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('orderItems.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    // Only buyer or farmer of the product can access
    if (
      order.buyer.toString() !== req.user._id.toString() &&
      !order.orderItems.some(item => item.product.farmer.toString() === req.user._id.toString())
    ) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (for farmers)
// @route   PUT /api/orders/:id/status
// @access  Private/Farmer
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('orderItems.product');
    if (!order) return res.status(404).json({ message: 'Order not found' });
    // Only farmer of the product can update
    if (!order.orderItems.some(item => item.product.farmer.toString() === req.user._id.toString())) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const { status, paymentStatus } = req.body;
    if (status) order.status = status;
    if (paymentStatus) order.paymentStatus = paymentStatus;
    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};