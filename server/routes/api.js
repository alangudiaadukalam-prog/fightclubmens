import express from 'express';
import {
  createDemoOrder,
  getCategories,
  getHealth,
  getProductById,
  getProducts,
} from '../controllers/storeController.js';

const router = express.Router();

router.get('/health', getHealth);
router.get('/categories', getCategories);
router.get('/products', getProducts);
router.get('/products/:id', getProductById);
router.post('/orders', createDemoOrder);

export default router;
