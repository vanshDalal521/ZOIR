import { useRef, useState, useEffect } from 'react'
import { MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'

function useReveal(threshold = 0.08) {
  const ref = useRef<HTMLDivElement>(null)
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => setRevealed(true))
          obs.unobserve(el)
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, revealed] as const
}

function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [ref, revealed] = useReveal()
  return (
    <div
      ref={ref}
      className={`transition-all duration-[1200ms] ease-smooth will-change-transform ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

const values = [
  { title: 'Craft Over Scale', desc: 'We take on fewer clients to give every project the depth and care it deserves.' },
  { title: 'Strategy First', desc: 'Every visual decision is rooted in strategic thinking.' },
  { title: 'Radical Honesty', desc: 'We tell our clients what they need to hear, not what they want to hear.' },
  { title: 'Obsessive Detail', desc: 'The difference between good and great is in the details.' },
]

const team = [
  { name: 'Kavya Khanna', role: 'Founder, Noir – Brand & Web Studio', bio: 'Kavya founded NOIR to build brands that feel as good as they look — obsessive about craft, strategy, and the kind of design that stops people in their tracks.', image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=90' },
]

const timeline = [
  { year: '2020', event: 'NOIR founded in Auckland. First three clients within the first quarter.' },
  { year: '2021', event: 'Expanded into web design and development.' },
  { year: '2022', event: 'Opened second studio in Berlin. Team grew to five.' },
  { year: '2023', event: 'Launched our art direction practice.' },
  { year: '2024', event: 'Named one of the top brand studios in Asia-Pacific.' },
  { year: '2025', event: 'Opened NYC presence. Currently booking Q3 2026.' },
]

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-24 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">About the Studio</div>
                <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-heading font-bold leading-[0.9] text-obsidian">
                  We build
                  <span className="block font-accent italic font-normal text-[clamp(2rem,6vw,3.5rem)] text-obsidian/40 mt-2">
                    with intention.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={80}>
                <p className="text-lg md:text-xl font-serif text-obsidian/70 leading-relaxed mt-6">
                  NOIR is a brand and web design studio based in India, operating globally.
                </p>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=90" alt="NOIR Studio" className="w-full aspect-[4/5] object-cover rounded-none shadow-md" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
            <div className="md:col-span-2">
              <Reveal delay={0}>
                <h2 className="text-[clamp(2.5rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian">The manifesto</h2>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              <Reveal delay={60}>
                <p className="text-xl md:text-2xl font-serif text-obsidian/80 leading-relaxed mb-6">
                  We believe that great branding is not about looking good — it is about being
                  <span className="italic font-accent"> undeniable</span>.
                </p>
                <p className="text-lg font-accent italic text-obsidian/50 leading-relaxed">
                  We build the second kind of brand.
                </p>
              </Reveal>
              <Reveal delay={120}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['Strategy', 'Identity', 'Design', 'Web', 'Art Direction', 'Content'].map((tag) => (
                    <span key={tag} className="text-xs font-mono text-tracking-mono text-obsidian/50 bg-obsidian/5 px-3 py-1.5 rounded-none">{tag}</span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Our Values</div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian mb-10">What we stand for</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((value, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="border border-obsidian/10 rounded-none p-8 bg-white/50 hover:shadow-lg transition-all duration-500 min-h-[200px] flex flex-col justify-center">
                  <span className="text-[9px] font-mono text-tracking-mono text-obsidian/30 mb-5">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold text-obsidian mb-3">{value.title}</h3>
                  <p className="text-base font-serif text-obsidian/60 leading-relaxed">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">The Team</div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian mb-10">The people behind the work</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="max-w-sm">
                  <div className="rounded-none overflow-hidden shadow-md mb-5">
                    <img src={member.image} alt={member.name} className="w-full aspect-[4/5] object-cover" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-obsidian">{member.name}</h3>
                  <p className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mt-1 mb-2">{member.role}</p>
                  <p className="text-base font-serif text-obsidian/60 leading-relaxed">{member.bio}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3 text-center">Our Story</div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian text-center mb-12">Our journey</h2>
          </Reveal>
          <div className="max-w-2xl mx-auto">
            {timeline.map((item, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="flex items-start gap-5 pb-8 last:pb-0">
                  <div className="flex flex-col items-center">
                    <div className="w-3 h-3 rounded-none bg-obsidian/20 shrink-0 mt-1.5" />
                    {i < timeline.length - 1 && <div className="w-px flex-1 bg-obsidian/10 mt-2" />}
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-tracking-mono text-obsidian/40">{item.year}</span>
                    <p className="text-base md:text-lg font-serif text-obsidian/75 leading-relaxed mt-1">{item.event}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-16 md:py-20 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <h2 className="text-[clamp(1.8rem,4vw,2.8rem)] font-heading font-bold leading-[0.9] text-obsidian text-center mb-10">Find us in three cities</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { city: 'Mumbai', desc: 'Studio headquarters. Where it all began.', time: 'IST (UTC+5:30)' },
              { city: 'Bangalore', desc: 'Design and operations hub.', time: 'IST (UTC+5:30)' },
              { city: 'Goa', desc: 'Creative retreat and strategy.', time: 'IST (UTC+5:30)' },
            ].map((loc, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="border border-obsidian/10 rounded-none p-8 bg-white/50 hover:shadow-lg transition-all duration-500">
                  <MapPin size={14} className="text-obsidian/30 mb-4" />
                  <h3 className="text-lg font-heading font-semibold text-obsidian mb-2">{loc.city}</h3>
                  <p className="text-base font-serif text-obsidian/60 mb-3">{loc.desc}</p>
                  <span className="text-[9px] font-mono text-tracking-mono text-obsidian/30">{loc.time}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-obsidian">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 text-center">
          <Reveal delay={0}>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-white mb-4">Want to work together?</h2>
            <p className="text-base font-serif text-white/50 leading-relaxed max-w-lg mx-auto mb-6">
              We are always looking for ambitious founders ready to build something extraordinary.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 border border-white/20 rounded-none text-white text-sm font-sans font-medium hover:bg-white hover:text-obsidian transition-all duration-500"
            >
              Get in Touch
              <span className="transition-transform duration-500 group-hover:rotate-45 inline-block">→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
