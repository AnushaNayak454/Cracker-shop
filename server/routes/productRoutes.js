import express from 'express';
import {
  getProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  getAdminProducts,
} from '../controllers/productController.js';
import protect from '../middleware/auth.js';
import adminGuard from '../middleware/admin.js';

const router = express.Router();

router.get('/', getProducts);
router.get('/admin/all', protect, adminGuard, getAdminProducts);
router.get('/:id', getProduct);
router.post('/', protect, adminGuard, createProduct);
router.put('/:id', protect, adminGuard, updateProduct);
router.delete('/:id', protect, adminGuard, deleteProduct);

export default router;
