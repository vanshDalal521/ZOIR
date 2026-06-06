import { useState, useRef, useEffect } from 'react'
import { Check } from 'lucide-react'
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

const services = [
  {
    title: 'Brand Strategy', subtitle: 'The foundation',
    desc: 'Before we design anything, we think deeply. Positioning, tone of voice, audience clarity — the invisible architecture.',
    deliverables: ['Positioning framework', 'Tone of voice guidelines', 'Audience persona documentation', 'Brand narrative & messaging'],
  },
  {
    title: 'Brand Identity', subtitle: 'The visual language',
    desc: 'We translate who you are into a visual system that does the talking for you. Every mark, every color, every detail is intentional.',
    deliverables: ['Logo system (primary, secondary, submarks)', 'Color palette & application rules', 'Typography system', 'Brand guidelines document'],
  },
  {
    title: 'Web Design & Development', subtitle: 'The conversion machine',
    desc: 'Not a brochure. A conversion engine that looks like art. Every pixel serves a purpose.',
    deliverables: ['UX strategy & information architecture', 'UI design with full-page layouts', 'Responsive front-end development', 'CMS integration'],
  },
  {
    title: 'Art Direction', subtitle: 'The visual world',
    desc: 'We define how your brand moves through the world. Photography direction, visual systems — every piece belongs to something bigger.',
    deliverables: ['Photography direction & mood boards', 'Content creation guidelines', 'Visual system documentation', 'Brand asset library'],
  },
  {
    title: 'Brand Collateral', subtitle: 'The touchpoints',
    desc: 'Business cards, stationery, pitch decks — every touchpoint designed with obsessive attention to detail.',
    deliverables: ['Business card & stationery suite', 'Pitch deck template', 'Branded email signatures', 'Collateral design system'],
  },
]

const processSteps = [
  { step: '01', title: 'Discovery', desc: 'We go deep. Your business, your market, your ambition.', duration: '1-2 weeks' },
  { step: '02', title: 'Strategy', desc: 'Positioning, voice, and direction before a pixel is touched.', duration: '1-2 weeks' },
  { step: '03', title: 'Design', desc: 'We build your identity with obsessive attention to detail.', duration: '3-4 weeks' },
  { step: '04', title: 'Develop', desc: 'We translate your brand into a website that works as hard as you do.', duration: '4-6 weeks' },
  { step: '05', title: 'Launch', desc: 'Fully packaged, fully documented, ready to move the world.', duration: '1-2 weeks' },
]

