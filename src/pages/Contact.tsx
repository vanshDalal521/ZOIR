import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'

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

const services = ['Brand Identity', 'Web Design & Development', 'Brand Strategy', 'Branding + Website', 'Full Brand Ecosystem']

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', service: '', budget: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  return (
    <div>
      {/* Hero */}
      <section className="pt-24 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            <div>
              <Reveal delay={0}>
                <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">Work With Me</div>
                <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-heading font-bold leading-[0.9] text-obsidian">
                  Let's build <em className="font-accent italic font-normal">something undeniable</em>.
                </h1>
              </Reveal>
              <Reveal delay={80}>
                <p className="text-base md:text-lg font-serif text-obsidian/70 leading-relaxed mt-6">
                  Tell us about your project.{' '}
                  <em className="font-accent italic font-normal">We will get back to you within 48 hours.</em>
                </p>
              </Reveal>
              <Reveal delay={130}>
                <div className="space-y-3 mt-8">
                  <div className="flex items-center gap-3">
                    <Mail size={12} className="text-obsidian/30 shrink-0" />
                    <a href="mailto:noirstudio.in@gmail.com" className="text-sm font-serif text-obsidian/60 hover:text-obsidian transition-colors">noirstudio.in@gmail.com</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={12} className="text-obsidian/30 shrink-0" />
                    <a href="tel:+917042741120" className="text-sm font-serif text-obsidian/60 hover:text-obsidian transition-colors">+91 70427 41120</a>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin size={12} className="text-obsidian/30 shrink-0" />
                    <span className="text-sm font-serif text-obsidian/60">India</span>
                  </div>
                </div>
              </Reveal>
            </div>
            <Reveal delay={150}>
              <div className="grid grid-cols-2 gap-3">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&q=90"
                  alt="Kavya Khanna"
                  className="w-full aspect-[4/5] object-cover rounded-none"
                />
                <div className="space-y-3 pt-8">
                  <img
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=90"
                    alt="Creative workspace"
                    className="w-full aspect-[4/3] object-cover rounded-none"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=90"
                    alt="Studio"
                    className="w-full aspect-[4/3] object-cover rounded-none"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-16 md:py-24 bg-rosebeige/30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-10 md:gap-16">
            <div className="md:col-span-2">
              <Reveal delay={0}>
                <h2 className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-heading font-bold leading-[0.9] text-obsidian mb-4">Tell me about your project</h2>
                <p className="text-base font-serif text-obsidian/60 leading-relaxed">
                  Fill out the form and I'll get back to you within 48 hours. Or email me directly at{' '}
                  <a href="mailto:noirstudio.in@gmail.com" className="text-obsidian/80 underline underline-offset-2 hover:text-obsidian transition-colors">noirstudio.in@gmail.com</a>.
                </p>
              </Reveal>
            </div>
            <div className="md:col-span-3">
              {submitted ? (
                <Reveal delay={0}>
                  <div className="border border-obsidian/10 rounded-none p-10 text-center bg-white">
                    <div className="w-14 h-14 rounded-none bg-obsidian flex items-center justify-center mx-auto mb-4">
                      <ArrowUpRight size={18} className="text-cream rotate-45" />
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-obsidian mb-2">Thank you</h3>
                    <p className="text-sm font-serif text-obsidian/60">Your message has been received. I'll be in touch within 48 hours.</p>
                  </div>
                </Reveal>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <Reveal delay={0}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Name *</label>
                        <input type="text" name="name" required value={formData.name} onChange={handleChange} placeholder="Your full name"
                          className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif placeholder:text-obsidian/30 focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all bg-white" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Email *</label>
                        <input type="email" name="email" required value={formData.email} onChange={handleChange} placeholder="your@email.com"
                          className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif placeholder:text-obsidian/30 focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all bg-white" />
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={60}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Company</label>
                        <input type="text" name="company" value={formData.company} onChange={handleChange} placeholder="Company name"
                          className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif placeholder:text-obsidian/30 focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all bg-white" />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Service</label>
                        <select name="service" value={formData.service} onChange={handleChange}
                          className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all bg-white">
                          <option value="">Select a service</option>
                          {services.map((s) => (<option key={s} value={s}>{s}</option>))}
                        </select>
                      </div>
                    </div>
                  </Reveal>

                  <Reveal delay={120}>
                    <div>
                      <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Budget</label>
                      <select name="budget" value={formData.budget} onChange={handleChange}
                        className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all bg-white">
                        <option value="">Select a range</option>
                        <option value="Under $5,000">Under $5,000</option>
                        <option value="$5,000 - $8,000">$5,000 - $8,000</option>
                        <option value="$8,000 - $12,000">$8,000 - $12,000</option>
                        <option value="$12,000+">$12,000+</option>
                      </select>
                    </div>
                  </Reveal>

                  <Reveal delay={180}>
                    <div>
                      <label className="block text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase mb-2">Message *</label>
                      <textarea name="message" required rows={5} value={formData.message} onChange={handleChange} placeholder="Tell me about your project..."
                        className="w-full px-4 py-3 border border-obsidian/10 rounded-none text-obsidian text-sm font-serif placeholder:text-obsidian/30 focus:outline-none focus:ring-2 focus:ring-obsidian/20 transition-all resize-none bg-white" />
                    </div>
                  </Reveal>

                  <Reveal delay={240}>
                    <button type="submit"
                      className="group relative w-full overflow-hidden bg-obsidian text-cream px-8 py-4 rounded-none border border-obsidian/20 transition-all duration-500 hover:shadow-xl text-sm font-sans font-medium">
                      <span className="relative z-10 flex items-center justify-center gap-3">
                        Send Inquiry
                        <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
                      </span>
                    </button>
                    <p className="text-[10px] font-mono text-tracking-mono text-obsidian/30 mt-3 text-center">We typically respond within 48 hours</p>
                  </Reveal>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10 text-center">
          <Reveal delay={0}>
            <h2 className="text-[clamp(1.5rem,3.5vw,2.5rem)] font-heading font-bold leading-[0.9] text-obsidian mb-4">Still have <em className="font-accent italic font-normal">questions?</em></h2>
            <p className="text-base font-serif text-obsidian/60 leading-relaxed mb-4">We typically respond within 48 hours.</p>
            <a href="mailto:noirstudio.in@gmail.com" className="group inline-flex items-center gap-2 text-sm font-sans font-medium text-obsidian/70 hover:text-obsidian transition-colors">
              noirstudio.in@gmail.com
              <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
            </a>
          </Reveal>
        </div>
      </section>
    </div>
  )
}
