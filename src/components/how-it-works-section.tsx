import { Card } from "@/components/ui/card";
import { MessageCircle, Wand2, Download } from "lucide-react";

export function HowItWorksSection() {
  const steps = [
    {
      icon: MessageCircle,
      title: "Chat About Your Experience",
      description:
        "Simply tell our AI about your work history, skills, and career goals in natural conversation.",
    },
    {
      icon: Wand2,
      title: "AI Creates Your Resume",
      description:
        "Our intelligent system crafts a professional resume tailored to your industry and experience level.",
    },
    {
      icon: Download,
      title: "Download & Apply",
      description:
        "Get your polished resume in pdf formats and start applying to your dream jobs immediately.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Creating your perfect resume has never been easier. Follow these
            simple steps to get started.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card
              key={index}
              className="p-8 text-center relative bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300"
            >
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {index + 1}
                </div>
              </div>

              <div className="mb-6 flex justify-center">
                <div className="w-16 h-16 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                  <step.icon className="w-8 h-8 text-primary" />
                </div>
              </div>

              <h3 className="text-xl font-semibold font-heading mb-4">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
