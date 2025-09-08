import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Linkedin, Github, MapPin } from "lucide-react";

const ContactSection = () => {
  const contactInfo = [
    {
      type: "Email",
      value: "greeshmasree02@gmail.com",
      href: "mailto:greeshmasree02@gmail.com",
      icon: Mail,
      color: "tech-blue"
    },
    {
      type: "LinkedIn",
      value: "linkedin.com/in/greeshma-chowdary",
      href: "https://linkedin.com/in/greeshma-chowdary",
      icon: Linkedin,
      color: "tech-purple"
    },
    {
      type: "GitHub",
      value: "github.com/Greeshma2005",
      href: "https://github.com/Greeshma2005",
      icon: Github,
      color: "tech-cyan"
    }
  ];

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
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
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Let's Get In Touch
          </h2>
          <p className="text-xl text-white mb-12">
            Ready to collaborate on your next project? I'd love to hear from you!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {contactInfo.map((contact, index) => (
              <Card key={index} className="p-6 bg-slate-800/80 backdrop-blur-sm border-slate-600/50 hover:bg-slate-700/80 transition-smooth group shadow-xl hover:shadow-2xl hover:shadow-blue-500/20">
                <div className="text-center">
                  <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-blue-400/20 flex items-center justify-center group-hover:bg-blue-400/30 transition-smooth">
                    <contact.icon className="w-6 h-6 text-blue-300" />
                  </div>
                  <h3 className="text-lg font-semibold text-blue-300 mb-2">
                    {contact.type}
                  </h3>
                  <Button 
                    variant="link" 
                    className="text-slate-300 hover:text-white p-0 h-auto text-sm"
                    asChild
                  >
                    <a href={contact.href} target="_blank" rel="noopener noreferrer">
                      {contact.value}
                    </a>
                  </Button>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-slate-800/80 backdrop-blur-sm border-slate-600/50 shadow-xl">
            <p className="text-white text-lg mb-6">
              Open to opportunities in Full-Stack Development, Frontend Development, and UI/UX Design
            </p>
            <Button 
              size="lg" 
              variant="secondary"
              className="px-8 py-6 text-lg font-semibold transition-bounce hover:scale-105 shadow-elegant bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white border-none"
              asChild
            >
              <a href="mailto:greeshmasree02@gmail.com">
                <Mail className="w-5 h-5 mr-2" />
                Send Email
              </a>
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;