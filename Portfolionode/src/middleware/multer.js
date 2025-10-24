"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const multer_1 = __importDefault(require("multer"));
const fs_1 = __importDefault(require("fs"));
["upload/photos", "upload/videos"].forEach((dir) => {
    if (!fs_1.default.existsSync(dir))
        fs_1.default.mkdirSync(dir, { recursive: true });
});
const storage = multer_1.default.diskStorage({
    destination(req, file, callback) {
        const isImage = file.mimetype.startsWith("image/");
        callback(null, isImage ? "upload/photos" : "upload/videos");
    },
    filename(req, file, callback) {
        callback(null, Date.now() + "_" + file.originalname);
    },
});
exports.upload = (0, multer_1.default)({ storage });
