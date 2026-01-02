"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b bg-background">
      {/* Decorative bananas */}
      <div className="absolute top-20 left-10 text-6xl opacity-10 rotate-12 hidden lg:block">🍌</div>
      <div className="absolute top-40 right-20 text-8xl opacity-10 -rotate-12 hidden lg:block">🍌</div>
      <div className="absolute bottom-20 left-1/4 text-5xl opacity-10 rotate-45 hidden lg:block">🍌</div>

      <div className="container mx-auto px-4 py-24 lg:py-32">
        <div className="mx-auto max-w-4xl text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent-foreground border border-accent/20">
            <Sparkles className="h-4 w-4" />
            <span>The AI model that outperforms Flux Kontext</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-balance">Nano Banana</h1>

          <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed">
            Transform any image with simple text prompts. Nano-banana's advanced model delivers consistent character
            editing and scene preservation that surpasses Flux Kontext.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Button size="lg" className="text-base px-8 bg-primary hover:bg-primary/90" asChild>
              <Link href="#editor">
                Start Editing
                <span className="ml-2">🍌</span>
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="text-base px-8 bg-transparent" asChild>
              <Link href="#showcase">
                View Examples
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          {/* Feature tags */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent" />
              <span>One-shot editing</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent" />
              <span>Multi-image support</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-accent" />
              <span>Natural language</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
