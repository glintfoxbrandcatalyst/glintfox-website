"use client"
import React, { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, CheckCircle, Sparkles } from "lucide-react"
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
      className="relative w-full pb-14 md:pb-20 md:pt-10 bg-[#FAF9F6] text-[#0A0A0A] overflow-hidden px-6 md:px-12"
    >
      {/* Decorative gradient overlay */}
      {/* <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#E38900]/10 rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-[#E38900]/5 rounded-full blur-[100px] pointer-events-none z-0" /> */}
      <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Side: Call to Action */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-1 lg:col-span-6"
        >
          <Badge variant="outline" className="mb-4 border-black/10 text-[#0a0a0a]/60 bg-white font-mono tracking-widest text-[10px] uppercase px-4 py-1.5">
            Connect
          </Badge>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-black uppercase text-[#0A0A0A] leading-tight tracking-tight mb-6">
            Let's Ignite <br />
            <span className="text-[#E38900]">Your Strategy.</span>
          </h2>
          <p className="text-[#0A0A0A]/70 text-lg leading-relaxed font-sans max-w-lg mb-8 font-medium">
            Book a complimentary 30-minute growth audit with our lead architects. We'll analyze your search visibility, competitor ad spent, and conversion leaks. No obligations, pure value.
          </p>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E38900]/10 flex items-center justify-center text-[#E38900]">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#0A0A0A]/80">
                100% Custom Competitor Insights
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E38900]/10 flex items-center justify-center text-[#E38900]">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <span className="text-sm font-bold uppercase tracking-wider text-[#0A0A0A]/80">
                Detailed SEO Action Blueprint
              </span>
            </div>
          </div>
        </motion.div>
        {/* Right Side: Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="col-span-1 lg:col-span-6 bg-white/40 backdrop-blur-xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-8 md:p-12 rounded-3xl"
        >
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
                  <label htmlFor="name" className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full bg-white/50 backdrop-blur-md border border-white shadow-sm rounded-xl px-5 py-4 text-[#0A0A0A] outline-none focus:bg-white/80 focus:border-[#E38900] focus:ring-1 focus:ring-[#E38900] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-2">
                    Work Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@company.com"
                    className="w-full bg-white/50 backdrop-blur-md border border-white shadow-sm rounded-xl px-5 py-4 text-[#0A0A0A] outline-none focus:bg-white/80 focus:border-[#E38900] focus:ring-1 focus:ring-[#E38900] transition-all"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full bg-white/50 backdrop-blur-md border border-white shadow-sm rounded-xl px-5 py-4 text-[#0A0A0A] outline-none focus:bg-white/80 focus:border-[#E38900] focus:ring-1 focus:ring-[#E38900] transition-all resize-none"
                  />
                </div>
                <div>
                  <label htmlFor="interest" className="block text-xs font-bold uppercase tracking-widest text-[#0a0a0a]/60 mb-2">
                    Primary Interest
                  </label>
                  <select
                    id="interest"
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full bg-white/50 backdrop-blur-md border border-white shadow-sm rounded-xl px-5 py-4 text-[#0A0A0A] outline-none focus:bg-white/80 focus:border-[#E38900] focus:ring-1 focus:ring-[#E38900] transition-all cursor-pointer"
                  >
                    <option value="seo">SEO Architecture</option>
                    <option value="ads">High-ROAS Paid Ads</option>
                    <option value="social">Social & Branding</option>
                    <option value="all">Full Digital Scaling</option>
                  </select>
                </div>
                <Button
                  type="submit"
                  size="lg"
                  className="w-full mt-4 bg-[#0A0A0A] text-white hover:bg-[#E38900] hover:text-white transition-colors duration-300 rounded-xl border-0"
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
                <div className="w-16 h-16 rounded-full bg-[#E38900]/10 flex items-center justify-center text-[#E38900] mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="font-display text-2xl font-black uppercase text-[#0A0A0A] mb-3">
                  Message Sent!
                </h3>
                <p className="text-[#0a0a0a]/70 text-base max-w-sm mb-6 leading-relaxed font-medium">
                  Thank you, {formData.name}. We've received your message and will get back to you at{" "}
                  <strong className="text-[#E38900] font-bold">{formData.email}</strong> very soon.
                </p>
                <Button size="sm" onClick={() => setIsSubmitted(false)} className="bg-[#0A0A0A] text-white hover:bg-[#E38900] transition-colors rounded-xl border-0 px-6">
                  Send another message
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
