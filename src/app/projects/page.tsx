import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, ArrowRight } from "lucide-react"

const projects = [
  {
    title: "Global Commerce Transformation",
    description: "Orchestrated the migration of a multi-region e-commerce platform to a headless architecture, managing a distributed team of 30+ engineers.",
    image: PlaceHolderImages.find(img => img.id === 'project-framework')?.imageUrl,
    tags: ["Technical Program Management", "Microservices", "Cloud Migration"],
    tech: ["AWS", "Node.js", "React", "Terraform"],
    link: "https://example.com"
  },
  {
    title: "AI Operations Dashboard",
    description: "Designed and implemented a real-time operational dashboard for monitoring AI model performance in production for high-visibility programs.",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-ui')?.imageUrl,
    tags: ["Data Visualization", "Product Strategy", "MLOps"],
    tech: ["Python", "React", "Tableau", "SQL"],
    link: "https://example.com"
  },
  {
    title: "Agile Delivery Framework 2.0",
    description: "Standardized a lightweight delivery framework used across 15+ concurrent projects, reducing dependency bottlenecks by 45%.",
    image: PlaceHolderImages.find(img => img.id === 'team-collab')?.imageUrl,
    tags: ["Process Engineering", "Leadership", "Agile"],
    tech: ["Jira", "Confluence", "Asana", "Miro"],
    link: "https://example.com"
  }
]

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline mb-4 tracking-tight">Projects Gallery</h1>
          <p className="text-lg text-muted-foreground">Select portfolio items highlighting problem-solving and real-world impact.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="secondary" className="px-4 py-2">All Projects</Badge>
          <Badge variant="outline" className="px-4 py-2">Case Studies</Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <Card key={idx} className="group overflow-hidden border-none shadow-lg bg-white flex flex-col">
            <div className="relative h-48 overflow-hidden">
              <Image 
                src={project.image || "https://picsum.photos/seed/1/800/600"} 
                alt={project.title} 
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                data-ai-hint="project screenshot"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <div className="flex gap-3">
                  <Link href={project.link} className="p-2 rounded-full bg-white text-primary hover:bg-secondary hover:text-secondary-foreground transition-all">
                    <ExternalLink className="size-5" />
                  </Link>
                  <Link href="#" className="p-2 rounded-full bg-white/20 text-white hover:bg-white hover:text-primary transition-all">
                    <Github className="size-5" />
                  </Link>
                </div>
              </div>
            </div>
            <CardHeader>
              <div className="flex flex-wrap gap-2 mb-2">
                {project.tags.map((tag, tIdx) => (
                  <span key={tIdx} className="text-[10px] font-bold uppercase tracking-widest text-secondary">{tag}</span>
                ))}
              </div>
              <CardTitle className="text-xl font-headline group-hover:text-primary transition-colors">{project.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-1">
              <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t, i) => (
                  <Badge key={i} variant="secondary" className="text-[10px] font-medium bg-muted/50 text-muted-foreground">
                    {t}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="pt-0 pb-6">
              <Link href={project.link} className="text-sm font-bold text-primary flex items-center gap-1 group/link">
                View Case Study <ArrowRight className="size-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}