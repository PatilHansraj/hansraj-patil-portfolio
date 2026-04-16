import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Java", "C"],
  },
  {
    title: "Frontend Development",
    skills: ["React", "HTML", "CSS", "JavaScript", "Angular", "Tailwind CSS"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express", "Java Servlets", "JSP"],
  },
  {
    title: "Databases & Tools",
    skills: ["MySQL", "MongoDB", "Git", "VS Code"],
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-surface">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-dark mb-2 tracking-tight">Technical Skills</h2>
          <div className="w-12 h-1 bg-accent-brand rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-8 rounded-2xl group bg-white shadow-sm hover:shadow-soft transition-all duration-300 hover:-translate-y-0.5"
            >
              <h3 className="text-xl font-semibold text-accent-dark mb-6 tracking-tight">
                {category.title}
              </h3>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIdx) => (
                  <span 
                    key={skillIdx} 
                    className="px-4 py-2 text-sm font-medium rounded-lg bg-surface border border-border text-accent-dark hover:bg-white hover:border-accent-light hover:shadow-sm transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
