/**
 * server.js - RestoRMS Backend (Simplified)
 * Express + SQLite REST API
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname));

// Database
const dbPath = path.join(__dirname, 'database.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('DB error:', err);
  } else {
    console.log('✓ Database connected');
  }
});

// Initialize database in serialize mode
db.serialize(() => {
  // Create tables
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY, username TEXT UNIQUE NOT NULL, 
    password TEXT NOT NULL, role TEXT NOT NULL, name TEXT NOT NULL
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS menu_items (
    id INTEGER PRIMARY KEY, name TEXT NOT NULL, category TEXT NOT NULL,
    price REAL NOT NULL, available INTEGER DEFAULT 1
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS tables (
    id INTEGER PRIMARY KEY, table_num INTEGER UNIQUE NOT NULL,
    seating_capacity INTEGER NOT NULL, status TEXT DEFAULT 'available'
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY, order_num TEXT UNIQUE NOT NULL, table_id INTEGER,
    items TEXT NOT NULL, status TEXT DEFAULT 'pending', total REAL NOT NULL,
    FOREIGN KEY(table_id) REFERENCES tables(id)
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS billing (
    id INTEGER PRIMARY KEY, order_id INTEGER NOT NULL, total REAL NOT NULL,
    payment_status TEXT DEFAULT 'Unpaid', FOREIGN KEY(order_id) REFERENCES orders(id)
  )`);

  // Seed sample data
  db.all('SELECT COUNT(*) as count FROM users', (err, rows) => {
    if (rows && rows[0].count === 0) {
      const users = [
        ['admin', 'admin123', 'Admin', 'Admin User'],
        ['manager', 'pass123', 'Manager', 'Jordan Lee'],
        ['cashier', 'pass123', 'Cashier', 'Alex Smith'],
        ['kitchen', 'pass123', 'Kitchen Staff', 'Chef Marcus']
      ];
      users.forEach(u => {
        db.run(`INSERT OR IGNORE INTO users (username, password, role, name) VALUES (?, ?, ?, ?)`, u);
      });

      const items = [
        ['Margherita Pizza', 'Main Course', 12.00, 1],
        ['Caesar Salad', 'Appetizer', 8.50, 1],
        ['Beef Burger', 'Main Course', 12.50, 1],
        ['Seafood Platter', 'Main Course', 28.00, 1],
        ['Spicy Ramen', 'Main Course', 11.00, 1],
        ['Chocolate Lava Cake', 'Dessert', 6.50, 0],
        ['Fried Rice', 'Main Course', 9.50, 1],
        ['Spring Roll', 'Appetizer', 5.00, 1]
      ];
      items.forEach(m => {
        db.run(`INSERT OR IGNORE INTO menu_items (name, category, price, available) VALUES (?, ?, ?, ?)`, m);
      });

      const tables = [
        [1, 4, 'available'],
        [2, 2, 'occupied'],
        [3, 6, 'available'],
        [4, 4, 'reserved'],
        [5, 2, 'available']
      ];
      tables.forEach(t => {
        db.run(`INSERT OR IGNORE INTO tables (table_num, seating_capacity, status) VALUES (?, ?, ?)`, t);
      });
      console.log('✓ Sample data seeded');
    }
  });
})

/* ========== API ENDPOINTS ========== */

// Auth
app.post('/api/auth/login', (req, res) => {
  const { username, password, role } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: 'Missing credentials' });
  }
  db.get('SELECT * FROM users WHERE username = ? AND password = ? AND role = ?',
    [username, password, role], (err, row) => {
      if (!row) return res.status(401).json({ error: 'Invalid credentials' });
      res.json({ message: 'Login successful', user: { id: row.id, username: row.username, role: row.role, name: row.name } });
    });
});

// Menu
app.get('/api/menu', (req, res) => {
  db.all('SELECT * FROM menu_items ORDER BY category, name', (err, rows) => {
    res.json(rows || []);
  });
});

app.post('/api/menu', (req, res) => {
  const { name, category, price, available } = req.body;
  if (!name || !category || price === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  db.run('INSERT INTO menu_items (name, category, price, available) VALUES (?, ?, ?, ?)',
    [name, category, price, available === 'true' || available === true ? 1 : 0],
    function (err) {
      res.json({ message: 'Item added', id: this.lastID });
    });
});

app.put('/api/menu/:id', (req, res) => {
  const { name, category, price, available } = req.body;
  db.run('UPDATE menu_items SET name = ?, category = ?, price = ?, available = ? WHERE id = ?',
    [name, category, price, available === 'true' ? 1 : 0, req.params.id],
    () => res.json({ message: 'Item updated' }));
});

app.delete('/api/menu/:id', (req, res) => {
  db.run('DELETE FROM menu_items WHERE id = ?', [req.params.id],
    () => res.json({ message: 'Item deleted' }));
});

// Tables
app.get('/api/tables', (req, res) => {
  db.all('SELECT * FROM tables ORDER BY table_num', (err, rows) => {
    res.json(rows || []);
  });
});

app.put('/api/tables/:id', (req, res) => {
  const { status } = req.body;
  db.run('UPDATE tables SET status = ? WHERE id = ?', [status, req.params.id],
    () => res.json({ message: 'Table updated' }));
});

// Orders
app.get('/api/orders', (req, res) => {
  db.all(`SELECT o.*, t.table_num FROM orders o LEFT JOIN tables t ON o.table_id = t.id ORDER BY o.id DESC`,
    (err, rows) => res.json(rows || []));
});

app.post('/api/orders', (req, res) => {
  const { items, table_id, total } = req.body;
  if (!items || total === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  const orderNum = 'ORD' + Date.now();
  db.run('INSERT INTO orders (order_num, table_id, items, total, status) VALUES (?, ?, ?, ?, ?)',
    [orderNum, table_id || null, items, total, 'pending'],
    function (err) {
      res.json({ message: 'Order created', order_id: this.lastID, order_num: orderNum });
    });
});

app.put('/api/orders/:id', (req, res) => {
  const { status } = req.body;
  if (!status) return res.status(400).json({ error: 'Status required' });
  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id],
    () => res.json({ message: 'Order updated' }));
});

// Billing
app.get('/api/billing', (req, res) => {
  db.all(`SELECT b.*, o.order_num FROM billing b JOIN orders o ON b.order_id = o.id ORDER BY b.id DESC`,
    (err, rows) => res.json(rows || []));
});

app.post('/api/billing', (req, res) => {
  const { order_id, total, payment_status } = req.body;
  if (!order_id || total === undefined) {
    return res.status(400).json({ error: 'Missing fields' });
  }
  db.run('INSERT INTO billing (order_id, total, payment_status) VALUES (?, ?, ?)',
    [order_id, total, payment_status || 'Unpaid'],
    function (err) {
      res.json({ message: 'Invoice created', billing_id: this.lastID });
    });
});

app.put('/api/billing/:id', (req, res) => {
  const { payment_status } = req.body;
  db.run('UPDATE billing SET payment_status = ? WHERE id = ?', [payment_status, req.params.id],
    () => res.json({ message: 'Payment updated' }));
});

// Start server
setTimeout(() => {
  app.listen(PORT, () => {
    console.log(`\n✓✓✓ RestoRMS Server Running ✓✓✓`);
    console.log(`📍 http://localhost:${PORT}`);
    console.log(`📍 http://localhost:${PORT}/api/*\n`);
  });
}, 500);

