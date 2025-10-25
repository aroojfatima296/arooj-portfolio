import { Card } from '@/components/ui/card';
import { Zap, Award, Lightbulb } from 'lucide-react';

export const About = () => {
  const highlights = [
    {
      icon: Zap,
      title: 'Power Systems',
      description: 'Expert in designing and optimizing electrical power distribution systems',
    },
    {
      icon: Award,
      title: 'Professional Excellence',
      description: 'Committed to delivering high-quality engineering solutions',
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Constantly exploring new technologies and methodologies',
    },
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">About Me</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A dedicated electrical engineer with a passion for innovation and excellence
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6 animate-slide-in">
              <p className="text-lg text-foreground/90">
                As an Electrical Engineer, I specialize in power systems, circuit design, and 
                sustainable energy solutions. My approach combines theoretical knowledge with 
                practical application to solve complex engineering challenges.
              </p>
              <p className="text-lg text-foreground/90">
                With a strong foundation in electrical engineering principles and a commitment 
                to continuous learning, I strive to contribute to the advancement of technology 
                and the development of efficient, sustainable electrical systems.
              </p>
              <p className="text-lg text-foreground/90">
                I'm passionate about leveraging cutting-edge technologies to create innovative 
                solutions that make a positive impact on society and the environment.
              </p>
            </div>

            <div className="space-y-4">
              {highlights.map((item, index) => (
                <Card 
                  key={index}
                  className="p-6 bg-card/50 border-border hover:border-primary transition-all duration-300 hover:card-glow animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <item.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
