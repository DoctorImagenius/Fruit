const express = require("express");
const connectDb = require("./config/config");
const cors = require("cors");
const fruitRoutes = require("./routes/fruitRoutes");

const startServer = async () => {
  try {
    await connectDb();
    
    console.log("Starting server...");

    const app = express();
    app.use(cors());
    app.use(express.json());
    app.use("/api", fruitRoutes);

    const PORT = 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

  } catch (error) {
    console.error("Failed to connect to MongoDB. Server not started.", error);
    process.exit(1);
  }
};

startServer();