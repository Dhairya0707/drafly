import { Button } from "@/components/ui/button";
import { Heart, Linkedin, Github, Twitter } from "lucide-react";
import { useRouter } from "next/navigation";

export function Footer() {
  const router = useRouter();
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold font-heading bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Drafly
            </h3>
            <p className="text-muted-foreground max-w-sm">
              AI-powered resume builder that helps you create professional
              resumes through natural conversation.
            </p>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="https://www.linkedin.com/company/the-dreambit-labs/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/Dhairya0707"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/dhairyadarji786"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Dreambit Labs. All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> by Dreambit
            Labs
          </p>
        </div>
      </div>

      {/* Call-to-action */}
      <div className="bg-gradient-to-r from-primary to-accent py-10 mt-8">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Ready to Build Your Perfect Resume?
          </h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">
            Join thousands of job seekers who have successfully landed their
            dream jobs with Drafly.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => {
              router.push("/draft-lab");
            }}
            className="bg-white text-primary hover:bg-white/90"
          >
            Start Building Now – It's Free!
          </Button>
        </div>
      </div>
    </footer>
  );
}
