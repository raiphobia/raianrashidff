"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Code, Briefcase, Heart } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"
import { getHomeContent, getVentures, type HomeContent } from "@/lib/cms-data"

export default function HomePage() {
  const [content, setContent] = useState<HomeContent | null>(null)
  const [ventures, setVentures] = useState<any[]>([])

  useEffect(() => {
    setContent(getHomeContent())
    setVentures(getVentures().slice(0, 4))
  }, [])

  if (!content) return null

  const iconMap: Record<string, any> = {
    Code,
    Sparkles,
    Briefcase,
    Heart,
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <main className="flex-1 pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-background to-background" />
          <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 lg:py-40">
            <div className="max-w-4xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 text-accent text-sm font-medium border border-accent/20">
                <Sparkles className="h-4 w-4" />
                <span>{content.hero.badge}</span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-balance">
                {content.hero.title} <span className="text-accent">{content.hero.titleAccent}</span> at a Time
              </h1>

              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
                {content.hero.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
                <Link href="/ventures">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground group">
                    Explore My Ventures
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline">
                    Get in Touch
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Intro Section */}
        <section className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">{content.intro.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{content.intro.description}</p>
            </div>
          </div>
        </section>

        {/* Featured Ventures Grid */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">{content.ventures.title}</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{content.ventures.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {ventures.map((venture) => {
                const Icon = iconMap[venture.icon] || Briefcase
                return (
                  <Link key={venture.id} href="/ventures" className="group">
                    <div className="h-full p-8 rounded-xl border border-border bg-card hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-lg bg-accent/10 text-accent">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1 space-y-2">
                          <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
                            {venture.name}
                          </h3>
                          <p className="text-muted-foreground leading-relaxed">
                            {venture.description.slice(0, 150)}...
                          </p>
                        </div>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div className="text-center mt-12">
              <Link href="/ventures">
                <Button variant="outline" size="lg" className="group bg-transparent">
                  View All Ventures
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-card">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">{content.cta.title}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{content.cta.description}</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                    Start a Conversation
                  </Button>
                </Link>
                <Link href="/blog">
                  <Button size="lg" variant="outline">
                    Read My Blog
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
