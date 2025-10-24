import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const sections = [
    "about",
    "experience",
    "projects",
    "skills",
    "achievements",
    "video",
  ];

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-purple-900 shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <div
          className="text-white font-bold text-xl cursor-pointer"
          onClick={() => scrollToSection("about")}
        >
          MyPortfolio
        </div>
        <ul className="hidden md:flex space-x-6 text-white">
          {sections.map((sec) => (
            <li
              key={sec}
              className="cursor-pointer hover:text-purple-300 transition"
              onClick={() => scrollToSection(sec)}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </li>
          ))}
        </ul>
        <div className="md:hidden">
          <button onClick={() => setOpen(!open)}>{open ? "✖" : "☰"}</button>
        </div>
      </div>
      {open && (
        <ul className="md:hidden bg-purple-800 text-white space-y-2 px-4 py-2">
          {sections.map((sec) => (
            <li
              key={sec}
              className="cursor-pointer hover:text-purple-300 transition"
              onClick={() => scrollToSection(sec)}
            >
              {sec.charAt(0).toUpperCase() + sec.slice(1)}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
