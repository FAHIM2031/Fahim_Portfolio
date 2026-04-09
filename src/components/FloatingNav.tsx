import { motion, AnimatePresence } from "motion/react";
import { Home, Bookmark, Trophy, Wrench, GraduationCap, User, Plus, Link2, Github, Linkedin, Mail, FileText } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { SOCIAL_LINKS } from "../constants";

const navItems = [
  { id: "hero", icon: Home, label: "Home" },
  { id: "projects", icon: Bookmark, label: "Projects" },
  { id: "achievements", icon: Trophy, label: "Awards" },
  { id: "skills", icon: Wrench, label: "Skills" },
  { id: "education", icon: GraduationCap, label: "Education" },
  { id: "connection", icon: Link2, label: "Connection", isAction: true },
  { id: "contact", icon: Plus, label: "Contact", isAction: true },
];

export const FloatingNav = ({ onContactClick }: { onContactClick: () => void }) => {
  const [activeTab, setActiveTab] = useState("hero");
  const [isConnectionOpen, setIsConnectionOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.id).filter(id => id !== "contact" && id !== "connection");
      const currentSection = sections.find(id => {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Adjust detection logic for better accuracy with more items
          return rect.top <= 200 && rect.bottom >= 200;
        }
        return false;
      });
      if (currentSection) setActiveTab(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsConnectionOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50" ref={menuRef}>
      <AnimatePresence>
        {isConnectionOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: "spring", bounce: 0.3, duration: 0.5 }}
            className="absolute bottom-[calc(100%+16px)] right-0 md:left-1/2 md:-translate-x-1/2 flex flex-col gap-1 p-2 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl min-w-[160px]"
          >
            <a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              onClick={() => setIsConnectionOpen(false)}
            >
              <Linkedin className="w-4 h-4" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
            <a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              onClick={() => setIsConnectionOpen(false)}
            >
              <Github className="w-4 h-4" />
              <span className="text-sm font-medium">GitHub</span>
            </a>
            <a 
              href={`mailto:${SOCIAL_LINKS.email}`} 
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              onClick={() => setIsConnectionOpen(false)}
            >
              <Mail className="w-4 h-4" />
              <span className="text-sm font-medium">Email</span>
            </a>
            <a 
              href="/cv.pdf" 
              download="MD_Khaleduzzaman_Fahim_CV.pdf"
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white/10 text-white/70 hover:text-white transition-colors border-t border-white/10 mt-1 pt-4"
              onClick={() => setIsConnectionOpen(false)}
            >
              <FileText className="w-4 h-4" />
              <span className="text-sm font-medium">Download CV</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <nav className="flex items-center gap-1 px-3 py-2 bg-black/40 backdrop-blur-xl border border-white/20 rounded-full shadow-2xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id || (item.id === "connection" && isConnectionOpen);

          return (
            <button
              key={item.id}
              onClick={() => {
                if (item.id === "contact") {
                  onContactClick();
                  setIsConnectionOpen(false);
                } else if (item.id === "connection") {
                  setIsConnectionOpen(!isConnectionOpen);
                } else {
                  document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                  setActiveTab(item.id);
                  setIsConnectionOpen(false);
                }
              }}
              className={cn(
                "relative p-3 rounded-full transition-all duration-300 group",
                isActive ? "text-white" : "text-white/40 hover:text-white/70"
              )}
            >
              {isActive && (
                <>
                  {/* Spotlight Beam Effect */}
                  <motion.div
                    layoutId="spotlight"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-12 -z-10"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  >
                    <div 
                      className="w-full h-full bg-gradient-to-b from-white/20 to-transparent"
                      style={{
                        clipPath: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)"
                      }}
                    />
                  </motion.div>
                  {/* Top Bar Indicator */}
                  <motion.div
                    layoutId="activeBar"
                    className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,0.8)]"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                </>
              )}
              
              <Icon className={cn(
                "w-5 h-5 transition-transform duration-300",
                isActive ? "scale-110" : "group-hover:scale-110"
              )} />
              
              {/* Tooltip */}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none uppercase tracking-widest">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
