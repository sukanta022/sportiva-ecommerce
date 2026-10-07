const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db");
const apiRoutes = require("./src/routes");
const errorMiddleware = require("./src/middleware/errorMiddleware");


dotenv.config();

connectDB();

const app = express();

const PORT = process.env.PORT || 5000;

// middleware
app.use(cors());
app.use(express.json());

// routes
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Sportiva API is running",
    });
});

app.use("/api/v1", apiRoutes);

// error middleware
app.use(errorMiddleware);

// server
app.listen(PORT, () => {
    console.log(
        `Sportiva API running on http://localhost:${PORT}`
    );
});