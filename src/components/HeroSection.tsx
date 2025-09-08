import { Button } from "@/components/ui/button";
import { Github, Linkedin, Mail } from "lucide-react";

const HeroSection = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left side - Text content */}
          <div className="animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-bold mb-6 text-tech-blue-light leading-tight">
              Hi, I'm{" "}
              <span className="text-tech-blue-light">
                Greeshma Sri Velicheti
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white mb-8 leading-relaxed">
              a passionate Full-Stack Developer & UI/UX Enthusiast who loves building impactful web apps, creative designs, and solving coding challenges.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button 
                size="lg" 
                variant="secondary"
                onClick={() => scrollToSection("projects")}
                className="px-8 py-6 text-lg font-semibold transition-spring hover:scale-105 shadow-elegant hover:shadow-glow group bg-tech-blue hover:bg-tech-blue-dark text-white"
              >
                <span className="group-hover:animate-pulse">View My Work</span>
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="px-8 py-6 text-lg font-semibold bg-white/10 border-2 border-white/30 text-white hover:bg-white hover:text-slate-900 transition-spring backdrop-blur-sm"
              >
                Get In Touch
              </Button>
            </div>
            <div className="flex justify-center sm:justify-start space-x-4">
              <a 
                href="https://github.com/Greeshma2005" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-spring hover:scale-110 hover:-rotate-3 backdrop-blur-sm border border-white/20"
              >
                <Github className="w-6 h-6 text-white" />
              </a>
              <a 
                href="https://linkedin.com/in/greeshma-chowdary" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-spring hover:scale-110 hover:rotate-3 backdrop-blur-sm border border-white/20"
              >
                <Linkedin className="w-6 h-6 text-white" />
              </a>
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=greeshmasree02@gmail.com&su=Let's%20Connect&body=Hi%20Greeshma,%20I'd%20like%20to%20get%20in%20touch%20with%20you."
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white/10 hover:bg-white/20 transition-spring hover:scale-110 hover:-rotate-3 backdrop-blur-sm border border-white/20"
              >
                <Mail className="w-6 h-6 text-white" />
              </a>

            </div>
          </div>

          {/* Right side - Hero image */}
          <div className="animate-fade-in-scale flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-accent rounded-3xl blur-2xl opacity-30 animate-pulse-glow"></div>
              <img 
                src="/uploads/483133cf-a81e-4839-8113-c1dbb533708d.png" 
                alt="Developer working on laptop - illustration" 
                className="relative z-10 w-full max-w-lg animate-float rounded-3xl shadow-elegant"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;