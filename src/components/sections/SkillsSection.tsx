import { motion } from 'motion/react';
import { SKILLS } from '../../constants';

export function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl font-bold tracking-tight">Technical Arsenal</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">My toolkit consists of modern languages, frameworks, and specialized domains in AI and Data Science.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: "Languages", items: SKILLS.filter(s => s.category === 'Language').map(s => s.name) },
              { label: "Domains", items: SKILLS.filter(s => s.category === 'Domain').map(s => s.name) },
              { label: "Tools", items: SKILLS.filter(s => s.category === 'Tool').map(s => s.name) },
              { label: "Frameworks", items: SKILLS.filter(s => s.category === 'Framework').map(s => s.name) }
            ].map((group, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass p-6 rounded-2xl space-y-4 border-white/20 hover:border-white/40 transition-colors"
              >
                <h3 className="text-xs uppercase tracking-widest font-bold text-white/40">{group.label}</h3>
                <ul className="space-y-2">
                  {group.items.map((item, j) => (
                    <li key={j} className="text-sm font-medium text-neutral-300 flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
