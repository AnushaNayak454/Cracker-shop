import { v4 as uuidv4 } from 'uuid';
import Order from '../models/Order.js';
import Cart from '../models/Cart.js';
import Product from '../models/Product.js';
import Coupon from '../models/Coupon.js';
import asyncHandler from '../middleware/asyncHandler.js';

// @desc    Place order (dummy payment)
// @route   POST /api/orders
// @access  Private
export const placeOrder = asyncHandler(async (req, res) => {
  const { shippingAddress, couponCode } = req.body;

  if (!shippingAddress || !shippingAddress.name || !shippingAddress.phone ||
      !shippingAddress.street || !shippingAddress.city || !shippingAddress.state ||
      !shippingAddress.pincode) {
    const error = new Error('Please provide complete shipping address');
    error.statusCode = 400;
    throw error;
  }

  // Get user's cart
  const cart = await Cart.findOne({ user: req.user._id }).populate('items.product');

  if (!cart || cart.items.length === 0) {
    const error = new Error('Cart is empty');
    error.statusCode = 400;
    throw error;
  }

  // Build order items and calculate subtotal
  let subtotal = 0;
  const orderItems = [];

  for (const item of cart.items) {
    const product = item.product;
    if (!product) {
      const error = new Error('A product in your cart is no longer available');
      error.statusCode = 400;
      throw error;
    }

    const variant = product.variants.id(item.variantId);
    if (!variant) {
      const error = new Error(`Variant for ${product.name} is no longer available`);
      error.statusCode = 400;
      throw error;
    }

    if (variant.stock < item.quantity) {
      const error = new Error(`${product.name} (${variant.type}) — only ${variant.stock} left in stock`);
      error.statusCode = 400;
      throw error;
    }

    const itemTotal = variant.price * item.quantity;
    subtotal += itemTotal;

    orderItems.push({
      product: product._id,
      variantId: item.variantId,
      name: product.name,
      variantType: variant.type,
      price: variant.price,
      quantity: item.quantity,
    });
  }

  // Apply coupon if provided
  let discount = 0;
  let couponData = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
    if (!coupon) {
      const error = new Error('Invalid coupon code');
      error.statusCode = 400;
      throw error;
    }

    const validation = coupon.isValid(subtotal);
    if (!validation.valid) {
      const error = new Error(validation.message);
      error.statusCode = 400;
      throw error;
    }

    discount = coupon.calculateDiscount(subtotal);
    couponData = { code: coupon.code, discount };

    // Increment usage count
    coupon.usedCount += 1;
    await coupon.save();
  }

  const total = subtotal - discount;

  // Create order with mock payment ID
  const order = await Order.create({
    user: req.user._id,
    items: orderItems,
    shippingAddress,
    coupon: couponData,
    subtotal,
    discount,
    total,
    paymentId: `PAY_${uuidv4().replace(/-/g, '').substring(0, 16).toUpperCase()}`,
    paymentStatus: 'paid',
    status: 'pending',
  });

  // Reduce stock for each item
  for (const item of cart.items) {
    const product = await Product.findById(item.product._id || item.product);
    const variant = product.variants.id(item.variantId);
    variant.stock -= item.quantity;
    await product.save();
  }

  // Clear cart
  cart.items = [];
  await cart.save();

  res.status(201).json({ success: true, order });
});

// @desc    Get my orders
// @route   GET /api/orders/my
// @access  Private
export const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  res.json({ success: true, orders });
});

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id).populate('user', 'name email');

  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  // Only allow the order owner or admin to view
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
    const error = new Error('Not authorized to view this order');
    error.statusCode = 403;
    throw error;
  }

  res.json({ success: true, order });
});

// @desc    Get all orders (admin)
// @route   GET /api/orders
// @access  Admin
export const getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({})
    .populate('user', 'name email')
    .sort({ createdAt: -1 });

  // Calculate stats
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  res.json({
    success: true,
    orders,
    stats: {
      totalOrders: orders.length,
      totalRevenue,
      pending: orders.filter((o) => o.status === 'pending').length,
      processing: orders.filter((o) => o.status === 'processing').length,
      shipped: orders.filter((o) => o.status === 'shipped').length,
      delivered: orders.filter((o) => o.status === 'delivered').length,
    },
  });
});

// @desc    Update order status (admin)
// @route   PUT /api/orders/:id/status
// @access  Admin
export const updateOrderStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

  if (!validStatuses.includes(status)) {
    const error = new Error('Invalid status');
    error.statusCode = 400;
    throw error;
  }

  const order = await Order.findById(req.params.id);

  if (!order) {
    const error = new Error('Order not found');
    error.statusCode = 404;
    throw error;
  }

  order.status = status;
  if (status === 'delivered') {
    order.deliveredAt = new Date();
  }

  await order.save();

  res.json({ success: true, order });
});
