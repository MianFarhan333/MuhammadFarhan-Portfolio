import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Github, ExternalLink, Smartphone } from "lucide-react";
import project1 from "@/assets/benzifi.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.jpg";

const Projects = () => {
  const projects = [
    {
      title: "E-Commerce Benzifi Mobile App",
      description:
        "Full-featured For vehicles modifications and sale purchase management., and user authentication. Built with React Native .",
      image: project1,
      tech: ["React Native", "Firebase", "Stripe", "Redux ,Expo"],
    },
    {
      title: "Matly App",
      description:
        " Daily tasks scheduling and scores output. Interactive charts and reminders to boost productivity.",
      image: project2,
      tech: ["React Native", "Zustand", "AsyncStorage", "Charts"],
    },
    {
      title: "Music League : Social Media App",
      description:
        "Music application for music, artists, playlists etc. Social features include following, liking, and sharing music with friends.",
      image: project3,
      tech: ["React Native", "Firebase", "Expo", "TypeScript"],
    },
    {
      title: "Office bell App",
      description:
        " Connection of an employee with office boys. Real-time notifications and order tracking.",
      image: project4,
      tech: [
        "React Native",
        "Push Notifications",
        "Firebase",
        "Expo",
        "TypeScript",
      ],
    },
  ];

  return (
    <section id="projects" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A showcase of mobile applications I've built with React Native
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden hover-lift border border-primary/10 bg-card shadow-lg hover:shadow-glow-md group transition-all duration-500"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-72 overflow-hidden bg-gradient-to-br from-card to-muted p-6">
                  <div className="phone-mockup h-full w-full max-w-[280px] mx-auto">
                    <div className="relative h-full rounded-3xl overflow-hidden border-4 border-foreground/20 shadow-2xl bg-background">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-contain"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-foreground/90 rounded-b-3xl" />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent pointer-events-none" />
                </div>

                <CardHeader className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2 flex items-center gap-2 group-hover:text-primary transition-colors">
                        <Smartphone className="h-5 w-5 text-primary animate-pulse" />
                        {project.title}
                      </CardTitle>
                      <CardDescription className="text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="text-xs bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
