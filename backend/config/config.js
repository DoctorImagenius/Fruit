const mongoose = require("mongoose");
const { seedData } = require("../controllers/fruitController");

const connectDb = async () => {
  try {
    
    await mongoose.connect("mongodb://localhost:27017/fruitDB");
    console.log("Connected to MongoDB");
    await seedData();

  } catch (error) {

    throw error;

  }
};

module.exports = connectDb;