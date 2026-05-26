import React from 'react'
import { GraduationCap, Code, Compass, Sparkles } from 'lucide-react'

export default function About() {
  const cards = [
    {
      icon: <GraduationCap className="w-5 h-5 text-brand-accent" />,
      title: 'Academic Focus',
      description: 'Currently studying B.Tech Software Engineering at the Federal University of Technology, Minna (FUTMinna), aligning computer science theory with software craftsmanship.'
    },
    {
      icon: <Code className="w-5 h-5 text-brand-primary" />,
      title: 'Frontend Development',
      description: 'Specializing in React, Tailwind CSS, and JavaScript. Dedicated to writing clean, modular code and crafting high-performance, accessible layouts.'
    },
    {
      icon: <Compass className="w-5 h-5 text-brand-secondary" />,
      title: 'UI/UX Design passion',
      description: 'Prototyping responsive user experiences using Figma. Translating user research and pixel-perfect layouts directly into functional web interfaces.'
    }
  ]

  return (
    <section id="about" className="relative py-24 bg-brand-bg">
      <div className="absolute top-1/2 left-10 w-[300px] h-[300px] rounded-full glow-spot-3 filter blur-[120px] opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider block mb-2">
              // 01. Who is Muhammad?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              About Me
            </h2>
          </div>
          <div className="h-[1px] bg-brand-border flex-grow md:ml-8 mt-4 md:mt-0 opacity-40" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Image/Avatar Frame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 group">
              {/* Decorative background border glow */}
              <div className="absolute -inset-1.5 rounded-2xl bg-gradient-to-tr from-brand-accent via-brand-primary to-brand-secondary opacity-30 blur-md group-hover:opacity-60 transition duration-500" />
              
              {/* Main Container */}
              <div className="relative w-full h-full rounded-2xl border border-brand-border bg-brand-card/90 overflow-hidden flex flex-col justify-between">
                {/* Header bar */}
                <div className="flex items-center justify-between px-4 py-2 border-b border-brand-border bg-brand-bg/50">
                  <div className="flex space-x-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-accent/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-primary/40" />
                    <div className="w-2.5 h-2.5 rounded-full bg-brand-secondary/40" />
                  </div>
                  <span className="font-mono text-[10px] text-gray-500">avatar_mockup.svg</span>
                </div>
                
                {/* Avatar SVG Graphic */}
                <div className="flex-grow flex items-center justify-center p-6 bg-gradient-to-b from-brand-card to-brand-bg/40">
                  <svg className="w-32 h-32 text-gray-700" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Circle Background */}
                    <circle cx="50" cy="50" r="45" fill="#0b0f19" stroke="#1f2937" strokeWidth="2" />
                    
                    {/* Head */}
                    <circle cx="50" cy="38" r="16" fill="url(#avatar-grad)" />
                    
                    {/* Glasses */}
                    <rect x="36" y="34" width="10" height="6" rx="2" fill="none" stroke="#06b6d4" strokeWidth="2" />
                    <rect x="54" y="34" width="10" height="6" rx="2" fill="none" stroke="#06b6d4" strokeWidth="2" />
                    <line x1="46" y1="37" x2="54" y2="37" stroke="#06b6d4" strokeWidth="2" />
                    
                    {/* Body */}
                    <path d="M22 75C22 62.8497 31.8497 53 44 53H56C68.1503 53 78 62.8497 78 75V80H22V75Z" fill="url(#avatar-grad-body)" />
                    
                    {/* Code bracket graphics on chest */}
                    <path d="M46 62L42 66L46 70" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M54 62L58 66L54 70" stroke="#06b6d4" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    
                    {/* Gradients */}
                    <defs>
                      <linearGradient id="avatar-grad" x1="50" y1="22" x2="50" y2="54" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#312e81" />
                        <stop offset="1" stopColor="#1e1b4b" />
                      </linearGradient>
                      <linearGradient id="avatar-grad-body" x1="50" y1="53" x2="50" y2="80" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#4338ca" />
                        <stop offset="1" stopColor="#0b0f19" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
                
                {/* Stats / Info Overlay */}
                <div className="px-4 py-3 bg-brand-bg/80 border-t border-brand-border text-center">
                  <span className="font-mono text-xs text-brand-accent">
                    &lt;student_se_futminna /&gt;
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Bio */}
          <div className="lg:col-span-7 space-y-6 text-gray-300">
            <h3 className="font-mono text-lg text-white font-medium flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-brand-accent animate-pulse" />
              <span>Building high quality web products</span>
            </h3>
            
            <p className="font-sans leading-relaxed">
              Hello! I'm Muhammad Mustapha, a dedicated student pursuing a Bachelor of Technology in Software Engineering at the **Federal University of Technology, Minna (FUTMinna)**. 
              My journey into programming started with a passion for web technologies and design aesthetics, leading me to specialize in frontend development.
            </p>
            
            <p className="font-sans leading-relaxed">
              I believe software is most powerful when it bridges the gap between complex engineering and beautiful, intuitive user experiences. 
              This drives my focus on combining functional programming practices in React with expressive designs created in Figma and styled with Tailwind CSS.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
              {cards.map((card, i) => (
                <div 
                  key={i} 
                  className="p-4 rounded-xl border border-brand-border bg-brand-card/30 hover:bg-brand-card/60 transition-all duration-300 flex flex-col space-y-2 hover:border-gray-800"
                >
                  <div className="p-2 rounded-lg bg-brand-bg w-fit">
                    {card.icon}
                  </div>
                  <h4 className="font-mono text-sm text-white font-semibold">{card.title}</h4>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
