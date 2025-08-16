import { Card } from "@/components/ui/card"
import { Zap, Shield, Palette, Globe, Clock, Star } from "lucide-react"

export function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Create professional resumes in minutes, not hours. Our AI understands what recruiters want.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      description: "Your data stays secure. We don't store personal information or share it with third parties.",
    },
    {
      icon: Palette,
      title: "Beautiful Templates",
      description: "Choose from professionally designed templates that make your resume stand out.",
    },
    {
      icon: Globe,
      title: "Industry Specific",
      description: "Tailored content and formatting for different industries and job roles.",
    },
    {
      icon: Clock,
      title: "Real-time Editing",
      description: "Make changes instantly through conversation. No complex forms or interfaces.",
    },
    {
      icon: Star,
      title: "ATS Optimized",
      description: "Resumes formatted to pass through Applicant Tracking Systems successfully.",
    },
  ]

  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading mb-4">Why Choose Drafly?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Powerful features designed to help you create the perfect resume and land your dream job.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-all duration-300 bg-card/50 backdrop-blur-sm hover:bg-card/80"
            >
              <div className="mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
              </div>

              <h3 className="text-lg font-semibold font-heading mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
