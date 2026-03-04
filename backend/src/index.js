const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/authRoutes');
const { authenticateUser } = require('./middlewares/authMiddleware');
const supabase = require('./config/supabase');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json()); // Parse JSON bodies

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Welcome to EventBooking API!' });
});

app.use('/api/auth', authRoutes);

// Protected Route Example
app.get('/api/protected-route', authenticateUser, (req, res) => {
  res.json({
    message: 'This is a protected route. Only authenticated users can see this!',
    user: req.user
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
