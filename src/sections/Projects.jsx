import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import React from "react";

const projects = [
  {
    title: "Real-Time Social Media App",
    subtitle: "Twitter Clone",
    description: "A full-stack social connectivity platform featuring real-time posting, likes, follows, and messaging using REST APIs and a scalable backend architecture.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/PatilHansraj",
    theme: "from-blue-50 to-slate-100"
  },
  {
    title: "E-Commerce Web Application",
    subtitle: "Shopping Platform",
    description: "A robust Java-based web store leveraging MVC architecture. Features include a fully functioning cart system, secure user authentication, and an administrative backend.",
    tech: ["Java", "JSP", "Servlets", "MySQL"],
    github: "https://github.com/PatilHansraj",
    theme: "from-slate-50 to-slate-100"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-surface">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-dark mb-2 tracking-tight">Featured Projects</h2>
          <div className="w-12 h-1 bg-accent-brand rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300"
            >
              {/* Minimal Image Substitute */}
              <div className={`h-40 w-full bg-gradient-to-br ${project.theme} flex items-center justify-center border-b border-border/50 relative overflow-hidden`}>
                 <span className="text-accent-brand/40 font-bold tracking-[0.2em] uppercase text-xl group-hover:scale-105 transition-transform duration-500">{project.subtitle}</span>
              </div>

              <div className="p-8 flex flex-col flex-grow bg-white">
                <h3 className="text-xl font-bold text-accent-dark mb-3 tracking-tight group-hover:text-accent-brand transition-colors">{project.title}</h3>
                
                <p className="text-accent text-sm leading-relaxed mb-6 font-light">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-xs font-medium rounded-md bg-surface border border-border text-accent-dark">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-6 pt-5 border-t border-border/50 mt-auto">
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-accent hover:text-accent-brand transition-colors">
                    <FaGithub size={18} />
                    <span className="text-sm font-medium">Source Code</span>
                  </a>
                  <a href="#" className="flex items-center gap-2 text-accent hover:text-accent-brand transition-colors">
                    <ExternalLink size={18} />
                    <span className="text-sm font-medium">Live Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