export default function Services() {
  const [activeService, setActiveService] = useState(0)

  return (
    <div>
      {/* Hero */}
      <section className="pt-24 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">What We Offer</div>
            <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-heading font-bold leading-[0.9] text-obsidian max-w-4xl">
              Every brand deserves a
              <span className="block font-accent italic font-normal text-[clamp(2rem,6vw,3.5rem)] text-obsidian/40 mt-2">
                distinctive voice.
              </span>
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-lg md:text-xl font-serif text-obsidian/60 leading-relaxed max-w-2xl mt-6">
              From strategy to launch, we offer a complete suite of brand and web services.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section>
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 pb-16 md:pb-24">
          <div className="space-y-4">
            {services.map((service, i) => (
              <Reveal key={i} delay={i * 60}>
                <div
                  className={`border rounded-none transition-all duration-500 cursor-pointer ${
                    activeService === i
                      ? 'border-obsidian/20 bg-white shadow-md'
                      : 'border-obsidian/10 bg-white/50 hover:shadow-md hover:border-obsidian/15'
                  }`}
                  onClick={() => setActiveService(i)}
                >
                  <div className="px-6 md:px-8 py-6 md:py-8">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                      <div className="md:col-span-5">
                        <div className="flex items-center gap-4 mb-2">
                          <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30">
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span className="text-xs font-mono text-tracking-mono uppercase tracking-wider text-obsidian/40">
                            {service.subtitle}
                          </span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-heading font-bold leading-[0.95] text-obsidian">
                          {service.title}
                        </h2>
                      </div>
                      <div className="md:col-span-7">
                        <p className="text-base font-serif text-obsidian/60 leading-relaxed">{service.desc}</p>
                        <div className={`mt-4 space-y-2 transition-all duration-500 overflow-hidden ${activeService === i ? 'max-h-96' : 'max-h-0 md:max-h-96'}`}>
                          {service.deliverables.map((d) => (
                            <div key={d} className="flex items-start gap-2">
                              <Check size={12} className="mt-1 shrink-0 text-obsidian/30" />
                              <span className="text-sm font-serif text-obsidian/50">{d}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16 mb-14">
            <div className="md:col-span-2">
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Investment</div>
                <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian">
                  Transparent
                  <span className="block italic font-accent font-normal text-[clamp(1.2rem,3vw,2rem)] text-obsidian/40 mt-1">pricing.</span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              <Reveal delay={60}>
                <p className="text-base font-serif text-obsidian/70 leading-relaxed mb-8">
                  Every project is unique, so every quote is tailored. Below are indicative starting points.
                </p>
              </Reveal>
              <div className="space-y-4">
                {[
                  { price: '$5,000', label: 'Brand Identity', desc: 'Logo system, color palette, typography, brand guidelines.' },
                  { price: '$8,000', label: 'Brand Identity + Website', desc: 'Full identity system plus a custom website (up to 5 pages).' },
                  { price: '$12,000', label: 'Full Brand Ecosystem', desc: 'The complete experience. Strategy, identity, website, collateral.' },
                ].map((tier, i) => (
                  <Reveal key={i} delay={i * 80}>
                    <div className="border border-obsidian/10 rounded-none p-6 md:p-8 bg-white/50 hover:shadow-lg transition-all duration-500">
                      <div className="flex items-start justify-between mb-3">
                        <span className="text-2xl md:text-3xl font-heading font-bold text-obsidian">{tier.price}</span>
                        <span className="text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase border border-obsidian/10 px-2.5 py-1 rounded-none">
                          Starting at
                        </span>
                      </div>
                      <h3 className="text-lg font-heading font-semibold text-obsidian mb-2">{tier.label}</h3>
                      <p className="text-sm font-serif text-obsidian/60 leading-relaxed">{tier.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal delay={280}>
                <div className="mt-8 pt-6 border-t border-obsidian/10">
                  <p className="text-base font-accent italic text-obsidian/50 mb-6">
                    We take on 4 projects per quarter. That is it.
                  </p>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 px-6 py-3 bg-obsidian text-cream rounded-none border border-obsidian/20 transition-all duration-500 hover:shadow-xl text-sm font-sans font-medium"
                  >
                    Apply to Work With Us
                    <span className="transition-transform duration-500 group-hover:rotate-45 inline-block">→</span>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Our Process</div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-obsidian mb-4">
              How we bring your brand to life
            </h2>
            <p className="text-base font-serif text-obsidian/60 leading-relaxed max-w-2xl mb-12">
              A proven, collaborative process that takes your brand from concept to launch.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 80}>
                <div className="border border-obsidian/10 rounded-none p-7 md:p-8 bg-white/50 hover:shadow-lg transition-all duration-500">
                  <div className="flex items-start gap-3 mb-5">
                    <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30">{step.step}</span>
                    <span className="text-[9px] font-mono text-tracking-mono text-obsidian/20 ml-auto">{step.duration}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-heading font-semibold leading-tight mb-3 text-obsidian">{step.title}</h3>
                  <p className="text-sm md:text-base font-serif text-obsidian/60 leading-relaxed">{step.desc}</p>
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
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-heading font-bold leading-[0.9] text-white mb-4">
              Ready to build something
              <span className="block italic font-accent font-normal text-white/50 mt-2">undeniable?</span>
            </h2>
            <p className="text-base font-serif text-white/50 leading-relaxed max-w-lg mx-auto mb-6">
              We are currently booking for Q3 2026.
            </p>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 px-8 py-4 border border-white/20 rounded-none text-white text-sm font-sans font-medium hover:bg-white hover:text-obsidian transition-all duration-500"
            >
              Start a Conversation
              <span className="transition-transform duration-500 group-hover:rotate-45 inline-block">→</span>
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
