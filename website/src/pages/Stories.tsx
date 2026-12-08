import { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { BookOpen, Clock, Sparkles } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";
import { RainbowDivider } from "../components/RainbowDivider";
import { useStories, readTime, primaryTag } from "../lib/stories";

export function Stories() {
  const { stories, loading, error } = useStories();
  const [activeTag, setActiveTag] = useState("");

  useEffect(() => {
    document.title = "Short Stories | Anubhav Raval";
    return () => { document.title = "Anubhav Raval | Author"; };
  }, []);

  const tags = useMemo(
    () => Array.from(new Set(stories.flatMap((s) => s.tags))).sort((a, b) => a.localeCompare(b)),
    [stories]
  );
  const visible = activeTag ? stories.filter((s) => s.tags.includes(activeTag)) : stories;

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

        {loading && <p role="status" className="text-center text-[--deep-ink]/60">Loading stories…</p>}
        {!loading && error && <p role="alert" className="text-center text-[--deep-ink]/70">{error}</p>}
        {!loading && !error && stories.length === 0 && (
          <p role="status" className="text-center text-[--deep-ink]/60">New stories are on their way. Check back soon.</p>
        )}

        {/* Tag filter */}
        {tags.length > 0 && (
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
              {["", ...tags].map((tag) => (
                <button
                  key={tag || "all"}
                  type="button"
                  aria-pressed={activeTag === tag}
                  onClick={() => setActiveTag(tag)}
                  className={`story-tag px-3 py-1 rounded-full text-xs border transition-colors ${
                    activeTag === tag
                      ? "bg-[--lavender-haze] border-[--dusty-rose]/40"
                      : "bg-white/60 border-[--deep-ink]/10 hover:border-[--dusty-rose]/30"
                  }`}
                >
                  {tag || "All"}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Stories List */}
        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((story, i) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="story-card group bg-white rounded-2xl p-6 border border-[--deep-ink]/10 hover:border-[--dusty-rose]/30 hover:shadow-xl hover:shadow-[--lavender-haze]/20 transition-all duration-500"
            >
              <div className="flex items-start gap-4">
                <BookOpen className="w-8 h-8 text-[--dusty-rose] opacity-80 flex-shrink-0" aria-hidden="true" />

                <div className="flex-1 space-y-3">
                  <div>
                    <h4 className="group-hover:text-[--dusty-rose] transition-colors mb-1">
                      <Link to={`/stories/${encodeURIComponent(story.id)}`}>{story.title}</Link>
                    </h4>
                    {story.hook && (
                      <p className="text-sm text-[--deep-ink]/60 leading-relaxed">{story.hook}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-xs text-[--deep-ink]/40">
                      {primaryTag(story) && (
                        <span className="story-tag px-2 py-1 bg-[--lavender-haze] rounded-full text-[--deep-ink]">{primaryTag(story)}</span>
                      )}
                      {story.visibility === "premium" && (
                        <span className="px-2 py-1 rounded-full text-[--deep-ink]" style={{ background: "var(--pastel-peach)" }}>Members</span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {readTime(story)}
                      </span>
                    </div>
                    <Link
                      to={`/stories/${encodeURIComponent(story.id)}`}
                      aria-label={`Read ${story.title}`}
                      className="flex items-center gap-2 text-sm text-[--deep-ink]/70 hover:text-[--dusty-rose] transition-colors"
                    >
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

      <RainbowDivider />
    </div>
  );
}
