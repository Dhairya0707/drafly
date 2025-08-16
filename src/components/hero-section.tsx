import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Send, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export function HeroSection() {
  const router = useRouter();
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-heading leading-tight">
                Create Your Perfect{" "}
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Resume
                </span>{" "}
                with AI
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Skip the hassle of traditional resume builders. Just chat with
                our AI and watch your professional resume come to life in
                minutes.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                onClick={() => {
                  router.push("/draft-lab");
                }}
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-lg px-8"
              >
                <Sparkles className="mr-2 h-5 w-5" />
                Start Building Now
              </Button>
              <a
                href="#how-it-works"
                className="text-foreground hover:text-primary transition-colors"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg px-8 bg-transparent"
                >
                  See How It Works
                </Button>
              </a>
            </div>

            <div className="flex items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                No signup required
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Free to use
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                Professional templates
              </div>
            </div>
          </div>

          <div className="relative">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border-2 border-primary/20">
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center">
                    <MessageCircle className="w-4 h-4 text-white" />
                  </div>
                  <span className="font-semibold">Chat with Drafly AI</span>
                </div>

                <div className="space-y-3">
                  <div className="bg-muted/50 rounded-lg p-3 ml-8">
                    <p className="text-sm">
                      Hi! I'm looking for a software engineer position. Can you
                      help me create a resume?
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-3 mr-8">
                    <p className="text-sm">
                      I'd love to help you create a standout software engineer
                      resume. Let's start with your experience...
                    </p>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-3 ml-8">
                    <p className="text-sm">
                      I have 3 years of experience with React, Node.js, and
                      Python...
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-4 border-t border-border">
                  <input
                    placeholder="Tell me about your experience..."
                    className="flex-1 bg-background border border-border rounded-md px-3 py-2 text-sm"
                  />
                  <Button
                    size="sm"
                    className="bg-gradient-to-r from-primary to-accent"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
