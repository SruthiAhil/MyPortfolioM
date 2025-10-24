import { poolPromise, sql } from "../db/sqlConnections.js";
import { Request, Response } from "express";

interface PortfolioForm {
  userProfile: string;
  skills: string;
  aboutMe: string;
  experiences: string;
  achievements: string;
  projects: string;
}

interface MulterRequest extends Request {
  body: PortfolioForm;
  files?:
    | Express.Multer.File[]
    | { [fieldname: string]: Express.Multer.File[] };
}

export const saveUserData = async (
  req: MulterRequest,
  res: Response
): Promise<void> => {
  try {
    const { userProfile, skills, projects, experiences, achievements } =
      req.body;

    let photoPath: string | null = null;
    let videoPath: string | null = null;

    if (req.files && !Array.isArray(req.files)) {
      photoPath = req.files["photo"]?.[0]?.filename || null;
      videoPath = req.files["video"]?.[0]?.filename || null;
    }

    const parsedProfile = JSON.parse(userProfile);
    const parsedSkills = JSON.parse(skills || "[]");
    const parsedProjects = JSON.parse(projects || "[]");
    const parsedExperiences = JSON.parse(experiences || "[]");
    const parsedAchievements = JSON.parse(achievements || "[]");

    const pool = await poolPromise;

    // Check if user exists
    const result = await pool
      .request()
      .input("email", sql.VarChar(256), parsedProfile.email)
      .query("SELECT Id, Photo, Video FROM UserProfiles WHERE Email = @email");

    let userId: number;

    if (result.recordset.length > 0) {
      userId = result.recordset[0].Id;

      // Update UserProfile
      await pool
        .request()
        .input("fullName", sql.VarChar(200), parsedProfile.fullName)
        .input("bio", sql.Text, parsedProfile.bio)
        .input("domain", sql.VarChar(100), parsedProfile.domain)
        .input("location", sql.VarChar(100), parsedProfile.location)
        .input("headline", sql.VarChar(255), parsedProfile.headline)
        .input(
          "photo",
          sql.VarChar(255),
          photoPath || result.recordset[0].Photo
        )
        .input(
          "video",
          sql.VarChar(255),
          videoPath || result.recordset[0].Video
        )
        .input("id", sql.Int, userId)
        .query(
          `UPDATE UserProfiles 
           SET FullName=@fullName, Bio=@bio, Domain=@domain, Location=@location, Headline=@headline, Photo=@photo, Video=@video 
           WHERE Id=@id`
        );

      // Delete old related records
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .query("DELETE FROM Skills WHERE UserProfileId=@userId");
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .query("DELETE FROM Projects WHERE UserProfileId=@userId");
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .query("DELETE FROM Experiences WHERE UserProfileId=@userId");
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .query("DELETE FROM Achievements WHERE UserProfileId=@userId");
    } else {
      // Insert new UserProfile
      const insertResult = await pool
        .request()
        .input("email", sql.VarChar(256), parsedProfile.email)
        .input("fullName", sql.VarChar(200), parsedProfile.fullName)
        .input("bio", sql.Text, parsedProfile.bio)
        .input("domain", sql.VarChar(100), parsedProfile.domain)
        .input("location", sql.VarChar(100), parsedProfile.location)
        .input("headline", sql.VarChar(255), parsedProfile.headline)
        .input("photo", sql.VarChar(255), photoPath)
        .input("video", sql.VarChar(255), videoPath)
        .query(
          `INSERT INTO UserProfiles (Email, FullName, Bio, Domain, Location, Headline, Photo, Video)
           OUTPUT INSERTED.Id
           VALUES (@email, @fullName, @bio, @domain, @location, @headline, @photo, @video)`
        );

      userId = insertResult.recordset[0].Id;
    }

    // Insert Skills
    for (const s of parsedSkills) {
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .input("name", sql.VarChar(100), s.name)
        .input("proficiency", sql.Int, s.proficiency || null)
        .query(
          "INSERT INTO Skills (UserProfileId, Name, Proficiency) VALUES (@userId, @name, @proficiency)"
        );
    }

    // Insert Projects
    for (const p of parsedProjects) {
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .input("title", sql.VarChar(200), p.title)
        .input("description", sql.Text, p.description || null)
        .input("url", sql.VarChar(255), p.url || null)
        .input("techStack", sql.VarChar(255), p.techStack || null)
        .input("startedAt", sql.Date, p.startedAt || null)
        .input("endedAt", sql.Date, p.endedAt || null)
        .query(
          "INSERT INTO Projects (UserProfileId, Title, Description, Url, TechStack, StartedAt, EndedAt) VALUES (@userId, @title, @description, @url, @techStack, @startedAt, @endedAt)"
        );
    }

    // Insert Experiences
    for (const e of parsedExperiences) {
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .input("title", sql.VarChar(200), e.title)
        .input("company", sql.VarChar(200), e.company)
        .input("description", sql.Text, e.description || null)
        .input("fromDate", sql.Date, e.from)
        .input("toDate", sql.Date, e.to || null)
        .input("isCurrent", sql.Bit, e.isCurrent ? 1 : 0)
        .query(
          "INSERT INTO Experiences (UserProfileId, Title, Company, Description, [From], [To], IsCurrent) VALUES (@userId, @title, @company, @description, @fromDate, @toDate, @isCurrent)"
        );
    }

    // Insert Achievements
    for (const a of parsedAchievements) {
      await pool
        .request()
        .input("userId", sql.Int, userId)
        .input("title", sql.VarChar(200), a.title)
        .input("description", sql.Text, a.description || null)
        .input("date", sql.Date, a.date || null)
        .query(
          "INSERT INTO Achievements (UserProfileId, Title, Description, [Date]) VALUES (@userId, @title, @description, @date)"
        );
    }

    res.json({ success: true, message: "Profile saved successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
