import { Button, buttonVariants } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { SOCIAL_LINKS } from '../../constants';

interface CtaSectionProps {
  onContactClick: () => void;
}

export function CtaSection({ onContactClick }: CtaSectionProps) {
  return (
    <section className="py-24 px-6 border-t border-white/20">
      <div className="max-w-3xl mx-auto text-center space-y-8">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Let's build something <span className="italic font-serif opacity-50">extraordinary</span> together.</h2>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="rounded-full px-8"
            onClick={onContactClick}
          >
            Get in touch
          </Button>
          <a 
            href={SOCIAL_LINKS.linkedin} 
            target="_blank" 
            rel="noreferrer"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }), "rounded-full px-8")}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
