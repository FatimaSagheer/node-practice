const mongoose = require("mongoose");


// Schema is a constructor function (class)
// Schema = A blueprint (structure) that defines how data should look in MongoDB

// Internally Mongoose does:

// Stores field definitions
// Stores validation rules
// Prepares metadata for MongoDB
// Attaches methods (like validation, hooks, etc.)

// new = new instance
const userSchema = new mongoose.Schema({  // Create a schema object
    name: {
    type: String,
    required: true   // 🔴 validation
  },
  email: {
    type: String,
    required: true,
    unique: true     // 🔴 no duplicate emails
  },
  age: {
    type: Number,
    default: 18      // 🔹 fallback value
  }
});

// HOW IT CONNECTS
// // Model = used to interact with DB
module.exports = mongoose.model("User", userSchema);