const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const bikeRoutes = require('./routes/bikeRoutes');
const showroomRoutes = require('./routes/showroomRoutes');
const { notFound, errorHandler } = require('./middleware');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'Bike Store API is running' }));

app.use('/api/bikes', bikeRoutes);
app.use('/api/showrooms', showroomRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });

