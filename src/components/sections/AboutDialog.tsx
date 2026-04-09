import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

interface AboutDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AboutDialog({ isOpen, onOpenChange }: AboutDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px] bg-background border-white/20 p-0 overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.1)]">
        <div className="relative h-48 bg-gradient-to-br from-indigo-500/20 via-transparent to-rose-500/20">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
          <div className="absolute bottom-0 left-6 translate-y-1/2 w-24 h-24 rounded-full overflow-hidden border-4 border-background">
            <img 
              src="https://picsum.photos/seed/professional-fahim/200/200" 
              alt="MD Khaleduzzaman Fahim" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
        <div className="px-6 pt-16 pb-8 space-y-6">
          <div>
            <DialogTitle className="text-2xl font-bold">MD Khaleduzzaman Fahim</DialogTitle>
            <DialogDescription className="text-base mt-1">Software Engineer & DS Enthusiast</DialogDescription>
          </div>
          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <p>
              I am a Software Engineer with a deep interest in how data can be leveraged to solve complex real-world problems. My journey has led me through the intricacies of Machine Learning, Deep Learning, and Natural Language Processing.
            </p>
            <p>
              Beyond coding, I am actively involved in community building and science outreach, previously contributing to the Jahangirnagar University Science Club (JUSC) as a developer for their official platform.
            </p>
            <p>
              I believe in building software that is not only functional but also impactful, whether it's an AI-powered learning platform like CourseShera or a data-driven dashboard for disaster support.
            </p>
          </div>
          <div className="flex items-center gap-4 pt-4 border-t border-white/10">
            <div className="flex -space-x-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-white/5 flex items-center justify-center overflow-hidden">
                  <img src={`https://picsum.photos/seed/avatar-${i}/40/40`} alt="Avatar" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
            <p className="text-xs text-muted-foreground font-medium">Collaborated with diverse teams on impactful projects.</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
