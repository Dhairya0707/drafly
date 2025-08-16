import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building2, Users, Award } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold font-heading">
                Built with ❤️ by{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Dreambit Labs
                </span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Drafly is your AI-powered resume builder that makes creating
                professional resumes as easy as chatting with a friend.
              </p>
            </div>

            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                Instead of filling out boring forms or rigid templates, just
                talk naturally and let Drafly collect your career details step
                by step. Our AI then enhances, formats, and generates a
                beautiful resume ready to download.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our mission is simple: give every job seeker fast, free, and
                professional resume creation with the power of AI.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Drafly is created by{" "}
                <span className="font-semibold">Dhairya Darji</span> at Dreambit
                Labs — a studio focused on building simple, smart, and impactful
                digital solutions.
              </p>
            </div>

            <a href="https://www.linkedin.com/company/the-dreambit-labs/">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Learn More About Drafly
              </Button>
            </a>
          </div>

          <div className="space-y-6">
            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold font-heading">AI-Powered</h3>
                  <p className="text-sm text-muted-foreground">
                    Smart resume generation
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Using advanced AI, Drafly helps you capture your story, enhance
                your wording, and structure resumes that stand out.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold font-heading">User-Friendly</h3>
                  <p className="text-sm text-muted-foreground">
                    Chat-based experience
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground">
                No forms, no confusion — just a natural conversation where you
                decide what to include in your resume.
              </p>
            </Card>

            <Card className="p-6 bg-card/50 backdrop-blur-sm">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold font-heading">
                    Professional Quality
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Polished, ready-to-use resumes
                  </p>
                </div>
              </div>
              <p className="text-muted-foreground">
                Drafly ensures your resume looks professional and
                recruiter-ready, with easy export to PDF.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
