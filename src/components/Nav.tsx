import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import MagneticButton from './MagneticButton'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Why us', href: '#edge' },
  { label: 'Engagement', href: '#pricing' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 transition-all duration-300 ${
        scrolled ? 'py-3 bg-bone/80 backdrop-blur-md border-b border-ink/10' : 'py-6'
      }`}
    >
      <a href="#top" data-cursor-hover className="text-lg font-semibold tracking-tight">
        Forma<span className="text-rust">.</span>
      </a>
      <nav className="hidden md:flex items-center gap-8 text-sm text-ink/70">
        {links.map((l) => (
          <a key={l.href} href={l.href} data-cursor-hover className="hover:text-ink transition-colors">
            {l.label}
          </a>
        ))}
      </nav>
      <MagneticButton
        as="a"
        href="#contact"
        className="rounded-full border border-ink/30 px-5 py-2 text-sm hover:border-rust hover:bg-rust/10 transition-colors"
      >
        Start a project
      </MagneticButton>
    </motion.header>
  )
}
