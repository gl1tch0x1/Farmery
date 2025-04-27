import express from 'express';
import {
  createOrder,
  getBuyerOrders,
  getFarmerOrders,
  getOrderById,
  updateOrderStatus,
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Buyer routes
router.post('/', protect, createOrder);
router.get('/myorders', protect, getBuyerOrders);
router.get('/', protect, getBuyerOrders);

// Farmer routes
router.get('/farmer', protect, getFarmerOrders);
router.put('/:id/status', protect, updateOrderStatus);

// Both (buyer or farmer of the order)
router.get('/:id', protect, getOrderById);

export default router;