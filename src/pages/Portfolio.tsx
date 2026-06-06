import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function useSlideReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return { ref, isVisible }
}

const projects = [
  { title: 'Maison Verre', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000&q=80', subtitle: 'Luxury glassware brand identity' },
  { title: 'Studio Aether', category: 'Web Design', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1000&q=80', subtitle: 'Creative agency website' },
  { title: 'Lumina Beauty', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1000&q=80', subtitle: 'Premium skincare brand identity' },
  { title: 'Akaroa Hospitality', category: 'Art Direction', image: 'https://images.unsplash.com/photo-1562778612-e1e0cda9915c?w=1000&q=80', subtitle: 'Boutique hotel campaign' },
  { title: 'Noir & Co.', category: 'Strategy', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=1000&q=80', subtitle: 'Consulting brand launch' },
  { title: 'Atlas Coffee', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1000&q=80', subtitle: 'Specialty coffee rebrand' },
  { title: 'Folio Gallery', category: 'Web Design', image: 'https://images.unsplash.com/photo-1531913764164-f85c38e9e25f?w=1000&q=80', subtitle: 'Art gallery digital experience' },
  { title: 'Verve Studio', category: 'Art Direction', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1000&q=80', subtitle: 'Fitness brand visuals' },
  { title: 'Kai Dining', category: 'Brand Identity', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000&q=80', subtitle: 'Restaurant brand identity' },
  { title: 'Solace Wellness', category: 'Art Direction', image: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=1000&q=80', subtitle: 'Wellness brand campaign' },
]

function ProjectSlide({ project, index }: { project: typeof projects[0]; index: number }) {
  const direction = index % 2 === 0 ? 'right' : 'left'
  const { ref, isVisible } = useSlideReveal()
  const num = String(index + 1).padStart(2, '0')
  const translateX = direction === 'right' ? '120px' : '-120px'

  return (
    <section ref={ref} className="min-h-screen flex items-center relative">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 w-full py-12">
        <div className="relative">
          {/* Background number */}
          <div
            className="absolute top-1/2 -translate-y-1/2 text-[clamp(8rem,20vw,16rem)] font-heading font-bold text-obsidian/[0.03] select-none pointer-events-none leading-none"
            style={{ [direction === 'right' ? 'left' : 'right']: '-0.05em' }}
          >
            {num}
          </div>

          {/* Slide panel */}
          <div
            className="relative z-10 transition-all duration-[1200ms] ease-smooth will-change-transform"
            style={{
              transform: isVisible ? 'translateX(0)' : `translateX(${translateX})`,
              opacity: isVisible ? 1 : 0,
            }}
          >
            <div className="md:max-w-4xl">
              <img
                src={project.image}
                alt={project.title}
                className="w-full aspect-[16/10] md:aspect-[21/9] object-cover rounded-none shadow-xl"
              />
              <div className="flex items-end justify-between mt-4 md:mt-5">
                <div>
                  <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 uppercase">{project.category}</span>
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-obsidian mt-0.5">{project.title}</h2>
                  <p className="text-sm font-serif text-obsidian/50 mt-0.5">{project.subtitle}</p>
                </div>
                <Link
                  to="/contact"
                  className="group flex items-center gap-2 text-xs font-sans font-medium text-obsidian/40 hover:text-obsidian transition-colors shrink-0 ml-4"
                >
                  <span>View Project</span>
                  <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function Portfolio() {
  return (
    <div>
      {/* Hero */}
      <section className="min-h-screen flex items-center">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 w-full pt-32 pb-16 md:pt-40 md:pb-20">
          <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 uppercase">Portfolio</span>
          <h1 className="text-[clamp(2.5rem,6vw,4rem)] font-heading font-bold leading-[0.95] text-obsidian max-w-3xl mt-3">
            Every project tells <em className="font-accent italic font-normal text-obsidian/70">a story.</em>
          </h1>
          <p className="text-base md:text-lg font-serif text-obsidian/50 leading-relaxed max-w-xl mt-4">
            A curated selection of brands, identities, and digital experiences built for founders who care about{' '}
            <em className="font-accent italic font-normal text-obsidian/70">the details.</em>
          </p>
        </div>
      </section>

      {/* Projects */}
      {projects.map((project, i) => (
        <ProjectSlide key={i} project={project} index={i} />
      ))}

      {/* CTA */}
      <section className="min-h-screen flex items-center">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 w-full text-center py-16">
          <p className="text-base md:text-lg font-serif text-obsidian/50 leading-relaxed max-w-lg mx-auto">
            We have shown you what is possible.{' '}
            <em className="font-accent italic font-normal text-obsidian/70">Now it is your turn.</em>
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-3 mt-8 text-[clamp(1.5rem,3vw,2.5rem)] font-heading font-bold leading-[1.1] text-obsidian hover:text-obsidian/70 transition-colors"
          >
            Ready to begin?
            <span className="text-lg transition-transform duration-500 group-hover:translate-x-1">→</span>
          </Link>
        </div>
      </section>
    </div>
  )
}
