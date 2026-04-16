import { motion } from "framer-motion";
import { Code2, Server, Database } from "lucide-react";
import profile from "../assets/profile.png";

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-dark mb-2 tracking-tight">About Me</h2>
          <div className="w-12 h-1 bg-accent-brand rounded-full" />
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 items-start">
          {/* Profile Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 flex lg:justify-start justify-center"
          >
            <div className="relative group p-1 bg-white rounded-full border border-border shadow-soft hover:shadow-soft-hover hover:-translate-y-1 transition-all duration-300">
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-surface flex items-center justify-center">
                <img
                  src={profile}
                  alt="Hansraj Patil"
                  className="w-full h-full object-cover text-accent-light"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%23cbd5e1'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z'/%3E%3C/svg%3E";
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="w-full lg:w-2/3"
          >
            <div className="glass-card p-8 md:p-10 rounded-2xl relative overflow-hidden bg-white">
              <h3 className="text-2xl font-semibold text-accent-dark mb-6 flex items-center tracking-tight">
                Java Full Stack Developer
                <span className="ml-4 px-3 py-1 text-xs font-medium bg-accent-brand/10 text-accent-brand rounded-full border border-accent-brand/20">
                  Ready to Relocate
                </span>
              </h3>

              <p className="text-accent text-lg leading-relaxed mb-8">
                I am a passionate software developer with expertise in <strong className="text-accent-dark font-medium">Java, the MERN stack, and scalable backend architectures</strong>. With a strong theoretical foundation extending from my MCA and BCA, I excel at turning complex problems into elegant, real-time web applications.
                <br /><br />
                Whether it's designing secure databases, building dynamic UI components with React, or optimizing server performance, I take pride in delivering premium, high-quality digital experiences.
              </p>

              {/* Quick Stats/Focus Areas */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { icon: Code2, title: "Frontend", desc: "React, Tailwind, HTML/CSS" },
                  { icon: Server, title: "Backend", desc: "Java, Node.js, Express" },
                  { icon: Database, title: "Database", desc: "MySQL, MongoDB" }
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col gap-3 p-4 rounded-xl bg-surface border border-border hover:-translate-y-0.5 transition-transform duration-300">
                    <item.icon className="w-5 h-5 text-accent-brand" />
                    <div>
                      <h4 className="text-accent-dark font-medium text-sm">{item.title}</h4>
                      <p className="text-xs text-accent mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
