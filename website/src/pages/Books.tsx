import {useCatalog,labels,cover} from "../lib/catalog";
import {usePageMeta} from "../lib/seo";
import { useState } from "react";
import { motion } from "motion/react";
import { BookCard } from "../components/BookCard";
import { FloatingShapes } from "../components/FloatingShapes";
import { RainbowDivider } from "../components/RainbowDivider";
import { Filter, BookOpen, Eye } from "lucide-react";

export function Books() {
  const [activeFilter, setActiveFilter] = useState("All");

  const {books,loading,error}=useCatalog();
  usePageMeta("Books","All books by author Anubhav Raval: published, upcoming and works in progress.");
  const filters = ["All", ...Object.values(labels)];
  const filteredBooks = books.filter(book=>activeFilter==='All'||labels[book.status]===activeFilter);

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-6 mb-8">
            <motion.div
              animate={{
                rotate: [0, 360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60">
                <rect x="5" y="5" width="50" height="50" fill="none" stroke="#5AC9BE" strokeWidth="3" />
                <circle cx="30" cy="30" r="15" fill="none" stroke="#9B7FD3" strokeWidth="2" />
                <circle cx="30" cy="30" r="6" fill="#FF8B7A" />
              </svg>
            </motion.div>
            <Eye className="w-12 h-12 text-[--urasawa-black]" />
            <motion.div
              animate={{
                rotate: [0, -360],
                scale: [1, 1.1, 1],
              }}
              transition={{
                rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                scale: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
              }}
            >
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle cx="30" cy="30" r="25" fill="none" stroke="#6B9FD8" strokeWidth="3" />
                <rect x="15" y="15" width="30" height="30" fill="none" stroke="#FFD166" strokeWidth="2" />
                <rect x="23" y="23" width="14" height="14" fill="#FF6B9D" />
              </svg>
            </motion.div>
          </div>

          <h1 className="mb-6">Published Works</h1>
          <RainbowDivider />
          <p className="text-lg text-[--urasawa-ink] max-w-3xl mx-auto leading-relaxed border-l-4 border-[--urasawa-teal] pl-6 mt-8">
            A collection of psychological surrealist fiction exploring the boundaries between reality and digital consciousness.
          </p>
        </motion.div>

        {/* Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <div className="flex items-center gap-3 px-4 py-2 bg-white border-2 border-[--urasawa-black]">
            <Filter className="w-4 h-4 text-[--urasawa-teal]" />
            <span className="text-sm font-bold uppercase tracking-wider">Filter:</span>
          </div>
          {filters.map((filter, index) => (
            <motion.button
              key={filter}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`px-6 py-3 font-bold uppercase tracking-wider text-sm transition-all border-2 ${
                activeFilter === filter
                  ? "text-white border-[--urasawa-purple]"
                  : "bg-white text-[--urasawa-black] border-[--urasawa-black] hover:bg-[--urasawa-cream]"
              }`}
              style={{
                background: activeFilter === filter 
                  ? "linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)"
                  : "white",
              }}
            >
              {filter}
            </motion.button>
          ))}
        </motion.div>

        {/* Books Grid */}
        <motion.div 
          layout
          className="book-grid"
        >
          {filteredBooks.map((book, index) => (
            <motion.div
              key={book.id}
              layout
              className="h-full"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ 
                duration: 0.5, 
                delay: index * 0.1,
                layout: { duration: 0.3 }
              }}
            >
              <BookCard {...book} coverImage={cover(book)} status={labels[book.status]} tagline={book.tagline} />
            </motion.div>
          ))}
        </motion.div>

        {/* Empty State */}
        {loading && <p role="status">Loading books…</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && filteredBooks.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20"
          >
            <BookOpen className="w-16 h-16 text-[--urasawa-gray] mx-auto mb-6" />
            <h3 className="text-[--urasawa-gray-dark] mb-4">No books found</h3>
            <p className="text-[--urasawa-gray]">Try selecting a different filter</p>
          </motion.div>
        )}
      </section>

      {/* Animated Decorations */}
      <motion.div 
        className="fixed top-1/3 right-8 opacity-25 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.15, 1],
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="120" height="120" viewBox="0 0 120 120">
          <rect x="10" y="10" width="100" height="100" fill="none" stroke="#9B7FD3" strokeWidth="3" />
          <circle cx="60" cy="60" r="35" fill="none" stroke="#5AC9BE" strokeWidth="2" />
          <rect x="40" y="40" width="40" height="40" fill="none" stroke="#FF8B7A" strokeWidth="2" />
        </svg>
      </motion.div>

      <motion.div 
        className="fixed bottom-1/3 left-8 opacity-25 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, -360],
          scale: [1, 1.2, 1],
        }}
        transition={{ 
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="100" height="100" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#6B9FD8" strokeWidth="3" />
          <rect x="20" y="20" width="60" height="60" fill="none" stroke="#FFD166" strokeWidth="2" />
          <circle cx="50" cy="50" r="18" fill="none" stroke="#FF6B9D" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
}
