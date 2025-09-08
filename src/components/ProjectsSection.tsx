import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Image } from "lucide-react";

const ProjectsSection = () => {
const projects = [
    {
      title: "ReuseHub – A Sustainable Donation Platform (MERN)",
      description: "Full-stack donation platform promoting sustainability with authentication, email notifications, donor-requester communication, and Mapbox-based location mapping.",
      tech: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS", "JWT", "Nodemailer", "Mapbox"],
      github: "https://github.com/Greeshma2005/REUSEHUB",
      demo: "https://reusehub-six.vercel.app/",
      category: "Full-Stack",
      image: "/uploads/de84a46e-289f-45ac-82a0-c46a2430f498.png"
    },
    {
      title: "People Management Dashboard – CRUD System (MEAN)",
      description: "Employee management system with CRUD operations, dashboards, and role-based access control.",
      tech: ["MongoDB", "Express.js", "Angular", "Node.js", "Bootstrap"],
      github: "https://github.com/Greeshma2005/People-Management",
      demo: "https://people-management-pi.vercel.app/dashboard",
      category: "Full-Stack",
      image: "/uploads/2e6f7895-ff3b-4d32-bab1-6c8cada6f037.png"
    },
    {
      title: "CodeTime – Coding Analytics Tool",
      description: "Tracks and visualizes time spent on coding platforms like CodeChef and LeetCode with interactive charts and insights.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Chart.js", "JavaScript", "HTML", "CSS", "Chrome Extensions (Manifest V3)"],
      github: "https://github.com/Greeshma2005/CodeTime",
      category: "Analytics",
      image: "/uploads/f8807223-2dfa-4ef2-b0bf-1fedb651f957.png"
    },
    {
      title: "Weather Predictor – Forecasting Application",
      description: "Responsive app providing real-time weather forecasts using open APIs.",
      tech: ["HTML", "CSS", "JavaScript", "OpenWeather API"],
      github: "https://github.com/Greeshma2005/Weather-Website",
      demo: "https://greeshma2005.github.io/Weather-Website/",
      category: "Web App",
      image: "/uploads/acd3a567-3b87-4ac8-b2ed-db7c9405213b.png"
    },
    {
      title: "Text Analyzer – Utility Tool",
      description: "Lightweight text analysis tool offering word/character count, case conversion, and readability checks.",
      tech: ["React.js", "Tailwind CSS", "JavaScript"],
      github: "https://github.com/Greeshma2005/Text-Analyzer",
      demo: "https://smart-text-analyzer.netlify.app/",
      category: "Utility",
      image: "/uploads/9de3b9f4-4480-4675-8a2a-1f51bd6da399.png"
    },
    {
      title: "Library Management System",
      description: "Digital library system with CRUD operations for managing books, users, and borrow/return features.",
      tech: ["MySQL", "PHP", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Greeshma2005/Library-Management-System",
      category: "System",
      image: "/uploads/065b0712-a12f-4bb8-97cd-6629cd7b38eb.png"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-background relative overflow-hidden">
      <div className="absolute inset-0 pattern-mesh opacity-10" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Featured Projects
            </h2>
            <p className="text-xl text-foreground/80 max-w-2xl mx-auto">
              A showcase of my latest work in full-stack development, UI/UX design, and innovative web solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group glass border-border/50 shadow-card hover:shadow-glow transition-spring hover:scale-[1.02] overflow-hidden animate-fade-in-scale" style={{animationDelay: `${index * 0.1}s`}}>
                {/* Project Image */}
                {project.image && (
                  <div className="relative overflow-hidden rounded-t-lg">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                )}
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Badge variant="secondary" className="bg-tech-purple/20 text-tech-purple border-tech-purple/30 backdrop-blur-sm">
                      {project.category}
                    </Badge>
                    <div className="w-10 h-10 bg-tech-blue/20 rounded-xl flex items-center justify-center group-hover:bg-tech-blue/30 transition-smooth group-hover:rotate-12">
                      <Image className="w-5 h-5 text-tech-blue" />
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold mb-3 text-foreground group-hover:text-tech-purple transition-smooth line-clamp-2">
                    {project.title}
                  </h3>
                  
                  <p className="text-foreground/70 mb-4 leading-relaxed text-sm line-clamp-3">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1 mb-6">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs py-1 px-2 bg-muted/50">
                        {tech}
                      </Badge>
                    ))}
                    {project.tech.length > 4 && (
                      <Badge variant="outline" className="text-xs py-1 px-2 bg-muted/50">
                        +{project.tech.length - 4}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex gap-2">
                    {project.github && (
                      <Button variant="outline" size="sm" asChild className="flex-1 text-xs hover:bg-tech-blue/10 hover:border-tech-blue/50">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-3 h-3 mr-1" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button size="sm" asChild className="flex-1 text-xs bg-tech-purple hover:bg-tech-purple/90">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-3 h-3 mr-1" />
                          Live
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;