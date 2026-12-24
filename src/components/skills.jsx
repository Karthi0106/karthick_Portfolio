
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Wrench,
  Braces,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code2,
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "Tailwind CSS",
      "Material UI",
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Java",
      "Spring Boot (Basic)",
    ],
  },
  {
    title: "Database Management",
    icon: Database,
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "NeonDB",
    ],
  },
  {
    title: "Programming Languages",
    icon: Braces,
    skills: [
      "JavaScript",
      "Java",
      "Python",
      "SQL",
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Postman",
      "Vite",
      "Power BI",
      "Excel",
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="py-24 px-6 bg-[#070B18]"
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
            My Technical Expertise
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Technical <span className="text-purple-400">Skills</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Technologies and tools I use to develop applications,
            solve problems and build meaningful digital products.
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                }}
                whileHover={{ y: -7 }}
                className="p-7 rounded-2xl bg-white/[0.04]
                border border-white/10
                hover:border-purple-500/50
                hover:shadow-lg hover:shadow-purple-500/10
                transition-all duration-300"
              >

                {/* Category Heading */}
                <div className="flex items-center gap-4 mb-7">
                  <div className="w-12 h-12 rounded-xl
                  bg-purple-500/10 flex items-center justify-center">
                    <Icon
                      size={25}
                      className="text-purple-400"
                    />
                  </div>

                  <h3 className="text-white font-bold text-lg">
                    {category.title}
                  </h3>
                </div>

                {/* Individual Skills */}
                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-lg
                      bg-[#151B30]
                      border border-white/10
                      text-gray-300 text-sm
                      hover:text-purple-300
                      hover:border-purple-500/50
                      transition duration-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </motion.div>
            );
          })}

        </div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400">
            Always learning, experimenting and growing as a developer.
          </p>
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;
