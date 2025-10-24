import { motion } from "framer-motion";

interface Props {
  url: string;
}

export default function Video({ url }: Props) {
  return (
    <motion.section
      id="video"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="bg-purple-700 rounded-lg p-8 my-8 shadow-lg"
    >
      <h2 className="text-2xl font-bold mb-6">Video</h2>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src={url}
          title="Portfolio Video"
          frameBorder="0"
          allowFullScreen
          className="w-full h-full rounded-lg"
        />
      </div>
    </motion.section>
  );
}
