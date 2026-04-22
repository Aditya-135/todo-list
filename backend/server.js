const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// 🔥 Import Routes
const taskRoutes = require('./routes/taskRoutes');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// 🔥 Middleware
app.use(cors());
app.use(express.json());

// 🔥 MongoDB Connection
if (process.env.MONGO_URI && process.env.MONGO_URI !== 'your_mongodb_cluster_url_here') {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB via Mongoose'))
    .catch((err) => console.error('❌ MongoDB connection error:', err));
} else {
  console.log('⚠️ No valid MONGO_URI provided. Using in-memory fallback mode.');
  global.USE_IN_MEMORY = true;
}

// 🔥 API Routes
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);

// 🔥 Root Route (for testing)
app.get('/', (req, res) => {
  res.send('🚀 Task Manager API is running');
});

// 🔥 Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});