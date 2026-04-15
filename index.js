// Import Express framework
// Express helps us create server, routes, APIs easily
const express = require('express');

// Load environment variables from .env file
// Example: MONGO_URI, PORT, etc.
const dotenv = require("dotenv");

// Enable Cross-Origin Resource Sharing
// It allows frontend (React/Angular) to call backend APIs
const cors = require("cors");
// app.use(cors());

// app.use(cors({
//   origin: "*",   // (DEV ONLY)
//   methods: ["GET", "POST", "PUT", "DELETE"],
//   credentials: true
// }));
// Import MongoDB connection function
// This function connects your app to MongoDB Atlas
const connectDB = require("./config/db");

// Load .env variables into process.env
dotenv.config();

// Connect to MongoDB database
// If this fails → server may still run but DB will not work
connectDB();


// Create Express application instance
// This "app" is your main server object
// Without this, you cannot define routes or start server
const app = express();


// Enable CORS middleware
// Without this, browser blocks API calls from frontend
// app.use(cors());

app.use(cors({
  origin: "https://didactic-space-journey-q6wqww5xrwvh99rw-4200.app.github.dev",
   methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
// Middleware to parse JSON body
// Without this, req.body will be undefined in POST requests
app.use(express.json());
app.use(express.static("public"));

// Root route (GET /)
// This runs when you open: http://localhost:3000/
app.get('/', (req, res) => {

    // req = request object (data coming from client)
    // res = response object (data sent back to client)

    // Send response to browser
    res.send('Hello from Codespaces 🚀');
});

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

// 🔥 middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 🔥 custom logger
// next = a function provided by Express If a function has (req, res, next) → it CAN act as middleware
// ✔ Has next
// ✔ Calls next()
// ✔ Runs before routes

// 👉 ✅ THIS IS MIDDLEWARE
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
});

// const myMiddleware = (req, res, next) => {
//   console.log("Hello");
//   next();
// };

// 👉 It becomes middleware ONLY when used:

// app.use(myMiddleware);


// 🔥 test route
app.post("/test", (req, res) => {
  res.json({
    message: "Data received",
    data: req.body
  });
});

// Start server and listen on port 3000
app.listen(3000, () => {

    // This message confirms server is running
    console.log('Server running on port 3000');
});


// =============================
// 🧠 WHAT THIS FILE DOES (FLOW)
// =============================

// 1. Load required packages (express, dotenv, cors)
// 2. Load environment variables (.env)
// 3. Connect to MongoDB database
// 4. Create Express app (server instance)
// 5. Enable middleware (cors, json parser)
// 6. Define routes ("/")
// 7. Start server on port 3000
// 8. Wait for user requests
// 9. Send response when route is hit