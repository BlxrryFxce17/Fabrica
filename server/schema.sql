-- ==========================================================================
-- TECHMARKET B2B PLACE — POSTGRESQL SCHEMA DDL
-- Relational Schema with JSONB & Array Types
-- ==========================================================================

-- Drop existing tables if re-initializing
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- 1. Users Table
CREATE TABLE users (
    id VARCHAR(100) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'buyer',
    business_name VARCHAR(255),
    business_type VARCHAR(255),
    contact VARCHAR(100),
    address TEXT,
    categories TEXT[],
    certifications TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. Products Table
CREATE TABLE products (
    id VARCHAR(100) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    subtitle VARCHAR(255),
    category VARCHAR(100) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    supplier_id VARCHAR(100) REFERENCES users(id) ON DELETE CASCADE,
    supplier_name VARCHAR(255) NOT NULL,
    specs JSONB DEFAULT '{}'::jsonb,
    moq INT NOT NULL DEFAULT 1,
    unit VARCHAR(50) DEFAULT 'units',
    price NUMERIC(12,2) NOT NULL,
    bulk_price NUMERIC(12,2) NOT NULL,
    stock INT NOT NULL DEFAULT 0,
    rating NUMERIC(3,2) DEFAULT 4.5,
    reviews INT DEFAULT 0,
    colors TEXT[] DEFAULT '{}',
    warranty VARCHAR(255),
    in_stock BOOLEAN DEFAULT true,
    featured BOOLEAN DEFAULT false,
    is_new BOOLEAN DEFAULT false,
    description TEXT,
    images TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. Orders Table
CREATE TABLE orders (
    id VARCHAR(100) PRIMARY KEY,
    buyer_id VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    buyer_name VARCHAR(255) NOT NULL,
    buyer_email VARCHAR(255) NOT NULL,
    supplier_id VARCHAR(100) REFERENCES users(id) ON DELETE SET NULL,
    supplier_name VARCHAR(255) NOT NULL,
    items JSONB NOT NULL DEFAULT '[]'::jsonb,
    total_amount NUMERIC(14,2) NOT NULL,
    order_type VARCHAR(100) DEFAULT 'Bulk Commercial Order',
    shipping_address TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'Pending',
    payment_status VARCHAR(100) DEFAULT 'Net 30 Invoice',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_products_category ON products(category);
CREATE INDEX idx_products_brand ON products(brand);
CREATE INDEX idx_products_supplier ON products(supplier_id);
CREATE INDEX idx_orders_buyer ON orders(buyer_id);
CREATE INDEX idx_orders_supplier ON orders(supplier_id);
