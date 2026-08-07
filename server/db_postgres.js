import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const connectionString = process.env.DATABASE_URL || `postgres://${process.env.PGUSER || 'postgres'}:${process.env.PGPASSWORD || 'postgres'}@${process.env.PGHOST || 'localhost'}:${process.env.PGPORT || 5432}/${process.env.PGDATABASE || 'techmarket'}`;

export const pool = new Pool({
  connectionString,
  connectionTimeoutMillis: 3000,
  idleTimeoutMillis: 10000,
  max: 10
});

let isPostgresConnected = false;

export const initPostgres = async () => {
  try {
    const client = await pool.connect();
    console.log('🐘 PostgreSQL connected successfully!');
    isPostgresConnected = true;

    // Load DDL schema if tables don't exist
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    await client.query(schemaSql);
    console.log('📋 PostgreSQL relational tables verified & ready.');
    client.release();
    return true;
  } catch (err) {
    console.log(`⚠️ PostgreSQL notice: Could not connect to local Postgres service (${err.message}).`);
    console.log(`💡 Falling back to synchronous file-backed JSON database for 100% uninterrupted local operation.`);
    isPostgresConnected = false;
    return false;
  }
};

export const getIsPostgresConnected = () => isPostgresConnected;

// Helper DB mapping functions for Postgres
export const pgDb = {
  // Users
  getUsers: async () => {
    const res = await pool.query('SELECT * FROM users ORDER BY created_at DESC');
    return res.rows.map(r => ({
      id: r.id, name: r.name, email: r.email, password: r.password,
      role: r.role, businessName: r.business_name, businessType: r.business_type,
      contact: r.contact, address: r.address, categories: r.categories || [],
      certifications: r.certifications || []
    }));
  },

  getUserByEmail: async (email) => {
    const res = await pool.query('SELECT * FROM users WHERE LOWER(email) = LOWER($1)', [email]);
    if (!res.rows[0]) return null;
    const r = res.rows[0];
    return {
      id: r.id, name: r.name, email: r.email, password: r.password,
      role: r.role, businessName: r.business_name, businessType: r.business_type,
      contact: r.contact, address: r.address
    };
  },

  insertUser: async (user) => {
    const query = `
      INSERT INTO users (id, name, email, password, role, business_name, business_type, contact, address, categories, certifications)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
      RETURNING *
    `;
    const values = [
      user.id, user.name, user.email, user.password, user.role,
      user.businessName, user.businessType, user.contact || '', user.address || '',
      user.categories || [], user.certifications || []
    ];
    const res = await pool.query(query, values);
    const r = res.rows[0];
    return {
      id: r.id, name: r.name, email: r.email, role: r.role,
      businessName: r.business_name, businessType: r.business_type
    };
  },

  // Products
  getProducts: async () => {
    const res = await pool.query('SELECT * FROM products ORDER BY created_at DESC');
    return res.rows.map(r => ({
      id: r.id, title: r.title, subtitle: r.subtitle, category: r.category, brand: r.brand,
      supplierId: r.supplier_id, supplierName: r.supplier_name, specs: r.specs || {},
      moq: r.moq, unit: r.unit, price: Number(r.price), bulkPrice: Number(r.bulk_price),
      stock: r.stock, rating: Number(r.rating), reviews: r.reviews, colors: r.colors || [],
      warranty: r.warranty, inStock: r.in_stock, featured: r.featured, isNew: r.is_new,
      description: r.description, images: r.images || []
    }));
  },

  insertProduct: async (p) => {
    const query = `
      INSERT INTO products (id, title, subtitle, category, brand, supplier_id, supplier_name, specs, moq, unit, price, bulk_price, stock, rating, reviews, colors, warranty, in_stock, featured, is_new, description, images)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22)
      RETURNING *
    `;
    const values = [
      p.id, p.title, p.subtitle || '', p.category, p.brand, p.supplierId, p.supplierName,
      JSON.stringify(p.specs || {}), p.moq, p.unit || 'units', p.price, p.bulkPrice, p.stock,
      p.rating || 4.5, p.reviews || 0, p.colors || [], p.warranty || '', p.inStock ?? true,
      p.featured ?? false, p.isNew ?? true, p.description || '', p.images || []
    ];
    const res = await pool.query(query, values);
    return res.rows[0];
  },

  deleteProduct: async (id) => {
    await pool.query('DELETE FROM products WHERE id = $1', [id]);
    return true;
  },

  // Orders
  getOrders: async () => {
    const res = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    return res.rows.map(r => ({
      id: r.id, buyerId: r.buyer_id, buyerName: r.buyer_name, buyerEmail: r.buyer_email,
      supplierId: r.supplier_id, supplierName: r.supplier_name, items: r.items || [],
      totalAmount: Number(r.total_amount), orderType: r.order_type,
      shippingAddress: r.shipping_address, status: r.status, paymentStatus: r.payment_status,
      createdAt: r.created_at
    }));
  },

  insertOrder: async (o) => {
    const query = `
      INSERT INTO orders (id, buyer_id, buyer_name, buyer_email, supplier_id, supplier_name, items, total_amount, order_type, shipping_address, status, payment_status)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *
    `;
    const values = [
      o.id, o.buyerId, o.buyerName, o.buyerEmail, o.supplierId, o.supplierName,
      JSON.stringify(o.items || []), o.totalAmount, o.orderType || 'Bulk Commercial Order',
      o.shippingAddress, o.status || 'Pending', o.paymentStatus || 'Net 30 Invoice'
    ];
    const res = await pool.query(query, values);
    return res.rows[0];
  },

  updateOrderStatus: async (id, status) => {
    const res = await pool.query('UPDATE orders SET status = $1 WHERE id = $2 RETURNING *', [status, id]);
    return res.rows[0];
  }
};
