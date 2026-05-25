require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

/** Establish Database Connection */
connectDB();

/** Configure Middleware */
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:3000', credentials: true }));
app.use(express.json());

/** API Routing Configuration */
app.use('/api/auth', require('./routes/auth'));
app.use('/api/expenses', require('./routes/expenses'));

/** API Health Monitoring Route */
app.get('/api/health', (req, res) => res.json({ status: 'OK', message: 'Server is running' }));

/** Global 404 Route Handler */
app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

/** Uncaught Exception Handler */
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
