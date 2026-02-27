import Image from "next/image"
import Link from "next/link"
import { PlaceHolderImages } from "@/lib/placeholder-images"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, ArrowRight } from "lucide-react"

const projects = [
  {
    title: "Property Analytics",
    description: "A comprehensive Property Management SaaS platform designed to streamline operations and financial tracking. Orchestrated the technical delivery from requirements gathering through to release management, ensuring a scalable architecture and secure payment integration via Stripe.",
    image: PlaceHolderImages.find(img => img.id === 'dashboard-ui')?.imageUrl,
    tags: ["SaaS", "Technical Leadership", "FinTech"],
    tech: ["Bootstrap", "Stripe API", "RDBC", "Web Scripting"],
    link: "https://www.mobileparkmaintenance.net/login",
    github: "#"
  },
  {
    title: "PartyPal",
    description: "An intelligent event tracking application built with a modern web stack. Leveraged Next.js and AI generalist capabilities to create a robust system for managing complex event logistics and attendee engagement with a focus on seamless system design.",
    image: PlaceHolderImages.find(img => img.id === 'team-collab')?.imageUrl,
    tags: ["Event Tech", "AI Integration", "System Design"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/itsdigital4memail/partypal",
    github: "https://github.com/itsdigital4memail/partypal"
  },
  {
    title: "ResumeKeeper",
    description: "A specialized tool utilizing generative AI to help users build and maintain professional resumes. Focused on high-quality system design and a product-first mindset to solve personal branding challenges through automated content optimization.",
    image: PlaceHolderImages.find(img => img.id === 'project-framework')?.imageUrl,
    tags: ["Productivity", "GenAI", "Product Mindset"],
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/itsdigital4memail/ResumeKeeper",
    github: "https://github.com/itsdigital4memail/ResumeKeeper"
  }
]

export default function ProjectsPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-headline mb-4 tracking-tight">Projects Gallery</h1>
          <p className="text-lg text-muted-foreground">Select portfolio items highlighting technical problem-solving, AI integration, and real-world impact.</p>
        </div>
        <div className="flex gap-4">
          <Badge variant="secondary" className="px-4 py-2">Featured Work</Badge>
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
                  <Link href={project.link} target="_blank" className="p-2 rounded-full bg-white text-primary hover:bg-secondary hover:text-secondary-foreground transition-all">
                    <ExternalLink className="size-5" />
                  </Link>
                  {project.github !== "#" && (
                    <Link href={project.github} target="_blank" className="p-2 rounded-full bg-white/20 text-white hover:bg-white hover:text-primary transition-all">
                      <Github className="size-5" />
                    </Link>
                  )}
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
              <Link href={project.link} target="_blank" className="text-sm font-bold text-primary flex items-center gap-1 group/link">
                View Project <ArrowRight className="size-4 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}
