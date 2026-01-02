import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { ImageEditor } from "@/components/image-editor"
import { Showcase } from "@/components/showcase"
import { Reviews } from "@/components/reviews"
import { FAQ } from "@/components/faq"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ImageEditor />
        <Features />
        <Showcase />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </div>
  )
}
