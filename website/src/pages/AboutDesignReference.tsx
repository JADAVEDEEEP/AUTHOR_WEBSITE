import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Pen, BookHeart, Eye, Calendar, User, Heart, Coffee, Music, Camera, MapPin } from "lucide-react";
import { RainbowDivider } from "../components/RainbowDivider";
import { FloatingShapes } from "../components/FloatingShapes";

export function About() {
  const [activeTab, setActiveTab] = useState<"author" | "person">("author");

  // Author Timeline (Anubhav Raval)
  const authorTimeline = [
    { year: "2019", event: "First published short story in Literary Surrealism Quarterly" },
    { year: "2021", event: "Debut novel 'Echo Chamber' released" },
    { year: "2022", event: "Won the Emerging Voices in Psychological Fiction Award" },
    { year: "2023", event: "Published short story collection 'Paper Gods'" },
    { year: "2024", event: "'Fractured Mirrors' becomes bestseller" },
    { year: "2025", event: "Working on new novel exploring AI consciousness" },
  ];

  // Personal Timeline (Nirav Raval)
  const personalTimeline = [
    { year: "1995", event: "Born in Mumbai, India - where dreams meet reality" },
    { year: "2013", event: "Moved to the United States, began new chapter" },
    { year: "2017", event: "Graduated with degree in Creative Writing & Psychology" },
    { year: "2019", event: "Started writing under pen name 'Anubhav Raval'" },
    { year: "2022", event: "Married to my best friend and creative partner" },
    { year: "2024", event: "Building a life between pages and reality" },
  ];

  const authorFacts = [
    { icon: Pen, label: "Writing Style", value: "The Alchemist of Stories" },
    { icon: BookHeart, label: "Books Published", value: "6 Novels, 2 Collections" },
    { icon: Eye, label: "Themes", value: "Identity, Technology, Reality" },
    { icon: Calendar, label: "Years Active", value: "2019 - Present" },
  ];

  const personalFacts = [
    { icon: User, label: "Real Name", value: "Nirav Raval" },
    { icon: Heart, label: "Philosophy", value: "Live Between Worlds" },
    { icon: Coffee, label: "Daily Fuel", value: "Black Coffee & Stories" },
    { icon: MapPin, label: "Based In", value: "Mumbai ⟷ California" },
  ];

  const hobbies = [
    { icon: Camera, label: "Photography", desc: "Capturing abandoned places and forgotten moments" },
    { icon: Music, label: "Music", desc: "Synthwave, Lo-fi, and Japanese City Pop" },
    { icon: Coffee, label: "Coffee Tasting", desc: "Exploring artisan roasts and brewing methods" },
    { icon: BookHeart, label: "Reading", desc: "Murakami, Kafka, Gibson, and manga" },
  ];

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      {/* Hero */}
      <section className="relative max-w-7xl mx-auto px-6 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-6 mb-8">
            <motion.svg 
              width="50" 
              height="50" 
              viewBox="0 0 50 50"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <rect x="5" y="5" width="40" height="40" fill="none" stroke="#7AB8B0" strokeWidth="3" />
              <circle cx="25" cy="25" r="12" fill="none" stroke="#9B89B3" strokeWidth="2" />
              <circle cx="25" cy="25" r="5" fill="#E8967D" />
            </motion.svg>
            <Eye className="w-12 h-12 text-[--urasawa-black]" />
            <motion.svg 
              width="50" 
              height="50" 
              viewBox="0 0 50 50"
              animate={{ rotate: -360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              <circle cx="25" cy="25" r="20" fill="none" stroke="#7AB8B0" strokeWidth="3" />
              <rect x="15" y="15" width="20" height="20" fill="none" stroke="#9B89B3" strokeWidth="2" />
              <rect x="20" y="20" width="10" height="10" fill="#E8967D" />
            </motion.svg>
          </div>
          <h1 className="mb-4">About</h1>
          <RainbowDivider />
          
          {/* Tab Switcher */}
          <motion.div 
            className="flex items-center justify-center gap-4 mt-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button
              onClick={() => setActiveTab("author")}
              className={`relative px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm transition-all ${
                activeTab === "author"
                  ? "text-white"
                  : "bg-white text-[--urasawa-black] border-[--urasawa-black] hover:bg-[--urasawa-cream]"
              }`}
              style={{
                borderColor: activeTab === "author" ? "var(--urasawa-purple)" : "var(--urasawa-black)",
                background: activeTab === "author" 
                  ? "linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)"
                  : "white",
              }}
            >
              <Pen className="w-4 h-4 inline-block mr-2 mb-1" />
              The Author
              <span className="block text-xs mt-1 opacity-80" style={{ letterSpacing: "0.1em" }}>
                Anubhav Raval
              </span>
            </button>
            
            <div className="h-12 w-px bg-gradient-to-b from-[--urasawa-teal] via-[--urasawa-purple] to-[--urasawa-coral]" />
            
            <button
              onClick={() => setActiveTab("person")}
              className={`relative px-8 py-4 border-3 font-bold uppercase tracking-widest text-sm transition-all ${
                activeTab === "person"
                  ? "text-white"
                  : "bg-white text-[--urasawa-black] border-[--urasawa-black] hover:bg-[--urasawa-cream]"
              }`}
              style={{
                borderColor: activeTab === "person" ? "var(--urasawa-coral)" : "var(--urasawa-black)",
                background: activeTab === "person" 
                  ? "linear-gradient(135deg, var(--urasawa-coral) 0%, var(--urasawa-pink) 100%)"
                  : "white",
              }}
            >
              <User className="w-4 h-4 inline-block mr-2 mb-1" />
              The Person
              <span className="block text-xs mt-1 opacity-80" style={{ letterSpacing: "0.1em" }}>
                Nirav Raval
              </span>
            </button>
          </motion.div>
        </motion.div>

        <AnimatePresence mode="wait">
          {activeTab === "author" ? (
            <motion.div
              key="author"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 30 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-3 gap-12 items-start"
            >
              {/* Portrait */}
              <div className="lg:sticky lg:top-24">
                <div className="relative panel-border overflow-hidden">
                  <div 
                    className="absolute -inset-6 opacity-40 blur-3xl pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(212, 197, 226, 0.6) 0%, rgba(197, 227, 216, 0.4) 50%, transparent 100%)",
                    }}
                  />
                  
                  <div className="relative aspect-[3/4] overflow-hidden bg-[--urasawa-gray-light]">
                    <div className="absolute inset-0 z-10 opacity-10 halftone" />
                    <img
                      src="https://images.unsplash.com/photo-1668621875807-634bb2805206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJyZWFsJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMzMDIwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Anubhav Raval - Author"
                      className="w-full h-full object-cover"
                      style={{ filter: "contrast(1.1) saturate(1.1) brightness(1.05)" }}
                    />
                    <div className="absolute inset-0 vignette" />
                    <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px]" 
                      style={{
                        borderTopColor: 'rgba(155, 137, 179, 0.7)',
                        borderRightColor: 'transparent',
                      }}
                    />
                  </div>

                  <motion.div 
                    className="absolute -bottom-6 -right-6 opacity-60"
                    animate={{ 
                      rotate: [0, 360],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ 
                      rotate: { duration: 20, repeat: Infinity, ease: "linear" },
                      scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <svg width="80" height="80" viewBox="0 0 80 80">
                      <rect x="10" y="10" width="60" height="60" fill="none" stroke="#9B89B3" strokeWidth="3" />
                      <circle cx="40" cy="40" r="20" fill="none" stroke="#7AB8B0" strokeWidth="2" />
                      <circle cx="40" cy="40" r="8" fill="#E8967D" />
                    </svg>
                  </motion.div>
                </div>

                {/* Author Quick Facts */}
                <div className="mt-8 space-y-4 bg-white manga-card p-6">
                  <div className="accent-line mb-4" />
                  {authorFacts.map((fact, i) => (
                    <motion.div 
                      key={i} 
                      className="flex items-start gap-3 pb-3 border-b border-[--urasawa-gray-light] last:border-0"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <div 
                        className="p-2 border-2"
                        style={{ 
                          borderColor: 'var(--urasawa-teal)',
                          background: 'linear-gradient(135deg, rgba(122, 184, 176, 0.1) 0%, rgba(155, 137, 179, 0.1) 100%)',
                        }}
                      >
                        <fact.icon className="w-4 h-4 text-[--urasawa-teal]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-[--urasawa-gray-dark] uppercase tracking-wider font-bold">{fact.label}</p>
                        <p className="text-sm font-bold text-[--urasawa-black] mt-1">{fact.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Author Content */}
              <div className="lg:col-span-2 space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-1 bg-gradient-to-r from-[--urasawa-teal] to-[--urasawa-purple]" />
                    <h3 className="text-[--urasawa-black]">The Author</h3>
                  </div>
                  <div className="space-y-4 text-[--urasawa-ink] leading-relaxed border-l-4 border-[--urasawa-sage] pl-6">
                    <p>
                      Anubhav Raval writes at the intersection of the real and the surreal, where technology 
                      meets the human psyche in unexpected ways. His work explores the fragmentation of identity 
                      in the digital age, the loneliness of hyperconnection, and the strange poetry found in 
                      algorithmic consciousness.
                    </p>
                    <p>
                      Born in Mumbai and raised between cultures, Raval's writing reflects a life lived in 
                      translation—between languages, between worlds, between the person we are and the person 
                      we pretend to be online. His debut novel "Echo Chamber" was praised by The Guardian as 
                      "a haunting meditation on modern isolation."
                    </p>
                  </div>
                </div>

                <motion.div 
                  className="space-y-6 p-8 bg-white manga-card relative overflow-hidden"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <div 
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, rgba(212, 197, 226, 0.3) 0%, rgba(197, 227, 216, 0.3) 100%)",
                    }}
                  />
                  <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <svg width="40" height="40" viewBox="0 0 40 40">
                        <rect x="2" y="2" width="36" height="36" fill="none" stroke="#9B89B3" strokeWidth="2" />
                        <circle cx="20" cy="20" r="10" fill="none" stroke="#7AB8B0" strokeWidth="2" />
                        <circle cx="20" cy="20" r="4" fill="#E8967D" />
                      </svg>
                      <h3 className="text-[--urasawa-black]">Psychological Surrealism</h3>
                    </div>
                    <div className="space-y-4 text-[--urasawa-ink] leading-relaxed">
                      <p>
                        What is psychological surrealism? It's the genre where Kafka meets Black Mirror, 
                        where the impossible becomes inevitable, and where the strangest truths hide in 
                        plain sight.
                      </p>
                      <p>
                        In my work, reality doesn't break—it bends. Characters don't escape their worlds; 
                        they realize they were never in control of them. The surreal isn't a departure from 
                        reality but an intensification of it, revealing the absurdities we've normalized.
                      </p>
                      <blockquote className="quote text-[--urasawa-gray-dark] border-l-4 border-[--urasawa-coral] pl-6 mt-6">
                        "We live in a world stranger than any fiction. My job is simply to hold up a mirror—
                        even if the reflection doesn't quite match the original."
                      </blockquote>
                    </div>
                  </div>
                </motion.div>

                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <svg width="50" height="50" viewBox="0 0 50 50">
                      <circle cx="25" cy="25" r="20" fill="none" stroke="#7AB8B0" strokeWidth="3" />
                      <rect x="15" y="15" width="20" height="20" fill="none" stroke="#9B89B3" strokeWidth="2" />
                      <rect x="20" y="20" width="10" height="10" fill="#E8967D" />
                    </svg>
                    <h3 className="text-[--urasawa-black]">Literary Journey</h3>
                  </div>
                  
                  <div className="relative space-y-6 pl-12">
                    <div 
                      className="absolute left-4 top-4 bottom-4 w-1 rounded-full"
                      style={{
                        background: "linear-gradient(to bottom, #7AB8B0, #9B89B3, #E8967D, #7999B8)",
                      }}
                    />

                    {authorTimeline.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative flex items-start gap-6 group"
                      >
                        <div 
                          className="absolute -left-12 flex items-center justify-center w-8 h-8 bg-white border-3 rounded-full z-10 group-hover:scale-110 transition-transform"
                          style={{ 
                            borderColor: ['#7AB8B0', '#9B89B3', '#E8967D', '#7999B8', '#B8C9B8', '#E8C4C9'][i % 6],
                          }}
                        >
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ 
                              background: ['#7AB8B0', '#9B89B3', '#E8967D', '#7999B8', '#B8C9B8', '#E8C4C9'][i % 6],
                            }}
                          />
                        </div>
                        
                        <div className="flex-1 bg-white border-2 p-5 group-hover:shadow-md transition-shadow">
                          <div 
                            className="absolute top-0 left-0 bottom-0 w-1"
                            style={{ 
                              background: ['#7AB8B0', '#9B89B3', '#E8967D', '#7999B8', '#B8C9B8', '#E8C4C9'][i % 6],
                            }}
                          />
                          <p className="text-xs font-black uppercase tracking-widest mb-2" 
                            style={{ 
                              color: ['#7AB8B0', '#9B89B3', '#E8967D', '#7999B8', '#B8C9B8', '#E8C4C9'][i % 6],
                            }}
                          >
                            {item.year}
                          </p>
                          <p className="text-[--urasawa-ink]">{item.event}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="person"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.5 }}
              className="grid lg:grid-cols-3 gap-12 items-start"
            >
              {/* Portrait */}
              <div className="lg:sticky lg:top-24">
                <div className="relative panel-border overflow-hidden">
                  <div 
                    className="absolute -inset-6 opacity-40 blur-3xl pointer-events-none"
                    style={{
                      background: "radial-gradient(circle, rgba(255, 182, 158, 0.6) 0%, rgba(255, 107, 157, 0.4) 50%, transparent 100%)",
                    }}
                  />
                  
                  <div className="relative aspect-[3/4] overflow-hidden bg-[--urasawa-gray-light]">
                    <div className="absolute inset-0 z-10 opacity-10 halftone" />
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb3J0cmFpdCUyMG1hbiUyMGNhc3VhbHxlbnwwfHx8fDE3MzMwNjM4NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                      alt="Nirav Raval - The Person"
                      className="w-full h-full object-cover"
                      style={{ filter: "contrast(1.05) saturate(1.2) brightness(1.05)" }}
                    />
                    <div className="absolute inset-0 vignette" />
                    <div className="absolute top-0 right-0 w-0 h-0 border-t-[40px] border-r-[40px]" 
                      style={{
                        borderTopColor: 'rgba(255, 139, 122, 0.7)',
                        borderRightColor: 'transparent',
                      }}
                    />
                  </div>

                  <motion.div 
                    className="absolute -bottom-6 -right-6 opacity-60"
                    animate={{ 
                      rotate: [0, -360],
                      scale: [1, 1.15, 1],
                    }}
                    transition={{ 
                      rotate: { duration: 25, repeat: Infinity, ease: "linear" },
                      scale: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                    }}
                  >
                    <svg width="80" height="80" viewBox="0 0 80 80">
                      <circle cx="40" cy="40" r="35" fill="none" stroke="#FF8B7A" strokeWidth="3" />
                      <rect x="20" y="20" width="40" height="40" fill="none" stroke="#FF6B9D" strokeWidth="2" />
                      <circle cx="40" cy="40" r="12" fill="#FFD166" />
                    </svg>
                  </motion.div>
                </div>

                {/* Personal Quick Facts */}
                <div className="mt-8 space-y-4 bg-white manga-card p-6">
                  <div 
                    className="h-1 w-full mb-4"
                    style={{
                      background: 'linear-gradient(to right, var(--urasawa-coral), var(--urasawa-pink))',
                    }}
                  />
                  {personalFacts.map((fact, i) => (
                    <motion.div 
                      key={i} 
                      className="flex items-start gap-3 pb-3 border-b border-[--urasawa-gray-light] last:border-0"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <div 
                        className="p-2 border-2"
                        style={{ 
                          borderColor: 'var(--urasawa-coral)',
                          background: 'linear-gradient(135deg, rgba(255, 139, 122, 0.1) 0%, rgba(255, 107, 157, 0.1) 100%)',
                        }}
                      >
                        <fact.icon className="w-4 h-4 text-[--urasawa-coral]" />
                      </div>
                      <div className="flex-1">
                        <p className="text-xs text-[--urasawa-gray-dark] uppercase tracking-wider font-bold">{fact.label}</p>
                        <p className="text-sm font-bold text-[--urasawa-black] mt-1">{fact.value}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Personal Content */}
              <div className="lg:col-span-2 space-y-12">
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-1 bg-gradient-to-r from-[--urasawa-coral] to-[--urasawa-pink]" />
                    <h3 className="text-[--urasawa-black]">The Person Behind the Pen</h3>
                  </div>
                  <div className="space-y-4 text-[--urasawa-ink] leading-relaxed border-l-4 border-[--urasawa-coral] pl-6">
                    <p>
                      Hi, I'm Nirav—the person behind Anubhav Raval. While Anubhav explores fractured realities 
                      and digital consciousness, I'm just someone trying to make sense of this beautifully chaotic 
                      world we live in.
                    </p>
                    <p>
                      I grew up in Mumbai, where every street corner tells a story and contradictions coexist 
                      peacefully. Moving to the United States taught me what it means to live between two worlds—
                      never fully here nor there, but finding home in the in-between spaces.
                    </p>
                    <p>
                      When I'm not writing, you'll find me wandering through abandoned buildings with my camera, 
                      hunting for the perfect espresso, or getting lost in vinyl records from the '80s. I believe 
                      the best stories are found in forgotten places and quiet moments.
                    </p>
                  </div>
                </div>

                {/* Hobbies & Interests */}
                <motion.div 
                  className="space-y-6 p-8 bg-white manga-card relative overflow-hidden"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                >
                  <div 
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      background: "linear-gradient(135deg, rgba(255, 182, 158, 0.3) 0%, rgba(255, 107, 157, 0.2) 100%)",
                    }}
                  />
                  <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                  
                  <div className="relative">
                    <div className="flex items-center gap-3 mb-6">
                      <svg width="40" height="40" viewBox="0 0 40 40">
                        <circle cx="20" cy="20" r="18" fill="none" stroke="#FF8B7A" strokeWidth="2" />
                        <rect x="10" y="10" width="20" height="20" fill="none" stroke="#FF6B9D" strokeWidth="2" />
                        <circle cx="20" cy="20" r="6" fill="#FFD166" />
                      </svg>
                      <h3 className="text-[--urasawa-black]">Passions & Hobbies</h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {hobbies.map((hobby, i) => (
                        <motion.div
                          key={i}
                          className="p-4 border-2 border-[--urasawa-gray-light] hover:border-[--urasawa-coral] transition-colors"
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: i * 0.1 }}
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <hobby.icon className="w-5 h-5 text-[--urasawa-coral]" />
                            <h4 className="text-sm font-bold uppercase tracking-wider">{hobby.label}</h4>
                          </div>
                          <p className="text-xs text-[--urasawa-ink] leading-relaxed">{hobby.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Personal Timeline */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3">
                    <svg width="50" height="50" viewBox="0 0 50 50">
                      <circle cx="25" cy="25" r="20" fill="none" stroke="#FF8B7A" strokeWidth="3" />
                      <rect x="15" y="15" width="20" height="20" fill="none" stroke="#FF6B9D" strokeWidth="2" />
                      <circle cx="25" cy="25" r="8" fill="#FFD166" />
                    </svg>
                    <h3 className="text-[--urasawa-black]">Life Journey</h3>
                  </div>
                  
                  <div className="relative space-y-6 pl-12">
                    <div 
                      className="absolute left-4 top-4 bottom-4 w-1 rounded-full"
                      style={{
                        background: "linear-gradient(to bottom, #FF8B7A, #FF6B9D, #FFD166, #9B7FD3)",
                      }}
                    />

                    {personalTimeline.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="relative flex items-start gap-6 group"
                      >
                        <div 
                          className="absolute -left-12 flex items-center justify-center w-8 h-8 bg-white border-3 rounded-full z-10 group-hover:scale-110 transition-transform"
                          style={{ 
                            borderColor: ['#FF8B7A', '#FF6B9D', '#FFD166', '#9B7FD3', '#7AB8B0', '#E8967D'][i % 6],
                          }}
                        >
                          <div 
                            className="w-3 h-3 rounded-full"
                            style={{ 
                              background: ['#FF8B7A', '#FF6B9D', '#FFD166', '#9B7FD3', '#7AB8B0', '#E8967D'][i % 6],
                            }}
                          />
                        </div>
                        
                        <div className="flex-1 bg-white border-2 p-5 group-hover:shadow-md transition-shadow">
                          <div 
                            className="absolute top-0 left-0 bottom-0 w-1"
                            style={{ 
                              background: ['#FF8B7A', '#FF6B9D', '#FFD166', '#9B7FD3', '#7AB8B0', '#E8967D'][i % 6],
                            }}
                          />
                          <p className="text-xs font-black uppercase tracking-widest mb-2" 
                            style={{ 
                              color: ['#FF8B7A', '#FF6B9D', '#FFD166', '#9B7FD3', '#7AB8B0', '#E8967D'][i % 6],
                            }}
                          >
                            {item.year}
                          </p>
                          <p className="text-[--urasawa-ink]">{item.event}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Personal Quote */}
                <motion.div
                  className="p-8 bg-white manga-card relative"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <blockquote className="quote text-[--urasawa-gray-dark] border-l-4 border-[--urasawa-coral] pl-6">
                    "I write under a pen name not to hide who I am, but to explore who I could be. 
                    Anubhav is the dreamer; Nirav is the one living the dream."
                    <span className="block text-xs mt-4 opacity-70 uppercase tracking-wide font-bold">— Nirav Raval</span>
                  </blockquote>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Animated Decorations */}
      <motion.div 
        className="fixed top-1/4 right-12 opacity-20 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, 360],
          scale: [1, 1.15, 1],
        }}
        transition={{ 
          rotate: { duration: 30, repeat: Infinity, ease: "linear" },
          scale: { duration: 5, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="150" height="150" viewBox="0 0 150 150">
          <rect x="20" y="20" width="110" height="110" fill="none" stroke="#9B89B3" strokeWidth="3" />
          <circle cx="75" cy="75" r="40" fill="none" stroke="#7AB8B0" strokeWidth="2" />
          <rect x="55" y="55" width="40" height="40" fill="none" stroke="#E8967D" strokeWidth="2" />
        </svg>
      </motion.div>
      
      <motion.div 
        className="fixed bottom-1/4 left-12 opacity-20 pointer-events-none hidden lg:block"
        animate={{ 
          rotate: [0, -360],
          scale: [1, 1.15, 1],
        }}
        transition={{ 
          rotate: { duration: 35, repeat: Infinity, ease: "linear" },
          scale: { duration: 6, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <svg width="130" height="130" viewBox="0 0 130 130">
          <circle cx="65" cy="65" r="55" fill="none" stroke="#7AB8B0" strokeWidth="3" />
          <rect x="30" y="30" width="70" height="70" fill="none" stroke="#E8967D" strokeWidth="2" />
          <circle cx="65" cy="65" r="20" fill="none" stroke="#9B89B3" strokeWidth="2" />
        </svg>
      </motion.div>
    </div>
  );
}