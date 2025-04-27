import Product from '../models/productModel.js';

// Add a rating to a product (buyer only, after purchase)
export const addRating = async (req, res) => {
  try {
    const { productId, rating, comment } = req.body;
    if (!productId || !rating) {
      return res.status(400).json({ message: 'Product and rating are required.' });
    }
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    // Prevent duplicate rating by same user
    const alreadyRated = product.ratings.find(r => r.user.toString() === req.user._id.toString());
    if (alreadyRated) {
      return res.status(400).json({ message: 'You have already rated this product.' });
    }
    product.ratings.push({ user: req.user._id, rating, comment });
    // Update average rating and numReviews
    product.numReviews = product.ratings.length;
    product.rating = product.ratings.reduce((acc, item) => item.rating + acc, 0) / product.ratings.length;
    await product.save();
    res.status(201).json({ message: 'Rating added.' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all ratings for a product
export const getProductRatings = async (req, res) => {
  try {
    const product = await Product.findById(req.params.productId).populate('ratings.user', 'name');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product.ratings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all ratings for a farmer (aggregate from all their products)
export const getFarmerRatings = async (req, res) => {
  try {
    const products = await Product.find({ farmer: req.params.farmerId });
    let allRatings = [];
    products.forEach(product => {
      allRatings = allRatings.concat(product.ratings);
    });
    res.json(allRatings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}; 