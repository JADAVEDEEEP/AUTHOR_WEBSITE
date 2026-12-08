import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ExternalLink, BookOpen } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  tagline: string;
  description: string;
  coverImage: string;
  buyLink?: string;
}

export function BookCard({ id, title, tagline, description, coverImage, buyLink }: BookCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -4,
        boxShadow: "8px 8px 0 0 rgba(122, 117, 104, 0.2)",
      }}
      className="group relative bg-white overflow-hidden"
      style={{
        border: "3px solid #3D3933",
        boxShadow: "4px 4px 0 0 rgba(122, 117, 104, 0.15)",
      }}
    >
      {/* Soft color gradient overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: "linear-gradient(135deg, rgba(212, 197, 226, 0.1) 0%, rgba(232, 150, 125, 0.1) 100%)",
        }}
      />
      
      <div className="relative">
        {/* Book Cover - Soft Image */}
        <div className="aspect-[3/4] overflow-hidden relative" style={{ background: 'linear-gradient(135deg, rgba(240, 235, 227, 1) 0%, rgba(232, 228, 223, 1) 100%)' }}>
          {/* Halftone overlay */}
          <div className="absolute inset-0 z-10 opacity-10 mix-blend-multiply pointer-events-none halftone" />
          
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
            style={{ 
              filter: "contrast(1.1) saturate(1.1) brightness(1.05)",
            }}
          />
          
          {/* Soft vignette */}
          <div className="absolute inset-0" style={{
            boxShadow: "inset 0 0 80px rgba(61, 57, 51, 0.15)",
          }} />
          
          {/* Colorful accent corner */}
          <div className="absolute top-0 right-0 w-0 h-0 border-t-[30px] border-r-[30px] opacity-0 group-hover:opacity-100 transition-opacity" 
            style={{
              borderTopColor: 'rgba(232, 150, 125, 0.8)',
              borderRightColor: 'transparent',
            }}
          />
        </div>

        {/* Content - Clean Typography */}
        <div className="p-6 space-y-4 relative bg-white">
          {/* Soft gradient line */}
          <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-[--urasawa-lavender] via-[--urasawa-coral] to-[--urasawa-mint]" />
          
          <div className="space-y-2 pt-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-1 bg-gradient-to-r from-[--urasawa-teal] to-[--urasawa-purple] m-0" />
              <p className="text-xs tracking-widest uppercase text-[--urasawa-gray-dark] font-bold">
                {tagline}
              </p>
            </div>
            <h4 className="transition-colors leading-tight" style={{
              color: 'var(--urasawa-black)',
            }}>
              {title}
            </h4>
          </div>

          <p className="text-sm leading-relaxed text-[--urasawa-ink] border-l-3 pl-4" style={{
            borderLeftColor: 'var(--urasawa-sage)',
          }}>
            {description}
          </p>

          {/* Soft divider */}
          <div className="h-px bg-gradient-to-r from-[--urasawa-lavender] via-[--urasawa-gray-light] to-[--urasawa-mint] my-4" />

          {/* Buttons - Soft & Colorful */}
          <div className="flex gap-3">
            {buyLink && (
              <a
                href={buyLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 text-white text-xs tracking-wider font-bold uppercase transition-all border-2"
                style={{
                  background: 'linear-gradient(135deg, var(--urasawa-teal) 0%, var(--urasawa-purple) 100%)',
                  borderColor: 'var(--urasawa-teal)',
                }}
              >
                <ExternalLink className="w-4 h-4" />
                <span>Buy Now</span>
              </a>
            )}
            <Link
              to={`/books/${id}`}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 border-2 text-xs tracking-wider font-bold uppercase transition-all hover:bg-[--urasawa-lavender] hover:text-white"
              style={{
                borderColor: 'var(--urasawa-purple)',
                color: 'var(--urasawa-purple)',
              }}
            >
              <BookOpen className="w-4 h-4" />
              <span>Details</span>
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
