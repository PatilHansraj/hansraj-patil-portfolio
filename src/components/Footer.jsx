import { Link } from "react-scroll";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-white border-t border-border pt-16 pb-8 overflow-hidden z-10">
      <div className="container mx-auto px-6 md:px-12 relative">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          
          <div className="text-xl md:text-2xl font-bold font-sans tracking-tight text-accent-dark">
            <Link to="home" smooth={true} duration={500} className="cursor-pointer">
              hansraj<span className="text-accent-brand">;</span>
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {['Home', 'About', 'Experience', 'Projects'].map((item) => (
              <Link
                key={item}
                to={item.toLowerCase()}
                smooth={true}
                duration={500}
                className="text-accent hover:text-accent-dark transition-colors cursor-pointer text-sm font-medium"
              >
                {item}
              </Link>
            ))}
          </div>

          <Link
            to="home"
            smooth={true}
            duration={500}
            className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-accent-dark hover:bg-surface hover:border-accent-light transition-all cursor-pointer group bg-white shadow-sm"
          >
            <ArrowUp size={16} className="group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        <div className="text-center md:flex md:justify-between items-center pt-8 border-t border-border text-accent text-xs sm:text-sm">
          <p>© {new Date().getFullYear()} Hansraj Patil. All rights reserved.</p>
          <p className="mt-2 md:mt-0 font-medium">
            Built with React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
