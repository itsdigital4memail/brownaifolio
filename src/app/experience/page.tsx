import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, MapPin, CheckCircle2, Trophy } from "lucide-react"

const workHistory = [
  {
    title: "Technical Lead",
    company: "Property Analytics",
    location: "Remote",
    dates: "2023 - Present",
    description: "I lead the architectural vision and strategic delivery of enterprise-grade SaaS products and advanced AI-driven analytical platforms.",
    responsibilities: [
      "I spearheaded the successful launch of core SaaS products, ensuring high availability and seamless user onboarding.",
      "I architected and built AI-powered solutions that leverage complex datasets to provide actionable property insights.",
      "I collaborate with executive stakeholders to shape product roadmaps, aligning technical capabilities with business growth objectives.",
      "I direct technical feasibility validations for high-impact features to ensure architectural integrity and delivery certainty.",
      "I implemented value-driven prioritization frameworks to optimize engineering resources and accelerate time-to-market.",
      "I champion data-driven delivery decisions by utilizing performance metrics to mitigate risks and streamline development cycles."
    ],
    achievement: "Successfully orchestrated the delivery of multi-team, multi-year initiatives at scale, significantly expanding platform capabilities for institutional clients."
  },
  {
    title: "Senior Technical Project Manager",
    company: "Innovate AI",
    location: "New York, NY",
    dates: "2018 - 2023",
    description: "I oversaw the technical roadmap and cross-functional delivery of AI-driven analytics tools for high-growth startups.",
    responsibilities: [
      "I mentored a team of software engineers in modern full-stack development and agile delivery practices.",
      "I introduced automated CI/CD pipelines, improving deployment frequency and system reliability by 50%.",
      "I translated complex business requirements into detailed technical specifications for engineering execution.",
      "I managed project budgets and timelines to ensure consistent delivery across multiple concurrent workstreams."
    ],
    achievement: "Scaled the core analytics platform to handle a 10x increase in data throughput without compromising system latency."
  }
]

export default function ExperiencePage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Work Experience</h1>
        <p className="text-lg text-muted-foreground">My record of technical leadership and successful large-scale program delivery.</p>
      </div>

      <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-border before:to-transparent">
        {workHistory.map((role, idx) => (
          <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
            <div className="flex items-center justify-center w-10 h-10 rounded-full border border-primary bg-background text-primary shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2">
              <Briefcase className="size-5" />
            </div>
            <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)]">
              <Card className="border-none shadow-lg hover:shadow-xl transition-all">
                <CardHeader>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <Badge variant="outline" className="w-fit">{role.dates}</Badge>
                    <span className="text-sm font-medium text-primary flex items-center gap-1">
                      <MapPin className="size-3" /> {role.location}
                    </span>
                  </div>
                  <CardTitle className="text-2xl font-headline">{role.title}</CardTitle>
                  <CardDescription className="text-lg font-medium text-foreground">{role.company}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground italic border-l-2 border-accent pl-4">
                    {role.description}
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-secondary" /> 
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {role.responsibilities.map((resp, i) => (
                        <li key={i} className="text-sm text-muted-foreground leading-relaxed flex items-start gap-2">
                          <span className="text-primary mt-1">•</span> {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-2">
                      <Trophy className="size-4" /> 
                      Impact & Achievement
                    </h4>
                    <p className="text-sm font-medium text-foreground bg-primary/5 p-3 rounded-lg border border-primary/10">
                      {role.achievement}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
