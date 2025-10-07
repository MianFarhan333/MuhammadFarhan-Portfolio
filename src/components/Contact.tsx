import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Github, Linkedin, Send } from "lucide-react";
import { toast } from "sonner";
import { useRef } from "react";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const form = useRef();
  const SERVICE_ID = "service_9x9vshw"; // 👈 Replace with EmailJS Service ID
  const TEMPLATE_ID = "template_f0a7pg6"; // 👈 Replace with EmailJS Template ID
  const PUBLIC_KEY = "6daY8cLT1Ow5WOFzi"; // 👈 Replace with EmailJS Public Key

  const handleSubmit = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
      .then(() => {
        toast.success("Message sent successfully ✅");
        form.current.reset();
      })
      .catch((error) => {
        console.error("FAILED...", error);
        toast.error("Failed to send ❌ " + error.text);
      });
  };

  const socialLinks = [
    {
      name: "Email",
      icon: <Mail className="h-5 w-5" />,
      url: "mailto:mianfarhan4174@gmail.com",
      handle: "mianfarhan4174@gmail.com",
    },
    {
      name: "GitHub",
      icon: <Github className="h-5 w-5" />,
      url: "https://github.com/MianFarhan333",
      handle: "MianFarhan333",
    },
    {
      name: "LinkedIn",
      icon: <Linkedin className="h-5 w-5" />,
      url: "https://www.linkedin.com/in/muhammad-farhan-52866a383/",
      handle: "Muhammad Farhan",
    },
  ];

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Let's discuss your next project or just say hello
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="shadow-lg border border-primary/10 bg-card hover:border-primary/30 hover-lift animate-slide-in-left">
              <CardHeader>
                <CardTitle className="text-2xl">Send a Message</CardTitle>
                <CardDescription className="text-muted-foreground">
                  Fill out the form and I'll get back to you as soon as possible
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* 👇 Ref connect kiya */}
                <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="from_name">Name</Label>
                    <Input
                      id="from_name"
                      name="from_name" // 👈 Updated
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="from_email">Email</Label>
                    <Input
                      id="from_email"
                      name="from_email" // 👈 Updated
                      type="email"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message" // 👈 Same as template
                      placeholder="Tell me about your project..."
                      rows={5}
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    className="w-full shadow-glow-sm hover:shadow-glow-md"
                    variant="gradient"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Social Links & Info */}
            <div className="space-y-6 animate-slide-in-right">
              <Card className="shadow-lg border border-primary/10 bg-card hover:border-primary/30 transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-2xl">Connect With Me</CardTitle>
                  <CardDescription className="text-muted-foreground">
                    Find me on these platforms
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 rounded-lg bg-muted border border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 group hover-glow"
                    >
                      <div className="p-3 rounded-lg bg-card border border-border group-hover:border-primary group-hover:shadow-glow-sm transition-all">
                        <div className="text-primary">{link.icon}</div>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">
                          {link.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {link.handle}
                        </p>
                      </div>
                    </a>
                  ))}
                </CardContent>
              </Card>

              <Card className="shadow-lg border-none bg-gradient-to-br from-primary via-secondary to-accent text-white overflow-hidden relative animate-glow-pulse">
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-white/5 to-transparent" />
                <CardContent className="p-8 text-center space-y-4 relative z-10">
                  <h3 className="text-2xl font-bold">Available for Work</h3>
                  <p className="text-white/90">
                    I'm currently available for freelance projects and full-time
                    opportunities
                  </p>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="mt-4 shadow-glow-sm hover:shadow-glow-md"
                    asChild
                  >
                    <a href="mailto:mianfarhan4174@gmail.com">
                      Schedule a Call
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
