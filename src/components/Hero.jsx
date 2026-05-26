import React, { useEffect, useState } from 'react'
import { ArrowRight, Code, Download, Terminal } from 'lucide-react'

export default function Hero() {
  const [displayText, setDisplayText] = useState('')
  const name = 'Muhammad Mustapha'
  
  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      setDisplayText(name.slice(0, index + 1))
      index++
      if (index >= name.length) {
        clearInterval(interval)
      }
    }, 100)
    return () => clearInterval(interval)
  }, [])

  const handleScrollTo = (targetId) => {
    const target = document.getElementById(targetId)
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 70,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden grid-bg"
    >
      {/* Background Glowing Spots */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full glow-spot-1 filter blur-[100px] animate-pulse-slow -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full glow-spot-2 filter blur-[100px] animate-pulse-slow -z-10" />
      
      {/* Moving noise/grain pattern overlays or custom absolute visual elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0)_0%,rgba(3,7,18,0.6)_80%)] -z-10" />

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center z-10 py-12">
        {/* Intro Text */}
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6 text-left animate-slide-up">
          <div className="inline-flex items-center space-x-2 bg-brand-accent/10 border border-brand-accent/20 px-3 py-1.5 rounded-full w-fit">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-accent"></span>
            </span>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider">
              Available for Internships & Projects
            </span>
          </div>

          <h2 className="font-mono text-sm sm:text-base text-brand-primary font-medium tracking-widest uppercase">
            // hello world, i am
          </h2>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            <span className="block font-mono text-glow text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-gray-400">
              {displayText}
              <span className="text-brand-accent animate-pulse">_</span>
            </span>
          </h1>

          <h3 className="text-xl sm:text-2xl font-mono text-gray-300 font-semibold flex flex-wrap items-center gap-2">
            <span className="text-brand-accent">&lt;</span>
            Frontend Developer
            <span className="text-gray-500">•</span>
            FUTMinna SE Student
            <span className="text-brand-accent">/&gt;</span>
          </h3>

          <p className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed font-sans">
            Crafting responsive, visually outstanding interfaces and studying software engineering to design clean architectures. Focused on turning complex logic into seamless human experiences.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button
              onClick={() => handleScrollTo('projects')}
              className="group flex items-center space-x-2 px-6 py-3 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-mono text-sm font-semibold hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_0_20px_rgba(99,102,241,0.3)] hover:shadow-[0_0_25px_rgba(99,102,241,0.5)]"
            >
              <span>View My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </button>
            <button
              onClick={() => handleScrollTo('contact')}
              className="flex items-center space-x-2 px-6 py-3 rounded-lg border border-brand-border bg-brand-card/50 hover:bg-brand-card hover:border-gray-700 text-gray-300 hover:text-white font-mono text-sm transition-all duration-300"
            >
              <span>Let's Talk</span>
            </button>
          </div>
        </div>

        {/* Code Console Mockup Graphic */}
        <div className="lg:col-span-5 w-full flex justify-center animate-fade-in [animation-delay:300ms]">
          <div className="w-full max-w-md rounded-xl border border-brand-border bg-brand-card/75 backdrop-blur-md shadow-2xl overflow-hidden group hover:border-brand-accent/40 transition-all duration-500">
            {/* Terminal Header */}
            <div className="flex justify-between items-center px-4 py-3 bg-brand-bg border-b border-brand-border">
              <div className="flex space-x-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="font-mono text-xs text-gray-500 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-brand-accent" />
                mustapha_profile.json
              </span>
              <div className="w-12" />
            </div>

            {/* Terminal Content */}
            <div className="p-6 font-mono text-xs sm:text-sm text-gray-400 space-y-4 leading-relaxed overflow-x-auto">
              <div>
                <span className="text-brand-secondary">const</span> <span className="text-blue-400">developer</span> = &#123;
              </div>
              <div className="pl-4">
                <span className="text-gray-500">name:</span> <span className="text-orange-400">'Muhammad Mustapha'</span>,
              </div>
              <div className="pl-4">
                <span className="text-gray-500">education:</span> &#123;
              </div>
              <div className="pl-8">
                <span className="text-gray-500">institution:</span> <span className="text-orange-400">'FUTMinna'</span>,
              </div>
              <div className="pl-8">
                <span className="text-gray-500">degree:</span> <span className="text-orange-400">'B.Tech Software Engineering'</span>,
              </div>
              <div className="pl-8">
                <span className="text-gray-500">status:</span> <span className="text-emerald-400">true</span>
              </div>
              <div className="pl-4">
                &#125;,
              </div>
              <div className="pl-4">
                <span className="text-gray-500">skills:</span> [
              </div>
              <div className="pl-8">
                <span className="text-orange-400">'React'</span>, <span className="text-orange-400">'TailwindCSS'</span>, <span className="text-orange-400">'JavaScript'</span>,
              </div>
              <div className="pl-8">
                <span className="text-orange-400">'Figma'</span>, <span className="text-orange-400">'Git & GitHub'</span>
              </div>
              <div className="pl-4">
                ],
              </div>
              <div className="pl-4">
                <span className="text-gray-500">passion:</span> <span className="text-orange-400">'Pixel Perfection & UX'</span>
              </div>
              <div>
                &#125;;
              </div>
              
              {/* Terminal command simulator */}
              <div className="pt-4 border-t border-brand-border/40 text-gray-500">
                <span className="text-brand-accent">$</span> <span className="text-white cursor-typing">npm run portfolio</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
