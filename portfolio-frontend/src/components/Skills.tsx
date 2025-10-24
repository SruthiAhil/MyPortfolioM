import { motion } from "framer-motion";
import { Skill as SkillType } from "../types";

interface Props {
  skills: SkillType[];
}

export default function Skills({ skills }: Props) {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-purple-700 rounded-lg p-8 my-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6">Skills</h2>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <motion.span
            key={skill.id}
            whileHover={{ scale: 1.1 }}
            className="bg-purple-800 px-4 py-2 rounded-full text-sm font-medium shadow"
          >
            {skill.name} ({skill.proficiency}%)
          </motion.span>
        ))}
      </div>
    </motion.section>
  );
}
