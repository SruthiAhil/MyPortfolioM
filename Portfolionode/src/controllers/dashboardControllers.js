"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveUserData = void 0;
const sqlConnections_js_1 = require("../db/sqlConnections.js");
const saveUserData = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    try {
        const { fullName, email, contactNumber, skills, aboutMe, experiences, achievements, projects, } = req.body;
        let photoPath = null;
        let videoPath = null;
        if (req.files && !Array.isArray(req.files)) {
            photoPath = ((_b = (_a = req.files["photo"]) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.filename) || null;
            videoPath = ((_d = (_c = req.files["video"]) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.filename) || null;
        }
        // Convert arrays to JSON strings
        const skillsStr = JSON.stringify(skills);
        const experiencesStr = JSON.stringify(experiences);
        const achievementsStr = JSON.stringify(achievements);
        const projectsStr = JSON.stringify(projects);
        const pool = yield sqlConnections_js_1.poolPromise;
        yield pool
            .request()
            .input("FullName", sqlConnections_js_1.sql.VarChar, fullName)
            .input("Email", sqlConnections_js_1.sql.VarChar, email)
            .input("ContactNumber", sqlConnections_js_1.sql.VarChar, contactNumber)
            .input("Skills", sqlConnections_js_1.sql.Text, skillsStr)
            .input("AboutMe", sqlConnections_js_1.sql.Text, aboutMe)
            .input("Experiences", sqlConnections_js_1.sql.Text, experiencesStr)
            .input("Achievements", sqlConnections_js_1.sql.Text, achievementsStr)
            .input("Projects", sqlConnections_js_1.sql.Text, projectsStr)
            .input("Photo", sqlConnections_js_1.sql.VarChar, photoPath)
            .input("Video", sqlConnections_js_1.sql.VarChar, videoPath).query(`
        INSERT INTO UserProfile (
          FullName, Email, ContactNumber,
          Skills, AboutMe, Experiences,
          Achievements, Projects, Photo, Video
        )
        VALUES (
          @FullName, @Email, @ContactNumber,
          @Skills, @AboutMe, @Experiences,
          @Achievements, @Projects, @Photo, @Video
        )
      `);
        res.status(200).json({ message: "Data saved successfully" });
    }
    catch (err) {
        console.error("Error saving user data", err);
        res.status(500).json({ error: "Failed to save data" });
    }
});
exports.saveUserData = saveUserData;
