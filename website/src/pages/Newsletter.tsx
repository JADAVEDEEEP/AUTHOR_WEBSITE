import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Send, Check } from "lucide-react";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: "", email: "" });
    }, 3000);
  };

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: 'var(--urasawa-paper)' }}>
      {/* Dark atmospheric background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 opacity-15" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
        <div className="absolute top-0 left-0 w-full h-1/3 opacity-20" style={{
          background: 'linear-gradient(to bottom, rgba(107, 79, 160, 0.3) 0%, transparent 100%)',
        }} />
        <div className="absolute bottom-0 left-0 w-full h-1/3 opacity-20" style={{
          background: 'linear-gradient(to top, rgba(46, 92, 138, 0.3) 0%, transparent 100%)',
        }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-6 py-20 min-h-screen flex items-center">
        <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-block p-4 bg-gradient-to-br from-[--pastel-peach] to-[--dusty-rose] rounded-2xl mb-6">
              <Mail className="w-12 h-12 text-white" />
            </div>
            <h1 className="mb-6">Join the Letter</h1>
            <p className="text-xl text-[--deep-ink]/60 max-w-2xl mx-auto leading-relaxed">
              Monthly dispatches from the edge of reality. New stories, thoughts on craft, 
              and the strange beauty of The Alchemist of Stories.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl shadow-[--lavender-haze]/20 p-8 md:p-12 border border-[--deep-ink]/5">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm mb-2 text-[--deep-ink]/60">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-6 py-4 bg-[--lavender-haze]/20 border border-[--deep-ink]/10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[--dusty-rose] transition-all"
                        placeholder="Anubhav"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm mb-2 text-[--deep-ink]/60">
                        Your Email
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
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-[--deep-ink] text-white rounded-full hover:bg-[--dusty-rose] transition-all hover:scale-105 shadow-lg"
                  >
                    <Send className="w-5 h-5" />
                    Subscribe to the Letter
                  </button>

                  <p className="text-xs text-center text-[--deep-ink]/40 leading-relaxed">
                    No spam. Unsubscribe anytime. Your email is safe with me—
                    I don't believe in algorithms, only authentic connection.
                  </p>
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
                  <h3>Welcome to the Circle</h3>
                  <p className="text-[--deep-ink]/60 max-w-md mx-auto">
                    You're subscribed. Check your inbox for a welcome letter.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* What to Expect */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-16 grid md:grid-cols-3 gap-6"
          >
            {[
              {
                title: "Monthly Letters",
                description: "Personal essays on writing, creativity, and the surreal",
              },
              {
                title: "Early Access",
                description: "Read new stories before they're published anywhere else",
              },
              {
                title: "Behind the Scenes",
                description: "Process notes, abandoned chapters, and creative experiments",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-white/60 backdrop-blur rounded-2xl border border-[--deep-ink]/5 text-center"
              >
                <h4 className="mb-2">{item.title}</h4>
                <p className="text-sm text-[--deep-ink]/60">{item.description}</p>
              </div>
            ))}
          </motion.div>

          {/* Quote */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="mt-16 text-center"
          >
            <p className="quote text-[--dusty-rose] max-w-2xl mx-auto">
              "The newsletter is where I share the unfinished thoughts, 
              the half-formed ideas, the fragments that don't fit anywhere else. 
              It's the most honest writing I do."
            </p>
          </motion.div>
        </div>
      </div>

      {/* Decorative elements */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed w-1 h-1 bg-[--dusty-rose] rounded-full opacity-40 pointer-events-none"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            scale: [1, 2, 1],
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5,
          }}
        />
      ))}
    </div>
  );
}