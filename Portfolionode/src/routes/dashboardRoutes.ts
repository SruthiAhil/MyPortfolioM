import express from "express";
import { upload } from "../middleware/multer.js";
import { saveUserData } from "../controllers/dashboardControllers.js";

const userRoutes = express.Router();

// Upload photo and video
userRoutes.post(
  "/upload",
  upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "video", maxCount: 1 },
  ]),
  saveUserData
);

export default userRoutes;
