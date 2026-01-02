import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const showcaseItems = [
  {
    image: "/majestic-mountain-sunset.png",
    badge: "Nano Banana Speed",
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with Nano Banana's optimized neural engine",
  },
  {
    image: "/lush-garden-with-flowers-and-butterflies.jpg",
    badge: "Nano Banana Speed",
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using Nano Banana technology",
  },
  {
    image: "/tropical-beach-with-palm-trees-at-golden-hour.jpg",
    badge: "Nano Banana Speed",
    title: "Real-time Beach Synthesis",
    description: "Nano Banana delivers photorealistic results at lightning speed",
  },
  {
    image: "/northern-lights-aurora-in-night-sky.jpg",
    badge: "Nano Banana Speed",
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with Nano Banana AI",
  },
]

export function Showcase() {
  return (
    <section id="showcase" className="py-24 border-b">
      <div className="container mx-auto px-4">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-balance">Lightning-Fast AI Creations</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            See what Nano Banana generates in milliseconds
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden border-border/50 hover:shadow-xl transition-shadow">
              <div className="aspect-video relative overflow-hidden bg-muted">
                <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <CardContent className="pt-6 space-y-3">
                <Badge variant="secondary" className="bg-accent/10 text-accent-foreground border-accent/20">
                  {item.badge}
                </Badge>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg mb-4 text-muted-foreground">Experience the power of Nano Banana yourself</p>
          <Button size="lg" asChild>
            <Link href="#editor">Try Nano Banana Generator</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
