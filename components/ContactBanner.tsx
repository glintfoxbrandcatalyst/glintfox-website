"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, ChartColumnBig, CheckCircle, Workflow } from "lucide-react"

export function ContactBanner() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", interest: "seo" })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return
    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 1500)
  }

  return (
    <section
      id="contact"
      className="relative w-full pb-14 md:pb-20 md:pt-10 bg-background text-foreground px-6 md:px-12"
    >
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Call to Action */}
        <div className="col-span-1 lg:col-span-6">
          <Badge variant="outline" className="mb-4 font-mono tracking-widest text-[10px] uppercase px-4 py-1.5">
            Connect
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-foreground leading-tight tracking-tight mb-6">
            Get Your<br />
            <span className="text-brand-accent">Free Audit.</span>
          </h2>
          <p className="text-foreground-secondary text-lg leading-relaxed font-sans max-w-lg mb-8 font-medium">
            Tell us about your brand and your goals. We&apos;ll review your marketing and send you a free growth audit with clear next steps, so you know where to start.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                <Workflow className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-foreground-secondary">
                Strategic Brand Scaling
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-brand-accent/15 border border-brand-accent/30 flex items-center justify-center text-brand-accent">
                <ChartColumnBig className="w-4 h-4" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-foreground-secondary">
                Data-Driven Execution
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Dark Glass Form Card */}
        <div className="col-span-1 lg:col-span-6 bg-surface/80 backdrop-blur-xl border border-border-strong shadow-[0_24px_60px_rgba(0,0,0,0.55)] p-8 md:p-12 rounded-3xl">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col gap-6"
              >
                <div>
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-foreground-muted mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-background-elevated/90 border border-border rounded-xl px-5 py-4 text-foreground placeholder:text-foreground-subtle outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-foreground-muted mb-2">
                    Work Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-background-elevated/90 border border-border rounded-xl px-5 py-4 text-foreground placeholder:text-foreground-subtle outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest text-foreground-muted mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full bg-background-elevated/90 border border-border rounded-xl px-5 py-4 text-foreground placeholder:text-foreground-subtle outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all resize-none"
                  />
                </div>
                <div>
                  <label htmlFor="interest" className="block text-xs font-bold uppercase tracking-widest text-foreground-muted mb-2">
                    Primary Interest
                  </label>
                  <select
                    id="interest"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-background-elevated/90 border border-border rounded-xl px-5 py-4 text-foreground outline-none focus:border-brand-accent focus:ring-1 focus:ring-brand-accent transition-all cursor-pointer"
                  >
                    <option value="seo" className="bg-background-elevated text-foreground">SEO Architecture</option>
                    <option value="ads" className="bg-background-elevated text-foreground">High-ROAS Paid Ads</option>
                    <option value="social" className="bg-background-elevated text-foreground">Social & Branding</option>
                    <option value="all" className="bg-background-elevated text-foreground">Full Digital Scaling</option>
                  </select>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full mt-4 bg-brand-accent text-background hover:bg-foreground hover:text-background transition-colors duration-300 rounded-xl border-0"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                  {!isSubmitting && <ArrowRight className="w-5 h-5 ml-1" />}
                </Button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center text-center py-8"
              >
                <div className="w-16 h-16 rounded-full bg-brand-accent/15 flex items-center justify-center text-brand-accent mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display text-2xl font-black uppercase text-foreground mb-3">
                  Message Sent!
                </h3>
                <p className="text-foreground-secondary text-base max-w-sm mb-6 leading-relaxed font-medium">
                  Thank you, {formData.name}. We&apos;ve received your message and will get back to you at{" "}
                  <strong className="text-brand-accent font-bold">{formData.email}</strong> very soon.
                </p>
                <Button
                  size="sm"
                  onClick={() => setIsSubmitted(false)}
                  className="bg-brand-accent text-background hover:bg-foreground transition-colors rounded-xl border-0 px-6"
                >
                  Send another message
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
