require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const productRoutes = require('./routes/products');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../client/public')));
app.use('/admin', express.static(path.join(__dirname, '../client/admin')));

// API Routes
app.use('/api/products', productRoutes);

// Fallback: serve store front for any unmatched route
app.get('*', (req, res) => {
  if (req.path.startsWith('/admin')) {
    return res.sendFile(path.join(__dirname, '../client/admin/index.html'));
  }
  res.sendFile(path.join(__dirname, '../client/public/index.html'));
});

// Connect to MongoDB then start server
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/product-catalog')
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
