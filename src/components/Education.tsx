import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "Diploma in Co-operative Management",
      abbreviation: "DCM",
      institution: "Institute of Co-operative Management",
      location: "Nagercoil",
      period: "2018-2019",
      type: "Diploma"
    },
    {
      degree: "Bachelor of Computer Application",
      abbreviation: "BCA",
      institution: "Nesamony Memorial Christian College Arts & Science",
      university: "Manonmaniam Sundaranar University",
      location: "Tamil Nadu",
      period: "2015-2018",
      type: "Bachelor's"
    }
  ];

  return (
    <section id="education" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            <span className="gradient-text">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Academic foundation in computer applications and management
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-primary hidden md:block"></div>
            
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div 
                  key={index}
                  className="relative md:pl-20 opacity-0 animate-slide-in-right"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background animate-pulse-glow hidden md:block"></div>
                  
                  {/* Education Card */}
                  <div className="glass-card p-8 rounded-2xl hover-lift">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
                      <div className="flex items-start gap-4 mb-4 lg:mb-0">
                        <div className="p-3 rounded-xl bg-primary/10 flex-shrink-0">
                          <GraduationCap className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="text-xl font-bold text-foreground">
                              {edu.abbreviation}
                            </h3>
                            <span className="px-3 py-1 bg-primary/20 text-primary text-sm font-medium rounded-full">
                              {edu.type}
                            </span>
                          </div>
                          <p className="text-lg text-muted-foreground mb-1">
                            {edu.degree}
                          </p>
                          <p className="text-primary font-semibold">
                            {edu.institution}
                          </p>
                          {edu.university && (
                            <p className="text-sm text-muted-foreground">
                              ({edu.university})
                            </p>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex flex-col gap-2 text-sm text-muted-foreground lg:items-end">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span className="font-mono">{edu.period}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin size={16} />
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Education Summary */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-6 glass-card px-8 py-6 rounded-2xl opacity-0 animate-slide-in-up delay-500">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">BCA</div>
              <div className="text-sm text-muted-foreground">Computer Applications</div>
            </div>
            <div className="w-px h-12 bg-border"></div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-1">DCM</div>
              <div className="text-sm text-muted-foreground">Management</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;