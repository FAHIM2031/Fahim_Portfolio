import { Github, Linkedin, Mail } from 'lucide-react';
import { Logo } from '../Logo';
import { SOCIAL_LINKS } from '../../constants';

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/20 bg-black/20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-4 text-center md:text-left">
          <Logo />
          <p className="text-xs text-muted-foreground">© 2026 MD Khaleduzzaman Fahim. Built with precision.</p>
        </div>
        <div className="flex items-center gap-6">
          <a href={SOCIAL_LINKS.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors"><Github className="w-5 h-5" /></a>
          <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors"><Linkedin className="w-5 h-5" /></a>
          <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-muted-foreground hover:text-white transition-colors"><Mail className="w-5 h-5" /></a>
        </div>
      </div>
    </footer>
  );
}
