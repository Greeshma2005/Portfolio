import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Award, Star } from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      institution: "Vignan's Institute of Information Technology",
      degree: "B.Tech CSE",
      grade: "CGPA 9.23",
      icon: GraduationCap,
      side: "left"
    },
    {
      institution: "Sri Chaitanya Junior College",
      degree: "Intermediate",
      grade: "92.2%",
      icon: Award,
      side: "right"
    }
  ];

  return (
    <section id="education" className="py-20 bg-slate-900 relative overflow-hidden">
      {/* Starry Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"></div>
        {/* Stars */}
        {[...Array(40)].map((_, i) => (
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
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Education
          </h2>
          
          {/* Timeline Container */}
          <div className="relative">
            {/* Central Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px">
              <div className="h-full bg-gradient-to-b from-blue-400 via-purple-400 to-cyan-400 opacity-60"></div>
              {/* Dotted overlay */}
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 h-full w-px border-l-2 border-dashed border-white/30"></div>
            </div>
            
            {/* Education Items */}
            <div className="space-y-24">
              {education.map((edu, index) => (
                <div key={index} className="relative">
                  {/* Star Marker */}
                  <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 top-1/2">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center shadow-lg shadow-blue-400/50 animate-pulse">
                      <Star className="w-4 h-4 text-white fill-white" />
                    </div>
                    <div className="absolute inset-0 w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full blur-md opacity-50 animate-pulse"></div>
                  </div>
                  
                  {/* Education Card */}
                  <div className={`flex ${edu.side === 'left' ? 'justify-start' : 'justify-end'}`}>
                    <div className={`w-full max-w-md ${edu.side === 'left' ? 'mr-12' : 'ml-12'}`}>
                      <Card className="p-6 bg-slate-800/80 backdrop-blur-sm border-slate-600/50 shadow-xl hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-105 group">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="p-3 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 group-hover:from-blue-400/30 group-hover:to-purple-400/30 transition-all">
                            <edu.icon className="w-6 h-6 text-blue-300" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-blue-300 group-hover:text-blue-200 transition-colors">
                              {edu.institution}
                            </h3>
                            <p className="text-slate-400 text-sm">{edu.degree}</p>
                          </div>
                        </div>
                        
                        <div className="flex justify-center">
                          <Badge 
                            variant="secondary" 
                            className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-200 border-blue-400/30 px-4 py-2 text-sm font-semibold"
                          >
                            <GraduationCap className="w-4 h-4 mr-2" />
                            {edu.grade}
                          </Badge>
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

export default EducationSection;