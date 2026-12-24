import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowRight,
  Code2,
  Sparkles,
} from "lucide-react";

const Hero = () => {
    const roles = [
  "Full Stack Developer",
  "MERN Stack Developer",
  "Software Developer",
  "Java Developer",
];

const [roleIndex, setRoleIndex] = useState(0);
const [displayText, setDisplayText] = useState("");
const [deleting, setDeleting] = useState(false);

useEffect(() => {
  const currentRole = roles[roleIndex];

  const timeout = setTimeout(() => {
    if (!deleting) {
      setDisplayText(currentRole.substring(0, displayText.length + 1));

      if (displayText.length === currentRole.length) {
        setTimeout(() => setDeleting(true), 1200);
      }
    } else {
      setDisplayText(currentRole.substring(0, displayText.length - 1));

      if (displayText.length === 0) {
        setDeleting(false);
        setRoleIndex((prev) => (prev + 1) % roles.length);
      }
    }
  }, deleting ? 45 : 90);

  return () => clearTimeout(timeout);
}, [displayText, deleting, roleIndex]);
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#070B18] flex items-center pt-24"
    >
      {/* Background effects */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-blue-500/20 rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-center">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-7">
            <Sparkles size={16} />
            Available for opportunities
          </div>

          <p className="text-gray-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
            Karthick
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              Sanjeevi
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl text-gray-300 mt-6 min-h-[36px]">
  <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent font-semibold">
    {displayText}
  </span>
  <span className="text-purple-400 animate-pulse">|</span>
</h2>

          <p className="text-gray-400 leading-relaxed mt-5 max-w-xl">
            I build modern, responsive and user-friendly web applications
            using the MERN stack. Passionate about solving problems,
            developing meaningful products and exploring new technologies.
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-3 mt-7">
            {["React.js", "Node.js", "Express.js", "MongoDB", "Java"].map(
              (skill) => (
                <span
                  key={skill}
                  className="px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 text-sm hover:border-purple-500/50 transition"
                >
                  {skill}
                </span>
              )
            )}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 mt-9">
            {/* Download Resume */}
            <a
              href="/Karthick_Resume.pdf"
              download="Karthick_Sanjeevi_Resume.pdf"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-105 transition"
              >
            <Download size={18} />
            Download Resume
            </a>
            <a
              href="/Karthick_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold hover:scale-105 transition"
            >
              <Download size={18} />
              View Resume
            </a>

            <a
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 text-white hover:bg-white/10 transition"
            >
              View Projects
              <ArrowRight size={18} />
            </a>
          </div>

          {/* Social links */}
          <div className="flex gap-5 mt-9">
            <a
              href="https://github.com/Karthi0106"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <Github size={24} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <Linkedin size={24} />
            </a>

            <a
              href="mailto:your-email@example.com"
              aria-label="Email"
              className="text-gray-400 hover:text-purple-400 transition"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        {/* Right AI character */}
        {/* Right AI character */}
<motion.div
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ duration: 1 }}
  className="relative flex justify-center items-center"
>
  {/* Glowing background */}
  <div className="absolute w-72 h-72 md:w-96 md:h-96 rounded-full bg-purple-600/30 blur-[100px]" />
  <motion.div
  animate={{
    opacity: [0.2, 0.5, 0.2],
    scale: [1, 1.2, 1],
  }}
  transition={{
    duration: 6,
    repeat: Infinity,
    ease: "easeInOut",
  }}
  className="absolute top-1/3 right-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-[100px]"
/>

  {/* Floating technology badges */}
  {[
    { name: "React.js", top: "5%", left: "0%" },
    { name: "Node.js", top: "20%", right: "0%" },
    { name: "MongoDB", bottom: "25%", left: "-5%" },
    { name: "Java", bottom: "10%", right: "0%" },
  ].map((tech, index) => (
    <motion.div
      key={tech.name}
      animate={{ y: [0, -12, 0] }}
      transition={{
        duration: 3 + index,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      style={{
        top: tech.top,
        left: tech.left,
        right: tech.right,
        bottom: tech.bottom,
      }}
      className="absolute z-20 px-4 py-2 rounded-xl bg-[#17132D]/90 border border-purple-400/40 text-purple-300 text-sm font-semibold shadow-lg shadow-purple-500/20"
    >
      {tech.name}
    </motion.div>
  ))}

  {/* AI character */}
  <motion.div
    animate={{ y: [0, -15, 0] }}
    transition={{
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative w-full max-w-md"
  >
    <div className="absolute inset-0 rounded-3xl border border-purple-500/30 rotate-6 bg-purple-500/5" />

    <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br from-[#17132D] to-[#101B35] p-3 shadow-2xl shadow-purple-900/30">

      <img
        src="/images/Profile.png"
        alt="Karthick AI Developer Character"
        className="w-full h-[420px] object-contain rounded-2xl"
      />

      <div className="absolute bottom-7 left-7 right-7 p-4 rounded-xl bg-[#070B18]/85 backdrop-blur-md border border-white/10">
        <div className="flex items-center gap-3">
          <Code2 className="text-purple-400" size={28} />

          <div>
            <p className="text-white font-semibold">
              Full Stack Developer
            </p>

            <p className="text-gray-400 text-xs">
              Building ideas into reality
            </p>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
</motion.div>
            
              

      </div>
    </section>
  );
};

export default Hero;