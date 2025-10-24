import React, { useState, useEffect, useRef } from "react";
import { LogOut, Moon, Sun, Plus, X } from "lucide-react";
import useDarkMode from "./useDarkMode";
import { useNavigate } from "react-router-dom";

interface Skill {
  name: string;
  proficiency?: number;
}

interface Project {
  title: string;
  description: string;
  url?: string;
  techStack?: string;
  startedAt?: string;
  endedAt?: string;
}

interface Experience {
  title: string;
  company: string;
  description?: string;
  from: string;
  to?: string;
  isCurrent?: boolean;
}

interface Achievement {
  title: string;
  description?: string;
  date?: string;
}

interface UserProfile {
  fullName: string;
  email: string;
  bio: string;
  domain: string;
  location: string;
  headline: string;
}

export default function Dashboard() {
  const [userProfile, setUserProfile] = useState<UserProfile>({
    fullName: "",
    email: "",
    bio: "",
    domain: "",
    location: "",
    headline: "",
  });

  const [skills, setSkills] = useState<Skill[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);

  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [video, setVideo] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  const [darkMode, setDarkMode] = useDarkMode();
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);

  const navigate = useNavigate();

  // Load user info from localStorage
  useEffect(() => {
    setUserProfile((prev) => ({
      ...prev,
      fullName: localStorage.getItem("user") || "",
      email: localStorage.getItem("userEmail") || "",
    }));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userId");
    navigate("/login");
  };

  /** -------------------- PHOTO & VIDEO -------------------- */
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setPhoto(file);
      setPhotoPreview(URL.createObjectURL(file));
    }
  };

  const handleRemovePhoto = () => {
    setPhoto(null);
    setPhotoPreview(null);
    if (photoInputRef.current) photoInputRef.current.value = "";
  };

  const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      const file = e.target.files[0];
      setVideo(file);
      setVideoPreview(URL.createObjectURL(file));
    }
  };

  const handleRemoveVideo = () => {
    setVideo(null);
    setVideoPreview(null);
    if (videoInputRef.current) videoInputRef.current.value = "";
  };

  /** -------------------- SKILLS -------------------- */
  const [skillName, setSkillName] = useState("");
  const [skillProficiency, setSkillProficiency] = useState<number | undefined>(
    undefined
  );

  const handleAddSkill = () => {
    if (skillName.trim()) {
      setSkills([
        ...skills,
        { name: skillName.trim(), proficiency: skillProficiency },
      ]);
      setSkillName("");
      setSkillProficiency(undefined);
    }
  };

  const handleRemoveSkill = (index: number) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  /** -------------------- EXPERIENCE -------------------- */
  const handleExperienceChange = (
    index: number,
    field: keyof Experience,
    value: any
  ) => {
    const updated = [...experiences];
    updated[index] = { ...updated[index], [field]: value };
    setExperiences(updated);
  };

  const handleAddExperience = () => {
    setExperiences([
      ...experiences,
      { title: "", company: "", from: "", isCurrent: false },
    ]);
  };

  const handleRemoveExperience = (index: number) => {
    setExperiences(experiences.filter((_, i) => i !== index));
  };

  /** -------------------- PROJECTS -------------------- */
  const handleProjectChange = (
    index: number,
    field: keyof Project,
    value: any
  ) => {
    const updated = [...projects];
    updated[index] = { ...updated[index], [field]: value };
    setProjects(updated);
  };

  const handleAddProject = () => {
    setProjects([
      ...projects,
      { title: "", description: "", url: "", techStack: "" },
    ]);
  };

  const handleRemoveProject = (index: number) => {
    setProjects(projects.filter((_, i) => i !== index));
  };

  /** -------------------- ACHIEVEMENTS -------------------- */
  const handleAchievementChange = (
    index: number,
    field: keyof Achievement,
    value: any
  ) => {
    const updated = [...achievements];
    updated[index] = { ...updated[index], [field]: value };
    setAchievements(updated);
  };

  const handleAddAchievement = () => {
    setAchievements([
      ...achievements,
      { title: "", description: "", date: "" },
    ]);
  };

  const handleRemoveAchievement = (index: number) => {
    setAchievements(achievements.filter((_, i) => i !== index));
  };

  /** -------------------- SUBMIT -------------------- */
  const handleSubmit = async () => {
    const formData = new FormData();

    formData.append("userProfile", JSON.stringify(userProfile));
    formData.append("skills", JSON.stringify(skills));
    formData.append("experiences", JSON.stringify(experiences));
    formData.append("projects", JSON.stringify(projects));
    formData.append("achievements", JSON.stringify(achievements));

    if (photo) formData.append("photo", photo);
    if (video) formData.append("video", video);

    try {
      const response = await fetch("http://localhost:5000/api/user/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok)
        throw new Error(`Upload failed with status ${response.status}`);
      alert("Form submitted successfully!");
    } catch (e) {
      console.error("Error submitting form:", e);
      alert("Something went wrong. Please try again.");
    }
  };

  /** -------------------- RENDER -------------------- */
  return (
    <div
      className="min-h-screen flex justify-center items-center bg-cover bg-center dark:bg-gray-900 dark:text-[#f8f1de] px-4"
      style={{ backgroundImage: "url('/background_up.jpg')" }}
    >
      <div className="w-full max-w-5xl p-8 rounded-2xl shadow-lg bg-white/70 dark:bg-gray-900/90 backdrop-blur-md border border-[#001F3B]">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-extrabold text-[#002D5B] dark:text-[#f8f1de]">
            My Portfolio Dashboard
          </h1>
          <div className="flex flex-col sm:flex-row p-2 items-center gap-3 w-full justify-end">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full border border-[#001F3B] bg-[#001F3B] hover:bg-[#002D5B] transition shadow-sm text-[#001F3B] dark:bg-gray-900/90"
            >
              {darkMode ? (
                <Moon className="w-5 h-5 text-[#f8f1de]" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-400" />
              )}
            </button>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#002D5B] text-white font-medium text-lg shadow-md border border-[#001F3B] dark:text-[#f8f1de] dark:bg-gray-900/90 hover:bg-[#001F3B] hover:text-white transition"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* User Info */}
        <div className="mb-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Full Name"
            value={userProfile.fullName}
            onChange={(e) =>
              setUserProfile({ ...userProfile, fullName: e.target.value })
            }
            className="w-full border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
          <input
            type="email"
            placeholder="Email"
            value={userProfile.email}
            onChange={(e) =>
              setUserProfile({ ...userProfile, email: e.target.value })
            }
            className="w-full border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
          <input
            type="text"
            placeholder="Domain"
            value={userProfile.domain}
            onChange={(e) =>
              setUserProfile({ ...userProfile, domain: e.target.value })
            }
            className="w-full border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
          <input
            type="text"
            placeholder="Location"
            value={userProfile.location}
            onChange={(e) =>
              setUserProfile({ ...userProfile, location: e.target.value })
            }
            className="w-full border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
          <input
            type="text"
            placeholder="Headline"
            value={userProfile.headline}
            onChange={(e) =>
              setUserProfile({ ...userProfile, headline: e.target.value })
            }
            className="w-full col-span-1 sm:col-span-2 border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
          <textarea
            placeholder="Bio"
            rows={3}
            value={userProfile.bio}
            onChange={(e) =>
              setUserProfile({ ...userProfile, bio: e.target.value })
            }
            className="w-full col-span-1 sm:col-span-2 border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
          />
        </div>

        {/* Sections: Skills, Experience, Projects, Achievements */}
        {/* SKILLS */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Skills</h3>
          <div className="grid grid-cols-12 gap-2 mb-2">
            <input
              type="text"
              placeholder="Skill name"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
              className="col-span-7 border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
            />
            <input
              type="number"
              placeholder="Proficiency %"
              value={skillProficiency ?? ""}
              onChange={(e) => setSkillProficiency(Number(e.target.value))}
              className="col-span-3 border border-[#001F3B] rounded-lg px-3 py-2 bg-white/80 dark:bg-gray-600/80 text-[#001F3B]"
            />
            <button
              onClick={handleAddSkill}
              className="col-span-2 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#002D5B] text-white font-medium shadow-md border border-[#001F3B] hover:bg-[#001F3B] transition"
            >
              <Plus size={16} /> Add
            </button>
          </div>
          <ul className="space-y-1">
            {skills.map((skill, i) => (
              <li
                key={i}
                className="flex justify-between items-center bg-white/80 dark:bg-gray-700/70 px-3 py-1 rounded-lg border border-[#001F3B]"
              >
                <span>
                  {skill.name}{" "}
                  {skill.proficiency ? `(${skill.proficiency}%)` : ""}
                </span>
                <button
                  onClick={() => handleRemoveSkill(i)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X size={14} />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* EXPERIENCE */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Experience</h3>
          {experiences.map((exp, i) => (
            <div
              key={i}
              className="mb-2 border border-[#001F3B] rounded-lg p-3 bg-white/80 dark:bg-gray-600/80"
            >
              <div className="flex justify-between items-center mb-1">
                <strong>Experience {i + 1}</strong>
                <button
                  onClick={() => handleRemoveExperience(i)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X size={14} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Title"
                value={exp.title}
                onChange={(e) =>
                  handleExperienceChange(i, "title", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <input
                type="text"
                placeholder="Company"
                value={exp.company}
                onChange={(e) =>
                  handleExperienceChange(i, "company", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <textarea
                placeholder="Description"
                value={exp.description}
                onChange={(e) =>
                  handleExperienceChange(i, "description", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <div className="flex gap-2">
                <input
                  type="date"
                  value={exp.from}
                  onChange={(e) =>
                    handleExperienceChange(i, "from", e.target.value)
                  }
                  className="border border-[#001F3B] rounded px-2 py-1"
                />
                <input
                  type="date"
                  value={exp.to || ""}
                  onChange={(e) =>
                    handleExperienceChange(i, "to", e.target.value)
                  }
                  className="border border-[#001F3B] rounded px-2 py-1"
                />
                <label className="flex items-center gap-1">
                  <input
                    type="checkbox"
                    checked={exp.isCurrent || false}
                    onChange={(e) =>
                      handleExperienceChange(i, "isCurrent", e.target.checked)
                    }
                  />
                  Current
                </label>
              </div>
            </div>
          ))}
          <button
            onClick={handleAddExperience}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#002D5B] text-white font-medium hover:bg-[#001F3B] transition"
          >
            <Plus size={16} /> Add Experience
          </button>
        </div>

        {/* PROJECTS */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Projects</h3>
          {projects.map((proj, i) => (
            <div
              key={i}
              className="mb-2 border border-[#001F3B] rounded-lg p-3 bg-white/80 dark:bg-gray-600/80"
            >
              <div className="flex justify-between items-center mb-1">
                <strong>Project {i + 1}</strong>
                <button
                  onClick={() => handleRemoveProject(i)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X size={14} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Title"
                value={proj.title}
                onChange={(e) =>
                  handleProjectChange(i, "title", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <input
                type="text"
                placeholder="URL"
                value={proj.url}
                onChange={(e) => handleProjectChange(i, "url", e.target.value)}
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <input
                type="text"
                placeholder="Tech Stack"
                value={proj.techStack}
                onChange={(e) =>
                  handleProjectChange(i, "techStack", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <textarea
                placeholder="Description"
                value={proj.description}
                onChange={(e) =>
                  handleProjectChange(i, "description", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <div className="flex gap-2 flex-wrap">
                <input
                  type="date"
                  value={proj.startedAt || ""}
                  onChange={(e) =>
                    handleProjectChange(i, "startedAt", e.target.value)
                  }
                  className="border border-[#001F3B] rounded px-2 py-1"
                />
                <input
                  type="date"
                  value={proj.endedAt || ""}
                  onChange={(e) =>
                    handleProjectChange(i, "endedAt", e.target.value)
                  }
                  className="border border-[#001F3B] rounded px-2 py-1"
                />
              </div>
            </div>
          ))}
          <button
            onClick={handleAddProject}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#002D5B] text-white font-medium hover:bg-[#001F3B] transition"
          >
            <Plus size={16} /> Add Project
          </button>
        </div>

        {/* ACHIEVEMENTS */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Achievements</h3>
          {achievements.map((ach, i) => (
            <div
              key={i}
              className="mb-2 border border-[#001F3B] rounded-lg p-3 bg-white/80 dark:bg-gray-600/80"
            >
              <div className="flex justify-between items-center mb-1">
                <strong>Achievement {i + 1}</strong>
                <button
                  onClick={() => handleRemoveAchievement(i)}
                  className="text-red-600 hover:text-red-800"
                >
                  <X size={14} />
                </button>
              </div>
              <input
                type="text"
                placeholder="Title"
                value={ach.title}
                onChange={(e) =>
                  handleAchievementChange(i, "title", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <textarea
                placeholder="Description"
                value={ach.description}
                onChange={(e) =>
                  handleAchievementChange(i, "description", e.target.value)
                }
                className="w-full mb-1 border border-[#001F3B] rounded px-2 py-1"
              />
              <input
                type="date"
                value={ach.date || ""}
                onChange={(e) =>
                  handleAchievementChange(i, "date", e.target.value)
                }
                className="border border-[#001F3B] rounded px-2 py-1"
              />
            </div>
          ))}
          <button
            onClick={handleAddAchievement}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#002D5B] text-white font-medium hover:bg-[#001F3B] transition"
          >
            <Plus size={16} /> Add Achievement
          </button>
        </div>

        {/* PHOTO UPLOAD */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Photo (optional)</h3>
          <div className="flex items-center gap-4">
            <label className="px-4 py-2 rounded-lg cursor-pointer bg-[#002D5B] text-white font-medium shadow-md border border-[#001F3B] dark:text-[#f8f1de] dark:bg-gray-900/90 hover:bg-[#001F3B] hover:text-white transition">
              Select Photo
              <input
                type="file"
                ref={photoInputRef}
                accept="image/*"
                onChange={handlePhotoUpload}
                className="hidden"
              />
            </label>
            {photoPreview && (
              <div className="relative">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-28 h-28 object-cover rounded-lg shadow"
                />
                <button
                  onClick={handleRemovePhoto}
                  className="absolute -top-2 -right-2 bg-[#001F3F] text-white rounded-full p-1 shadow hover:bg-[#001F3B]"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* VIDEO UPLOAD */}
        <div className="mb-6">
          <h3 className="font-medium mb-2">Video (optional)</h3>
          <div className="flex items-center gap-4">
            <label className="px-4 py-2 rounded-lg cursor-pointer bg-[#002D5B] text-white font-medium shadow-md border border-[#001F3B] dark:text-[#f8f1de] dark:bg-gray-900/90 hover:bg-[#001F3B] hover:text-white transition">
              Select Video
              <input
                type="file"
                ref={videoInputRef}
                accept="video/*"
                onChange={handleVideoUpload}
                className="hidden"
              />
            </label>
            {videoPreview && (
              <div className="relative">
                <video
                  width="200"
                  height="120"
                  controls
                  className="rounded-lg shadow"
                >
                  <source src={videoPreview} type={video?.type} />
                  Your browser does not support the video tag.
                </video>
                <button
                  onClick={handleRemoveVideo}
                  className="absolute -top-2 -right-2 bg-[#001F3F] text-white rounded-full p-1 shadow hover:bg-[#001F3B]"
                >
                  <X size={16} />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          onClick={handleSubmit}
          className="w-full mt-4 px-6 py-3 rounded-lg bg-[#002D5B] text-white font-medium text-lg shadow-md border border-[#001F3B] dark:text-[#f8f1de] dark:bg-gray-900 hover:bg-[#001F3B] hover:text-white transition"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
