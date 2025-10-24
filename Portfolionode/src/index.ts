import cors from "cors";
import express, { Request, Response } from "express";
const app = express();
import userRoutes from "./routes/dashboardRoutes.js";
import path from "path";

import dotenv from "dotenv";

dotenv.config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/photos", express.static(path.join(process.cwd(), "upload/photos")));

app.use("/videos", express.static(path.join(__dirname, "../upload/videos")));

app.use("/api/user", userRoutes);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
