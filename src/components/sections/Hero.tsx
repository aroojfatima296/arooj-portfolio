import { Button } from '@/components/ui/button';
import { ArrowDown, Mail, Linkedin, Github } from 'lucide-react';

export const Hero = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
          <div className="space-y-4">
            <p className="text-primary text-lg font-medium">Hello, I'm</p>
            <h1 className="text-5xl md:text-7xl font-bold">
              <span className="text-gradient glow-text">Arooj Fatima</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground">
              Electrical Engineer
            </h2>
          </div>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Passionate about power systems, circuit design, and innovative electrical solutions. 
            Combining technical expertise with creative problem-solving to drive technological advancement.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Button 
              onClick={scrollToContact}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground transition-smooth animate-glow-pulse"
            >
              Get In Touch
            </Button>
            <a
              href="/Arooj_Fatima_Resume.pdf"
              download="Arooj_Fatima_Resume.pdf"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
            >
              Download Resume
            </a>
          </div>

          <div className="flex items-center justify-center gap-6 pt-8">
            <a 
              href="mailto:afatima4621@gmail.com" 
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
            <a 
              href="https://www.linkedin.com/in/arooj-fatima-24b67b266/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a 
              href="https://github.com/AroojfatimaS" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <ArrowDown className="h-6 w-6 text-primary" />
        </div>
      </div>
    </section>
  );
};
