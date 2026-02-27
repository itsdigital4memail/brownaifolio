import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Code2, 
  Settings, 
  Users, 
  Monitor, 
  ShieldCheck, 
  BarChart3, 
  Cpu, 
  Cloud 
} from "lucide-react"

const skillCategories = [
  {
    title: "Technical Skills",
    icon: Code2,
    color: "text-primary",
    skills: ["Software Engineering", "Systems Architecture", "API Integration", "CI/CD Pipelines", "Agile & Scrum", "Technical Roadmapping"]
  },
  {
    title: "Tools & Technologies",
    icon: Settings,
    color: "text-secondary",
    skills: ["Jira / Confluence", "Asana", "Tableau", "AWS / Azure", "GitHub / GitLab", "SQL / NoSQL", "Docker", "Kubernetes"]
  },
  {
    title: "Leadership & Strategy",
    icon: Users,
    color: "text-primary",
    skills: ["Stakeholder Management", "Resource Planning", "Cross-functional Leadership", "Budget Management", "Vendor Management", "Risk Mitigation"]
  },
  {
    title: "Professional / Soft Skills",
    icon: ShieldCheck,
    color: "text-secondary",
    skills: ["Crisis Management", "Effective Communication", "Problem Solving", "Strategic Thinking", "Adaptability", "Conflict Resolution"]
  }
]

export default function SkillsPage() {
  return (
    <div className="max-w-5xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Skills & Expertise</h1>
        <p className="text-lg text-muted-foreground">Core competencies across technical, operational, and leadership domains.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {skillCategories.map((cat, idx) => (
          <Card key={idx} className="border-none shadow-lg bg-white overflow-hidden group">
            <CardHeader className="flex flex-row items-center gap-4 pb-4">
              <div className={`p-3 rounded-xl bg-muted group-hover:bg-primary/10 transition-colors`}>
                <cat.icon className={`size-6 ${cat.color}`} />
              </div>
              <CardTitle className="text-xl font-headline">{cat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, sIdx) => (
                  <Badge 
                    key={sIdx} 
                    variant="outline" 
                    className="px-3 py-1 text-sm bg-muted/30 border-border hover:bg-primary hover:text-white hover:border-primary transition-all cursor-default"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-16 p-8 rounded-3xl bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Cpu className="size-48" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-2xl font-headline mb-4">The BrownAI Methodology</h2>
          <p className="text-lg opacity-90 mb-6">
            My unique approach combines technical depth with project management rigor. I don't just manage timelines; 
            I understand the code, the infrastructure, and the engineer's perspective.
          </p>
          <div className="grid grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="mt-1 p-1 bg-white/20 rounded">
                <Cloud className="size-4" />
              </div>
              <div>
                <h4 className="font-bold">Scalable Systems</h4>
                <p className="text-sm opacity-70">Expertise in cloud-native program delivery.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1 p-1 bg-white/20 rounded">
                <BarChart3 className="size-4" />
              </div>
              <div>
                <h4 className="font-bold">Data Driven</h4>
                <p className="text-sm opacity-70">Utilizing metrics to predict delivery outcomes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
