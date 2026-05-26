import React from 'react'

export default function Skills() {
  const skills = [
    {
      name: 'React',
      category: 'Frontend Library',
      level: 'Advanced',
      glowClass: 'hover:shadow-[0_0_25px_rgba(6,182,212,0.3)] hover:border-cyan-500/50',
      iconColor: 'text-cyan-400',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="-11.5 -10.23174 23 20.46348" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
          <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none"/>
          <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" stroke="currentColor" strokeWidth="1" fill="none" transform="rotate(120)"/>
        </svg>
      )
    },
    {
      name: 'JavaScript',
      category: 'Core Logic',
      level: 'Advanced',
      glowClass: 'hover:shadow-[0_0_25px_rgba(234,179,8,0.25)] hover:border-yellow-500/50',
      iconColor: 'text-yellow-400',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M3 3h18v18H3V3zm16.525 10.993c-.482-.828-1.19-1.302-2.185-1.407-.863-.092-1.43.167-1.782.686-.312.44-.396.906-.396 2.032 0 1.954.915 2.87 2.457 2.87 1.258 0 1.99-.705 2.37-1.803l1.725.968c-.686 1.764-2.149 2.654-4.103 2.654-3.14 0-4.664-2.023-4.664-4.82 0-2.88 1.637-4.881 4.54-4.881 1.79 0 3.033.87 3.738 2.302l-1.684.998zm-7.618-1.579v6.865c0 .915-.229 1.482-.845 1.834-.546.308-1.303.414-2.22.414-1.074 0-1.99-.21-2.482-.457l.387-1.664c.37.167.897.29 1.408.29.625 0 .897-.22.897-.845v-6.438h1.855z"/>
        </svg>
      )
    },
    {
      name: 'Tailwind CSS',
      category: 'Styling & Layout',
      level: 'Advanced',
      glowClass: 'hover:shadow-[0_0_25px_rgba(56,189,248,0.3)] hover:border-sky-400/50',
      iconColor: 'text-sky-400',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 6.036c-2.286 0-3.428 1.143-3.428 3.429 0 2.285 1.142 3.428 3.428 3.428 2.286 0 3.429-1.143 3.429-3.428 0-2.286-1.143-3.429-3.429-3.429zm-6.857 6.857c-2.286 0-3.429 1.143-3.429 3.429 0 2.285 1.143 3.428 3.429 3.428 2.285 0 3.428-1.143 3.428-3.428 0-2.286-1.143-3.429-3.428-3.429zm13.714 0c-2.286 0-3.428 1.143-3.428 3.429 0 2.285 1.142 3.428 3.428 3.428 2.286 0 3.429-1.143 3.429-3.428 0-2.286-1.143-3.429-3.429-3.429zm-6.857-6.857c2.286 0 3.429-1.143 3.429-3.429 0-2.286-1.143-3.428-3.429-3.428-2.286 0-3.428 1.142-3.428 3.428v3.429z"/>
        </svg>
      )
    },
    {
      name: 'HTML & CSS',
      category: 'Web Foundations',
      level: 'Expert',
      glowClass: 'hover:shadow-[0_0_25px_rgba(249,115,22,0.25)] hover:border-orange-500/50',
      iconColor: 'text-orange-500',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M1.5 22L0 2v18h1.5zm2.5 0h12V2h-12v20zm14-20v20h6V2h-6z"/>
          <path d="M12 4.5l-6 6h4v9h4v-9h4l-6-6z"/>
        </svg>
      )
    },
    {
      name: 'Git & GitHub',
      category: 'Version Control',
      level: 'Intermediate',
      glowClass: 'hover:shadow-[0_0_25px_rgba(239,68,68,0.25)] hover:border-red-500/50',
      iconColor: 'text-red-500',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M2.399 12c0-4.417 3.161-8.093 7.351-8.874V1.875h4.5v1.251c4.19.781 7.351 4.457 7.351 8.874 0 5.025-4.075 9.1-9.1 9.1s-9.1-4.075-9.1-9.1zm7.351 5.375v-1.637l-2.025.544v1.093h2.025zm0-3.375v-2.125h-2.025v2.125h2.025zm4.5 3.375v-1.093l-2.025-.544v1.637h2.025zm0-3.375v-2.125h-2.025v2.125h2.025z"/>
        </svg>
      )
    },
    {
      name: 'Figma',
      category: 'UI/UX Design',
      level: 'Intermediate',
      glowClass: 'hover:shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:border-purple-500/50',
      iconColor: 'text-purple-400',
      iconSvg: (
        <svg className="w-10 h-10" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
          <path d="M8 2c-2.21 0-4 1.79-4 4s1.79 4 4 4h4V2H8zm8 4c0-2.21-1.79-4-4-4v8c2.21 0 4-1.79 4-4zm-8 6c-2.21 0-4 1.79-4 4s1.79 4 4 4s4-1.79 4-4v-4H8zm8 4c0 2.21-1.79 4-4 4v-8c2.21 0 4 1.79 4 4z"/>
        </svg>
      )
    }
  ]

  return (
    <section id="skills" className="relative py-24 bg-brand-card/30 border-y border-brand-border">
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full glow-spot-1 filter blur-[120px] opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider block mb-2">
              // 02. What tools do I use?
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Skills & Tech Stack
            </h2>
          </div>
          <div className="h-[1px] bg-brand-border flex-grow md:ml-8 mt-4 md:mt-0 opacity-40" />
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div
              key={index}
              className={`p-6 rounded-xl border border-brand-border bg-brand-card/75 backdrop-blur-sm transition-all duration-500 group cursor-default ${skill.glowClass}`}
            >
              <div className="flex items-start justify-between">
                {/* Icon wrapper */}
                <div className={`p-3 rounded-lg bg-brand-bg border border-brand-border group-hover:border-transparent transition-colors duration-500 ${skill.iconColor}`}>
                  {skill.iconSvg}
                </div>
                
                {/* Level Badge */}
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-brand-bg border border-brand-border text-gray-400 group-hover:text-white transition-colors duration-500">
                  {skill.level}
                </span>
              </div>
              
              {/* Info */}
              <div className="mt-6 space-y-2">
                <h3 className="text-xl font-bold text-white font-mono group-hover:text-brand-accent transition-colors duration-300">
                  {skill.name}
                </h3>
                <p className="text-sm font-mono text-gray-500">
                  {skill.category}
                </p>
              </div>

              {/* Progress bar line */}
              <div className="mt-6 w-full h-[3px] bg-brand-bg rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r from-brand-primary to-brand-accent rounded-full transition-all duration-1000 w-0 group-hover:w-full`}
                  style={{
                    transitionDelay: `${index * 50}ms`
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
