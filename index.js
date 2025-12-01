const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(express.json());

// Connect to MongoDB
const DB_URI = "mongodb://localhost:27017/restarunt";

mongoose.connect(DB_URI, { family: 4 })
    .then(() => {
        console.log("Connected to MongoDB successfully!");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    });
// Routes
const feedbackRoutes = require('./routes/feedbackRoutes');
app.use('/api/feedback', feedbackRoutes);

const deliveryRoutes = require('./routes/deliveryRoutes');
app.use('/api/Delivery', deliveryRoutes);

const reservationRoutes = require('./routes/reservationRoutes');
app.use('/api/Reservation', reservationRoutes);


app.get('/', (req, res) => {
  res.send('Welcome to the Restaurant API!');
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
