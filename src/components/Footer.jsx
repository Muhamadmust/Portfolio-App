import React from 'react'
import { Terminal, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 bg-brand-bg border-t border-brand-border">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        
        {/* Left Side: Brand */}
        <div className="flex items-center space-x-2 font-mono text-xs text-gray-500">
          <Terminal className="w-4 h-4 text-brand-accent" />
          <span>Mustapha.dev({currentYear})</span>
        </div>

        {/* Center: FUTMinna details */}
        <div className="font-mono text-[10px] text-gray-500 text-center">
          Built with <Heart className="w-3 h-3 text-red-500 inline fill-red-500 animate-pulse" /> using React & Tailwind CSS • FUTMinna Software Engineering
        </div>

        {/* Right Side: Github reference or similar */}
        <div className="font-mono text-xs text-gray-500">
          &lt;code_with_passion /&gt;
        </div>
      </div>
    </footer>
  )
}
