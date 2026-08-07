import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET Orders with filter
router.get('/', (req, res) => {
  try {
    let orders = db.read('orders');
    const { buyerId, supplierId, status } = req.query;

    if (buyerId) {
      orders = orders.filter(o => o.buyerId === buyerId);
    }
    if (supplierId) {
      orders = orders.filter(o => o.supplierId === supplierId);
    }
    if (status) {
      orders = orders.filter(o => o.status.toLowerCase() === status.toLowerCase());
    }

    // Sort newest first
    orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json(orders);
  } catch (err) {
    console.error('Fetch orders error:', err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET single order
router.get('/:id', (req, res) => {
  try {
    const order = db.findOne('orders', o => o.id === req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch order details' });
  }
});

// POST Place New B2B Order / Sample Swatch Request
router.post('/', (req, res) => {
  try {
    const { buyerId, buyerName, buyerEmail, supplierId, supplierName, items, shippingAddress, orderType } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain at least one item' });
    }

    const totalAmount = items.reduce((sum, item) => sum + (item.totalPrice || (item.quantity * item.unitPrice)), 0);

    const newOrder = db.insert('orders', {
      buyerId: buyerId || 'buyer_apex',
      buyerName: buyerName || 'Commercial Apparel Buyer',
      buyerEmail: buyerEmail || 'buyer@apparel.com',
      supplierId: supplierId || items[0]?.supplierId || 'sup_vardhman',
      supplierName: supplierName || items[0]?.supplierName || 'Vardhman Textiles & Fine Cottons',
      items,
      totalAmount,
      orderType: orderType || 'Bulk Commercial Order', // Bulk Commercial Order or Sample Swatch Request
      shippingAddress: shippingAddress || '100 Garment District, Suite 500, New York, NY 10018',
      status: 'Pending', // Pending, Accepted, Preparing, Ready for Dispatch, Completed
      paymentStatus: 'B2B Credit Invoice (Simulated)',
      trackingNumber: `TEX-${Math.floor(100000 + Math.random() * 900000)}`
    });

    // Update stock levels for ordered items
    items.forEach(item => {
      if (item.productId) {
        const prod = db.findOne('products', p => p.id === item.productId);
        if (prod) {
          const newStock = Math.max(0, prod.stock - item.quantity);
          db.update('products', p => p.id === item.productId, {
            stock: newStock,
            inStock: newStock > 0
          });
        }
      }
    });

    res.status(201).json(newOrder);
  } catch (err) {
    console.error('Create order error:', err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// PUT Update Order Status (Supplier fulfillment workflow)
router.put('/:id/status', (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Accepted', 'Preparing', 'Ready for Dispatch', 'Completed', 'Cancelled'];

    if (!status || !validStatuses.includes(status)) {
      return res.status(400).json({ error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` });
    }

    const updated = db.update('orders', o => o.id === req.params.id, { status });
    if (!updated) {
      return res.status(404).json({ error: 'Order not found' });
    }

    res.json(updated);
  } catch (err) {
    console.error('Update order status error:', err);
    res.status(500).json({ error: 'Failed to update order status' });
  }
});

export default router;
