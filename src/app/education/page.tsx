import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Calendar, BookOpen, ExternalLink, ShieldCheck } from "lucide-react"

const education = [
  {
    degree: "Master of Software Engineering",
    institution: "University of Maryland Global Campus (UMGC)",
    date: "2007",
    description: "Focus on Enterprise Architecture and Advanced System Design. Graduated with honors.",
    highlights: ["Advanced Software Design", "Cloud Systems Architecture", "Database Management Systems"]
  }
]

const certifications = [
  {
    name: "Project Management Professional",
    organization: "Project Management Institute",
    date: "2026",
    id: "PMP-PR-2026",
    color: "bg-primary"
  },
  {
    name: "Agile Scrum Master",
    organization: "Safe",
    date: "2023",
    id: "ASM-SF-2023",
    color: "bg-secondary"
  }
]

export default function EducationPage() {
  return (
    <div className="max-w-4xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Education & Certifications</h1>
        <p className="text-lg text-muted-foreground">Academic credentials and professional development milestones that drive technical excellence.</p>
      </div>

      <section className="mb-16">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-primary/10 text-primary">
            <GraduationCap className="size-6" />
          </div>
          <h2 className="text-2xl font-headline">Academic Qualifications</h2>
        </div>
        
        <div className="space-y-6">
          {education.map((edu, idx) => (
            <Card key={idx} className="border-none shadow-lg overflow-hidden relative">
              <div className="absolute top-0 right-0 p-4">
                <Badge variant="secondary" className="flex items-center gap-1">
                  <Calendar className="size-3" /> {edu.date}
                </Badge>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-2xl font-headline pr-24">{edu.degree}</CardTitle>
                <p className="text-lg font-medium text-primary">{edu.institution}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground leading-relaxed">
                  {edu.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.highlights.map((h, i) => (
                    <Badge key={i} variant="outline" className="flex items-center gap-1">
                      <BookOpen className="size-3" /> {h}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 rounded-lg bg-secondary/20 text-secondary-foreground">
            <Award className="size-6" />
          </div>
          <h2 className="text-2xl font-headline">Professional Certifications</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <Card key={idx} className="border-none shadow-lg hover:shadow-xl transition-all group cursor-default">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className={`p-3 rounded-2xl ${cert.color} text-white shadow-lg shadow-primary/20`}>
                    <ShieldCheck className="size-6" />
                  </div>
                  <Badge variant="outline" className="bg-muted/50 border-none">{cert.date}</Badge>
                </div>
                <h3 className="text-xl font-headline mb-1 group-hover:text-primary transition-colors">{cert.name}</h3>
                <p className="text-sm font-medium text-muted-foreground mb-4">{cert.organization}</p>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest text-muted-foreground pt-4 border-t border-border/50">
                  <span>Credential ID: {cert.id}</span>
                  <ExternalLink className="size-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-16 p-8 rounded-2xl border-2 border-dashed border-border flex flex-col items-center text-center bg-white/30">
        <div className="p-3 rounded-full bg-muted mb-4">
          <BookOpen className="size-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-headline mb-2">Continuous Learning</h3>
        <p className="text-muted-foreground max-w-lg mb-6 text-sm">
          Actively engaged in advanced professional development to stay at the forefront of technical project management and organizational leadership.
        </p>
        <div className="flex gap-4">
          <Badge variant="outline" className="bg-white">Strategic Execution</Badge>
          <Badge variant="outline" className="bg-white">Technical Leadership</Badge>
        </div>
      </div>
    </div>
  )
}
