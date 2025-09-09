import { Code2, Lightbulb, Users, Zap } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code2 className="w-8 h-8 text-neon-blue" />,
      title: "3+ Years Experience",
      description: "Expert in React, Redux, and modern JavaScript frameworks"
    },
    {
      icon: <Zap className="w-8 h-8 text-neon-purple" />,
      title: "Performance Focused",
      description: "Improved page load performance by 40% through optimization"
    },
    {
      icon: <Users className="w-8 h-8 text-neon-cyan" />,
      title: "Team Leadership",
      description: "Led development teams and mentored junior developers"
    },
    {
      icon: <Lightbulb className="w-8 h-8 text-neon-pink" />,
      title: "Problem Solver",
      description: "Strong analytical skills with passion for clean, maintainable code"
    }
  ];

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Summary */}
          <div className="glass-card p-8 rounded-2xl mb-12 hover-lift">
            <p className="text-lg text-muted-foreground leading-relaxed text-center">
              Front-End Developer with <span className="text-primary font-semibold">3 years of experience</span> in 
              React, Redux, and JavaScript. Skilled in building scalable, high-performance web applications with 
              intuitive UI. Strong problem-solving abilities, collaborative mindset, and a passion for 
              clean, maintainable code and continuous learning.
            </p>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="glass-card p-6 rounded-xl hover-lift opacity-0 animate-slide-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    {highlight.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      {highlight.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Location */}
          <div className="text-center mt-12">
            <p className="text-muted-foreground text-lg">
              Based in <span className="text-primary font-semibold">Pallikaranai, Chennai</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;