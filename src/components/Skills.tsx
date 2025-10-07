import { Card, CardContent } from "@/components/ui/card";
import {
  Smartphone,
  Code2,
  Database,
  GitBranch,
  Layers,
  Zap,
  Cloud,
  Palette,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      name: "React Native",
      icon: <Smartphone className="h-8 w-8" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      name: "JavaScript",
      icon: <Code2 className="h-8 w-8" />,
      color: "from-yellow-500 to-orange-500",
    },
    {
      name: "TypeScript",
      icon: <Code2 className="h-8 w-8" />,
      color: "from-blue-600 to-blue-400",
    },
    {
      name: "Firebase",
      icon: <Database className="h-8 w-8" />,
      color: "from-orange-500 to-yellow-500",
    },
    {
      name: "Zustand",
      icon: <Layers className="h-8 w-8" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      name: "Redux",
      icon: <Layers className="h-8 w-8" />,
      color: "from-violet-600 to-purple-500",
    },
    {
      name: "Git",
      icon: <GitBranch className="h-8 w-8" />,
      color: "from-red-500 to-orange-500",
    },
    {
      name: "REST APIs",
      icon: <Cloud className="h-8 w-8" />,
      color: "from-green-500 to-emerald-500",
    },
    {
      name: "Expo",
      icon: <Zap className="h-8 w-8" />,
      color: "from-indigo-500 to-purple-500",
    },
    {
      name: "UI/UX",
      icon: <Palette className="h-8 w-8" />,
      color: "from-pink-500 to-rose-500",
    },
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Tools and technologies I use to bring ideas to life
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {skillCategories.map((skill, index) => (
              <Card
                key={index}
                className="group hover-lift hover-glow border border-primary/10 bg-card shadow-lg hover:shadow-glow-md transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                  <div
                    className={`p-4 rounded-xl bg-gradient-to-br ${skill.color} text-white shadow-glow-sm group-hover:scale-110 group-hover:shadow-glow-md transition-all duration-300`}
                  >
                    {skill.icon}
                  </div>
                  <h3 className="font-semibold text-sm text-foreground">
                    {skill.name}
                  </h3>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Skills */}
          <div className="mt-12 text-center animate-slide-up">
            <p className="text-muted-foreground mb-6 text-lg">
              Also experienced with:
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "AsyncStorage",
                "React Navigation",
                "Axios",
                "Jest",
                "React Query",
                "Animations",
                "Push Notifications",
                "Maps Integration",
                "Payment Integration",
                "Tailwind CSS",
                "Bootstrap",
                "Material UI",
              ].map((tech, i) => (
                <span
                  key={i}
                  className="px-5 py-2 bg-card border border-border rounded-full text-sm hover:border-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 cursor-default shadow-sm hover:shadow-glow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
