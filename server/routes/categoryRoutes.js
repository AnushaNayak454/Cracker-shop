import express from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
  getAdminCategories,
} from '../controllers/categoryController.js';
import protect from '../middleware/auth.js';
import adminGuard from '../middleware/admin.js';

const router = express.Router();

router.get('/', getCategories);
router.get('/admin/all', protect, adminGuard, getAdminCategories);
router.get('/:id', getCategory);
router.post('/', protect, adminGuard, createCategory);
router.put('/:id', protect, adminGuard, updateCategory);
router.delete('/:id', protect, adminGuard, deleteCategory);

export default router;
