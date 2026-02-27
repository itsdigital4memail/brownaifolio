import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Target, Flag, Rocket, ChevronRight, Cpu, Users, BarChart3 } from "lucide-react"

export default function AboutPage() {
  const profileImage = PlaceHolderImages.find(img => img.id === 'profile-pic')

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 lg:px-12">
      <section className="mb-16">
        <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
          <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl border-4 border-white shrink-0">
            <Image 
              src={profileImage?.imageUrl || "https://picsum.photos/seed/1/400/400"} 
              alt="Profile" 
              fill
              className="object-cover"
              data-ai-hint="professional headshot"
            />
          </div>
          <div className="space-y-6 text-center md:text-left">
            <div>
              <h1 className="text-4xl md:text-6xl mb-2 font-headline tracking-tight">Technical Lead & Head of Delivery</h1>
              <p className="text-xl text-primary font-medium flex items-center justify-center md:justify-start gap-2">
                Advancing Technical Leadership & Strategic Program Delivery
              </p>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              I am a results-oriented Technical Lead with a deep foundation in Software Engineering. 
              My expertise lies at the intersection of complex technical architecture and strategic program delivery. 
              I am passionate about building cross-functional teams and standardizing delivery frameworks to 
              ensure high-quality, scalable results for enterprise-grade SaaS products.
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-3">
              <Badge variant="secondary" className="px-3 py-1 text-sm">Agile Mastery</Badge>
              <Badge variant="secondary" className="px-3 py-1 text-sm">System Design</Badge>
              <Badge variant="secondary" className="px-3 py-1 text-sm">Stakeholder Management</Badge>
              <Badge variant="secondary" className="px-3 py-1 text-sm">AI Integration</Badge>
            </div>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="border-none shadow-xl bg-white/50 backdrop-blur-sm">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-3 text-primary">
              <Target className="size-6" />
              Short-term Goals
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Strategic Objectives</p>
            <ul className="space-y-4">
              {[
                "Refine a lightweight delivery framework for new client project intake.",
                "Establish comprehensive requirements and technical spec templates.",
                "Develop a standardized risk and dependency checklist.",
                "Implement a clear communication cadence plan across all streams."
              ].map((goal, i) => (
                <li key={i} className="flex gap-3 group">
                  <div className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground">
                    <Flag className="size-3" />
                  </div>
                  <span className="text-muted-foreground group-hover:text-foreground transition-colors">{goal}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-none shadow-xl bg-primary text-primary-foreground overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Rocket className="size-32" />
          </div>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-3">
              <Rocket className="size-6" />
              Long-term Aspirations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-4">
            <p className="text-sm font-semibold uppercase tracking-wider opacity-70">Career Advancement</p>
            <ul className="space-y-4">
              {[
                "Transition into a Director of Technical Program Management role.",
                "Oversee multiple high-visibility cross-functional programs.",
                "Build and lead a world-class Delivery department.",
                "Champion organizational efficiency through strategic leadership."
              ].map((goal, i) => (
                <li key={i} className="flex gap-3 group">
                  <div className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-white/20">
                    <ChevronRight className="size-3" />
                  </div>
                  <span className="opacity-90 group-hover:opacity-100 transition-opacity">{goal}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <section className="mt-16 text-center">
        <h2 className="text-3xl font-headline mb-8">Professional Philosophy</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all">
            <div className="flex justify-center mb-4 text-primary">
              <Cpu className="size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Technical Excellence</h3>
            <p className="text-muted-foreground text-sm">I ensure that underlying architectures are robust, scalable, and fully aligned with strategic business objectives.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all">
            <div className="flex justify-center mb-4 text-secondary">
              <Users className="size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Team Empowerment</h3>
            <p className="text-muted-foreground text-sm">I focus on removing blockers and fostering a collaborative environment where engineers can deliver their best work.</p>
          </div>
          <div className="p-6 rounded-2xl bg-white shadow-md hover:shadow-lg transition-all">
            <div className="flex justify-center mb-4 text-accent">
              <BarChart3 className="size-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">Measured Impact</h3>
            <p className="text-muted-foreground text-sm">I drive growth through data-backed decisions, standardized delivery metrics, and value-driven prioritization.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
