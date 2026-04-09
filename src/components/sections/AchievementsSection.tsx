import { motion } from 'motion/react';
import { Trophy, Code2, Target } from 'lucide-react';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ACHIEVEMENTS } from '../../constants';

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 px-6 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto">
        <div className="space-y-12">
          <div className="space-y-4 text-center">
            <h2 className="text-4xl font-bold tracking-tight">Achievements & Activities</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Recognition and participation in hackathons and competitive programming.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ACHIEVEMENTS.map((achievement, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="bg-white/[0.02] border-white/20 hover:border-white/40 transition-colors h-full">
                  <CardHeader className="space-y-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center">
                      {achievement.icon === 'Trophy' && <Trophy className="w-5 h-5 text-white/60" />}
                      {achievement.icon === 'Code' && <Code2 className="w-5 h-5 text-white/60" />}
                      {achievement.icon === 'Target' && <Target className="w-5 h-5 text-white/60" />}
                    </div>
                    <div className="space-y-1">
                      <CardTitle className="text-lg">{achievement.title}</CardTitle>
                      <CardDescription className="text-sm">{achievement.detail}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
