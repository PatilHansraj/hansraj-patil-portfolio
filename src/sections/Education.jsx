import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="py-24 relative overflow-hidden bg-white">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Education Column */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-accent-dark mb-2 tracking-tight flex items-center gap-3">
                <GraduationCap className="text-accent-brand" size={28} />
                Education
              </h2>
              <div className="w-12 h-1 bg-accent-brand rounded-full mt-4" />
            </motion.div>

            <div className="space-y-6">
              {[
                { deg: "Master of Computer Applications", inst: "MCA", year: "2025–2027", cgpa: "9.43 CGPA" },
                { deg: "Bachelor of Computer Applications", inst: "BCA", year: "2022–2025", cgpa: "7.41 CGPA" }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-card p-6 rounded-2xl group flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-border"
                >
                  <div>
                    <h3 className="text-lg font-semibold text-accent-dark tracking-tight">{item.deg} ({item.inst})</h3>
                    <div className="text-accent font-medium text-sm mt-1">{item.year}</div>
                  </div>
                  <div className="inline-block px-3 py-1.5 bg-surface border border-border rounded-lg text-accent-dark font-medium text-sm text-center shadow-sm">
                    {item.cgpa}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-12"
            >
              <h2 className="text-2xl md:text-3xl font-bold text-accent-dark mb-2 tracking-tight flex items-center gap-3">
                <Award className="text-accent" size={28} />
                Certifications
              </h2>
              <div className="w-12 h-1 bg-accent rounded-full mt-4" />
            </motion.div>

            <div className="space-y-4">
              {[
                { name: "SQL Micro Course" },
                { name: "Government Copyright Certification" }
              ].map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: 0.2 + (idx * 0.1) }}
                  className="glass-card p-5 flex items-center gap-4 rounded-xl group hover:bg-surface transition-colors"
                >
                  <div className="p-2 bg-surfaceHover border border-border text-accent rounded-lg group-hover:text-accent-brand group-hover:border-accent-brand/20 transition-colors duration-300">
                    <Award size={18} />
                  </div>
                  <h3 className="text-[15px] font-medium text-accent-dark transition-colors">{cert.name}</h3>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
