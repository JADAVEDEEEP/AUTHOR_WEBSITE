import { Link } from "react-router-dom";
import { Twitter, Instagram, Facebook, Mail, Eye } from "lucide-react";
import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="relative mt-32 border-t-4 border-[--urasawa-black] bg-white">
      {/* Top accent line */}
      <div className="absolute inset-x-0 top-0 h-1 bg-[--urasawa-red]" />
      
      <div className="relative max-w-7xl mx-auto px-6 py-20">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          {/* Brand Section */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <Eye className="w-10 h-10 text-[--urasawa-black]" />
              <h3 className="relative inline-block uppercase">
                Anubhav Raval
              </h3>
            </div>
            
            <div className="accent-line mb-6" />
            
            <p className="text-sm leading-relaxed text-[--urasawa-ink] border-l-4 border-[--urasawa-black] pl-6 mb-6">
              Author of The Alchemist of Stories, Digital Empathy & Fractured Realities. 
              Exploring the boundaries between consciousness and chaos through compelling narratives.
            </p>
            
            {/* Quote */}
            <blockquote className="quote text-sm border-l-4 border-[--urasawa-red] pl-6">
              "The most terrifying stories are the ones that could be true."
              <span className="block text-xs mt-2 opacity-70 uppercase tracking-wide font-bold">— Author's Note</span>
            </blockquote>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3">
            <div className="mb-6">
              <h4 className="uppercase border-b-2 border-[--urasawa-black] pb-2 inline-block">
                Navigate
              </h4>
            </div>
            <nav className="space-y-2">
              {["Books", "Stories", "Membership", "Shop", "Newsletter", "Contact"].map((item) => (
                <Link
                  key={item}
                  to={`/${item.toLowerCase()}`}
                  className="block text-sm font-bold uppercase tracking-wide text-[--urasawa-gray-dark] hover:text-[--urasawa-black] hover:translate-x-2 transition-all border-l-2 border-transparent hover:border-[--urasawa-red] pl-3"
                >
                  {item}
                </Link>
              ))}
            </nav>
          </div>

          {/* Social - Colorful Manga Panels */}
          <div className="md:col-span-4">
            <div className="mb-6">
              <h4 className="uppercase border-b-2 border-[--urasawa-black] pb-2 inline-block">
                Connect
              </h4>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {/* Twitter - Teal */}
              <motion.a
                href="#"
                className="group relative aspect-square border-3 flex items-center justify-center overflow-hidden"
                style={{ borderColor: 'var(--urasawa-teal)' }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated background gradient */}
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(135deg, rgba(90, 201, 190, 0.2) 0%, rgba(90, 201, 190, 0.4) 100%)',
                  }}
                />
                {/* Halftone effect */}
                <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                
                {/* Animated corner accent */}
                <motion.div 
                  className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] opacity-60"
                  style={{
                    borderTopColor: 'var(--urasawa-teal)',
                    borderRightColor: 'transparent',
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.8 }}
                />
                
                <Twitter className="w-7 h-7 text-[--urasawa-teal] relative z-10 group-hover:scale-110 transition-transform" />
              </motion.a>

              {/* Instagram - Purple/Pink Gradient */}
              <motion.a
                href="#"
                className="group relative aspect-square border-3 flex items-center justify-center overflow-hidden"
                style={{ borderColor: 'var(--urasawa-purple)' }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(135deg, rgba(155, 127, 211, 0.2) 0%, rgba(255, 107, 157, 0.3) 100%)',
                  }}
                />
                <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                
                <motion.div 
                  className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] opacity-60"
                  style={{
                    borderTopColor: 'var(--urasawa-pink)',
                    borderRightColor: 'transparent',
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.8 }}
                />
                
                <Instagram className="w-7 h-7 text-[--urasawa-purple] relative z-10 group-hover:scale-110 transition-transform" />
              </motion.a>

              {/* Facebook - Blue */}
              <motion.a
                href="#"
                className="group relative aspect-square border-3 flex items-center justify-center overflow-hidden"
                style={{ borderColor: 'var(--urasawa-blue)' }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(135deg, rgba(107, 159, 216, 0.2) 0%, rgba(107, 159, 216, 0.4) 100%)',
                  }}
                />
                <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                
                <motion.div 
                  className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] opacity-60"
                  style={{
                    borderTopColor: 'var(--urasawa-blue)',
                    borderRightColor: 'transparent',
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.8 }}
                />
                
                <Facebook className="w-7 h-7 text-[--urasawa-blue] relative z-10 group-hover:scale-110 transition-transform" />
              </motion.a>

              {/* Email - Coral/Peach */}
              <motion.a
                href="#"
                className="group relative aspect-square border-3 flex items-center justify-center overflow-hidden"
                style={{ 
                  borderColor: 'var(--urasawa-coral)',
                  background: 'linear-gradient(135deg, rgba(255, 139, 122, 0.15) 0%, rgba(255, 182, 158, 0.15) 100%)',
                }}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: 'linear-gradient(135deg, rgba(255, 139, 122, 0.3) 0%, rgba(255, 182, 158, 0.4) 100%)',
                  }}
                />
                <div className="absolute inset-0 opacity-5 halftone pointer-events-none" />
                
                {/* Animated pulse ring */}
                <motion.div
                  className="absolute inset-0 border-2 opacity-0 group-hover:opacity-100"
                  style={{ borderColor: 'var(--urasawa-coral)' }}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                
                <motion.div 
                  className="absolute top-0 right-0 w-0 h-0 border-t-[20px] border-r-[20px] opacity-60"
                  style={{
                    borderTopColor: 'var(--urasawa-coral)',
                    borderRightColor: 'transparent',
                  }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.8 }}
                />
                
                <Mail className="w-7 h-7 text-[--urasawa-coral] relative z-10 group-hover:scale-110 transition-transform" />
              </motion.a>
            </div>
            
            {/* Colorful geometric design element */}
            <motion.div 
              className="mt-6"
              animate={{
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
            >
              <svg width="100" height="50" viewBox="0 0 100 50">
                <rect x="0" y="5" width="28" height="28" fill="none" stroke="#5AC9BE" strokeWidth="2" />
                <rect x="32" y="10" width="20" height="20" fill="none" stroke="#9B7FD3" strokeWidth="2" />
                <circle cx="72" cy="20" r="10" fill="none" stroke="#FF8B7A" strokeWidth="2" />
                <rect x="88" y="15" width="10" height="10" fill="#6B9FD8" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Copyright - Clean */}
        <div className="pt-8 border-t-3 border-[--urasawa-black]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs tracking-wide font-bold uppercase text-[--urasawa-gray-dark]">
              © {new Date().getFullYear()} Anubhav Raval. All rights reserved.
            </p>
            <div className="flex items-center gap-2">
              <div className="w-8 h-px bg-[--urasawa-red]" />
              <p className="text-xs tracking-wider uppercase text-[--urasawa-black] font-bold">
                Crafted with Precision
              </p>
              <div className="w-8 h-px bg-[--urasawa-red]" />
            </div>
          </div>
        </div>

        {/* Corner Design Elements */}
        <div className="absolute bottom-8 left-8">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <rect x="2" y="2" width="36" height="36" fill="none" stroke="#0A0A08" strokeWidth="2" opacity="0.3" />
            <rect x="10" y="10" width="20" height="20" fill="none" stroke="#0A0A08" strokeWidth="2" opacity="0.3" />
            <rect x="16" y="16" width="8" height="8" fill="#C41E3A" opacity="0.3" />
          </svg>
        </div>
        
        <div className="absolute bottom-8 right-8">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="18" fill="none" stroke="#0A0A08" strokeWidth="2" opacity="0.3" />
            <circle cx="20" cy="20" r="10" fill="none" stroke="#0A0A08" strokeWidth="2" opacity="0.3" />
            <circle cx="20" cy="20" r="4" fill="#C41E3A" opacity="0.3" />
          </svg>
        </div>
      </div>
    </footer>
  );
}