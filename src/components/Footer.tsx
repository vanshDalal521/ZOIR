import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-obsidian py-16 md:py-20">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="text-lg font-heading font-semibold tracking-[0.25em] text-white/90 uppercase">
              NOIR
            </Link>
            <p className="mt-4 text-base font-serif text-white/40 leading-relaxed max-w-sm">
              Kavya Khanna — Brand & Web Studio for founders who refuse to be average.
            </p>
            <div className="mt-6 space-y-2">
              <a
                href="mailto:noirstudio.in@gmail.com"
                className="text-sm font-sans text-white/60 hover:text-white transition-colors"
              >
                noirstudio.in@gmail.com
              </a>
              <a
                href="tel:+917042741120"
                className="text-sm font-sans text-white/60 hover:text-white transition-colors"
              >
                +91 70427 41120
              </a>
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-tracking-mono text-white/30 uppercase">Sitemap</span>
            <div className="mt-5 space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Services', path: '/services' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'About', path: '/about' },
                { label: 'Blog', path: '/blog' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <Link key={link.path} to={link.path} className="block text-sm font-serif text-white/50 hover:text-white/90 transition-colors">
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <span className="text-[10px] font-mono text-tracking-mono text-white/30 uppercase">Socials</span>
            <div className="mt-5 space-y-3">
              {[
                { label: 'Instagram', href: '#' },
                { label: 'LinkedIn', href: '#' },
                { label: 'Pinterest', href: '#' },
                { label: 'Behance', href: '#' },
              ].map((social) => (
                <a key={social.label} href={social.href} className="flex items-center gap-2 text-sm font-serif text-white/50 hover:text-white/90 transition-colors group">
                  {social.label}
                  <ArrowUpRight size={10} className="transition-transform duration-300 group-hover:rotate-45" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-xs font-mono text-tracking-mono text-white/25">
            &copy; NOIR {new Date().getFullYear()}. All rights reserved.
          </span>
          <div className="flex items-center gap-4">
            <a href="#" className="text-xs font-mono text-tracking-mono text-white/25 hover:text-white/50 transition-colors">
              Privacy Policy
            </a>
            <span className="text-white/10">|</span>
            <a href="#" className="text-xs font-mono text-tracking-mono text-white/25 hover:text-white/50 transition-colors">
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
