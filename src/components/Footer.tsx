import { Heart, Coffee, Code } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 bg-background border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4 text-foreground/80">
            <span>Turning</span>
            <Coffee className="w-4 h-4 text-tech-orange animate-bounce" />
            <span>into code since 2022.</span>
          </div>
          
          <div className="h-px w-24 bg-gradient-primary mx-auto mb-4"></div>
          
          <p className="text-foreground/60 text-sm">
            © 2025 Greeshma Sri Velicheti. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;