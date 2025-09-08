import { Card } from "@/components/ui/card";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-primary bg-clip-text text-transparent">
            About Me
          </h2>
          <Card className="p-8 md:p-12 bg-gradient-card border-border/50 shadow-card">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <p className="text-sm leading-relaxed text-foreground/90">
                  Hi, I'm Greeshma Sri Velicheti, a Computer Science Engineering student at Vignan's Institute of Information Technology, passionate about coding, problem-solving, and creating impactful technology solutions. I love tackling challenging problems and transforming ideas into real-world applications through logical thinking and creativity.
                </p>
                <p className="text-sm leading-relaxed text-foreground/90">
                  As the Social Media Lead at the GeeksforGeeks Student Chapter VIIT, I contribute to building a strong tech community by organizing initiatives, promoting technical knowledge, and connecting with fellow learners. This role has enhanced my leadership, communication, and teamwork skills alongside my technical growth.
                </p>
                <p className="text-sm leading-relaxed text-foreground/90">
                  I am a dedicated Full-Stack Web Developer and UI/UX Designer, with experience in building scalable applications, designing user-friendly interfaces, and delivering practical solutions. My journey includes multiple full-stack projects, internship-based mobile app development, and creative UI/UX designs.
                </p>
                <p className="text-sm leading-relaxed text-foreground/90">
                  Driven by curiosity and a constant desire to learn, I enjoy exploring new tools and technologies, improving my skills every day, and creating projects that leave a positive impact.
                </p>
              </div>
              <div className="flex justify-center lg:justify-end">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-secondary rounded-3xl blur-2xl opacity-20 animate-pulse-glow"></div>
                  <img 
                    src="/uploads/217f6478-e0c7-4fb9-8086-a2e9b1d4ef85.png" 
                    alt="Greeshma Sri Velicheti"
                    className="relative z-10 w-80 h-80 object-cover rounded-3xl border-2 border-tech-blue/30 shadow-elegant"
                  />
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;