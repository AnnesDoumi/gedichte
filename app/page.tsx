"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown } from "lucide-react"

// ============================================
// EDITABLE CONTENT - Modify poems here
// ============================================
const poems = [
  {
    id: 1,
    title: "Midnight Reverie",
    fullText: `In the silence of the night, where shadows dance and play,
I find myself lost in thoughts that drift away.
The moon whispers secrets to the sleeping earth below,
While stars paint stories only dreamers know.

Time becomes a river, flowing soft and slow,
Carrying memories of places we used to go.
In this midnight reverie, I'm finally free,
To be exactly who I'm meant to be.`,
    image: "/mystical-night-sky-with-stars-and-moon.jpg",
    spotifyEmbed: "https://open.spotify.com/embed/track/3n3Ppam7vgaVa1iaRUc9Lp?utm_source=generator&theme=0",
  },
  {
    id: 2,
    title: "Digital Dreams",
    fullText: `Pixels and code, a world we create,
Where imagination meets a digital state.
Lines of light form patterns in the dark,
Each keystroke leaves an indelible mark.

We build cathedrals made of ones and zeros,
Crafting stories of unlikely heroes.
In this realm where logic meets the art,
Technology and soul are never far apart.

The screen glows bright with endless possibility,
A canvas for our shared creativity.`,
    image: "/abstract-digital-art-with-neon-lights-and-geometri.jpg",
    spotifyEmbed: "https://open.spotify.com/embed/track/0VjIjW4GlUZAMYd2vXMi3b?utm_source=generator&theme=0",
  },
  {
    id: 3,
    title: "Ocean's Whisper",
    fullText: `The waves speak in tongues ancient and true,
Telling tales of depths we never knew.
Salt and foam dance upon the shore,
Each tide brings mysteries and more.

Beneath the surface, worlds collide,
Where creatures of wonder choose to hide.
The ocean's whisper calls to me,
A siren song of wild and free.

In every drop, a universe contained,
In every wave, a lesson gained.
The sea remembers what we forget,
And holds the secrets we haven't met yet.`,
    image: "/serene-ocean-waves-at-sunset-with-purple-and-pink-.jpg",
    spotifyEmbed: "https://open.spotify.com/embed/track/5ygDXis42ncn6kYG14lEVG?utm_source=generator&theme=0",
  },
  {
    id: 4,
    title: "Urban Symphony",
    fullText: `City lights flicker like fireflies in flight,
A concrete jungle alive in the night.
Sirens sing their urgent melody,
While footsteps keep the rhythm of the city.

Skyscrapers reach for distant stars above,
Each window holds a story, loss, or love.
The subway rumbles deep beneath our feet,
Carrying strangers who will never meet.

In this urban symphony we play our part,
Each soul a note, each life a work of art.
The city breathes, it pulses, it's alive,
In chaos and in beauty, we survive.`,
    image: "/vibrant-city-skyline-at-night-with-neon-lights-and.jpg",
    spotifyEmbed: "https://open.spotify.com/embed/track/1301WleyT98MSxVHPZCA6M?utm_source=generator&theme=0",
  },
]

// ============================================
// Animated Background Component
// ============================================
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-background via-card to-background" />

      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full animate-float"
            style={{
              width: Math.random() * 100 + 60 + "px",
              height: Math.random() * 100 + 60 + "px",
              left: Math.random() * 100 + "%",
              top: Math.random() * 100 + "%",
              animationDelay: Math.random() * 5 + "s",
              animationDuration: Math.random() * 15 + 20 + "s",
              filter: "blur(60px)",
              // Predominantly red with one green accent
              background: i === 3 ? "oklch(0.45 0.08 150 / 0.1)" : "oklch(0.5 0.18 25 / 0.12)",
            }}
          />
        ))}
      </div>
    </div>
  )
}

// ============================================
// Hero Section Component
// ============================================
function HeroSection({ onScrollDown }: { onScrollDown: () => void }) {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
      <div className="text-center space-y-12 animate-fade-in max-w-6xl">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.4em] text-muted-foreground font-light"></p>
          <h1 className="text-7xl md:text-8xl lg:text-4xl font-bold text-balance leading-[0.9] tracking-tight">
            <span className="text-primary">wenn es einem das Herz zerbricht,<br className="hidden-block"/> jemandem in die Augen zu schauen<br className="hidden-block"/> aber man sich danach sehnt..</span>
          </h1>
        </div>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed font-light">
