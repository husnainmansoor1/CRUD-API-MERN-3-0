const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const errorHandler = require("./middleware/errorHandler");

const authRoutes = require('./routes/authRoutes')
const dataRoutes = require('./routes/dataRoutes')

require("dotenv").config();
const PORT =process.env.PORT || 8000;
const app = express();


// Connect to MongoDB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// routes 
app.use('/auth',authRoutes)
app.use('/dash',dataRoutes)

//error handle middleware 
app.use(errorHandler)

// Start Server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
