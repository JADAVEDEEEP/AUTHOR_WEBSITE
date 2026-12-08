import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, Clock, Share2, BookOpen } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";
import { RainbowDivider } from "../components/RainbowDivider";
import { useStories, readTime, primaryTag } from "../lib/stories";

const MEMBERS_ONLY = "This story is available to members only.";
const env = (import.meta as any).env;
const DEMO_PAGES = env.VITE_ENABLE_DEMO_PAGES === "true" && env.DEV;

export function StoryDetail() {
  const { id } = useParams();
  const { stories, loading, error } = useStories(id);
  const story = stories[0];
  const [shareNote, setShareNote] = useState("");

  useEffect(() => {
    if (story) document.title = `${story.title} | Anubhav Raval`;
    return () => { document.title = "Anubhav Raval | Author"; };
  }, [story]);

  const share = async () => {
    if (!story) return;
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: story.title, text: story.hook, url });
      } else {
        await navigator.clipboard.writeText(url);
        setShareNote("Link copied");
        setTimeout(() => setShareNote(""), 2500);
      }
    } catch {
      /* share cancelled or clipboard unavailable */
    }
  };

  if (loading || error || !story) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--urasawa-paper)' }}>
        <div className="text-center px-6">
          {loading ? (
            <p role="status">Loading story…</p>
          ) : (
            <>
              <h2 className="mb-4">{error === MEMBERS_ONLY ? "Members Only" : "Story Not Found"}</h2>
              <p role="alert" className="mb-4">{error || "Story not found."}</p>
              {error === MEMBERS_ONLY && DEMO_PAGES && (
                <p className="mb-4"><Link to="/membership" className="underline">Become a member</Link> to read it.</p>
              )}
            </>
          )}
          <Link to="/stories" className="text-[--urasawa-teal] hover:text-[--urasawa-purple] transition-colors">
            ← Back to Stories
          </Link>
        </div>
      </div>
    );
  }

  const tag = primaryTag(story);
  const paragraphs = story.content.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      {/* Header */}
      <section className="relative max-w-4xl mx-auto px-6 py-16">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link
            to="/stories"
            className="inline-flex items-center gap-2 text-[--urasawa-teal] hover:text-[--urasawa-purple] transition-colors mb-12 group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-bold uppercase tracking-wider text-sm">Back to Stories</span>
          </Link>
        </motion.div>

        {/* Story Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex items-center gap-4 mb-6">
            <div>
              {tag && (
                <span className="inline-block px-4 py-1 bg-white border-2 border-[--urasawa-teal] text-xs font-bold uppercase tracking-widest text-[--urasawa-teal] mb-3">
                  <span className="story-tag">{tag}</span>
                </span>
              )}
              <h1 className="text-[--urasawa-black]">{story.title}</h1>
            </div>
          </div>

          {story.hook && (
            <p className="text-xl text-[--urasawa-ink] leading-relaxed mb-6 border-l-4 border-[--urasawa-purple] pl-6">
              {story.hook}
            </p>
          )}

          <div className="flex items-center gap-6 text-sm text-[--urasawa-gray-dark]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[--urasawa-coral]" />
              <span className="font-bold">{readTime(story)} read</span>
            </div>
            <button type="button" onClick={share} className="flex items-center gap-2 hover:text-[--urasawa-purple] transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="font-bold" aria-live="polite">{shareNote || "Share"}</span>
            </button>
          </div>

          <RainbowDivider />
        </motion.div>

        {/* Story Content */}
        <motion.article
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="prose prose-lg max-w-none"
        >
          <div className="bg-white manga-card p-12 relative overflow-hidden">
            {/* Halftone texture */}
            <div className="absolute inset-0 opacity-3 halftone pointer-events-none" />
            
            {/* Content */}
            <div className="story-body relative space-y-6 text-[--urasawa-ink] leading-relaxed">
              {paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: Math.min(index, 10) * 0.05 }}
                  style={{ whiteSpace: 'pre-line' }}
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Decorative corner */}
            <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-l-[60px] opacity-30" 
              style={{
                borderBottomColor: 'var(--urasawa-teal)',
                borderLeftColor: 'transparent',
              }}
            />
          </div>
        </motion.article>

        {/* Author Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 p-8 bg-white manga-card"
        >
          <div className="flex items-start gap-4">
            <BookOpen className="w-8 h-8 text-[--urasawa-purple] flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-[--urasawa-black] mb-4">Author's Note</h3>
              <p className="text-[--urasawa-ink] leading-relaxed mb-4">
                Thank you for reading "{story.title}".
                {tag ? ` This story explores themes of ${tag.toLowerCase()}, reality, and the human condition in an increasingly surreal world.` : ""}
              </p>
              <p className="text-sm text-[--urasawa-gray-dark]">
                Want more stories like this? Check out my published collections{DEMO_PAGES ? " or join the newsletter for exclusive content" : ""}.
              </p>
            </div>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 flex flex-wrap gap-4 justify-center"
        >
          <Link
            to="/books"
            className="px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm transition-all hover:scale-105"
            style={{
              borderColor: 'var(--urasawa-teal)',
              color: 'var(--urasawa-teal)',
              background: 'white',
            }}
          >
            <BookOpen className="w-4 h-4 inline-block mr-2 mb-1" />
            Explore Books
          </Link>
          {DEMO_PAGES ? (
            <Link
              to="/newsletter"
              className="px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm text-white transition-all hover:scale-105"
              style={{
                borderColor: 'var(--urasawa-purple)',
                background: 'linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)',
              }}
            >
              Subscribe to Newsletter
            </Link>
          ) : (
            <Link
              to="/stories"
              className="px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm text-white transition-all hover:scale-105"
              style={{
                borderColor: 'var(--urasawa-purple)',
                background: 'linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)',
              }}
            >
              More Stories
            </Link>
          )}
        </motion.div>
      </section>

      {/* Decorative elements */}
      <motion.div 
        className="fixed top-1/3 right-8 opacity-15 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <rect x="10" y="10" width="80" height="80" fill="none" stroke="#9B89B3" strokeWidth="3" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#7AB8B0" strokeWidth="2" />
          <rect x="35" y="35" width="30" height="30" fill="none" stroke="#E8967D" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
}