Scroll down to start...          <br className="hidden md:block" />

        </p>
      </div>

      <button
        onClick={onScrollDown}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce hover:text-accent transition-colors"
        aria-label="Scroll to poems"
      >
        <ChevronDown className="w-8 h-8 text-primary" />
      </button>
    </section>
  )
}

// ============================================
// Poem Section Component - Full Screen
// ============================================
function PoemSection({
  poem,
  index,
  isActive,
}: {
  poem: (typeof poems)[0]
  index: number
  isActive: boolean
}) {
  const isEven = index % 2 === 0

  return (
    <section
      className={`relative min-h-screen flex items-center transition-opacity duration-700 ${
        isActive ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      style={{
        position: isActive ? "relative" : "absolute",
        top: isActive ? "auto" : 0,
        left: 0,
        right: 0,
      }}
    >
      <div className="container mx-auto px-4 py-20">
        <div
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
            isEven ? "" : "lg:grid-flow-dense"
          }`}
        >
          <div className={`space-y-8 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-px w-12 bg-primary" />
                <p className="text-xs uppercase tracking-[0.4em] text-primary font-light">Poem {index + 1}</p>
              </div>
              <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight tracking-tight">
                {poem.title}
              </h2>
              {index === 1 && <div className="h-1 w-20 bg-secondary/60" />}
            </div>

            <div className="text-lg md:text-xl leading-relaxed whitespace-pre-line text-foreground/80 font-light max-w-xl">
              {poem.fullText}
            </div>

            <div className="pt-6">
              <p className="text-xs uppercase tracking-[0.4em] text-muted-foreground mb-4 font-light">Listen Along</p>
              <div className="bg-card/30 backdrop-blur-sm p-4 rounded-xl border border-primary/10">
                <iframe
                  src={poem.spotifyEmbed}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  className="rounded-lg"
                />
              </div>
            </div>
          </div>

          <div className={`${isEven ? "lg:order-2" : "lg:order-1"}`}>
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group">
              <img
                src={poem.image || "/placeholder.svg"}
                alt={poem.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ============================================
// Main Page Component
// ============================================
export default function PoetryPortfolio() {
  const [currentSection, setCurrentSection] = useState(0)
  const [isScrolling, setIsScrolling] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isScrolling) return

      const delta = e.deltaY
      const threshold = 50

      if (Math.abs(delta) > threshold) {
        setIsScrolling(true)

        if (delta > 0 && currentSection < poems.length) {
          // Scroll down
          setCurrentSection((prev) => Math.min(prev + 1, poems.length))
        } else if (delta < 0 && currentSection > 0) {
          // Scroll up
          setCurrentSection((prev) => Math.max(prev - 1, 0))
        }

        setTimeout(() => setIsScrolling(false), 1000)
      }
    }

    window.addEventListener("wheel", handleWheel, { passive: true })
    return () => window.removeEventListener("wheel", handleWheel)
  }, [currentSection, isScrolling])

  const scrollToPoems = () => {
    setCurrentSection(1)
  }

  return (
    <main ref={containerRef} className="relative">
      <AnimatedBackground />

      <div
        className={`transition-opacity duration-700 ${currentSection === 0 ? "opacity-100" : "opacity-0 pointer-events-none absolute inset-0"}`}
      >
        <HeroSection onScrollDown={scrollToPoems} />
      </div>

      <div className="relative">
        {poems.map((poem, index) => (
          <PoemSection key={poem.id} poem={poem} index={index} isActive={currentSection === index + 1} />
        ))}
      </div>

      <footer
        className={`relative py-12 text-center border-t border-border/30 transition-opacity duration-700 ${
          currentSection === poems.length ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="container mx-auto px-4">
          <p className="text-sm text-muted-foreground/60 font-light">
            Developed by{" "}
            <a
              href="https://doumi.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-colors"
            >
              doumi.tech
            </a>
          </p>
        </div>
      </footer>

      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
        {[0, ...poems.map((_, i) => i + 1)].map((section) => (
          <button
            key={section}
            onClick={() => setCurrentSection(section)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              currentSection === section ? "bg-primary h-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/60"
            }`}
            aria-label={`Go to section ${section}`}
          />
        ))}
      </div>
    </main>
  )
}
