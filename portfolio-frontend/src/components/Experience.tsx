import { motion } from "framer-motion";
import { Experience as ExperienceType } from "../types";

interface Props {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: Props) {
  return (
    <motion.section
      id="experience"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-purple-700 rounded-lg p-8 my-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6">Experience</h2>
      {experiences.map((exp) => (
        <motion.div
          key={exp.id}
          whileHover={{ scale: 1.03 }}
          className="mb-6 p-4 bg-purple-800 rounded-lg shadow-md transition-transform"
        >
          <h3 className="text-xl font-semibold">
            {exp.title} @ {exp.company}
          </h3>
          <p className="text-gray-200">{exp.description}</p>
          <p className="text-sm text-gray-400">
            {new Date(exp.from).toLocaleDateString()} -{" "}
            {exp.to ? new Date(exp.to).toLocaleDateString() : "Present"}
          </p>
        </motion.div>
      ))}
    </motion.section>
  );
}
