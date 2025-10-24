import { motion } from "framer-motion";
import { Achievement as AchievementType } from "../types";

interface Props {
  achievements: AchievementType[];
}

export default function Achievements({ achievements }: Props) {
  return (
    <motion.section
      id="achievements"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-purple-700 rounded-lg p-8 my-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6">Achievements</h2>
      <ul className="list-disc pl-5 space-y-2">
        {achievements.map((ach) => (
          <motion.li
            key={ach.id}
            whileHover={{ scale: 1.02 }}
            className="transition-transform"
          >
            <strong>{ach.title}</strong> - {ach.description} (
            {new Date(ach.date).toLocaleDateString()})
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
}
