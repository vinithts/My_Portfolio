import { 
  Code2, 
  Database, 
  Wrench, 
  Palette, 
  Globe,
  FileCode,
  Layers,
  Zap,
  Server,
  GitBranch,
  TestTube,
  Smartphone
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Development",
      icon: <Globe className="w-8 h-8 text-skill-orange" />,
      skills: [
        { name: "HTML5", icon: <FileCode /> },
        { name: "CSS3", icon: <Palette /> },
        { name: "React.js", icon: <Code2 /> },
        { name: "Redux", icon: <Layers /> },
        { name: "Material UI", icon: <Smartphone /> },
        { name: "TypeScript", icon: <Code2 /> },
        { name: "JavaScript", icon: <Zap /> }
      ],
      color: "skill-orange"
    },
    {
      title: "Backend Development", 
      icon: <Server className="w-8 h-8 text-skill-emerald" />,
      skills: [
        { name: "Node.js", icon: <Server /> },
        { name: "Express", icon: <Zap /> },
        { name: "MySQL", icon: <Database /> },
        { name: "RESTful APIs", icon: <Globe /> }
      ],
      color: "skill-emerald"
    },
    {
      title: "Tools & Technologies",
      icon: <Wrench className="w-8 h-8 text-skill-violet" />,
      skills: [
        { name: "Git", icon: <GitBranch /> },
        { name: "GitHub", icon: <GitBranch /> },
        { name: "Postman", icon: <TestTube /> },
        { name: "Testing", icon: <TestTube /> },
        { name: "Deployment", icon: <Wrench /> }
      ],
      color: "skill-violet"
    },
    {
      title: "Design & UI/UX",
      icon: <Palette className="w-8 h-8 text-skill-rose" />,
      skills: [
        { name: "Responsive Design", icon: <Smartphone /> },
        { name: "Cross-browser Compatibility", icon: <Globe /> },
        { name: "UI/UX Principles", icon: <Palette /> },
        { name: "Modern UI Practices", icon: <Layers /> }
      ],
      color: "skill-rose"
    }
  ];

  const allSkills = [
    { name: "React.js", level: 95, color: "bg-skill-orange", icon: <Code2 className="w-5 h-5" /> },
    { name: "JavaScript", level: 90, color: "bg-skill-amber", icon: <Zap className="w-5 h-5" /> },
    { name: "TypeScript", level: 85, color: "bg-skill-violet", icon: <Code2 className="w-5 h-5" /> },
    { name: "Redux", level: 88, color: "bg-skill-rose", icon: <Layers className="w-5 h-5" /> },
    { name: "HTML5/CSS3", level: 95, color: "bg-skill-teal", icon: <FileCode className="w-5 h-5" /> },
    { name: "Node.js", level: 80, color: "bg-skill-emerald", icon: <Server className="w-5 h-5" /> },
    { name: "MySQL", level: 75, color: "bg-skill-violet", icon: <Database className="w-5 h-5" /> },
    { name: "Git", level: 85, color: "bg-skill-orange", icon: <GitBranch className="w-5 h-5" /> }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Expertise in modern web technologies and development practices
          </p>
        </div>

        {/* Skill Categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <div 
              key={index}
              className="glass-card p-6 rounded-2xl hover-lift opacity-0 animate-slide-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 rounded-xl bg-primary/10">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  {category.title}
                </h3>
              </div>
              
               <div className="flex flex-wrap gap-2">
                 {category.skills.map((skill, skillIndex) => (
                   <span 
                     key={skillIndex}
                     className="skill-pill opacity-0 animate-slide-in-left flex items-center gap-2"
                     style={{ animationDelay: `${0.2 + skillIndex * 0.05}s` }}
                   >
                     <span className="w-4 h-4">{skill.icon}</span>
                     {skill.name}
                   </span>
                 ))}
               </div>
             </div>
           ))}
         </div>

         {/* Skill Proficiency Bars */}
         <div className="max-w-4xl mx-auto">
           <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
             Proficiency Levels
           </h3>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
             {allSkills.map((skill, index) => (
               <div 
                 key={index}
                 className="opacity-0 animate-slide-in-up"
                 style={{ animationDelay: `${0.5 + index * 0.05}s` }}
               >
                 <div className="flex justify-between items-center mb-2">
                   <div className="flex items-center gap-2">
                     {skill.icon}
                     <span className="text-foreground font-medium">{skill.name}</span>
                   </div>
                   <span className="text-sm text-muted-foreground font-mono">{skill.level}%</span>
                 </div>
                 
                 <div className="h-3 bg-muted rounded-full overflow-hidden">
                   <div 
                     className={`h-full ${skill.color} rounded-full transition-all duration-1000 ease-out`}
                     style={{ 
                       width: `${skill.level}%`,
                       animationDelay: `${0.8 + index * 0.1}s`
                     }}
                   ></div>
                 </div>
               </div>
             ))}
           </div>
        </div>

        {/* Years of Experience Badge */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 glass-card px-8 py-4 rounded-full opacity-0 animate-slide-in-up delay-500">
            <div className="text-4xl font-bold gradient-text">3+</div>
            <div className="text-left">
              <div className="text-lg font-semibold text-foreground">Years</div>
              <div className="text-sm text-muted-foreground">Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;