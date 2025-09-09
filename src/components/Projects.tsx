import { ExternalLink, Github, Code, Users, Shield, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: "6D Educational Platform",
      subtitle: "Scalable SaaS for Online Learning",
      description: "Built 6D, a scalable SaaS-based learning platform, enabling seamless course management, assessments, and progress tracking.",
      technologies: ["React", "TypeScript", "Redux", "RESTful APIs"],
      features: [
        "High-performance, responsive front-end features",
        "Role-based authentication system",
        "Automated notifications",
        "Progress tracking and assessments"
      ],
      icon: <Users className="w-8 h-8 text-neon-blue" />,
      gradient: "from-blue-500 to-purple-600"
    },
    {
      title: "Pick Your Slot",
      subtitle: "Customer-Facing Web Application",
      description: "Managed and enhanced the key organizational product, designing responsive UI features and leading a development team.",
      technologies: ["React", "Modern Frontend", "Team Leadership"],
      features: [
        "Responsive UI design and development",
        "Team leadership and mentoring",
        "Efficient issue resolution",
        "Timely project delivery"
      ],
      icon: <Code className="w-8 h-8 text-neon-purple" />,
      gradient: "from-purple-500 to-pink-600"
    },
    {
      title: "AirBuzz",
      subtitle: "Client Web Application",
      description: "Developed clean, efficient, and scalable code using React.js, ensuring high performance and usability across multiple environments.",
      technologies: ["React.js", "Testing", "Deployment"],
      features: [
        "Clean and scalable codebase",
        "Rigorous testing procedures",
        "Multi-environment deployment",
        "Code quality management"
      ],
      icon: <Shield className="w-8 h-8 text-neon-cyan" />,
      gradient: "from-cyan-500 to-blue-600"
    },
    {
      title: "Deepan India & Value AI",
      subtitle: "Static Business Websites",
      description: "Developed and maintained static websites showcasing financial services, investment tools, and user-friendly interfaces for wealth management.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      features: [
        "Financial services showcase",
        "Investment tools integration",
        "User-friendly interfaces",
        "Wealth management support"
      ],
      icon: <Globe className="w-8 h-8 text-neon-pink" />,
      gradient: "from-pink-500 to-red-600"
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcase of my work building scalable web applications and leading development teams
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="glass-card p-8 rounded-2xl hover-lift opacity-0 animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Header */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.gradient} bg-opacity-10`}>
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-foreground mb-1">
                      {project.title}
                    </h3>
                    <p className="text-sm text-primary font-medium">
                      {project.subtitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-foreground mb-3">Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex}
                      className="skill-pill text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  size="sm"
                  className="flex items-center gap-2 hover:bg-primary hover:text-white transition-all duration-300"
                >
                  <ExternalLink size={14} />
                  View Project
                </Button>
                <Button 
                  variant="ghost" 
                  size="sm"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Github size={14} />
                  Source Code
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;