import { Card, CardContent } from "@/components/ui/card";
import { Code2, Smartphone, Zap } from "lucide-react";
import profileImage from "../assets/IMG_1706 2.jpg";

const About = () => {
  const highlights = [
    {
      icon: <Smartphone className="h-6 w-6" />,
      title: "Mobile First",
      description: "Specialized in cross-platform mobile development with React Native"
    },
    {
      icon: <Code2 className="h-6 w-6" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable code following best practices"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Performance",
      description: "Optimizing apps for smooth 60fps experiences"
    }
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="gradient-text">Me</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Turning ideas into reality through mobile applications
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center animate-slide-in-left">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-glow-pulse" />
                <div className="relative rounded-2xl overflow-hidden border border-primary/20">
                  <img 
                    src={profileImage} 
                    alt="Mian Farhan - React Native Developer"
                    className="relative rounded-2xl w-90 h-100 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>

            {/* About Content */}
            <div className="space-y-6 animate-slide-in-right">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">My Journey</h3>
                <p className="text-muted-foreground leading-relaxed text-lg">
                  Hi,my name is <span className="text-foreground font-semibold">Farhan Shafique</span> I am passionate about building high-performance, user-centric mobile applications with modern technologies. With 1+ year of experience, I specialize in React Native, JavaScript, and TypeScript, crafting scalable and maintainable cross-platform architectures. My work focuses on creating smooth, native-like experiences, optimizing application performance and bundle size, and ensuring robust state management.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                 I thrive in developing dynamic mobile UIs using native components and libraries like React Navigation, while ensuring predictable and efficient state management with Redux Toolkit (RTK), Zustand, and React Query/TanStack Query. Experienced in integrating Firebase (Authentication, Cloud Firestore, Cloud Functions), and other backend-as-a-service platforms for real-time features, push notifications, and secure authentication workflows.
                </p>
              </div>

              {/* Highlights */}
              <div className="grid gap-4 pt-4">
                {highlights.map((item, index) => (
                  <Card 
                    key={index} 
                    className="border border-primary/10 bg-card hover:border-primary/30 shadow-lg hover-lift hover-glow transition-all duration-300"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <CardContent className="flex items-start gap-4 p-5">
                      <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-secondary text-white shadow-glow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold mb-1 text-foreground">{item.title}</h4>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
