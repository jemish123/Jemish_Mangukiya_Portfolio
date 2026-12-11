import { MessageCircle, Mail, Github, Linkedin, Copy, Check, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true, amount: 0.3 }}
            className="card text-center"
          >
            <div className="p-4 bg-primary/10 rounded-xl text-primary mx-auto mb-4 w-fit">
              <Mail size={24} />
            </div>
            <div className="font-semibold text-text mb-2">{email}</div>
            <div className="flex items-center justify-center gap-2">
              <button
                onClick={() => window.location.href = `mailto:${email}`}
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
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
            className="card group text-center"
          >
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
          </motion.div>

          {/* GitHub Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true, amount: 0.3 }}
            className="card group text-center"
          >
            <a
              href="https://github.com/jemish-mangukiya"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-surface rounded-xl text-text-secondary group-hover:text-primary transition-all w-fit mx-auto mb-4 group-hover:scale-105"
            >
              <Github size={24} />
            </a>
            <div className="font-semibold text-text mb-2">GitHub</div>
            <a
              href="https://github.com/jemish-mangukiya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-primary hover:text-primaryLight transition-colors"
            >
              View Profile
            </a>
          </motion.div>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true, amount: 0.3 }}
          className="bg-card border border-border/50 rounded-2xl p-6 md:p-8"
        >
          <h3 className="text-xl font-bold text-text mb-6">Send Me a Message</h3>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full px-4 py-3 bg-surface border border-border/50 rounded-xl text-text placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full px-4 py-3 bg-surface border border-border/50 rounded-xl text-text placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-text mb-2">
                Subject
              </label>
              <input
                type="text"
                id="subject"
                required
                className="w-full px-4 py-3 bg-surface border border-border/50 rounded-xl text-text placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                placeholder="Project Inquiry"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-text mb-2">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                required
                className="w-full px-4 py-3 bg-surface border border-border/50 rounded-xl text-text placeholder:text-text-muted focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                placeholder="Tell me about your data challenge..."
              />
            </div>
            <button
              type="submit"
              disabled={formState === 'submitting' || formState === 'success'}
              className={`w-full btn btn-primary ${formState === 'submitting' || formState === 'success' ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {formState === 'idle' && (
                <>
                  Let's Connect
                  <ArrowRight size={18} />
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
                    strokeWidth={2}
                    width={18}
                    height={18}
                  >
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </motion.svg>
                  Sending...
                </span>
              )}
              {formState === 'success' && (
                <span className="flex items-center gap-2">
                  <Check size={18} />
                  Message Sent!
                </span>
              )}
              {formState === 'error' && (
                <span className="flex items-center gap-2">
                  <MessageCircle size={18} />
                  Something went wrong
                </span>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  )
}