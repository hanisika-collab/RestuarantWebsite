const mongoose = require('mongoose');

const uri = "mongodb+srv://hanisikasiva:HanisikaKarthick@restaurant.z2a4d.mongodb.net/restaurant?retryWrites=true&w=majority";
const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

async function connectDB() {
  try {
    await mongoose.connect(uri, clientOptions);
    console.log("Connected to MongoDB!");
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    process.exit(1); // Exit process if the connection fails
  }
}

module.exports = connectDB;
