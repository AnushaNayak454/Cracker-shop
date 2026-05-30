import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Get user's cart
// @route   GET /api/cart
// @access  Private
export const getCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name images variants slug'
  );

  if (!cart) {
    cart = { items: [] };
  }

  res.json({ success: true, cart });
});

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
export const addToCart = asyncHandler(async (req, res) => {
  const { productId, variantId, quantity = 1 } = req.body;

  // Validate product and variant
  const product = await Product.findById(productId);
  if (!product) {
    const error = new Error('Product not found');
    error.statusCode = 404;
    throw error;
  }

  const variant = product.variants.id(variantId);
  if (!variant) {
    const error = new Error('Variant not found');
    error.statusCode = 404;
    throw error;
  }

  if (variant.stock < quantity) {
    const error = new Error(`Only ${variant.stock} items available in stock`);
    error.statusCode = 400;
    throw error;
  }

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = new Cart({ user: req.user._id, items: [] });
  }

  // Check if item already exists in cart
  const existingItemIndex = cart.items.findIndex(
    (item) => item.product.toString() === productId && item.variantId.toString() === variantId
  );

  if (existingItemIndex > -1) {
    const newQty = cart.items[existingItemIndex].quantity + quantity;
    if (newQty > variant.stock) {
      const error = new Error(`Only ${variant.stock} items available in stock`);
      error.statusCode = 400;
      throw error;
    }
    cart.items[existingItemIndex].quantity = newQty;
  } else {
    cart.items.push({ product: productId, variantId, quantity });
  }

  await cart.save();

  cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name images variants slug'
  );

  res.json({ success: true, cart });
});

// @desc    Update cart item quantity
// @route   PUT /api/cart/:itemId
// @access  Private
export const updateCartItem = asyncHandler(async (req, res) => {
  const { quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    const error = new Error('Cart not found');
    error.statusCode = 404;
    throw error;
  }

  const item = cart.items.id(req.params.itemId);
  if (!item) {
    const error = new Error('Cart item not found');
    error.statusCode = 404;
    throw error;
  }

  // Check stock
  const product = await Product.findById(item.product);
  const variant = product.variants.id(item.variantId);
  if (quantity > variant.stock) {
    const error = new Error(`Only ${variant.stock} items available in stock`);
    error.statusCode = 400;
    throw error;
  }

  item.quantity = quantity;
  await cart.save();

  cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name images variants slug'
  );

  res.json({ success: true, cart });
});

// @desc    Remove item from cart
// @route   DELETE /api/cart/:itemId
// @access  Private
export const removeCartItem = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) {
    const error = new Error('Cart not found');
    error.statusCode = 404;
    throw error;
  }

  cart.items = cart.items.filter((item) => item._id.toString() !== req.params.itemId);
  await cart.save();

  cart = await Cart.findOne({ user: req.user._id }).populate(
    'items.product',
    'name images variants slug'
  );

  res.json({ success: true, cart });
});

// @desc    Clear cart
// @route   DELETE /api/cart
// @access  Private
export const clearCart = asyncHandler(async (req, res) => {
  await Cart.findOneAndUpdate({ user: req.user._id }, { items: [] });
  res.json({ success: true, message: 'Cart cleared' });
});
