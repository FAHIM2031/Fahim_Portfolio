import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ExternalLink, Code2, Database, Brain, Terminal } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PROJECTS } from '../../constants';

export function ProjectsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filteredProjects = activeTab === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-4">
            <h2 className="text-4xl font-bold tracking-tight">Featured Projects</h2>
            <p className="text-muted-foreground max-w-md">A selection of my work in AI, Data Science, and Software Engineering.</p>
          </div>
          <Tabs defaultValue="all" className="w-full md:w-auto" onValueChange={setActiveTab}>
            <TabsList className="bg-white/5 border border-white/10 p-1">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="ML">ML</TabsTrigger>
              <TabsTrigger value="Data Science">Data Science</TabsTrigger>
              <TabsTrigger value="Web">Web</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div 
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="group bg-white/[0.02] border-white/20 hover:border-white/40 transition-all duration-500 h-full flex flex-col overflow-hidden">
                  <CardHeader className="space-y-4">
                    <div className="flex items-start justify-between">
                      <div className="p-2 rounded-lg bg-white/5 text-white group-hover:bg-white group-hover:text-black transition-colors duration-500">
                        {project.category === 'ML' && <Brain className="w-5 h-5" />}
                        {project.category === 'Data Science' && <Database className="w-5 h-5" />}
                        {project.category === 'Web' && <Code2 className="w-5 h-5" />}
                        {project.category === 'CLI' && <Terminal className="w-5 h-5" />}
                      </div>
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noreferrer"
                        className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full opacity-0 group-hover:opacity-100 transition-opacity")}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <div className="space-y-2">
                      <CardTitle className="text-xl group-hover:text-white transition-colors">{project.title}</CardTitle>
                      <CardDescription className="line-clamp-3 text-muted-foreground group-hover:text-neutral-300 transition-colors">
                        {project.description}
                      </CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent className="mt-auto pt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag, j) => (
                      <Badge key={j} variant="outline" className="text-[10px] uppercase tracking-wider font-semibold border-white/10 text-muted-foreground">
                        {tag}
                      </Badge>
                    ))}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
