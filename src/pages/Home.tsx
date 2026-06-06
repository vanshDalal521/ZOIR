import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Quote } from 'lucide-react'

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

const testimonials = [
  { quote: 'NOIR transformed our brand completely. Their approach to strategy and design is unlike anything we have experienced.', author: 'Sophia Chen', role: 'Founder, Studio Aether' },
  { quote: 'The level of care and attention to detail is extraordinary. Every touchpoint considered with intention.', author: 'Isabelle Torres', role: 'CEO, Maison Verre' },
  { quote: 'Working with NOIR felt like a true partnership. They pushed us to think bigger, and the result exceeded every expectation.', author: 'Amara Okafor', role: 'Creative Director, Lumina' },
]

const capabilities = [
  { title: 'Brand Identity', desc: 'We translate who you are into a visual language that does the talking for you.', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&q=90' },
  { title: 'Web Design & Development', desc: 'A conversion machine that looks like art. Your website should close clients while you sleep.', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=90' },
  { title: 'Brand Strategy', desc: 'Before we design anything, we think. Positioning, voice, clarity — the invisible architecture.', image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Art Direction', desc: 'We define how your brand moves through the world. Visual systems that belong to something bigger.', image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=90' },
]

const processSteps = [
  { step: '01', title: 'Discovery', desc: 'We go deep. Your business, your market, your ambition.' },
  { step: '02', title: 'Strategy', desc: 'Positioning, voice, and direction before a pixel is touched.' },
  { step: '03', title: 'Design', desc: 'We build your identity with obsessive attention to detail.' },
  { step: '04', title: 'Launch', desc: 'Fully packaged, fully documented, ready to move the world.' },
]

export default function Home() {
  const [activeTestimonial, setActiveTestimonial] = useState(0)
  const [hoveredCapability, setHoveredCapability] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setActiveTestimonial((p) => (p + 1) % testimonials.length), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div>
      {/* ============ HERO ============ */}
      <section className="pt-16 md:pt-24 pb-16 md:pb-20 relative overflow-hidden">
        {/* Large background watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[clamp(16rem,40vw,30rem)] font-heading font-bold text-[#C4BCB5]/25 select-none pointer-events-none leading-none tracking-tighter">
          NOIR
        </div>

        {/* Decorative geometric lines */}
        <div className="absolute top-24 left-0 w-px h-48 bg-[#C4BCB5]/30" />
        <div className="absolute top-1/3 right-[10%] w-24 h-px bg-[#C4BCB5]/20" />
        <div className="absolute bottom-1/4 left-[20%] w-36 h-px bg-[#C4BCB5]/15" />
        <div className="absolute top-1/2 right-0 w-px h-32 bg-[#C4BCB5]/25" />

        <div className="max-w-[1440px] mx-auto px-6 md:px-10 w-full relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-center">
            <div className="md:col-span-6">
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-5">Brand & Web Studio</div>
                <h1 className="text-[clamp(2.8rem,8vw,5rem)] font-heading font-bold leading-[0.85] text-obsidian tracking-tighter">
                  We build brands
                  <br />
                  <span className="font-accent italic font-normal text-[clamp(2rem,6vw,4rem)] text-obsidian/50 block mt-3">
                    that make people stop.
                  </span>
                </h1>
              </Reveal>
              <Reveal delay={100}>
                <p className="text-lg md:text-xl font-serif text-obsidian/60 leading-relaxed mt-6 mb-4 max-w-md">
                  Not because they are loud. Because they are <span className="italic font-accent">undeniable</span>.
                </p>
              </Reveal>
              <Reveal delay={150}>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1 mb-8 text-sm font-serif text-obsidian/40">
                  <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 uppercase">10+ brands</span>
                  <span className="w-px h-3 bg-obsidian/20" />
                  <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 uppercase">4 countries</span>
                  <span className="w-px h-3 bg-obsidian/20" />
                  <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 uppercase">One vision</span>
                </div>
              </Reveal>
              <Reveal delay={200}>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/portfolio"
                    className="group inline-flex items-center gap-2 text-sm font-sans font-medium text-obsidian border border-obsidian/20 px-7 py-3.5 hover:bg-obsidian hover:text-cream transition-all duration-500"
                  >
                    View Our Work
                    <span className="transition-transform duration-500 group-hover:rotate-45 inline-block">→</span>
                  </Link>
                  <Link
                    to="/contact"
                    className="group inline-flex items-center gap-2 text-sm font-sans font-medium text-obsidian/60 border border-obsidian/10 px-7 py-3.5 hover:border-obsidian/30 transition-all duration-500"
                  >
                    Get in Touch
                  </Link>
                </div>
              </Reveal>
            </div>

            {/* Full, dramatic image panel */}
            <div className="md:col-span-6 relative">
              <Reveal delay={150}>
                <div className="relative">
                  {/* Decorative frame accents */}
                  <div className="absolute -top-3 -right-3 w-20 h-20 border border-[#C4BCB5]/30 z-10" />
                  <div className="absolute -bottom-3 -left-3 w-14 h-14 border border-[#C4BCB5]/20 z-10" />
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] border border-[#C4BCB5]/10 z-0" />

                  <div className="relative z-10 grid grid-cols-12 gap-3">
                    <div className="col-span-7 relative z-30">
                      <img
                        src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=700&q=90"
                        alt="Editorial"
                        className="w-full aspect-[3/4] object-cover shadow-xl grayscale"
                      />
                    </div>
                    <div className="col-span-6 col-start-7 -ml-8 mt-12 relative z-20">
                      <img
                        src="https://images.unsplash.com/photo-1561070791-2526d30994b5?w=700&q=90"
                        alt="Brand identity"
                        className="w-full aspect-[4/5] object-cover shadow-xl grayscale"
                      />
                      <div className="absolute -bottom-4 -left-4 text-[10px] font-mono text-tracking-mono text-obsidian/20 uppercase">
                        Est. 2020
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHO WE ARE ============ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
            <div className="md:col-span-2">
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Who We Are</div>
                <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-heading font-bold leading-[0.85] text-obsidian tracking-tighter">
                  The studio
                  <span className="block font-accent italic font-normal text-[clamp(1.8rem,4vw,3rem)] text-obsidian/40 mt-3">
                    behind the work.
                  </span>
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              <Reveal delay={80}>
                <p className="text-xl md:text-2xl font-serif text-obsidian/75 leading-relaxed mb-6">
                  NOIR is a brand and web design studio for businesses that refuse to be average.
                  We work at the intersection of <span className="italic font-accent">strategy, identity, and craft</span>.
                </p>
                <p className="text-lg font-accent italic text-obsidian/50 leading-relaxed">
                  We are not a production house. We take on the right people, and we go all in.
                </p>
              </Reveal>
              <Reveal delay={160}>
                <div className="mt-8 flex flex-wrap gap-2">
                  {['Strategy', 'Identity', 'Design', 'Web', 'Art Direction'].map((tag) => (
                    <span key={tag} className="text-xs font-mono text-tracking-mono text-obsidian/50 bg-obsidian/5 px-3 py-1.5">
                      {tag}
                    </span>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CAPABILITIES ============ */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">What We Do</div>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-heading font-bold leading-[0.85] text-obsidian tracking-tighter mb-12">
              Our capabilities
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            {/* Left panel — vertical list */}
            <div className="md:col-span-7">
              {capabilities.map((c, i) => (
                <Reveal key={i} delay={i * 80}>
                  <div
                    className="group cursor-pointer"
                    onMouseEnter={() => setHoveredCapability(i)}
                  >
                    <div className="flex items-start gap-5 md:gap-8 py-6 md:py-7">
                      <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30 shrink-0 mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-heading font-bold text-obsidian mb-2 transition-colors duration-300 group-hover:text-obsidian/60">
                          {c.title}
                        </h3>
                        <p className="text-base font-serif text-obsidian/50 leading-relaxed max-w-md">
                          {c.desc}
                        </p>
                      </div>
                    </div>
                    {i < capabilities.length - 1 && (
                      <div className="h-px bg-[#C4BCB5]" />
                    )}
                  </div>
                </Reveal>
              ))}
            </div>

            {/* Right panel — image */}
            <div className="md:col-span-5 md:pl-4">
              <Reveal delay={100}>
                <div className="relative aspect-[4/5] overflow-hidden">
                  {capabilities.map((c, i) => (
                    <img
                      key={i}
                      src={c.image}
                      alt={c.title}
                      className={`absolute inset-0 w-full h-full object-cover transition-all duration-[800ms] ease-smooth grayscale ${
                        i === hoveredCapability ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHO WE WORK WITH ============ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
            <div className="md:col-span-2">
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Who We Work With</div>
                <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-heading font-bold leading-[0.85] text-obsidian tracking-tighter">
                  Our people
                </h2>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              <Reveal delay={60}>
                <p className="text-base font-serif text-obsidian/60 leading-relaxed mb-8 max-w-lg">
                  We work with founders, creatives, and businesses who understand great branding is the most important investment.
                </p>
                <div className="space-y-8">
                  {[
                    'Founders who have built something real and need a brand that finally matches it.',
                    'Creative agencies, luxury services, hospitality — anyone who knows mediocre branding is the most expensive mistake.',
                    'If you have outgrown what you have and you are ready to be taken seriously — let us talk.',
                    'Your brand is not your logo. It is the feeling someone gets before they have read a word.',
                  ].map((card, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <span className="text-xs font-mono text-tracking-mono text-obsidian/20 shrink-0 mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                      <p className="text-base md:text-lg font-serif text-obsidian/70 leading-relaxed">{card}</p>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">How We Work</div>
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-heading font-bold leading-[0.85] text-obsidian tracking-tighter mb-4">
              Our process
            </h2>
            <p className="text-base font-serif text-obsidian/60 leading-relaxed max-w-2xl mb-12">
              We keep our client list small on purpose. Every project gets our full attention.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 80}>
                <div className="border border-obsidian/10 p-8 bg-white/50 hover:shadow-lg transition-all duration-500">
                  <span className="block text-[10px] font-mono text-tracking-mono text-obsidian/30 mb-5">{step.step}</span>
                  <h3 className="text-xl font-heading font-semibold leading-tight mb-3 text-obsidian">{step.title}</h3>
                  <p className="text-base font-serif text-obsidian/60 leading-relaxed">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="max-w-3xl mx-auto text-center">
            <Reveal delay={0}>
              <Quote size={14} className="text-obsidian/20 mx-auto mb-6" />
            </Reveal>
            <Reveal key={activeTestimonial} delay={0}>
              <div className="border border-obsidian/10 p-10 md:p-14 bg-white/50">
                <p className="text-xl md:text-2xl lg:text-3xl font-heading leading-[1.2] text-obsidian/80 mb-8">
                  &ldquo;{testimonials[activeTestimonial].quote}&rdquo;
                </p>
                <div className="flex items-center justify-center gap-3">
                  <span className="w-8 h-px bg-obsidian/20" />
                  <span className="text-base font-serif font-medium text-obsidian/70">{testimonials[activeTestimonial].author}</span>
                  <span className="w-8 h-px bg-obsidian/20" />
                </div>
                <p className="text-xs font-mono text-tracking-mono text-obsidian/40 mt-2">{testimonials[activeTestimonial].role}</p>
              </div>
            </Reveal>
          </div>

          <div className="flex items-center justify-center gap-3 mt-10">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveTestimonial(i)}
                className={`transition-all duration-500 ${
                  i === activeTestimonial ? 'bg-obsidian w-8 h-2' : 'bg-obsidian/20 w-2 h-2 hover:bg-obsidian/40'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ PRICING ============ */}
      <section className="py-16 md:py-24 bg-obsidian">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-center">
            <div>
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-white/30 uppercase mb-4">Investment</div>
                <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-heading font-bold leading-[0.85] text-white tracking-tighter mb-4">
                  The numbers
                </h2>
              </Reveal>
              <Reveal delay={60}>
                <p className="text-base font-serif text-white/50 leading-relaxed max-w-md mb-8">
                  We take on 4 projects per quarter. That is it.
                </p>
              </Reveal>

              <div className="space-y-4 mb-8">
                {[
                  { price: 'Starting at $5,000', label: 'Brand Identity' },
                  { price: 'Starting at $8,000', label: 'Brand Identity + Website' },
                  { price: 'Starting at $12,000', label: 'Full Brand Ecosystem' },
                ].map((item, i) => (
                  <Reveal key={i} delay={i * 80}>
                    <div className="border border-white/10 px-6 py-4 hover:bg-white/5 transition-all duration-500">
                      <div className="flex items-center justify-between">
                        <span className="text-xl md:text-2xl font-heading font-semibold text-white">{item.price}</span>
                        <span className="text-[10px] font-mono text-tracking-mono text-white/40">{item.label}</span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={200}>
                <p className="text-base font-accent italic text-white/50 leading-relaxed mb-6">
                  Ready? If you have read this far, you already know.
                </p>
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-2 px-8 py-4 border border-white/20 text-white text-sm font-sans font-medium hover:bg-white hover:text-obsidian transition-all duration-500"
                >
                  Apply to Work With Us
                  <span className="transition-transform duration-500 group-hover:rotate-45 inline-block">→</span>
                </Link>
              </Reveal>
            </div>

            <Reveal delay={100}>
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=90"
                alt="Creative studio"
                className="w-full aspect-[3/4] object-cover shadow-xl"
              />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  )
}
