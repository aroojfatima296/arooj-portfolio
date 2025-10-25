import { Card } from '@/components/ui/card';
import { Cpu, CircuitBoard, Battery, Gauge, Wrench, BookOpen } from 'lucide-react';

export const Skills = () => {
  const skillCategories = [
    {
      icon: Cpu,
      title: 'Power Systems',
      skills: ['Power Generation', 'Transmission & Distribution', 'Load Flow Analysis', 'Protection Systems'],
    },
    {
      icon: CircuitBoard,
      title: 'Circuit Design',
      skills: ['Analog Circuits', 'Digital Electronics', 'PCB Design', 'VLSI Design'],
    },
    {
      icon: Battery,
      title: 'Renewable Energy',
      skills: ['Solar Power', 'Wind Energy', 'Energy Storage', 'Grid Integration'],
    },
    {
      icon: Gauge,
      title: 'Control Systems',
      skills: ['PLC Programming', 'SCADA', 'Motor Control', 'Automation'],
    },
    {
      icon: Wrench,
      title: 'Tools & Software',
      skills: ['MATLAB/Simulink', 'AutoCAD', 'ETAP', 'PSpice'],
    },
    {
      icon: BookOpen,
      title: 'Core Competencies',
      skills: ['Project Management', 'Technical Documentation', 'Problem Solving', 'Team Leadership'],
    },
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Skills & Expertise</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A comprehensive skill set spanning multiple domains of electrical engineering
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={index}
                className="p-6 bg-card/50 border-border hover:border-primary transition-all duration-300 hover:card-glow animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                      <category.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg">{category.title}</h3>
                  </div>
                  <div className="space-y-2">
                    {category.skills.map((skill, skillIndex) => (
                      <div
                        key={skillIndex}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-primary/60" />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
