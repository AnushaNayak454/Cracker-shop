import Review from '../models/Review.js';
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Add or update review
// @route   POST /api/reviews/:productId
// @access  Private
export const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;
  const productId = req.params.productId;

  // Check if product exists
  const product = await Product.findById(productId);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  if (!rating || rating < 1 || rating > 5) {
    const error = new Error('Please provide a rating between 1 and 5');
    error.statusCode = 400;
    throw error;
  }

  // Check if user already reviewed this product
  let review = await Review.findOne({ user: req.user._id, product: productId });

  if (review) {
    // Update existing review
    review.rating = rating;
    review.comment = comment;
    await review.save();
  } else {
    // Create new review
    review = await Review.create({
      user: req.user._id,
      product: productId,
      rating,
      comment,
    });
  }

  res.status(201).json({ success: true, review });
});

// @desc    Get reviews for a product
// @route   GET /api/reviews/:productId
// @access  Public
export const getProductReviews = asyncHandler(async (req, res) => {
  const reviews = await Review.find({ product: req.params.productId })
    .populate('user', 'name')
    .sort({ createdAt: -1 });

  res.json({ success: true, reviews });
});

// @desc    Delete review
// @route   DELETE /api/reviews/:id
// @access  Private
export const deleteReview = asyncHandler(async (req, res) => {
  const review = await Review.findById(req.params.id);

  if (!review) {
    const error = new Error('Review not found');
    error.statusCode = 404;
    throw error;
  }

  // Only allow the review owner or admin to delete
  if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    const error = new Error('Not authorized to delete this review');
    error.statusCode = 403;
    throw error;
  }

  await Review.findByIdAndDelete(req.params.id);

  res.json({ success: true, message: 'Review deleted' });
});
