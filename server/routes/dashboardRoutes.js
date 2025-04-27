import express from 'express';
import { getBuyerDashboard, getFarmerDashboard } from '../controllers/dashboardController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/buyer', protect, getBuyerDashboard);
router.get('/farmer', protect, getFarmerDashboard);

export default router; 