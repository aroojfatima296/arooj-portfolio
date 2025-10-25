import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github } from 'lucide-react';

export const Projects = () => {
  const projects = [
    {
      title: 'Hybrid CSP-PV Plant Simulation using MATLAB & SAM Software',
      description: 'Simulated a hybrid Concentrated Solar Power and Photovoltaic system for optimal energy output. Evaluated system efficiency and grid integration using MATLAB and SAM software tools.',
      technologies: ['Controls', 'MATLAB', 'SAM Software'],
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop',
    },
    {
      title: 'Non-Invasive Glucometer and Vein Viewer',
      description: 'Designed a non-invasive glucometer and vein locating system to assist doctors in emergency scenarios. Emphasized low-cost implementation and patient safety using sensor-based circuit design.',
      technologies: ['Sensor Circuit Design'],
      image: 'https://a0-static.micyjz.com/cloud/pmBpnKlnRlkSnjlqmnjmk/weixintupian_20231204140823.jpg',
    },
    {
      title: 'Digital Image Convolution using FPGA',
      description: 'Developed a digital system using FPGA for image convolution applications. Implemented Verilog-based logic design for real-time processing.',
      technologies: ['Verilog', 'FPGA'],
      image: 'https://www.edge-ai-vision.com/wp-content/uploads/2024/03/VC-embedded-world-2024-1024x682.jpg',
    },
    {
      title: 'PCB Design and Fabrication',
      description: 'Designed and tested multiple printed circuit boards (PCBs) using simulation and design software. Focused on layout optimization and prototype testing. Performed manual etching and soldering for finalized PCB implementation.',
      technologies: ['Proteus', 'Manual Etching'],
      image: 'https://www.pcbnet.com/wp-content/uploads/1/2023/07/image1.jpg',
    },
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-gradient">Featured Projects</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Showcasing innovative electrical engineering solutions and implementations
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden bg-card/50 border-border hover:border-primary transition-all duration-300 hover:card-glow animate-fade-in group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-muted-foreground">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 text-sm bg-primary/10 text-primary rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button variant="outline" size="sm" className="gap-2">
                      <ExternalLink className="h-4 w-4" />
                      View Details
                    </Button>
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