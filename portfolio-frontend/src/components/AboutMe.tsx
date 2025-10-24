import { motion } from "framer-motion";
import { UserProfiles as UserProfilesType } from "../types";

interface Props {
  data: UserProfilesType[];
}

export default function AboutMe({ data }: Props) {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-purple-800 rounded-lg p-8 my-8 shadow-lg flex flex-col items-center text-center"
    >
      <img
        src={
          `http://localhost:5000/photos/${data[0].photo}` ||
          "/default-profile.png"
        }
        alt={data[0].fullName}
        className="w-32 h-32 rounded-full border-4 border-white mb-4 object-cover"
      />
      <h1 className="text-3xl font-bold mb-2">{data[0].fullName}</h1>
      <h2 className="text-xl font-semibold mb-4">{data[0].headline}</h2>
      <p className="max-w-xl text-gray-200">{data[0].bio}</p>
    </motion.section>
  );
}
