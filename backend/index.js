import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoute from "./src/routes/auth.route.js";


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoute);


app.get("/", (req, res) => {
    res.send("Server Running ✅");
});

const port = process.env.PORT || 5555;
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});