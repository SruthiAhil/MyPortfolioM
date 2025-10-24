import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPortfolioById } from "../api";
import { Portfolio as PortfolioType } from "../types";
import AboutMe from "../components/AboutMe";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Achievements from "../components/Achievements";
import Video from "../components/Video";

export default function Portfolio() {
  const { userId } = useParams<{ userId: string }>();
  const [portfolio, setPortfolio] = useState<PortfolioType | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    getPortfolioById(Number(userId))
      .then((data) => setPortfolio(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!portfolio)
    return <div className="text-center mt-20">Portfolio not found</div>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <AboutMe data={portfolio.userProfiles} />
      <Experience experiences={portfolio.experiences} />
      <Projects projects={portfolio.projects} />
      <Skills skills={portfolio.skills} />
      <Achievements achievements={portfolio.achievements} />
      {portfolio.video && <Video url={portfolio.video} />}
    </div>
  );
}
