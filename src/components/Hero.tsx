import { Button } from "@/components/ui/button";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import heroImage from "@/assets/hero-bg.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center animate-fade-in">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            {/* <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-4">
              <span className="text-sm font-medium text-primary">Available for Opportunities</span>
            </div> */}
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight animate-fade-in">
              Hi, I'm <span className="gradient-text">Muhammad Farhan</span>
            </h1>
            <h2 className="text-3xl md:text-5xl font-bold text-foreground animate-slide-up">
              React Native Developer
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed animate-fade-in">
              Crafting premium mobile experiences with React Native. Specialized
              in building high-performance iOS & Android applications that users
              love.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 animate-slide-up">
            {/* Download Resume */}
            <a href="/public/MuhammadFarhanResume.pdf" download>
              <Button
                variant="gradient"
                size="lg"
                className="min-w-[200px] hover-glow shadow-glow-sm"
              >
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </a>

            {/* Let's Talk */}
            <a href="mailto:mianfarhan4174@gmail.com">
              <Button
                variant="outline"
                size="lg"
                className="min-w-[200px] hover-glow"
              >
                <Mail className="mr-2 h-5 w-5" />
                Let's Talk
              </Button>
            </a>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 justify-center pt-8 animate-fade-in">
            <a
              href="https://github.com/MianFarhan333"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card border border-border hover:border-primary hover:shadow-glow-sm transition-all duration-300 hover-lift group"
              aria-label="GitHub"
            >
              <Github className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-farhan-52866a383/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full bg-card border border-border hover:border-primary hover:shadow-glow-sm transition-all duration-300 hover-lift group"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:mianfarhan4174@gmail.com"
              className="p-3 rounded-full bg-card border border-border hover:border-primary hover:shadow-glow-sm transition-all duration-300 hover-lift group"
              aria-label="Email"
            >
              <Mail className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex items-start justify-center p-2 shadow-glow-sm">
          <div className="w-1.5 h-3 bg-primary rounded-full animate-pulse" />
        </div>
      </div>

      {/* Floating gradient orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "2s" }}
      />
    </section>
  );
};

export default Hero;
