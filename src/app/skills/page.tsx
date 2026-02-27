import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Code2, 
  Settings, 
  Users, 
  Cpu, 
  Cloud,
  Terminal,
  Zap,
  ShieldCheck,
  MessageSquare,
  BarChart3
} from "lucide-react"

const technicalSkills = [
  {
    group: "SDLC & Frameworks",
    items: ["Agile (Scrum, Kanban)", "Waterfall", "Hybrid models", "SAFe"]
  },
  {
    group: "System Fundamentals",
    items: ["Web Architecture (FE/BE/APIs)", "Microservices vs Monoliths", "SQL vs NoSQL", "Auth (OAuth, JWT, SSO)", "Scaling & Caching"]
  },
  {
    group: "DevOps & Infrastructure",
    items: ["CI/CD Pipelines", "Containerization (Docker)", "Kubernetes Concepts"]
  },
  {
    group: "APIs & Integration",
    items: ["REST vs GraphQL", "Endpoints & Rate Limits", "Integration Patterns"]
  }
]

const toolsAndTechnologies = [
  {
    group: "Cloud Platforms",
    items: ["AWS (EC2, Lambda, S3, VPC)", "Azure & GCP Equivalents"]
  },
  {
    group: "Development Workflow",
    items: ["GitFlow", "Trunk-based Development", "GitHub", "Jenkins", "GitHub Actions", "GitLab CI"]
  },
  { group: "Project Management", items: ["Jira", "Azure DevOps", "ClickUp", "Asana", "Monday.com", "Trello"] },
  { group: "Documentation", items: ["Confluence", "Notion", "Google Workspace"] },
  { group: "Design & Analysis", items: ["Miro", "Lucidchart", "Power BI", "Tableau", "Excel/Google Sheets"] },
  { group: "Collaboration", items: ["Slack", "Microsoft Teams"] }
]

const professionalSkills = [
  {
    group: "Strategic Communication",
    items: ["Engineers/Execs Translation", "Technical Simplification", "Executive-ready Communication"]
  },
  {
    group: "Stakeholder Management",
    items: ["Negotiating Scope", "Influencing Decisions", "Aligning Priorities", "Setting Boundaries"]
  },
  {
    group: "Systemic Problem Solving",
    items: ["Removing Blockers", "Designing Processes", "Reworking Timelines", "Root Cause Analysis"]
  },
  {
    group: "Leadership & Conflict",
    items: ["Mediation & Fact-based Action", "Motivate without Formal Power", "Technical Team Credibility", "Process out of Chaos"]
  }
]

export default function SkillsPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Skills & Expertise</h1>
        <p className="text-lg text-muted-foreground">A multi-disciplinary toolkit designed to bridge the gap between complex engineering and strategic business delivery.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Technical Skills */}
        <Card className="border-none shadow-lg bg-white flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Code2 className="size-6" />
            </div>
            <CardTitle className="text-xl font-headline">Technical Depth</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 flex-1">
            {technicalSkills.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{section.group}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {section.items.map((item, i) => (
                    <Badge key={i} variant="secondary" className="bg-primary/5 text-primary border-primary/10 hover:bg-primary/10 transition-colors">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Tools & Tech */}
        <Card className="border-none shadow-lg bg-white flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <div className="p-3 rounded-xl bg-secondary/10 text-secondary-foreground">
              <Settings className="size-6" />
            </div>
            <CardTitle className="text-xl font-headline">Tools & Systems</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 flex-1">
            {toolsAndTechnologies.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{section.group}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {section.items.map((item, i) => (
                    <Badge key={i} variant="outline" className="text-foreground border-border hover:bg-muted transition-colors">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Professional/Soft Skills */}
        <Card className="border-none shadow-lg bg-white flex flex-col">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <div className="p-3 rounded-xl bg-accent/10 text-accent-foreground">
              <Users className="size-6" />
            </div>
            <CardTitle className="text-xl font-headline">Leadership & Soft Skills</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 flex-1">
            {professionalSkills.map((section, idx) => (
              <div key={idx} className="space-y-2">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">{section.group}</h4>
                <div className="flex flex-wrap gap-1.5">
                  {section.items.map((item, i) => (
                    <Badge key={i} variant="secondary" className="bg-accent/5 text-accent-foreground border-accent/10 hover:bg-accent/10 transition-colors">
                      {item}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <section className="mt-16 p-8 rounded-3xl bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 p-12 opacity-10">
          <Cpu className="size-48" />
        </div>
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-3xl font-headline mb-6">The BrownAIFolio Methodology</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Terminal className="size-5" />
                </div>
                <h3 className="text-xl font-bold">Process from Chaos</h3>
              </div>
              <p className="opacity-90 leading-relaxed">
                Expertise in creating structured, scalable delivery frameworks within high-pressure, ambiguous environments. I don't just manage timelines; I design the systems that make delivery predictable.
              </p>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/20 rounded-lg">
                  <Zap className="size-5" />
                </div>
                <h3 className="text-xl font-bold">Data-Informed Leadership</h3>
              </div>
              <p className="opacity-90 leading-relaxed">
                Utilizing metrics to link symptoms to root causes. Every decision—from resource reprioritization to scope negotiation—is backed by technical feasibility and performance data.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Badge variant="outline" className="px-4 py-2 text-muted-foreground flex items-center gap-2">
          <ShieldCheck className="size-4" /> Credibility through Technical Depth
        </Badge>
        <Badge variant="outline" className="px-4 py-2 text-muted-foreground flex items-center gap-2">
          <MessageSquare className="size-4" /> Stakeholder-Ready Insights
        </Badge>
        <Badge variant="outline" className="px-4 py-2 text-muted-foreground flex items-center gap-2">
          <BarChart3 className="size-4" /> Impact-Focused Execution
        </Badge>
      </div>
    </div>
  )
}
