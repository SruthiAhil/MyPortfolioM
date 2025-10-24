"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const multer_js_1 = require("../middleware/multer.js");
const dashboardControllers_js_1 = require("../controllers/dashboardControllers.js");
const userRoutes = express_1.default.Router();
// Upload photo and video
userRoutes.post("/upload", multer_js_1.upload.fields([
    { name: "photo", maxCount: 1 },
    { name: "video", maxCount: 1 },
]), dashboardControllers_js_1.saveUserData);
exports.default = userRoutes;
