import { motion } from 'motion/react';
import { User, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { HeroGeometric } from '../ui/shape-landing-hero';
import { EDUCATION, PROJECTS, ACHIEVEMENTS, SKILLS, SOCIAL_LINKS } from '../../constants';

interface HeroSectionProps {
  onAboutClick: () => void;
}

export function HeroSection({ onAboutClick }: HeroSectionProps) {
  const stats = [
    { label: "CGPA", value: EDUCATION[0].cgpa.split(' ')[0] },
    { label: "Projects", value: PROJECTS.length.toString() },
    { label: "Awards", value: ACHIEVEMENTS.length.toString() },
    { label: "Languages", value: SKILLS.filter(s => s.category === 'Language').length.toString() },
    { label: "Tools", value: SKILLS.filter(s => s.category === 'Tool').length.toString() },
    { label: "Frameworks", value: SKILLS.filter(s => s.category === 'Framework').length.toString() },
    { label: "Solved", value: "250+" },
    { label: "Location", value: "Bangladesh" },
    { label: "Focus", value: "AI/ML" }
  ];

  return (
    <>
      <HeroGeometric 
        id="hero"
        badge="Software Engineer & DS Enthusiast"
        title1="MD Khaleduzzaman"
        title2="Fahim."
      >
        <div className="flex flex-col items-center gap-8 pt-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="rounded-full px-8 gap-2"
              onClick={onAboutClick}
            >
              <User className="w-4 h-4" />
              About Me
            </Button>
            <a 
              href="#projects"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8")}
            >
              View Projects
            </a>
            <a 
              href="/cv.pdf" 
              download="MD_Khaleduzzaman_Fahim_CV.pdf"
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8 gap-2")}
            >
              <Download className="w-4 h-4" />
              CV
            </a>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex items-center gap-6"
          >
            <a 
              href={SOCIAL_LINKS.github} 
              target="_blank" 
              rel="noreferrer" 
              className="text-white/40 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <Github className="w-5 h-5" />
            </a>
            <a 
              href={SOCIAL_LINKS.linkedin} 
              target="_blank" 
              rel="noreferrer" 
              className="text-white/40 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a 
              href={`mailto:${SOCIAL_LINKS.email}`} 
              className="text-white/40 hover:text-white transition-colors p-2 hover:bg-white/5 rounded-full"
            >
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </HeroGeometric>

      {/* Stats / Quick Info */}
      <section className="py-12 border-y border-white/20 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="space-y-1 text-center md:text-left p-4 border border-white/10 rounded-xl hover:border-white/30 transition-colors"
            >
              <p className="text-3xl font-bold tracking-tighter">{stat.value}</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
