import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, MapPin, CheckCircle2, Trophy } from "lucide-react"

const workHistory = [
  {
    title: "Technical Project Manager",
    company: "Global Tech Solutions",
    location: "Remote / New York",
    dates: "2020 - Present",
    description: "Leading multi-million dollar digital transformation projects for Fortune 500 clients.",
    responsibilities: [
      "Orchestrate cross-functional teams of 20+ members across engineering, design, and QA.",
      "Standardize delivery frameworks resulting in a 30% reduction in project lead times.",
      "Manage stakeholder expectations at the executive level through transparent reporting and risk assessment."
    ],
    achievement: "Successfully delivered a flagship e-commerce platform migration 2 months ahead of schedule with zero downtime."
  },
  {
    title: "Technical Lead",
    company: "Innovate AI",
    location: "San Francisco, CA",
    dates: "2015 - 2020",
    description: "Oversaw the technical roadmap and delivery of AI-driven analytics tools.",
    responsibilities: [
      "Mentored a team of 12 software engineers in modern full-stack development practices.",
      "Introduced CI/CD pipelines and automated testing, improving deployment frequency by 50%.",
      "Collaborated with product owners to translate business requirements into technical specs."
    ],
    achievement: "Scaled the core platform to handle 10x traffic growth without compromising latency or availability."
  },
  {
    title: "Software Engineer",
    company: "StartUp Nexus",
    location: "Austin, TX",
    dates: "2008 - 2015",
    description: "Developed core features for a cloud-based collaboration suite.",
    responsibilities: [
      "Architected microservices using Java and Spring Boot.",
      "Integrated third-party APIs for seamless payment processing.",
      "Optimized database queries for high-performance real-time data syncing."
    ],
    achievement: "Authored a proprietary caching algorithm that reduced server costs by 40% annually."
  }
]

export default function ExperiencePage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Work Experience</h1>
        <p className="text-lg text-muted-foreground">A track record of technical leadership and successful program delivery.</p>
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
                    "{role.description}"
                  </p>
                  
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-secondary" /> 
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2">
                      {role.responsibilities.map((resp, i) => (
                        <li key={i} className="text-sm text-muted-foreground leading-relaxed">
                          • {resp}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-border/50">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-2">
                      <Trophy className="size-4" /> 
                      Major Achievement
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