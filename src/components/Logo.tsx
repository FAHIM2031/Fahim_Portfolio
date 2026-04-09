import { motion } from "motion/react";

export const Logo = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-3 group cursor-pointer"
    >
      <div className="relative">
        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <span className="text-black font-black text-xl tracking-tighter">F.</span>
        </div>
        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full border-2 border-background animate-pulse" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="text-lg font-bold tracking-tighter text-white group-hover:text-indigo-400 transition-colors">FAHIM</span>
        <span className="text-[9px] uppercase tracking-[0.3em] text-white/40 font-bold">Engineer</span>
      </div>
    </motion.div>
  );
};
