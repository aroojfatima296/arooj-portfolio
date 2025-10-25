import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

export const Experience = () => {
  const experiences = [
    {
      title: 'Oil & Gas Development Company Limited (OGDCL) – Internee',
      location: 'Islamabad',
      dates: 'Apr 2025 – May 2025',
      responsibilities: [
        'Assisted in routine electrical and electronics instrumentation.',
        'Assisted in routine electrical and electronics plant maintenance by using SAP software.',
        'Gained hands-on experience with electrical systems in the oil and gas sector.',
        
      ],
      image: 'https://www.energyupdate.com.pk/wp-content/uploads/2020/07/ogdcl-500x250.jpg',
    },
    {
      title: 'FAMBZZHH Research Group – Research Intern',
      location: 'Islamabad',
      dates: 'Jul 2023 – Sep 2023',
      responsibilities: [
        'Participated in electronics research and prototype development.',
        'Contributed to circuit design and testing for research projects.',
        'Collaborated with team members to analyze data and present findings.',
      ],
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    },
  ];

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Field Experience</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Highlighting professional internships and hands-on contributions in electrical engineering
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {experiences.map((experience, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 border-border hover:border-primary transition-all duration-300 hover:card-glow animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={experience.image}
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold">{experience.title}</h3>
                  <p className="text-muted-foreground">{experience.location} | {experience.dates}</p>
                  <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                    {experience.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex}>{resp}</li>
                    ))}
                  </ul>
                 
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};