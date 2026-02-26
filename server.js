const express = require("express");
const cors = require("cors");
require("dotenv").config();
require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());


//for authentication signup and login
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);


//connection of article api
const articleRoutes = require("./routes/articleRoutes");
app.use("/api/articles", articleRoutes);

//connection of aiController
const aiRoutes = require("./routes/aiRoutes");
app.use("/api/ai", aiRoutes);

// test routes
app.get("/", (req, res) => {

    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});