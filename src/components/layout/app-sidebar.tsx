"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  User, 
  Briefcase, 
  Code, 
  Layers, 
  GraduationCap, 
  Mail, 
  Sparkles,
  Github,
  Linkedin,
  Cpu
} from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
} from "@/components/ui/sidebar"

const navItems = [
  { title: "About & Goals", url: "/", icon: User },
  { title: "Work Experience", url: "/experience", icon: Briefcase },
  { title: "Skills & Expertise", url: "/skills", icon: Code },
  { title: "Projects Gallery", url: "/projects", icon: Layers },
  { title: "Education & Certs", url: "/education", icon: GraduationCap },
  { title: "Contact", url: "/contact", icon: Mail },
]

export function AppSidebar() {
  const pathname = usePathname()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b h-16 flex items-center px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Cpu className="size-5" />
          </div>
          <span className="font-headline font-bold text-xl tracking-tight group-data-[collapsible=icon]:hidden">
            BrownAIFolio
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={mounted && pathname === item.url}
                    tooltip={item.title}
                  >
                    <Link href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        
        <SidebarGroup className="mt-auto">
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden">AI Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton 
                  asChild 
                  isActive={mounted && pathname === "/refine"}
                  tooltip="AI Content Refinement"
                  variant="outline"
                  className="bg-accent/10 hover:bg-accent/20 border-accent/20"
                >
                  <Link href="/refine">
                    <Sparkles className="text-accent" />
                    <span>AI Content Refiner</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t p-4">
        <div className="flex items-center justify-center gap-4 group-data-[collapsible=icon]:flex-col">
          <Link href="https://linkedin.com" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <Linkedin className="size-5" />
          </Link>
          <Link href="https://github.com/itsdigital4memail/AITraining" target="_blank" className="text-muted-foreground hover:text-primary transition-colors">
            <Github className="size-5" />
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
