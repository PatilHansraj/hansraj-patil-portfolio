import { motion } from "framer-motion";

const experiences = [
  {
    role: "Application Developer Intern",
    company: "Nexanova Pro Tech",
    duration: "Present",
    description: [
      "Built and improved software features based on specific client needs.",
      "Optimized system performance and overall usability.",
      "Fixed bugs, maintained systems, and ensured seamless application flow."
    ],
  },
  {
    role: "Java Developer Intern",
    company: "ShadowFox",
    duration: "Previous",
    description: [
      "Developed real-world Java applications focusing on robustness.",
      "Implemented core application logic and solved complex coding problems.",
      "Worked in a structured development environment to deliver high-quality code."
    ],
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-dark mb-2 tracking-tight">Experience</h2>
          <div className="w-12 h-1 bg-accent-brand rounded-full" />
        </motion.div>

        <div className="max-w-3xl relative ml-4 md:ml-8">
          {/* Vertical Line */}
          <div className="absolute left-0 top-2 bottom-0 w-[2px] bg-surfaceHover" />

          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-10 md:pl-12 mb-16 last:mb-0">
              
              {/* Timeline Dot */}
              <div className="absolute -left-[5px] top-1.5 w-[12px] h-[12px] rounded-full bg-white border-2 border-accent-brand shadow-sm" />

              {/* Content Box */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="group"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-accent-dark tracking-tight">{exp.role}</h3>
                  <span className="text-sm font-medium text-accent mt-1 sm:mt-0 px-3 py-1 bg-surface rounded-md border border-border/50 shadow-sm">
                    {exp.duration}
                  </span>
                </div>
                
                <p className="text-accent-brand font-medium text-sm mb-4">{exp.company}</p>

                <ul className="space-y-2">
                  {exp.description.map((item, i) => (
                    <li key={i} className="text-accent-dark/80 text-sm flex items-start">
                      <span className="text-accent-light mr-2 mt-0.5 select-none font-bold">•</span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
