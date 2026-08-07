import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');

if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

class LocalDB {
  constructor() {
    this.files = {
      users: path.join(DATA_DIR, 'users.json'),
      products: path.join(DATA_DIR, 'products.json'),
      orders: path.join(DATA_DIR, 'orders.json'),
      swatches: path.join(DATA_DIR, 'swatches.json')
    };
    this.init();
  }

  init() {
    for (const [key, filePath] of Object.entries(this.files)) {
      if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify([], null, 2), 'utf-8');
      }
    }
  }

  read(collection) {
    try {
      const filePath = this.files[collection];
      if (!filePath || !fs.existsSync(filePath)) return [];
      const content = fs.readFileSync(filePath, 'utf-8');
      return JSON.parse(content || '[]');
    } catch (err) {
      console.error(`Error reading ${collection}:`, err);
      return [];
    }
  }

  write(collection, data) {
    try {
      const filePath = this.files[collection];
      if (!filePath) return;
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (err) {
      console.error(`Error writing ${collection}:`, err);
    }
  }

  // Helper Methods
  find(collection, filterFn) {
    const data = this.read(collection);
    return filterFn ? data.filter(filterFn) : data;
  }

  findOne(collection, filterFn) {
    const data = this.read(collection);
    return data.find(filterFn) || null;
  }

  insert(collection, item) {
    const data = this.read(collection);
    const newItem = {
      id: item.id || `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString(),
      ...item
    };
    data.push(newItem);
    this.write(collection, data);
    return newItem;
  }

  update(collection, filterFn, updates) {
    const data = this.read(collection);
    let updatedItem = null;
    const newData = data.map(item => {
      if (filterFn(item)) {
        updatedItem = { ...item, ...updates, updatedAt: new Date().toISOString() };
        return updatedItem;
      }
      return item;
    });
    this.write(collection, newData);
    return updatedItem;
  }

  delete(collection, filterFn) {
    const data = this.read(collection);
    const newData = data.filter(item => !filterFn(item));
    this.write(collection, newData);
    return true;
  }
}

export const db = new LocalDB();
