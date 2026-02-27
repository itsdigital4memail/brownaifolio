import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  Mail, 
  Linkedin, 
  Github, 
  Send, 
  MessageSquare, 
  MapPin, 
  Calendar,
  Globe,
  ExternalLink
} from "lucide-react"
import Link from "next/link"

const contactInfo = [
  { icon: Mail, label: "Professional Email", value: "itsdigital4memail@gmail.com", link: "mailto:itsdigital4memail@gmail.com" },
  { icon: Github, label: "GitHub / Portfolio", value: "github.com/itsdigital4memail", link: "https://github.com/itsdigital4memail/AITraining" },
  { icon: Globe, label: "Personal Site", value: "itsdigital4me.com", link: "https://www.itsdigital4me.com" },
  { icon: ExternalLink, label: "Live Project", value: "Property Analytics", link: "https://www.mobileparkmaintenance.net/login" }
]

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight">Contact & Collaboration</h1>
        <p className="text-lg text-muted-foreground">Let's connect to discuss technical leadership, delivery frameworks, or potential collaborations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="grid grid-cols-1 gap-4">
            {contactInfo.map((info, idx) => (
              <Card key={idx} className="border-none shadow-md hover:shadow-lg transition-all group overflow-hidden">
                <Link href={info.link} target="_blank" className="flex items-center p-4 gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-all">
                    <info.icon className="size-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{info.label}</p>
                    <p className="text-sm font-medium text-foreground">{info.value}</p>
                  </div>
                </Link>
              </Card>
            ))}
          </div>

          <Card className="border-none shadow-md bg-secondary text-secondary-foreground">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg font-headline">
                <Calendar className="size-5" />
                Collaboration Hours
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm opacity-90 mb-4">Monday — Friday: 9am - 6pm (EST)</p>
              <p className="text-xs font-bold uppercase tracking-widest opacity-70 mb-2 flex items-center gap-2">
                <MapPin className="size-3" /> Location
              </p>
              <p className="text-sm">Remote / East Coast (New York, NY)</p>
            </CardContent>
          </Card>
        </div>

        <Card className="lg:col-span-2 border-none shadow-xl bg-white">
          <CardHeader className="pb-4">
            <CardTitle className="text-2xl font-headline flex items-center gap-3">
              <MessageSquare className="size-6 text-primary" />
              Direct Inquiry
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                  <Input id="name" placeholder="John Doe" className="border-muted bg-muted/20" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Email Address</label>
                  <Input id="email" type="email" placeholder="john@example.com" className="border-muted bg-muted/20" />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Subject</label>
                <Input id="subject" placeholder="Project Collaboration Inquiry" className="border-muted bg-muted/20" />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Your Message</label>
                <Textarea id="message" placeholder="How can I help you today?" className="min-h-[150px] border-muted bg-muted/20" />
              </div>
              <Button className="w-full sm:w-auto px-8 h-12 flex items-center gap-2 font-bold tracking-tight">
                Send Message <Send className="size-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      <div className="mt-16 text-center">
        <h2 className="text-2xl font-headline mb-8">Professional Network</h2>
        <div className="flex flex-wrap justify-center gap-8">
          <Link href="https://linkedin.com" target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
            <Linkedin className="size-5" /> LinkedIn
          </Link>
          <Link href="https://github.com/itsdigital4memail/AITraining" target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
            <Github className="size-5" /> GitHub
          </Link>
          <Link href="https://www.itsdigital4me.com" target="_blank" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-medium">
            <Globe className="size-5" /> Portfolio
          </Link>
        </div>
      </div>
    </div>
  )
}
