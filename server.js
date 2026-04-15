const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
// const connectDB = require('./config/db'); // Commented out for demo
const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quizzes');
const adminRoutes = require('./routes/admin');
const resultRoutes = require('./routes/results');
const { errorHandler } = require('./middleware/error');

dotenv.config();
// connectDB(); // Commented out for demo

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/quizzes', quizRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/results', resultRoutes);

app.get('/', (req, res) => {
  res.send({ message: 'Online Quiz System API is running (Demo Mode).' });
});

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} (Demo Mode - No Database)`);
});
