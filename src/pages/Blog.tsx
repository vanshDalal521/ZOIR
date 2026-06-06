import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight } from 'lucide-react'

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

const categories = ['All', 'Brand Strategy', 'Design', 'Web', 'Studio']

const posts = [
  {
    id: 1, title: 'The Anatomy of a Premium Brand Identity',
    excerpt: 'What separates a brand that looks premium from one that feels it? We break down the nine elements every brand identity needs.',
    category: 'Brand Strategy', date: 'May 28, 2026', readTime: '8 min read',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 2, title: 'Why Your Website Is Costing You Clients',
    excerpt: 'Your website is your most important sales asset. If it is not converting, here is where you are losing them.',
    category: 'Web', date: 'May 15, 2026', readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 3, title: 'Brand Strategy vs. Brand Identity: What Is the Difference?',
    excerpt: 'Most people use these terms interchangeably. They should not. Understanding the distinction changes everything.',
    category: 'Brand Strategy', date: 'May 2, 2026', readTime: '10 min read',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 4, title: 'The Art of the Brand Audit: A Step-by-Step Guide',
    excerpt: 'Before you can build a great brand, you need to know where you stand. Here is our proven framework.',
    category: 'Brand Strategy', date: 'Apr 18, 2026', readTime: '12 min read',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 5, title: 'Designing for Emotion: How We Craft Brand Experiences',
    excerpt: 'Great design is not about how it looks — it is about how it makes people feel.',
    category: 'Design', date: 'Apr 5, 2026', readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 6, title: 'How to Brief a Design Studio: A Guide for Founders',
    excerpt: 'The quality of the work you get is proportional to the quality of the brief you give.',
    category: 'Studio', date: 'Mar 20, 2026', readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 7, title: 'The Role of Typography in Brand Perception',
    excerpt: 'Typography is one of the most powerful tools in brand design. The typefaces you choose say more than almost any other element.',
    category: 'Design', date: 'Mar 8, 2026', readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1616627562269-7ac106c1745e?w=800&q=90', author: 'Kavya Khanna',
  },
  {
    id: 8, title: 'Why We Take On Only Four Projects Per Quarter',
    excerpt: 'In an industry that rewards volume, we choose depth. Here is why our selective approach produces better results.',
    category: 'Studio', date: 'Feb 22, 2026', readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=90', author: 'Kavya Khanna',
  },
]

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [visible, setVisible] = useState(6)

  const filtered = activeFilter === 'All' ? posts : posts.filter((p) => p.category === activeFilter)
  const displayed = filtered.slice(0, visible)

  return (
    <div>
      {/* Hero */}
      <section className="pt-24 pb-12 md:pt-36 md:pb-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <Reveal delay={0}>
            <div className="text-xs font-mono text-tracking-mono text-obsidian/40 uppercase mb-3">The Blog</div>
            <h1 className="text-[clamp(2.5rem,7vw,4.5rem)] font-heading font-bold leading-[0.9] text-obsidian max-w-3xl">
              Thoughts on <em className="font-accent italic font-normal">brand, design</em> and <em className="font-accent italic font-normal">business</em>.
            </h1>
          </Reveal>
          <Reveal delay={80}>
            <p className="text-base md:text-lg font-serif text-obsidian/60 leading-relaxed mt-4">
              <em className="font-accent italic font-normal text-obsidian/70">Insights, guides,</em> and stories from the NOIR studio.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filter */}
      <section className="sticky top-16 md:top-20 z-30">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          <div className="border-b border-obsidian/10 pb-4 flex items-center gap-6 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveFilter(cat); setVisible(6) }}
                className={`text-sm font-sans transition-all duration-300 whitespace-nowrap ${
                  activeFilter === cat
                    ? 'text-obsidian font-medium'
                    : 'text-obsidian/40 hover:text-obsidian/70 font-normal'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Posts */}
      <section className="py-12 md:py-16">
        <div className="max-w-[1440px] mx-auto px-6 md:px-10">
          {displayed.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-base font-serif text-obsidian/40">No posts in this category yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayed.map((post, i) => (
                <Reveal key={post.id} delay={(i % 3) * 80}>
                  <a href="#" className="group block">
                    <div className="rounded-none overflow-hidden shadow-sm mb-5">
                      <img src={post.image} alt={post.title} className="w-full aspect-[4/3] object-cover transition-all duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-[10px] font-mono text-tracking-mono text-obsidian/40 uppercase">{post.category}</span>
                      <span className="w-px h-3 bg-obsidian/10" />
                      <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30">{post.readTime}</span>
                    </div>
                    <h2 className="text-lg md:text-xl font-heading font-semibold text-obsidian leading-tight group-hover:text-obsidian/70 transition-colors duration-500 mb-2">{post.title}</h2>
                    <p className="text-sm font-serif text-obsidian/60 leading-relaxed line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-obsidian/10">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30">{post.date}</span>
                        <span className="w-px h-3 bg-obsidian/10" />
                        <span className="text-[10px] font-mono text-tracking-mono text-obsidian/30">{post.author}</span>
                      </div>
                      <ArrowUpRight size={12} className="text-obsidian/30 group-hover:text-obsidian transition-all duration-500 group-hover:rotate-45" />
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          )}

          {visible < filtered.length && (
            <div className="mt-14 text-center">
              <button
                onClick={() => setVisible((p) => p + 3)}
                className="group inline-flex items-center gap-2 px-6 py-3 border border-obsidian/20 rounded-none text-obsidian text-sm font-sans font-medium hover:bg-obsidian hover:text-cream transition-all duration-500"
              >
                Load More Articles
                <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:rotate-45" />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
