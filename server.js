const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(__dirname));

const db = new sqlite3.Database('shop.db', (err) => {
  if (err) console.log(err);
  else console.log('Database Connected ✅');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    price INTEGER,
    oldPrice INTEGER,
    category TEXT,
    description TEXT,
    emoji TEXT,
    stock INTEGER
  )`);

  db.get(`SELECT COUNT(*) as c FROM products`, (err, row) => {
    if (row.c === 0) {
      const sample = [
        ['Stylish Kurti', 799, 1599, 'Fashion', 'Cotton Kurti - Super Comfort', '👗', 40],
        ['Wireless Earbuds', 1299, 2999, 'Electronics', 'Bluetooth 5.0 Earbuds', '🎧', 50],
        ['Lipstick Set', 499, 999, 'Beauty', 'Matte - 6 Colors Combo', '💄', 60],
        ['Sneakers', 1499, 2999, 'Fashion', 'Trendy Sneakers', '👟', 40],
        ['Smart Watch', 1999, 4999, 'Electronics', 'Fitness + Calling', '⌚', 30],
        ['Bedsheet', 699, 1299, 'Home', 'Cotton King Size', '🛏️', 30],
        
      ];

      sample.forEach(p => {
        db.run(`INSERT INTO products (name, price, oldPrice, category, description, emoji, stock) VALUES (?, ?, ?, ?, ?, ?, ?)`, p);
      });
      console.log('Sample Products Added ✅');
    }
  });
});

app.get('/api/products', (req, res) => {
  db.all(`SELECT * FROM products`, (err, rows) => {
    res.json(rows);
  });
});

app.get('/api/products/:id', (req, res) => {
  db.get(`SELECT * FROM products WHERE id = ?`, [req.params.id], (err, row) => {
    res.json(row);
  });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:3000`);
});

  