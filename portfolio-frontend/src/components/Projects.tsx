import { motion } from "framer-motion";
import { Project as ProjectType } from "../types";

interface Props {
  projects: ProjectType[];
}

export default function Projects({ projects }: Props) {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-purple-700 rounded-lg p-8 my-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((proj) => (
          <motion.div
            key={proj.id}
            whileHover={{ scale: 1.05 }}
            className="bg-purple-800 p-6 rounded-lg shadow-md transition-transform"
          >
            <h3 className="text-xl font-semibold mb-2">{proj.title}</h3>
            <p className="text-gray-200 mb-2">{proj.description}</p>
            {proj.url && (
              <a
                href={proj.url}
                target="_blank"
                rel="noreferrer"
                className="text-blue-400 underline"
              >
                Visit Project
              </a>
            )}
            <p className="text-sm text-gray-400 mt-1">{proj.techStack}</p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
