import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Calendar, Star, Briefcase } from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      title: "Frontend Developer Intern",
      company: "Metasynk",
      location: "UAE Market",
      period: "May 2025 - July 2025",
      description: "I worked as a Frontend Developer Intern at Metasynk, where I contributed to developing a fintech application. My role focused on building and refining user interfaces using React Native and Tailwind CSS, ensuring responsiveness and smooth user experience. I collaborated with the frontend and design team to deliver scalable and user-friendly solutions tailored for the UAE market.",
      skills: ["React Native", "Tailwind CSS", "Frontend Development", "Fintech", "UI/UX"],
      side: "left"
    },
    {
      title: "Social Media Lead",
      company: "GeeksforGeeks Student Chapter VIIT",
      location: "VIIT",
      period: "April 2025 - Present",
      description: "Leading social media initiatives for the GeeksforGeeks Student Chapter at VIIT, I organize technical events, promote educational content, and build a strong tech community. My responsibilities include content creation, community engagement, event coordination, and connecting students with learning opportunities in technology and programming.",
      skills: ["Leadership", "Community Building", "Content Creation", "Event Management", "Social Media Strategy"],
      side: "right"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Starry Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>
        {/* Stars */}
        {[...Array(60)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-white">
            Experience
          </h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px">
              <div className="h-full bg-gradient-to-b from-blue-400 via-purple-400 to-cyan-400 opacity-60"></div>
              {/* Dotted overlay */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-px border-l-2 border-dashed border-white/30"></div>
            </div>
            
            {/* Experience Items */}
            <div className="space-y-24">
              {experiences.map((exp, index) => (
                <div key={index} className="relative">
                  {/* Glowing Star Marker */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg shadow-blue-400/50 animate-pulse">
                      <Star className="w-6 h-6 text-white fill-white" />
                    </div>
                    <div className="absolute inset-0 w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-md opacity-50 animate-pulse"></div>
                  </div>
                  
                  {/* Floating Experience Card */}
                  <div className={`flex ${exp.side === 'left' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-full max-w-lg ${exp.side === 'left' ? 'mr-16' : 'ml-16'}`}>
                      <Card className="p-8 bg-slate-800/90 backdrop-blur-sm border-slate-600/50 shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-105 group relative overflow-hidden">
                        {/* Card Glow Effect */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-400/5 to-purple-400/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                        
                        <div className="relative z-10">
                          {/* Header */}
                          <div className="flex items-start gap-4 mb-6">
                            <div className="p-3 rounded-2xl bg-gradient-to-r from-blue-400/20 to-purple-400/20 group-hover:from-blue-400/30 group-hover:to-purple-400/30 transition-all">
                              <Briefcase className="w-6 h-6 text-blue-300" />
                            </div>
                            <div className="flex-1">
                              <h3 className="text-xl font-bold text-blue-300 group-hover:text-blue-200 transition-colors mb-1">
                                {exp.title}
                              </h3>
                              <p className="text-slate-300 font-medium">{exp.company}</p>
                            </div>
                          </div>
                          
                          {/* Badges */}
                          <div className="flex flex-wrap gap-3 mb-6">
                            <Badge variant="secondary" className="bg-slate-700/50 text-blue-200 border-blue-400/30 flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {exp.location}
                            </Badge>
                            <Badge variant="outline" className="bg-slate-700/30 text-purple-200 border-purple-400/30 flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {exp.period}
                            </Badge>
                          </div>
                          
                          {/* Description */}
                          <p className="text-slate-300 leading-relaxed mb-6 text-sm">
                            {exp.description}
                          </p>
                          
                          {/* Skills */}
                          <div className="flex flex-wrap gap-2">
                            {exp.skills.map((skill) => (
                              <Badge key={skill} variant="default" className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-200 border-blue-400/30 text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </Card>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;