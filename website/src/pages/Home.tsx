import {useProfile} from "../lib/profile";
import {useCatalog,cover,labels} from "../lib/catalog";
import {usePageMeta} from "../lib/seo";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Users, Eye, AlertCircle } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";
import { BookCard } from "../components/BookCard";
import { RainbowDivider } from "../components/RainbowDivider";

export function Home() {
  const {books,loading,error}=useCatalog();
  usePageMeta();
  const {profile}=useProfile();
  const featuredBook=books.find(b=>b.featured)||books[0];
  const latestStories=books.filter(b=>b.id!==featuredBook?.id).slice(0,3);

  return (
    <div className="relative" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      {/* Hero Section - Cinematic Noir */}
      <section className="relative min-h-[90vh] flex items-center justify-center px-6 py-20 overflow-hidden">
        {/* Dark atmospheric spotlight */}
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] opacity-20 pointer-events-none"
          style={{
            background: "radial-gradient(circle at center, rgba(107, 79, 160, 0.3) 0%, rgba(46, 92, 138, 0.2) 50%, transparent 70%)",
            filter: "blur(100px)",
          }}
        />

        <div className="max-w-6xl mx-auto text-center space-y-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="space-y-8"
          >
            {/* Enhanced Eye Symbol with Hover Effect */}
            <div className="flex justify-center mb-8">
              <motion.div
                animate={{
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{
                  scale: 1.15,
                  rotate: [0, -5, 5, 0],
                  transition: { duration: 0.5 }
                }}
                className="relative cursor-pointer"
              >
                <Eye className="w-20 h-20" style={{ color: 'var(--urasawa-noir-black)' }} strokeWidth={2.5} />
                
                {/* Pulsing ring */}
                <motion.div
                  className="absolute inset-0 rounded-full"
                  style={{
                    border: '2px solid var(--urasawa-mystery-red)',
                  }}
                  animate={{
                    scale: [1, 1.4, 1],
                    opacity: [0.6, 0, 0.6],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                
                {/* Second ring on hover */}
                <motion.div
                  className="absolute inset-0 rounded-full opacity-0"
                  style={{
                    border: '2px solid var(--urasawa-mystery-purple)',
                  }}
                  whileHover={{
                    opacity: [0, 0.8, 0],
                    scale: [1, 1.6, 1.8],
                    transition: { duration: 1, repeat: Infinity }
                  }}
                />
                
                {/* Glitch effect on hover */}
                <motion.div
                  className="absolute inset-0"
                  whileHover={{
                    x: [0, -2, 2, -2, 0],
                    opacity: [0, 0.3, 0],
                    transition: { duration: 0.3, repeat: 3 }
                  }}
                >
                  <Eye className="w-20 h-20" style={{ color: 'var(--urasawa-mystery-red)' }} strokeWidth={2.5} />
                </motion.div>
              </motion.div>
            </div>

            <div className="relative inline-block">
              <h1 className="mb-6 px-8 relative" style={{ color: 'var(--urasawa-noir-black)' }}>
                Anubhav Raval
                {/* Dark underline */}
                <div className="absolute bottom-0 left-8 right-8 h-1" style={{ background: 'var(--urasawa-noir-black)' }} />
                <div className="absolute bottom-0 left-8 w-20 h-1" style={{ background: 'var(--urasawa-mystery-red)' }} />
              </h1>
            </div>

            <div className="max-w-3xl mx-auto px-4">
              <div className="relative inline-flex items-center gap-4 border-l-4 border-r-4 border-[--urasawa-black] px-8 py-4">
                <p className="text-base md:text-lg leading-relaxed tracking-wide uppercase font-bold text-center">
                  {profile?.tagline || "Author · Books · Stories"}
                </p>
                <Eye className="w-5 h-5 text-[--urasawa-black] flex-shrink-0" />
              </div>
            </div>

            <RainbowDivider />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link
              to="/books"
              className="group flex items-center gap-3 px-10 py-5 text-white transition-all font-bold uppercase tracking-wider border-3"
              style={{
                background: 'linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)',
                borderColor: 'var(--urasawa-teal)',
              }}
            >
              <BookOpen className="w-5 h-5" />
              <span>Read Books</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <Link
              to="/about"
              className="flex items-center gap-3 px-10 py-5 border-3 transition-all font-bold uppercase tracking-wider hover:text-white"
              style={{
                borderColor: 'var(--urasawa-purple)',
                color: 'var(--urasawa-purple)',
                background: 'white',
              }}
            >
              <Users className="w-5 h-5" />
              <span>Meet the author</span>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Book - Dramatic Panel */}
      <section className="relative max-w-7xl mx-auto px-6 py-32">
        {/* Noir shadow */}
        <div 
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, rgba(10, 10, 8, 0.3), transparent)",
          }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
              <div className="w-16 h-1 bg-[--urasawa-red]" />
              <h2 className="uppercase">
                Featured Work
              </h2>
              <div className="w-16 h-1 bg-[--urasawa-red]" />
            </div>
            <RainbowDivider />
          </div>

          {featuredBook ? (
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Book Cover - Panel Style */}
            <motion.div
              className="featured-cover relative panel-border overflow-hidden"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.4 }}
            >
              <div className="aspect-[3/4] relative bg-[--urasawa-gray-light]">
                {/* Halftone overlay */}
                <div className="absolute inset-0 z-10 opacity-20 halftone" />
                
                <img
                  src={cover(featuredBook)}
                  alt={featuredBook.title}
                  className="w-full h-full object-contain"
                  
                />
                
                {/* Vignette */}
                <div className="absolute inset-0 vignette" />
                
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px] border-t-[--urasawa-red] border-r-transparent" />
              </div>
            </motion.div>

            {/* Content - Clean Typography */}
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="accent-line" />
                  <p className="text-xs tracking-widest uppercase text-[--urasawa-gray-dark] font-bold">
                    {featuredBook.tagline}
                  </p>
                </div>
                <h2 className="mb-6 uppercase">
                  {featuredBook.title}
                </h2>
              </div>

              <p className="text-lg leading-relaxed text-[--urasawa-ink] border-l-4 border-[--urasawa-black] pl-6">
                {featuredBook.description}
              </p>

              <div className="space-y-6 pt-4">
                <Link
                  to={`/books/${featuredBook.id}`}
                  className="inline-flex items-center gap-3 px-10 py-5 bg-[--urasawa-black] text-white hover:bg-[--urasawa-red] transition-all font-bold uppercase tracking-wider border-3 border-[--urasawa-black]"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>


              </div>
            </div>
          </div>
          ) : <p role={error?"alert":"status"}>{loading?"Loading featured work…":error||"New work will be announced here."}</p>}
        </motion.div>
      </section>

      {/* More Books & Projects - Manga Grid */}
      <section className="relative max-w-7xl mx-auto px-6 py-32">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-16 text-center">
            <div className="flex items-center justify-center gap-6 mb-8">
              <svg width="50" height="50" viewBox="0 0 50 50">
                <rect x="5" y="5" width="40" height="40" fill="none" stroke="#0A0A08" strokeWidth="3" />
                <rect x="15" y="15" width="20" height="20" fill="none" stroke="#0A0A08" strokeWidth="2" />
                <rect x="22" y="22" width="6" height="6" fill="#C41E3A" />
              </svg>
              <h2 className="uppercase">
                More Books & Projects
              </h2>
              <svg width="50" height="50" viewBox="0 0 50 50">
                <circle cx="25" cy="25" r="20" fill="none" stroke="#0A0A08" strokeWidth="3" />
                <circle cx="25" cy="25" r="10" fill="none" stroke="#0A0A08" strokeWidth="2" />
                <circle cx="25" cy="25" r="4" fill="#C41E3A" />
              </svg>
            </div>
            <RainbowDivider />
          </div>

          <div className="book-grid">
            {latestStories.map((story, index) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="h-full"
              >
                <BookCard {...story} coverImage={cover(story)} status={labels[story.status]} tagline={story.tagline} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-20">
            <Link
              to="/books"
              className="inline-flex items-center gap-4 px-10 py-5 border-3 border-[--urasawa-black] text-[--urasawa-black] hover:bg-[--urasawa-black] hover:text-white transition-all font-bold uppercase tracking-wider"
            >
              <span>View All Books</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Bottom Accent */}
      <div className="w-full h-2 bg-[--urasawa-black]" />
      <div className="w-full h-1 bg-[--urasawa-red]" />
    </div>
  );
}
