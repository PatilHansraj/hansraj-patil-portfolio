import { motion } from "framer-motion";
import { Link } from "react-scroll";
import { ArrowRight, Download } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <span className="px-4 py-1.5 rounded-full border border-border bg-white text-sm font-medium text-accent inline-block shadow-sm">
              Portfolio 2026
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-extrabold text-accent-dark mb-6 tracking-tight leading-tight"
          >
            Hi, I'm <span className="text-accent-brand">Hansraj Patil</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl md:text-3xl font-semibold text-accent mb-6 tracking-tight"
          >
            Java Full Stack Developer
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg text-accent/80 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Experienced in the MERN stack and Java, crafting high-performance, real-time applications with a strong focus on clean design architectures.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to="projects"
              smooth={true}
              duration={500}
              offset={-80}
              className="px-8 py-3.5 bg-accent-dark text-white rounded-full font-semibold flex items-center justify-center shadow-soft hover:shadow-soft-hover hover:-translate-y-0.5 transition-all cursor-pointer w-full sm:w-auto"
            >
              View My Work
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>

            <a
              href="/resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-white text-accent-dark rounded-full font-semibold border border-border hover:bg-surfaceHover hover:-translate-y-0.5 transition-all flex items-center justify-center w-full sm:w-auto shadow-sm"
            >
              Download Resume
              <Download className="ml-2 w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
