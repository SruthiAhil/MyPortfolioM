import multer from "multer";
import fs from "fs";

// Make sure directories exist
["upload/photos", "upload/videos"].forEach((dir) => {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
});

// Multer storage config
const storage = multer.diskStorage({
  destination(req, file, callback) {
    const isImage = file.mimetype.startsWith("image/");
    callback(null, isImage ? "upload/photos" : "upload/videos");
  },
  filename(req, file, callback) {
    callback(null, Date.now() + "_" + file.originalname);
  },
});

export const upload = multer({ storage });
