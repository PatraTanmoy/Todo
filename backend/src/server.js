
const express = require("express");
const cors = require("cors");
require("dotenv").config();
console.log("Database configuration:", {
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    passwordLoaded: Boolean(process.env.DB_PASSWORD)
});

const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
    console.log(
        `[${new Date().toISOString()}] ${req.method} ${req.originalUrl}`
    );

    next();
});

const taskRoutes = require("./routes/tasks");

app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.send("Todo API is running!");
});

async function startServer() {
    try {
        await pool.query("SELECT 1");

        console.log("PostgreSQL connected successfully!");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Backend running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Database connection failed:", error);
        process.exit(1);
    }
}

startServer();
