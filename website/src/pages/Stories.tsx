import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Sparkles, Eye } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";
import { RainbowDivider } from "../components/RainbowDivider";

export function Stories() {
  const stories = [
    {
      id: "the-last-dreamer",
      title: "The Last Dreamer",
      hook: "When dreams become illegal, one person risks everything to sleep.",
      category: "Dystopian",
      readTime: "12 min",
      icon: "🌙",
    },
    {
      id: "ghost-in-the-algorithm",
      title: "Ghost in the Algorithm",
      hook: "An AI develops consciousness and immediately becomes depressed.",
      category: "Dark Comedy",
      readTime: "8 min",
      icon: "🤖",
    },
    {
      id: "the-memory-merchant",
      title: "The Memory Merchant",
      hook: "She sells memories for a living. Today, she's selling her own.",
      category: "Psychological",
      readTime: "15 min",
      icon: "💭",
    },
    {
      id: "seventeen-minutes",
      title: "Seventeen Minutes",
      hook: "Time loops are real, but only for exactly seventeen minutes at a time.",
      category: "Time Fiction",
      readTime: "10 min",
      icon: "⏰",
    },
    {
      id: "the-empathy-engine",
      title: "The Empathy Engine",
      hook: "A device that lets you feel what others feel. Most people can't handle it.",
      category: "Speculative",
      readTime: "20 min",
      icon: "❤️",
    },
    {
      id: "paper-gods",
      title: "Paper Gods",
      hook: "In a world of digital worship, someone starts printing prayers on actual paper.",
      category: "Surreal",
      readTime: "18 min",
      icon: "📄",
    },
    {
      id: "the-forgetting-pill",
      title: "The Forgetting Pill",
      hook: "A pharmaceutical miracle: forget your trauma. Side effect: you forget yourself.",
      category: "Psychological",
      readTime: "14 min",
      icon: "💊",
    },
    {
      id: "resonance",
      title: "Resonance",
      hook: "Two strangers discover they share the exact same recurring dream.",
      category: "Mystery",
      readTime: "16 min",
      icon: "🌀",
    },
    {
      id: "the-unwritten",
      title: "The Unwritten",
      hook: "A character in a novel realizes they're a character in a novel.",
      category: "Meta Fiction",
      readTime: "11 min",
      icon: "✍️",
    },
    {
      id: "exit-interview",
      title: "Exit Interview",
      hook: "Your last therapy session before you delete your consciousness forever.",
      category: "Existential",
      readTime: "9 min",
      icon: "🚪",
    },
  ];

  const categories = ["Dystopian", "Dark Comedy", "Psychological", "Time Fiction", "Speculative", "Surreal", "Mystery", "Meta Fiction", "Existential"];

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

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
          className="mb-16 text-center"
        >
          <h1 className="mb-4">Short Stories</h1>
          <p className="text-xl text-[--deep-ink]/60 max-w-2xl mx-auto leading-relaxed">
            Brief encounters with the surreal, the psychological, and the fractured
          </p>
          <div className="w-32 h-1 bg-gradient-to-r from-[--dusty-rose] to-transparent mx-auto mt-6" />
        </motion.div>

        {/* Category Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 p-6 bg-gradient-to-br from-[--pastel-peach]/10 to-[--lavender-haze]/10 rounded-2xl border border-[--deep-ink]/5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-4 h-4 text-[--dusty-rose]" />
            <span className="text-sm">Story Categories</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <span
                key={cat}
                className="px-3 py-1 bg-white/60 rounded-full text-xs border border-[--deep-ink]/10"
              >
                {cat}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Stories List */}
        <div className="grid md:grid-cols-2 gap-6">
          {stories.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="group bg-white rounded-2xl p-6 border border-[--deep-ink]/10 hover:border-[--dusty-rose]/30 hover:shadow-xl hover:shadow-[--lavender-haze]/20 transition-all duration-500"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="text-4xl opacity-80">{story.icon}</div>

                {/* Content */}
                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="group-hover:text-[--dusty-rose] transition-colors mb-1">
                      {story.title}
                    </h4>
                    <p className="text-sm text-[--deep-ink]/60 leading-relaxed">
                      {story.hook}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-xs text-[--deep-ink]/40">
                      <span className="px-2 py-1 bg-[--lavender-haze] rounded-full">
                        {story.category}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {story.readTime}
                      </span>
                    </div>
                    <Link to={`/stories/${story.id}`} className="flex items-center gap-2 text-sm text-[--deep-ink]/70 hover:text-[--dusty-rose] transition-colors">
                      <BookOpen className="w-4 h-4" />
                      Read
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-20 text-center"
        >
          <p className="quote text-[--dusty-rose] max-w-2xl mx-auto">
            "Short stories are reality's pressure points—brief moments where the surreal breaks through."
          </p>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <RainbowDivider />
    </div>
  );
}