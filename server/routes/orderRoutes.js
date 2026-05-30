import express from 'express';
import {
  placeOrder,
  getMyOrders,
  getOrder,
  getAllOrders,
  updateOrderStatus,
} from '../controllers/orderController.js';
import protect from '../middleware/auth.js';
import adminGuard from '../middleware/admin.js';

const router = express.Router();

router.post('/', protect, placeOrder);
router.get('/my', protect, getMyOrders);
router.get('/', protect, adminGuard, getAllOrders);
router.get('/:id', protect, getOrder);
router.put('/:id/status', protect, adminGuard, updateOrderStatus);

export default router;
