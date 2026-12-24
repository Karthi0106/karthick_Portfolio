
import { motion } from "framer-motion";
import {
  GraduationCap,
  Code2,
  Rocket,
  Lightbulb,
  Download,
  MapPin,
} from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Full Stack Development",
    description: "Building responsive web applications and REST APIs.",
  },
  {
    icon: Rocket,
    title: "Problem Solving",
    description: "Developing practical solutions to real-world problems.",
  },
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description: "Exploring modern technologies and improving my skills.",
  },
];

const education = [
  {
    degree: "M.Sc Computer Science",
    college: "The Madura College, Madurai",
    year: "2022 – 2024",
  },
  {
    degree: "B.Sc Computer Science",
    college: "The Madura College, Madurai",
    year: "2019 – 2022",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="relative py-24 px-6 bg-[#0B1020] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 uppercase tracking-[4px] text-sm">
            Get To Know Me
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            About <span className="text-purple-400">Me</span>
          </h2>

          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-5 rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-purple-400 font-semibold text-lg">
              Hello! I'm Karthick Sanjeevi
            </span>

            <h3 className="text-3xl md:text-4xl font-bold text-white mt-4 leading-tight">
              Passionate Developer
              <span className="text-purple-400"> Building Digital Solutions.</span>
            </h3>

            <p className="text-gray-400 leading-8 mt-6">
              I am a Computer Science postgraduate and aspiring
              Full Stack Developer passionate about creating modern,
              responsive and user-friendly web applications.
              I work with the MERN stack, developing frontend
              interfaces, REST APIs, authentication systems and
              database-driven applications.
            </p>

            <p className="text-gray-400 leading-8 mt-4">
              I also have working knowledge of Java, MySQL and
              Python. I enjoy solving problems, exploring new
              technologies and continuously improving my
              development skills through practical projects.
            </p>

            <div className="flex items-center gap-2 text-gray-300 mt-6">
              <MapPin size={19} className="text-purple-400" />
              Madurai, Tamil Nadu, India
            </div>

            <a
              href="/Resume.pdf"
              download
              className="inline-flex items-center gap-3 mt-8 px-7 py-3
              rounded-xl bg-gradient-to-r from-purple-600 to-blue-600
              text-white font-semibold hover:scale-105 transition"
            >
              <Download size={19} />
              Download Resume
            </a>
          </motion.div>

          {/* Right Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-5"
          >
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  whileHover={{ x: 8 }}
                  className="flex gap-5 p-6 rounded-2xl
                  bg-white/[0.04] border border-white/10
                  hover:border-purple-500/50 transition"
                >
                  <div className="w-14 h-14 shrink-0 rounded-xl
                  bg-purple-500/10 flex items-center justify-center">
                    <Icon size={27} className="text-purple-400" />
                  </div>

                  <div>
                    <h4 className="text-white font-bold text-lg">
                      {item.title}
                    </h4>

                    <p className="text-gray-400 text-sm mt-2 leading-6">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Education */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <p className="text-purple-400 uppercase tracking-[3px] text-sm">
              Academic Background
            </p>

            <h3 className="text-3xl font-bold text-white mt-3">
              My <span className="text-purple-400">Education</span>
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {education.map((item, index) => (
              <motion.div
                key={item.degree}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="p-7 rounded-2xl bg-white/[0.04]
                border border-white/10 hover:border-purple-500/50
                transition"
              >
                <GraduationCap
                  size={32}
                  className="text-purple-400 mb-5"
                />

                <h4 className="text-xl font-bold text-white">
                  {item.degree}
                </h4>

                <p className="text-gray-400 mt-3">
                  {item.college}
                </p>

                <p className="text-purple-400 text-sm mt-4">
                  {item.year}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
