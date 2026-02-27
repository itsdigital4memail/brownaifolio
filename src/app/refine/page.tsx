"use client"

import { useState } from "react"
import { refinePortfolioText } from "@/ai/flows/refine-portfolio-text"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sparkles, ArrowRight, Loader2, Copy, CheckCircle2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export default function RefinePage() {
  const [inputText, setInputText] = useState("")
  const [refinedText, setRefinedText] = useState("")
  const [isRefining, setIsRefining] = useState(false)
  const [tone, setTone] = useState("professional")
  const [section, setSection] = useState("About Me")
  const { toast } = useToast()

  const handleRefine = async () => {
    if (!inputText.trim()) {
      toast({
        variant: "destructive",
        title: "Input required",
        description: "Please enter some text to refine."
      })
      return
    }

    setIsRefining(true)
    try {
      const result = await refinePortfolioText({
        textToRefine: inputText,
        targetAudience: "employers and clients",
        desiredTone: tone,
        sectionType: section
      })
      setRefinedText(result.refinedText)
      toast({
        title: "Success",
        description: "Your content has been refined by AI."
      })
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to refine text. Please try again."
      })
    } finally {
      setIsRefining(false)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(refinedText)
    toast({
      title: "Copied!",
      description: "Text copied to your clipboard."
    })
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 lg:px-12">
      <div className="mb-12">
        <h1 className="text-4xl font-headline mb-4 tracking-tight flex items-center gap-3">
          <Sparkles className="size-8 text-secondary" /> AI Content Refiner
        </h1>
        <p className="text-lg text-muted-foreground">Enhance your portfolio's impact with AI-driven suggestions for clarity and professional tone.</p>
      </div>

      <div className="grid grid-cols-1 gap-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-2">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Desired Tone</label>
            <Select value={tone} onValueChange={setTone}>
              <SelectTrigger className="bg-white border-muted">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="professional">Professional & Stable</SelectItem>
                <SelectItem value="confident">Confident & Bold</SelectItem>
                <SelectItem value="warm">Warm & Modern</SelectItem>
                <SelectItem value="concise">Concise & Direct</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Portfolio Section</label>
            <Select value={section} onValueChange={setSection}>
              <SelectTrigger className="bg-white border-muted">
                <SelectValue placeholder="Select section" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="About Me">About Me</SelectItem>
                <SelectItem value="Work Experience">Work Experience</SelectItem>
                <SelectItem value="Projects">Projects</SelectItem>
                <SelectItem value="Skills">Skills & Expertise</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <Card className="border-none shadow-lg flex flex-col">
            <CardHeader>
              <CardTitle className="text-lg font-headline">Original Text</CardTitle>
              <CardDescription>Enter your draft content here</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <Textarea 
                placeholder="E.g., I managed projects and helped teams do better work..." 
                className="min-h-[300px] h-full border-muted bg-muted/10 resize-none text-base"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
              />
            </CardContent>
            <div className="p-6 pt-0 mt-auto">
              <Button 
                onClick={handleRefine} 
                className="w-full h-12 gap-2 font-bold tracking-tight"
                disabled={isRefining}
              >
                {isRefining ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
                {isRefining ? "Refining..." : "Refine Content"}
              </Button>
            </div>
          </Card>

          <Card className="border-none shadow-lg bg-primary text-primary-foreground flex flex-col">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle className="text-lg font-headline">AI Refined Output</CardTitle>
                  <CardDescription className="text-primary-foreground/70">Optimized for your target audience</CardDescription>
                </div>
                {refinedText && (
                  <Button 
                    variant="secondary" 
                    size="sm" 
                    onClick={copyToClipboard}
                    className="gap-2"
                  >
                    <Copy className="size-3" /> Copy
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              {refinedText ? (
                <div className="min-h-[300px] h-full p-4 rounded-lg bg-white/10 border border-white/20 text-lg leading-relaxed whitespace-pre-wrap">
                  {refinedText}
                </div>
              ) : (
                <div className="min-h-[300px] h-full border-2 border-dashed border-white/20 rounded-lg flex flex-col items-center justify-center text-center p-8 opacity-50">
                  <Sparkles className="size-12 mb-4" />
                  <p>Your refined content will appear here after you click "Refine Content".</p>
                </div>
              )}
            </CardContent>
            {refinedText && (
              <div className="p-6 pt-0 mt-auto">
                <div className="flex items-center gap-2 text-sm font-medium opacity-80">
                  <CheckCircle2 className="size-4" /> Content optimized for {tone} tone.
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}