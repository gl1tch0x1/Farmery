import express from 'express';
import { addRating, getProductRatings, getFarmerRatings } from '../controllers/ratingController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// Add a rating (buyer only)
router.post('/', protect, addRating);

// Get all ratings for a product
router.get('/product/:productId', getProductRatings);

// Get all ratings for a farmer
router.get('/farmer/:farmerId', getFarmerRatings);

export default router; 