import express from 'express';
import {
  validateCoupon,
  getCoupons,
  createCoupon,
  updateCoupon,
  deleteCoupon,
} from '../controllers/couponController.js';
import protect from '../middleware/auth.js';
import adminGuard from '../middleware/admin.js';

const router = express.Router();

router.post('/validate', protect, validateCoupon);
router.get('/', protect, adminGuard, getCoupons);
router.post('/', protect, adminGuard, createCoupon);
router.put('/:id', protect, adminGuard, updateCoupon);
router.delete('/:id', protect, adminGuard, deleteCoupon);

export default router;
