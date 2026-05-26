import React from 'react'
import { GraduationCap, Calendar, MapPin, BookOpen, Award } from 'lucide-react'

export default function Education() {
  const curriculum = [
    'Object-Oriented Programming (OOP)',
    'Data Structures & Algorithms',
    'Software Architecture & Design Patterns',
    'Database Management Systems (DBMS)',
    'Web Application Development',
    'Software Quality Assurance & Testing'
  ]

  return (
    <section id="education" className="relative py-24 bg-brand-card/30 border-t border-brand-border">
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] rounded-full glow-spot-3 filter blur-[120px] opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider block mb-2">
              // 04. Academic Background
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Education
            </h2>
          </div>
          <div className="h-[1px] bg-brand-border flex-grow md:ml-8 mt-4 md:mt-0 opacity-40" />
        </div>

        {/* Timeline Layout */}
        <div className="max-w-3xl mx-auto">
          <div className="relative border-l border-brand-border pl-8 ml-4 space-y-12">
            
            {/* Timeline item node */}
            <div className="relative">
              {/* Node Dot Icon */}
              <div className="absolute -left-[45px] top-1.5 bg-brand-bg border-2 border-brand-accent p-2 rounded-full text-brand-accent shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                <GraduationCap className="w-5 h-5" />
              </div>

              {/* Card Container */}
              <div className="p-8 rounded-xl border border-brand-border bg-brand-card/65 backdrop-blur-sm space-y-4 hover:border-brand-primary/40 transition-all duration-300 shadow-md">
                
                {/* Header info */}
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white font-mono">
                      B.Tech in Software Engineering
                    </h3>
                    <h4 className="text-base font-mono text-brand-accent mt-1">
                      Federal University of Technology, Minna (FUTMinna)
                    </h4>
                  </div>
                  
                  <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-brand-bg border border-brand-border font-mono text-xs text-gray-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>2022 — Present</span>
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-xs text-gray-500 font-mono">
                  <MapPin className="w-3.5 h-3.5 text-brand-primary" />
                  <span>Minna, Niger State, Nigeria</span>
                </div>

                {/* Description */}
                <p className="font-sans text-sm text-gray-400 leading-relaxed pt-2">
                  Actively pursuing a Bachelor of Technology in Software Engineering, building a rigorous foundation in computational theory, clean code methodologies, and web engineering. Fostering practical problem-solving capabilities within a team environment.
                </p>

                {/* Curriculum / Focus Areas */}
                <div className="space-y-3 pt-4 border-t border-brand-border/40">
                  <span className="font-mono text-xs text-gray-300 font-medium flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-brand-primary" />
                    <span>Key Core Coursework Include:</span>
                  </span>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400 font-sans">
                    {curriculum.map((course, idx) => (
                      <div key={idx} className="flex items-center space-x-2 bg-brand-bg border border-brand-border/50 px-3 py-2 rounded-lg">
                        <span className="text-brand-accent font-mono">&gt;</span>
                        <span>{course}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Achievements / Extracurriculars */}
                <div className="pt-2 flex items-center space-x-2 text-xs text-brand-secondary font-mono">
                  <Award className="w-4 h-4 animate-pulse" />
                  <span>Participating in FUTMinna tech events, workshops, and student developer hackathons.</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
