import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

interface Profile {
  FullName: string;
  Email: string;
  ContactNumber?: string;
  AboutMe?: string;
  Skills?: string[] | string;
  Experiences?: any[];
  Achievements?: string[] | string;
  Projects?: any[];
  Photo?: string;
  Video?: string;
}

const Portfolio: React.FC = () => {
  const { email } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!email) return;
    const decodedEmail = decodeURIComponent(email);

    fetch(`${API_URL}/api/profile?email=${encodeURIComponent(decodedEmail)}`)
      .then((res) => res.json())
      .then((data) => {
        setProfile(data.profile);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [email]);

  if (loading) return <SkeletonLoader />;

  if (!profile) {
    return (
      <motion.div
        className="text-center py-10 text-gray-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        Profile not found 😢
      </motion.div>
    );
  }

  const {
    FullName,
    Email,
    ContactNumber,
    AboutMe,
    Skills,
    Experiences,
    Achievements,
    Projects,
    Photo,
    Video,
  } = profile;

  return (
    <motion.div
      className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6 my-10"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <HeaderSection
        fullName={FullName}
        email={Email}
        contactNumber={ContactNumber}
        photo={Photo}
      />

      <AnimatedSection title="About Me">
        <p>{AboutMe}</p>
      </AnimatedSection>

      <AnimatedSection title="Skills">
        <div className="flex flex-wrap gap-2">
          {(Array.isArray(Skills) ? Skills : [Skills]).map((s, i) => (
            <motion.span
              key={i}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
              whileHover={{ scale: 1.1 }}
            >
              {s}
            </motion.span>
          ))}
        </div>
      </AnimatedSection>

      {Projects && Array.isArray(Projects) && Projects.length > 0 && (
        <AnimatedSection title="Projects">
          <div className="grid md:grid-cols-2 gap-4">
            {Projects.map((p, i) => (
              <motion.div
                key={i}
                className="border rounded-lg p-4 shadow-sm hover:shadow-md"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <h3 className="font-semibold">{p.name || p.title}</h3>
                <p className="text-sm text-gray-600">{p.description}</p>
                {p.link && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 text-sm mt-2 inline-block"
                  >
                    View →
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      )}

      {Experiences && Array.isArray(Experiences) && (
        <AnimatedSection title="Experience">
          {Experiences.map((exp, i) => (
            <motion.div
              key={i}
              className="mb-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="font-semibold">{exp.role}</p>
              <p className="text-sm text-gray-600">{exp.company}</p>
              <p className="text-sm text-gray-500">{exp.duration}</p>
              <p className="text-sm">{exp.description}</p>
            </motion.div>
          ))}
        </AnimatedSection>
      )}

      {Achievements && (
        <AnimatedSection title="Achievements">
          <ul className="list-disc ml-6">
            {(Array.isArray(Achievements) ? Achievements : [Achievements]).map(
              (a, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  {a}
                </motion.li>
              )
            )}
          </ul>
        </AnimatedSection>
      )}

      {Video && (
        <AnimatedSection title="Video">
          <motion.video
            controls
            src={Video}
            className="w-full rounded-lg shadow"
            whileHover={{ scale: 1.02 }}
          />
        </AnimatedSection>
      )}
    </motion.div>
  );
};

export default Portfolio;

//
// ------------------- COMPONENTS -------------------
//

interface HeaderProps {
  fullName: string;
  email: string;
  contactNumber?: string;
  photo?: string;
}

const HeaderSection: React.FC<HeaderProps> = ({
  fullName,
  email,
  contactNumber,
  photo,
}) => (
  <motion.div
    className="flex flex-col md:flex-row gap-6 items-center"
    initial={{ opacity: 0, y: -20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
  >
    {photo && (
      <motion.img
        src={photo}
        alt={fullName}
        className="w-40 h-40 rounded-full object-cover shadow-md border-4 border-blue-400"
        whileHover={{ scale: 1.05, rotate: 1 }}
      />
    )}
    <div>
      <h1 className="text-3xl font-bold text-blue-700">{fullName}</h1>
      <p className="text-gray-600">{email}</p>
      {contactNumber && <p className="text-gray-600">{contactNumber}</p>}
    </div>
  </motion.div>
);

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const AnimatedSection: React.FC<SectionProps> = ({ title, children }) => (
  <motion.section
    className="mt-8"
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
    viewport={{ once: true }}
  >
    <h2 className="text-2xl font-semibold text-blue-600 border-b mb-2">
      {title}
    </h2>
    {children}
  </motion.section>
);

//
// ------------------- SKELETON LOADER -------------------
//

const SkeletonLoader: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6 my-10 animate-pulse">
      <div className="flex items-center gap-6">
        <div className="w-40 h-40 bg-gray-200 rounded-full" />
        <div className="flex-1 space-y-3">
          <div className="h-6 bg-gray-200 w-1/2 rounded"></div>
          <div className="h-4 bg-gray-200 w-1/3 rounded"></div>
          <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
        </div>
      </div>

      <div className="mt-10 space-y-4">
        <div className="h-6 bg-gray-200 w-1/3 rounded"></div>
        <div className="h-4 bg-gray-200 w-full rounded"></div>
        <div className="h-4 bg-gray-200 w-5/6 rounded"></div>
        <div className="h-4 bg-gray-200 w-2/3 rounded"></div>
      </div>
    </div>
  );
};
