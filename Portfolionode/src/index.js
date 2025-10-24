"use strict";
var __importDefault =
  (this && this.__importDefault) ||
  function (mod) {
    return mod && mod.__esModule ? mod : { default: mod };
  };
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
const dashboardRoutes_js_1 = __importDefault(
  require("./routes/dashboardRoutes.js")
);
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/uploads", express_1.default.static("uploads"));
app.use(
  "/photos",
  express_1.default.static(path_1.default.join(__dirname, "../uploads/photos"))
);
app.use(
  "/videos",
  express_1.default.static(path_1.default.join(__dirname, "../uploads/videos"))
);
app.use("/api/user", dashboardRoutes_js_1.default);
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
