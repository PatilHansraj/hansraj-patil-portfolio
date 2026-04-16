import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-surface">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-accent-dark mb-4 tracking-tight">Get In Touch</h2>
          <div className="w-12 h-1 bg-accent-brand mx-auto rounded-full mb-6" />
          <p className="text-accent max-w-xl mx-auto font-light">
            Currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open!
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-5xl mx-auto">
          
          {/* Contact Info */}
          <div className="w-full lg:w-5/12 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5 }}
              className="glass-card p-8 rounded-2xl h-full flex flex-col shadow-sm"
            >
              <h3 className="text-xl font-semibold text-accent-dark mb-8 tracking-tight">Contact Information</h3>
              
              <div className="space-y-6 flex-grow">
                <a href="mailto:hansrajpatil1611@gmail.com" className="flex items-center gap-4 group">
                  <div className="p-3 bg-surface border border-border rounded-lg text-accent group-hover:text-accent-brand group-hover:border-accent-brand/20 transition-all">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-accent mb-0.5 uppercase tracking-wider">Email</h4>
                    <p className="text-accent-dark text-sm font-medium transition-colors">hansrajpatil1611@gmail.com</p>
                  </div>
                </a>

                <a href="tel:+918767607697" className="flex items-center gap-4 group">
                  <div className="p-3 bg-surface border border-border rounded-lg text-accent group-hover:text-accent-brand group-hover:border-accent-brand/20 transition-all">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-accent mb-0.5 uppercase tracking-wider">Phone</h4>
                    <p className="text-accent-dark text-sm font-medium transition-colors">+91 8767607697</p>
                  </div>
                </a>

                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-surface border border-border rounded-lg text-accent">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs font-medium text-accent mb-0.5 uppercase tracking-wider">Location</h4>
                    <p className="text-accent-dark text-sm font-medium">India</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-border flex gap-3">
                <a href="https://github.com/PatilHansraj" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-border rounded-lg transition-all text-accent hover:text-accent-dark hover:border-border/80">
                  <FaGithub size={18} />
                </a>
                <a href="https://linkedin.com/in/hansraj-patil-b8330b286" target="_blank" rel="noopener noreferrer" className="p-3 bg-surface border border-border rounded-lg transition-all text-accent hover:text-accent-brand hover:border-accent-brand/40">
                  <FaLinkedin size={18} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Contact Form */}
          <div className="w-full lg:w-7/12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="glass-card p-8 rounded-2xl shadow-sm"
            >
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-medium text-accent-dark">Your Name</label>
                    <input 
                      type="text" 
                      id="name"
                      placeholder="John Doe"
                      className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand text-accent-dark placeholder-accent-light transition-all text-sm"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-medium text-accent-dark">Your Email</label>
                    <input 
                      type="email" 
                      id="email"
                      placeholder="john@example.com"
                      className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand text-accent-dark placeholder-accent-light transition-all text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-medium text-accent-dark">Subject</label>
                  <input 
                    type="text" 
                    id="subject"
                    placeholder="Opportunity / Collaboration"
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand text-accent-dark placeholder-accent-light transition-all text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-medium text-accent-dark">Message</label>
                  <textarea 
                    id="message"
                    rows="5"
                    placeholder="Hello Hansraj, I'd like to discuss..."
                    className="w-full px-4 py-2.5 bg-surface border border-border rounded-lg focus:outline-none focus:border-accent-brand focus:ring-1 focus:ring-accent-brand text-accent-dark placeholder-accent-light transition-all resize-none text-sm"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full py-3 mt-2 bg-accent-dark text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-black transition-all text-sm shadow-soft"
                >
                  Send Message
                  <Send size={16} />
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
