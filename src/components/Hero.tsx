import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-2/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-neon-purple/20 rounded-full blur-3xl animate-float delay-200" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-neon-cyan/20 rounded-full blur-2xl animate-float delay-400" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          {/* Main Content */}
          <div className="opacity-0 animate-slide-in-up">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              <span className="block">VINITH TS</span>
              <span className="block gradient-text text-4xl sm:text-5xl lg:text-6xl mt-2">
                FRONT END DEVELOPER
              </span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto opacity-0 animate-slide-in-up delay-200">
              Building scalable, high-performance web applications with 
              <span className="neon-blue"> React</span>, 
              <span className="neon-purple"> Redux</span>, and 
              <span className="neon-cyan"> JavaScript</span>
            </p>

            {/* Contact Info */}
            <div className="flex flex-wrap justify-center gap-6 mb-8 opacity-0 animate-slide-in-up delay-300">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Mail size={18} className="text-primary" />
                <span className="font-mono text-sm">tsvinith@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Phone size={18} className="text-primary" />
                <span className="font-mono text-sm">+91 9486810773</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-12 opacity-0 animate-slide-in-up delay-400">
              <Button 
                onClick={() => scrollToSection('projects')}
                className="bg-gradient-primary hover:opacity-90 text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                View My Work
              </Button>
              <Button 
                variant="outline"
                onClick={() => scrollToSection('contact')}
                className="border-primary text-primary hover:bg-primary hover:text-white px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center gap-6 mb-12 opacity-0 animate-slide-in-up delay-500">
              <a 
                href="https://github.com/vinithts" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass-card rounded-full hover-lift hover-glow transition-all duration-300"
              >
                <Github size={24} className="text-foreground hover:text-primary" />
              </a>
              <a 
                href="https://www.linkedin.com/in/vinith-ts-800752258" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 glass-card rounded-full hover-lift hover-glow transition-all duration-300"
              >
                <Linkedin size={24} className="text-foreground hover:text-primary" />
              </a>
              <a 
                href="mailto:tsvinith@gmail.com"
                className="p-3 glass-card rounded-full hover-lift hover-glow transition-all duration-300"
              >
                <Mail size={24} className="text-foreground hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          {/* <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-slide-in-up delay-600">
            <button 
              onClick={() => scrollToSection('about')}
              className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors animate-pulse-glow"
            >
              <span className="text-sm font-medium">Scroll Down</span>
              <ArrowDown size={20} className="animate-bounce" />
            </button>
          </div> */}
        </div>
      </div>
    </section>
  );
};

export default Hero;