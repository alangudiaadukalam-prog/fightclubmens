import { PRODUCTS, CATEGORIES, BRAND_CONFIG, demoOrders } from '../data/storeData.js';

export function getHealth(req, res) {
  res.json({ status: 'ok', brand: BRAND_CONFIG.name });
}

export function getCategories(req, res) {
  res.json({ categories: CATEGORIES });
}

export function getProducts(req, res) {
  const { category, q } = req.query;
  let result = PRODUCTS;

  if (category) {
    result = result.filter(
      (item) => item.categorySlug.toLowerCase() === String(category).toLowerCase()
    );
  }
  if (q) {
    const term = String(q).trim().toLowerCase();
    result = result.filter(
      (item) =>
        item.name.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term)
    );
  }
  res.json({ products: result });
}

export function getProductById(req, res) {
  const product = PRODUCTS.find((item) => item.id === req.params.id);
  if (!product) {
    return res.status(404).json({ error: 'Product not found' });
  }
  return res.json({ product });
}

export function createDemoOrder(req, res) {
  const { customer, items, totalAmount } = req.body || {};
  if (!customer || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Invalid demo order payload' });
  }

  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(1000 + Math.random() * 9000);
  const orderNumber = `FC-${y}${m}${d}-${rand}`;

  const order = {
    orderNumber,
    customer,
    items,
    totalAmount,
    createdAt: now.toISOString(),
  };

  demoOrders.unshift(order);
  return res.status(201).json(order);
}
