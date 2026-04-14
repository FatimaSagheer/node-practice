// Import mongoose library
// Mongoose is used to connect Node.js with MongoDB and manage data (schemas/models)
const mongoose = require("mongoose");


// Create an async function to connect to MongoDB
// async is used because database connection takes time (non-blocking operation)
const connectDB = async () => {

  try {
    // Try to connect to MongoDB using connection string from .env file
    // process.env.MONGO_URI = your MongoDB Atlas connection string
    await mongoose.connect(process.env.MONGO_URI);

    // If connection is successful, this message will be shown in terminal
    console.log("MongoDB Connected 🚀");

  } catch (error) {

    // If connection fails, this block runs
    // error.message shows the reason (e.g. wrong password, network issue)
    console.error("DB connection failed:", error.message);

    // Stop the Node.js process immediately
    // Without this, server may keep running without database (bad state)
    process.exit(1);
  }
};


// Export the function so it can be used in other files (like server.js)
// Without export, we cannot import and call this function elsewhere
module.exports = connectDB;

// Connecting to MongoDB Atlas
// Handling success message
// Handling errors
// Stopping server if DB fails
// Exporting function to use in server.js

// “This file manages MongoDB connection using Mongoose, 
// reads connection string from environment variables, and
//  ensures the server only continues if the database connection is successful.”