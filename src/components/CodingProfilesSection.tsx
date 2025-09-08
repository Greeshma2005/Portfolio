import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Trophy, Target, Github, Code } from "lucide-react";

const CodingProfilesSection = () => {
  const profiles = [
    {
      platform: "CodeChef",
      handle: "@greeshu02",
      link: "https://www.codechef.com/users/greeshu02",
      description: "Competitive programming platform where I solve algorithmic challenges and participate in contests.",
      stats: "Active Problem Solver",
      iconSrc: "/uploads/da5a9e4f-e54b-49d4-a60a-6c66040f487f.png",
      color: "tech-orange"
    },
    {
      platform: "LeetCode", 
      handle: "@greeshu02",
      link: "https://leetcode.com/u/greeshu02/",
      description: "Practicing data structures, algorithms, and preparing for technical interviews.",
      stats: "Regular Practice",
      iconSrc: "/uploads/865edffd-d7c7-467f-991f-efa75f569d85.png",
      color: "tech-emerald"
    }
  ];

  return (
    <section id="coding-profiles" className="py-20 relative overflow-hidden">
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
      
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Coding Journey
            </h2>
            <p className="text-xl text-white max-w-2xl mx-auto">
              Follow my progress across different coding platforms where I challenge myself with algorithms, 
              contribute to open source, and continuously learn new technologies.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {profiles.map((profile, index) => (
              <Card key={index} className="group bg-slate-800/90 border-slate-600/50 hover:border-purple-400/50 transition-spring hover:scale-105 animate-fade-in-scale shadow-2xl hover:shadow-purple-500/20" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="p-8 text-center">
                  <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-r from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-6 group-hover:bg-gradient-to-r group-hover:from-purple-500/30 group-hover:to-blue-500/30 transition-smooth border border-purple-400/30">
                    <img 
                      src={profile.iconSrc} 
                      alt={`${profile.platform} icon`}
                      className="w-10 h-10 group-hover:scale-110 transition-transform object-contain"
                    />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-3">
                    {profile.platform}
                  </h3>
                  
                  <p className="text-slate-300 text-sm mb-6 leading-relaxed">
                    {profile.description}
                  </p>
                  
                  <Badge variant="secondary" className="mb-6 bg-purple-500/20 text-purple-200 border-purple-400/30">
                    <Code className="w-3 h-3 mr-1" />
                    {profile.stats}
                  </Badge>
                  
                  <Button 
                    variant="outline" 
                    className="w-full text-white border-purple-400/50 hover:bg-purple-500/20 hover:border-purple-400 transition-spring"
                    asChild
                  >
                    <a href={profile.link} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Visit Profile
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodingProfilesSection;