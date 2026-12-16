import { Mail, Github, Linkedin, Copy, Check, ArrowRight, Send } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'
import TiltCard from '../ui/TiltCard'

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const email = 'jemishgm103@gmail.com'

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(email)
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2000)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')

    // Simulate form submission
    setTimeout(() => {
      setFormState('success')
      setTimeout(() => setFormState('idle'), 3000)
    }, 1500)
  }

  return (
    <section id="contact" className="section relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-balance mb-4">
            Have a Data Challenge? Let's Solve It Together
          </h2>
          <p className="text-lg text-text-secondary text-balance max-w-2xl mx-auto">
            I'm always interested in connecting with professionals, exploring opportunities, and working on impactful projects involving data analytics, automation, and technology.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {/* Email Card */}
          <TiltCard className="p-6 text-center">
            <div className="p-4 bg-primary/10 rounded-xl text-primary mx-auto mb-4 w-fit">
              <Mail size={24} />
            </div>
            <div className="font-semibold text-text mb-2">{email}</div>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => {
                  const subject = encodeURIComponent('Portfolio Inquiry - Data Analysis')
                  const body = encodeURIComponent(
                    `Hi Jemish,\n\nI came across your portfolio and would like to discuss a potential project.\n\nBest regards,\n`
                  )
                  window.open(
                    `https://mail.google.com/mail/?view=compose&to=${email}&subject=${subject}&body=${body}`,
                    '_blank'
                  )
                }}
                className="text-sm text-primary hover:text-primaryLight transition-colors"
              >
                Send Email
              </button>
              <button
                onClick={copyEmailToClipboard}
                className="p-1 text-text-secondary hover:text-primary transition-colors"
                aria-label="Copy email"
              >
                {copiedEmail ? (
                  <Check size={14} className="text-primary" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>
          </TiltCard>

          {/* LinkedIn Card */}
          <TiltCard className="p-6 group text-center">
            <a
              href="https://www.linkedin.com/in/jemish005/"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-surface rounded-xl text-text-secondary group-hover:text-primary transition-all w-fit mx-auto mb-4 group-hover:scale-105"
            >
              <Linkedin size={24} />
            </a>
            <div className="font-semibold text-text mb-2">LinkedIn</div>
            <a
              href="https://www.linkedin.com/in/jemish005/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:text-primaryLight transition-colors"
            >
              Connect Me
            </a>
          </TiltCard>

          {/* GitHub Card */}
          <TiltCard className="p-6 group text-center">
            <a
              href="https://github.com/jemish123"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-surface rounded-xl text-text-secondary group-hover:text-primary transition-all w-fit mx-auto mb-4 group-hover:scale-105"
            >
              <Github size={24} />
            </a>
            <div className="font-semibold text-text mb-2">GitHub</div>
            <a
              href="https://github.com/jemish123"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:text-primaryLight transition-colors"
            >
              View Profile
            </a>
          </TiltCard>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true, amount: 0.3 }}
          className="relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2rem] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="relative bg-card/85 backdrop-blur-xl border border-border/50 rounded-3xl p-6 md:p-8 shadow-xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-primary/10 rounded-xl text-primary">
                <Send size={20} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-text">Send Me a Message</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="block text-sm font-medium text-text-secondary ml-1">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-5 py-3.5 bg-surface/50 border border-border/60 rounded-2xl text-text placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-sm font-medium text-text-secondary ml-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-5 py-3.5 bg-surface/50 border border-border/60 rounded-2xl text-text placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="block text-sm font-medium text-text-secondary ml-1">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  className="w-full px-5 py-3.5 bg-surface/50 border border-border/60 rounded-2xl text-text placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary ml-1">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  required
                  className="w-full px-5 py-3.5 bg-surface/50 border border-border/60 rounded-2xl text-text placeholder:text-text-muted focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none transition-all resize-none"
                  placeholder="Tell me about your data challenge..."
                />
              </div>
              <button
                type="submit"
                disabled={formState === 'submitting' || formState === 'success'}
                className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                  formState === 'success'
                    ? 'bg-emerald-500 text-white shadow-emerald-500/25'
                    : 'btn-primary text-lg'
                } ${formState === 'submitting' ? 'opacity-70 cursor-wait' : ''}`}
              >
                {formState === 'idle' && (
                  <>
                    <span>Let's Connect</span>
                    <ArrowRight size={20} />
                  </>
                )}
                {formState === 'submitting' && (
                  <span className="flex items-center gap-2">
                    <motion.svg
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={3}
                      width={20}
                      height={20}
                    >
                      <circle cx="12" cy="12" r="10" className="opacity-25" />
                      <path d="M12 6v6l4 2" className="opacity-75" />
                    </motion.svg>
                    <span>Sending...</span>
                  </span>
                )}
                {formState === 'success' && (
                  <span className="flex items-center gap-2">
                    <Check size={20} />
                    <span>Message Sent Successfully!</span>
                  </span>
                )}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  )
}