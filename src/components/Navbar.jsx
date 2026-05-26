import React, { useState, useEffect } from 'react'
import { Terminal, Menu, X } from 'lucide-react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Highlight active section on scroll
      const sections = ['hero', 'about', 'skills', 'projects', 'education', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ]

  const handleScrollTo = (e, targetId) => {
    e.preventDefault()
    setIsOpen(false)
    const target = document.getElementById(targetId)
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth',
      })
    }
  }

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-brand-bg/85 backdrop-blur-md border-b border-brand-border py-4' 
        : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#hero" 
          onClick={(e) => handleScrollTo(e, 'hero')}
          className="flex items-center space-x-2 font-mono font-bold text-lg text-white group"
        >
          <Terminal className="w-5 h-5 text-brand-accent group-hover:rotate-12 transition-transform duration-300" />
          <span className="flex">
            Mustapha<span className="text-brand-accent">.dev()</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.id)}
              className={`font-mono text-sm tracking-wide transition-colors duration-300 relative py-1 ${
                activeSection === link.id
                  ? 'text-brand-accent'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-accent to-brand-primary animate-pulse" />
              )}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="px-4 py-2 rounded-md font-mono text-xs text-brand-accent border border-brand-accent/30 hover:border-brand-accent hover:bg-brand-accent/10 transition-all duration-300 shadow-[0_0_15px_rgba(6,182,212,0.05)] hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]"
          >
            &lt;HireMe /&gt;
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-300 hover:text-white focus:outline-none"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`fixed inset-y-0 right-0 w-72 bg-brand-card/98 backdrop-blur-lg border-l border-brand-border z-40 transform transition-transform duration-300 md:hidden ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}>
        <div className="flex flex-col h-full justify-center px-8 space-y-8">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.id)}
              className={`font-mono text-lg tracking-wide transition-colors duration-300 ${
                activeSection === link.id ? 'text-brand-accent' : 'text-gray-400 hover:text-white'
              }`}
            >
              // {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleScrollTo(e, 'contact')}
            className="w-full text-center px-4 py-3 rounded-md font-mono text-sm text-brand-accent border border-brand-accent/30 hover:bg-brand-accent/10 transition-all duration-300"
          >
            &lt;HireMe /&gt;
          </a>
        </div>
      </div>
    </nav>
  )
}
