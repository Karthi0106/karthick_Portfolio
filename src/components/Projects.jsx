
import { motion } from "framer-motion";
import {
  Github,
  ExternalLink,
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

const projects = [
  {
    title: "Tiny_Link",
    subtitle: "URL Shortener Application",
    description:
      "A URL shortening application that converts long URLs into short links. Built with link management, database integration and a responsive user interface.",
    category: "Full Stack Development",
    tech: ["React.js", "Node.js", "PostgreSQL", "NeonDB", "Tailwind CSS"],
    github: "https://github.com/Karthi0106/Tiny_Link",
    live: "https://tiny-link-fjm1.onrender.com",
    status: "Live",
    number: "01",
    gradient: "from-purple-600/20 to-blue-600/20",
  },
  {
    title: "Bookmark Manager",
    subtitle: "Private Bookmark Management",
    description:
      "A bookmark management application featuring Google authentication, private bookmarks, Supabase database integration and real-time data handling.",
    category: "Full Stack Development",
    tech: ["Next.js", "Supabase", "Google Auth", "Tailwind CSS"],
    github: "https://github.com/Karthi0106/Bookmark_Manager",
    live: "https://bookmark-manager-bay-three.vercel.app/",
    status: "Completed",
    number: "02",
    gradient: "from-blue-600/20 to-cyan-600/20",
  },
  {
    title: "Weather Application",
    subtitle: "Weather Forecast Platform",
    description:
      "A responsive weather application that retrieves weather information through an API and presents it in a user-friendly interface.",
    category: "Frontend Development",
    tech: ["React.js", "JavaScript", "Weather API", "CSS"],
    github: null,
    live: null,
    status: "Completed",
    number: "03",
    gradient: "from-orange-500/20 to-purple-600/20",
  },
  {
    title: "Employee Management System",
    subtitle: "Java Full Stack Application",
    description:
      "A full stack employee management application planned with employee registration, CRUD operations, employee search and database integration.",
    category: "Java Full Stack",
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "Tailwind CSS"],
    github: null,
    live: null,
    status: "In Progress",
    number: "04",
    gradient: "from-green-600/20 to-blue-600/20",
  },
  {
    title: "E-Commerce Sales Analytics",
    subtitle: "Sales & Customer Intelligence",
    description:
      "An analytics project exploring e-commerce sales and customer behaviour through data analysis and visualizations.",
    category: "Data Analytics",
    tech: ["Python", "Pandas", "Power BI", "Excel"],
    github: null,
    live: null,
    status: "Completed",
    number: "05",
    gradient: "from-pink-600/20 to-purple-600/20",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="py-24 px-6 bg-[#0B1020]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 uppercase tracking-[4px] text-sm">
            My Recent Work
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Featured <span className="text-purple-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            A selection of applications and projects demonstrating
            my development skills, technical knowledge and creativity.
          </p>

          <div className="w-20 h-1 bg-gradient-to-r from-purple-500 to-blue-500 mx-auto mt-5 rounded-full" />
        </motion.div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

          {projects.map((project, index) => (
            <motion.article
              key={project.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative flex flex-col rounded-2xl overflow-hidden
              bg-white/[0.04] border border-white/10
              hover:border-purple-500/50 transition-all duration-300"
            >

              {/* Project Visual */}
              <div
                className={`relative h-44 bg-gradient-to-br ${project.gradient}
                flex items-center justify-center overflow-hidden`}
              >
                <div className="absolute inset-0 bg-[#070B18]/20" />

                <div className="relative flex flex-col items-center gap-3">
                  <div className="p-5 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md group-hover:scale-110 transition duration-500">
                    <Layers3 size={42} className="text-purple-300" />
                  </div>

                  <span className="text-white/70 text-sm font-medium tracking-widest">
                    PROJECT {project.number}
                  </span>
                </div>

                <span className="absolute top-4 right-4 text-xs px-3 py-1 rounded-full bg-black/40 text-purple-200 border border-white/10">
                  {project.status}
                </span>

              </div>

              {/* Project Content */}
              <div className="p-6 flex flex-col flex-1">

                <p className="text-purple-400 text-xs uppercase tracking-wider mb-2">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-400 mt-1">
                  {project.subtitle}
                </p>

                <p className="text-gray-400 text-sm leading-7 mt-4 flex-1">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((technology) => (
                    <span
                      key={technology}
                      className="text-xs px-3 py-2 rounded-lg bg-[#11182B]
                      border border-white/10 text-gray-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex items-center gap-5 mt-7 pt-5 border-t border-white/10">

                  {project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-300 hover:text-purple-400 text-sm transition"
                    >
                      <Github size={18} />
                      GitHub
                    </a>
                  ) : (
                    <span className="text-gray-600 text-sm">
                      GitHub link pending
                    </span>
                  )}

                  {project.live ? (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-purple-400 hover:text-blue-400 text-sm transition"
                    >
                      Live Demo
                      <ArrowUpRight size={17} />
                    </a>
                  ) : (
                    <span className="text-gray-600 text-sm">
                      Demo pending
                    </span>
                  )}

                </div>
              </div>
            </motion.article>
          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400">
            Interested in my work? Let's build something meaningful together.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-5 px-7 py-3
            rounded-xl bg-gradient-to-r from-purple-600 to-blue-600
            text-white font-semibold hover:scale-105 transition"
          >
            Let's Collaborate
            <ExternalLink size={17} />
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default Projects;
