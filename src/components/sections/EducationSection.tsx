import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { EDUCATION } from '../../constants';

export function EducationSection() {
  return (
    <section id="education" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-3xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl font-bold tracking-tight">Education</h2>
            <p className="text-muted-foreground">My academic foundation and continuous learning journey.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EDUCATION.map((edu, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-2xl p-6 space-y-4 border-white/20 hover:border-white/40 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-xl bg-white/5 shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-col gap-1">
                      <h4 className="font-bold text-lg truncate">{edu.school}</h4>
                      <Badge variant="secondary" className="w-fit bg-white/5 text-[10px] text-white/60 border-white/10 px-2 py-0">
                        {edu.period}
                      </Badge>
                    </div>
                    <p className="text-sm text-neutral-300 line-clamp-1">{edu.degree}</p>
                    <div className="pt-2">
                      <div className="inline-flex px-3 py-1 rounded-full bg-white/5 border border-white/20">
                        <span className="text-[10px] font-mono text-white/40 uppercase tracking-wider">
                          GPA/CGPA: <span className="text-white font-bold">{edu.cgpa}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
