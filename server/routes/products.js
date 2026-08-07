import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET all products with filtering & search
router.get('/', (req, res) => {
  try {
    let products = db.read('products');
    const { category, search, supplierId, inStockOnly } = req.query;

    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }

    if (supplierId) {
      products = products.filter(p => p.supplierId === supplierId);
    }

    if (inStockOnly === 'true') {
      products = products.filter(p => p.inStock && p.stock > 0);
    }

    if (search) {
      const query = search.toLowerCase();
      products = products.filter(p =>
        p.title.toLowerCase().includes(query) ||
        (p.description && p.description.toLowerCase().includes(query)) ||
        (p.brand && p.brand.toLowerCase().includes(query)) ||
        (p.supplierName && p.supplierName.toLowerCase().includes(query)) ||
        (p.colors && p.colors.some(c => c.toLowerCase().includes(query)))
      );
    }

    res.json(products);
  } catch (err) {
    console.error('Fetch products error:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET single product by ID
router.get('/:id', (req, res) => {
  try {
    const product = db.findOne('products', p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// POST Create new tech product
router.post('/', (req, res) => {
  try {
    const data = req.body;

    if (!data.title || !data.category || !data.price) {
      return res.status(400).json({ error: 'Title, category, and price are required' });
    }

    let colorsArr = Array.isArray(data.colors) ? data.colors : (typeof data.colors === 'string' ? data.colors.split(',').map(c => c.trim()) : ['Standard']);
    let imagesArr = data.images && Array.isArray(data.images) && data.images.length > 0 ? data.images : (data.image ? [data.image] : ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80']);

    const newProduct = db.insert('products', {
      title: data.title,
      subtitle: data.subtitle || '',
      category: data.category,
      brand: data.brand || 'Premium Brand',
      supplierId: data.supplierId || 'sup_default',
      supplierName: data.supplierName || 'Verified Supplier',
      supplierEmail: data.supplierEmail || '',
      price: Number(data.price),
      bulkPrice: Number(data.bulkPrice) || Number(data.price),
      moq: Number(data.moq) || 1,
      unit: data.unit || 'units',
      stock: Number(data.stock) || 0,
      specs: data.specs || {},
      colors: colorsArr,
      warranty: data.warranty || '1 Year Commercial Warranty',
      inStock: (Number(data.stock) || 0) > 0,
      rating: data.rating || 4.8,
      reviews: data.reviews || 0,
      featured: data.featured || false,
      isNew: data.isNew ?? true,
      description: data.description || 'High quality product.',
      images: imagesArr
    });

    res.status(201).json(newProduct);
  } catch (err) {
    console.error('Create product error:', err);
    res.status(500).json({ error: 'Failed to create product listing' });
  }
});

// PUT Update tech product
router.put('/:id', (req, res) => {
  try {
    const data = req.body;
    let colorsArr = Array.isArray(data.colors) ? data.colors : (typeof data.colors === 'string' ? data.colors.split(',').map(c => c.trim()) : undefined);
    let imagesArr = data.images && Array.isArray(data.images) && data.images.length > 0 ? data.images : (data.image ? [data.image] : undefined);
    
    const updates = { ...data };
    if (colorsArr) updates.colors = colorsArr;
    if (imagesArr) updates.images = imagesArr;
    // ensure inStock is updated if stock changes
    if (data.stock !== undefined) {
      updates.inStock = Number(data.stock) > 0;
    }

    const updated = db.update('products', p => p.id === req.params.id, updates);
    if (!updated) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// DELETE product
router.delete('/:id', (req, res) => {
  try {
    const success = db.delete('products', p => p.id === req.params.id);
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// POST product review
router.post('/:id/reviews', (req, res) => {
  try {
    const product = db.findOne('products', p => p.id === req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    const { userId, userName, rating, comment } = req.body;
    
    if (!userId || !userName || !rating) {
      return res.status(400).json({ error: 'Missing required review fields' });
    }

    const newReview = {
      id: 'rev_' + Date.now() + Math.floor(Math.random() * 1000),
      userId,
      userName,
      rating: Number(rating),
      comment,
      date: new Date().toISOString()
    };

    if (!product.reviewList) {
      product.reviewList = [];
    }

    product.reviewList.push(newReview);

    // Recalculate rating
    const totalRating = (product.rating * (product.reviews || 0)) + newReview.rating;
    product.reviews = (product.reviews || 0) + 1;
    product.rating = totalRating / product.reviews;

    const updated = db.update('products', p => p.id === req.params.id, product);
    res.json(updated);
  } catch (err) {
    console.error('Submit review error:', err);
    res.status(500).json({ error: 'Failed to submit review' });
  }
});

export default router;
