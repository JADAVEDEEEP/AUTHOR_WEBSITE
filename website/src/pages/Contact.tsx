import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, User, MessageSquare, Check } from "lucide-react";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "", message: "" });
    }, 3000);
  };

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="mb-4">Get in Touch</h1>
          <p className="text-xl text-[--deep-ink]/60 max-w-2xl mx-auto">
            Questions, collaboration ideas, or just want to say hello? I read every message.
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-[--dusty-rose] to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white rounded-3xl shadow-xl shadow-[--lavender-haze]/20 p-8 border border-[--deep-ink]/5">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="flex items-center gap-2 text-sm mb-2 text-[--deep-ink]/60">
                      <User className="w-4 h-4" />
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-6 py-4 bg-[--lavender-haze]/20 border border-[--deep-ink]/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--dusty-rose] transition-all"
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="flex items-center gap-2 text-sm mb-2 text-[--deep-ink]/60">
                      <Mail className="w-4 h-4" />
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-6 py-4 bg-[--lavender-haze]/20 border border-[--deep-ink]/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--dusty-rose] transition-all"
                      placeholder="your@email.com"
                      required
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="flex items-center gap-2 text-sm mb-2 text-[--deep-ink]/60">
                      <MessageSquare className="w-4 h-4" />
                      Message
                    </label>
                    <textarea
                      id="message"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={6}
                      className="w-full px-6 py-4 bg-[--lavender-haze]/20 border border-[--deep-ink]/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--dusty-rose] transition-all resize-none"
                      placeholder="Your message..."
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[--deep-ink] text-white rounded-full hover:bg-[--dusty-rose] transition-all hover:scale-105 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    Send Message
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="inline-block p-4 bg-[--mint-cream] rounded-full mb-4">
                    <Check className="w-12 h-12 text-[--deep-ink]" />
                  </div>
                  <h3>Message Sent</h3>
                  <p className="text-[--deep-ink]/60 max-w-md mx-auto">
                    Thank you for reaching out. I'll get back to you within 2-3 business days.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Contact Details & Illustrations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Info */}
            <div className="p-8 bg-gradient-to-br from-[--pastel-peach]/20 to-[--lavender-haze]/20 rounded-3xl border border-[--deep-ink]/5 space-y-6">
              <h3>Contact Details</h3>

              <div className="space-y-4">
                <div>
                  <p className="text-sm text-[--deep-ink]/40 mb-1">General Inquiries</p>
                  <a
                    href="mailto:hello@anubhavraval.com"
                    className="text-[--dusty-rose] hover:underline"
                  >
                    hello@anubhavraval.com
                  </a>
                </div>

                <div>
                  <p className="text-sm text-[--deep-ink]/40 mb-1">Literary Agent</p>
                  <a
                    href="mailto:agent@literaryagency.com"
                    className="text-[--dusty-rose] hover:underline"
                  >
                    agent@literaryagency.com
                  </a>
                </div>

                <div>
                  <p className="text-sm text-[--deep-ink]/40 mb-1">Media & Press</p>
                  <a
                    href="mailto:press@anubhavraval.com"
                    className="text-[--dusty-rose] hover:underline"
                  >
                    press@anubhavraval.com
                  </a>
                </div>
              </div>

              <div className="pt-6 border-t border-[--deep-ink]/10">
                <p className="text-sm text-[--deep-ink]/60 leading-relaxed">
                  For speaking engagements, podcast appearances, or creative collaborations, 
                  please use the contact form or email directly.
                </p>
              </div>
            </div>

            {/* Abstract floral illustration */}
            <div className="relative h-64 bg-gradient-to-br from-[--mint-cream]/30 to-[--dusty-rose]/30 rounded-3xl overflow-hidden">
              <svg
                viewBox="0 0 200 200"
                className="absolute inset-0 w-full h-full opacity-20"
              >
                {/* Abstract flower motifs */}
                <circle cx="50" cy="50" r="30" fill="#FFE8E8" />
                <circle cx="50" cy="50" r="15" fill="#F6F1FF" />
                <circle cx="150" cy="150" r="40" fill="#E8FFF6" />
                <circle cx="150" cy="150" r="20" fill="#FDD9E5" />
                <path
                  d="M100,80 Q120,100 100,120 Q80,100 100,80"
                  fill="#F6F1FF"
                  opacity="0.6"
                />
                <path
                  d="M100,120 Q120,140 100,160 Q80,140 100,120"
                  fill="#FFE8E8"
                  opacity="0.6"
                />
              </svg>

              {/* Ink clouds */}
              <div className="absolute top-4 right-4 w-32 h-32 bg-[--lavender-haze] rounded-full blur-3xl opacity-30" />
              <div className="absolute bottom-4 left-4 w-24 h-24 bg-[--dusty-rose] rounded-full blur-2xl opacity-30" />
            </div>

            {/* Quote */}
            <div className="p-6 bg-white/60 backdrop-blur rounded-2xl border border-[--deep-ink]/5">
              <p className="quote text-base text-[--deep-ink]/70">
                "I believe in the power of conversation, the exchange of ideas, 
                and the strange connections that happen when creative minds meet. 
                Don't hesitate to reach out."
              </p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background decorative elements */}
      <div className="fixed top-1/4 left-12 w-48 h-48 bg-gradient-to-br from-[--pastel-peach]/10 to-transparent blur-3xl pointer-events-none -z-10 hidden lg:block" />
      <div className="fixed bottom-1/4 right-12 w-64 h-64 bg-gradient-to-tl from-[--mint-cream]/10 to-transparent blur-3xl pointer-events-none -z-10 hidden lg:block" />
    </div>
  );
}