import { Calendar, MapPin, Briefcase } from 'lucide-react';

const Experience = () => {
  const experience = {
    title: "Front end Developer",
    company: "Cotyledon Technologies Pvt-Ltd",
    location: "Chennai, India",
    period: "Jul 2022 – Present",
    achievements: [
      "Built and optimized responsive, cross-device user interfaces with React and Redux, improving page load performance by 40%",
      "Integrated RESTful APIs and implemented role-based authentication to deliver secure, scalable, and seamless data-driven experiences",
      "Enhanced usability and performance of web applications through efficient state management and modern UI best practices"
    ]
  };

  return (
    <section id="experience" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary"></div>
            
            {/* Experience Card */}
            <div className="relative pl-20 opacity-0 animate-slide-in-right">
              {/* Timeline Dot */}
              <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background animate-pulse-glow"></div>
              
              {/* Content */}
              <div className="glass-card p-8 rounded-2xl hover-lift">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {experience.title}
                    </h3>
                    <div className="flex items-center gap-2 text-primary mb-1">
                      <Briefcase size={18} />
                      <span className="font-semibold text-lg">{experience.company}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:items-end gap-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} />
                      <span className="font-mono">{experience.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{experience.location}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-border pt-6">
                  <h4 className="text-lg font-semibold mb-4 text-foreground">Key Achievements:</h4>
                  <ul className="space-y-3">
                    {experience.achievements.map((achievement, index) => (
                      <li 
                        key={index}
                        className="flex items-start gap-3 opacity-0 animate-slide-in-left"
                        style={{ animationDelay: `${0.3 + index * 0.1}s` }}
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                        <p className="text-muted-foreground leading-relaxed">{achievement}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;