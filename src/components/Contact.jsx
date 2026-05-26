import React, { useState } from 'react'
import { Mail, Send, Github, Linkedin, MessageSquare, CheckCircle } from 'lucide-react'

// Custom X (Twitter) icon SVG since lucide doesn't have the updated X icon
const XIcon = () => (
  <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
)

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSent, setIsSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate sending email
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSent(true)
      setFormState({ name: '', email: '', message: '' })
      
      // Auto-hide success message after 5 seconds
      setTimeout(() => setIsSent(false), 5000)
    }, 1500)
  }

  const handleInputChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    })
  }

  const socials = [
    {
      name: 'GitHub',
      url: 'https://github.com/Muhamadmust',
      icon: <Github className="w-5 h-5" />,
      color: 'hover:text-white hover:border-white hover:shadow-[0_0_15px_rgba(255,255,255,0.15)]'
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/in/muhammad-mustapha-b6aab3332/',
      icon: <Linkedin className="w-5 h-5" />,
      color: 'hover:text-[#0077b5] hover:border-[#0077b5]/50 hover:shadow-[0_0_15px_rgba(0,119,181,0.15)]'
    },
    {
      name: 'X (Twitter)',
      url: 'https://x.com/Awwal_ts',
      icon: <XIcon />,
      color: 'hover:text-cyan-400 hover:border-cyan-400/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.15)]'
    }
  ]

  return (
    <section id="contact" className="relative py-24 bg-brand-bg">
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full glow-spot-2 filter blur-[120px] opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <div className="flex flex-col mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-mono text-xs text-brand-accent uppercase tracking-wider block mb-2">
              // 05. Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Connect With Me
            </h2>
          </div>
          <div className="h-[1px] bg-brand-border flex-grow md:ml-8 mt-4 md:mt-0 opacity-40" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column: Socials/Info */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white font-mono flex items-center space-x-2">
                <MessageSquare className="w-6 h-6 text-brand-accent animate-pulse" />
                <span>Say Hello!</span>
              </h3>
              
              <p className="font-sans text-sm text-gray-400 leading-relaxed max-w-sm">
                Whether you have a project idea, want to talk about frontend architecture, discuss studies at FUTMinna, or just want to connect, feel free to reach out. I am always open to new opportunities!
              </p>

              {/* Direct Mail Details */}
              <div className="flex items-center space-x-4 p-4 rounded-xl border border-brand-border bg-brand-card/40 w-fit">
                <div className="p-2.5 rounded-lg bg-brand-bg border border-brand-border text-brand-accent">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-mono text-[10px] text-gray-500 block">DIRECT EMAIL</span>
                  <a 
                    href="mailto:muhammadmustapha@student.futminna.edu.ng" 
                    className="font-mono text-sm text-white hover:text-brand-accent transition-colors"
                  >
                    muhamadmust@github.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Cards Grid */}
            <div className="space-y-3.5 pt-6 lg:pt-0">
              <span className="font-mono text-xs text-gray-500 uppercase tracking-widest block">// Social Profiles</span>
              <div className="flex flex-wrap gap-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-3 px-4 py-3 rounded-xl border border-brand-border bg-brand-card/30 text-gray-400 transition-all duration-300 ${social.color}`}
                  >
                    {social.icon}
                    <span className="font-mono text-xs font-semibold">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-xl border border-brand-border bg-brand-card/50 backdrop-blur-sm relative overflow-hidden">
              
              {/* Overlay success check */}
              {isSent && (
                <div className="absolute inset-0 bg-brand-bg/95 z-20 flex flex-col items-center justify-center space-y-4 animate-fade-in p-6 text-center">
                  <CheckCircle className="w-16 h-16 text-emerald-400 animate-bounce" />
                  <h4 className="font-mono text-xl font-bold text-white">Transmission Successful</h4>
                  <p className="font-sans text-sm text-gray-400 max-w-xs">
                    Your message has been processed successfully. I will get back to you as soon as possible.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div className="space-y-2">
                  <label htmlFor="name" className="font-mono text-xs text-gray-400">
                    // name_field
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-lg border border-brand-border bg-slate-950 font-sans text-sm text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                    required
                  />
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label htmlFor="email" className="font-mono text-xs text-gray-400">
                    // email_address_field
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                    className="w-full px-4 py-3 rounded-lg border border-brand-border bg-slate-950 font-sans text-sm text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                    required
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="font-mono text-xs text-gray-400">
                    // message_payload
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleInputChange}
                    rows="5"
                    placeholder="Type your message here..."
                    className="w-full px-4 py-3 rounded-lg border border-brand-border bg-slate-950 font-sans text-sm text-white focus:outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-colors"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center space-x-2 py-3.5 rounded-lg bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-mono text-sm font-semibold hover:opacity-90 active:scale-[0.99] transition-all duration-300 shadow-[0_0_15px_rgba(99,102,241,0.2)] disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>Sending Transmission...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
