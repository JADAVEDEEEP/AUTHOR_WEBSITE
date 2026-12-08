import { motion } from "motion/react";
import { ShoppingCart } from "lucide-react";

interface ShopProductCardProps {
  image: string;
  title: string;
  price: string;
  description: string;
  onAddToCart?: () => void;
}

export function ShopProductCard({ image, title, price, description, onAddToCart }: ShopProductCardProps) {
  return (
    <motion.div
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3 }
      }}
      className="group bg-white overflow-hidden relative flex flex-col h-full manga-card"
      style={{
        border: "3px solid var(--urasawa-noir-black)",
        boxShadow: "6px 6px 0 0 rgba(10, 10, 8, 0.3)",
      }}
    >
      {/* Dark hover overlay */}
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(to bottom, rgba(107, 79, 160, 0.1) 0%, rgba(46, 92, 138, 0.1) 100%)",
        }}
      />
      
      {/* Product Image - Fixed aspect ratio */}
      <div className="aspect-square overflow-hidden relative" style={{ 
        background: 'linear-gradient(135deg, rgba(212, 207, 196, 1) 0%, rgba(200, 195, 184, 1) 100%)' 
      }}>
        {/* Halftone texture */}
        <div className="absolute inset-0 z-10 opacity-15 halftone" />
        
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          style={{ 
            filter: "contrast(1.15) saturate(0.9) brightness(0.95)",
          }}
        />
        
        {/* Dark vignette */}
        <div className="absolute inset-0" style={{
          boxShadow: "inset 0 0 100px rgba(10, 10, 8, 0.3)",
        }} />
        
        {/* Corner accent - noir style */}
        <div className="absolute top-0 right-0 w-0 h-0 border-t-[30px] border-r-[30px] opacity-60 group-hover:opacity-100 transition-opacity" 
          style={{
            borderTopColor: 'var(--urasawa-mystery-red)',
            borderRightColor: 'transparent',
          }}
        />
      </div>

      {/* Content - Flex grow to fill space */}
      <div className="p-6 flex flex-col flex-grow relative bg-white">
        {/* Dark accent line */}
        <div className="absolute top-0 left-6 right-6 h-1" style={{
          background: 'var(--urasawa-noir-black)'
        }} />
        <div className="absolute top-0 left-6 w-16 h-1" style={{
          background: 'var(--urasawa-mystery-red)'
        }} />
        
        <div className="space-y-3 pt-4 flex-grow">
          <h4 className="transition-colors leading-tight min-h-[3rem] flex items-center" style={{
            color: 'var(--urasawa-noir-black)',
          }}>
            {title}
          </h4>
          <p className="text-sm text-[--urasawa-ink] leading-relaxed border-l-3 pl-4 min-h-[4.5rem]" style={{
            borderLeftColor: 'var(--urasawa-mystery-purple)',
          }}>
            {description}
          </p>
        </div>

        {/* Dark divider with gradient */}
        <div className="my-4 h-px" style={{
          background: 'linear-gradient(to right, var(--urasawa-mystery-purple), var(--urasawa-mystery-blue), transparent)'
        }} />

        {/* Price and CTA - Always at bottom */}
        <div className="flex items-center justify-between gap-4 mt-auto">
          <div className="flex items-center gap-3">
            <div className="w-1 h-10" style={{
              background: 'linear-gradient(to bottom, var(--urasawa-mystery-red), var(--urasawa-mystery-purple)'
            }} />
            <span className="text-2xl font-black tracking-tight" style={{ 
              color: 'var(--urasawa-noir-black)',
              fontFamily: 'var(--font-display)'
            }}>
              {price}
            </span>
          </div>
          <button
            onClick={onAddToCart}
            className="flex items-center gap-2 px-6 py-3 text-white text-xs tracking-widest font-bold uppercase transition-all border-3 relative overflow-hidden group/btn"
            style={{
              background: 'var(--urasawa-noir-black)',
              borderColor: 'var(--urasawa-noir-black)',
              minHeight: '44px',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'var(--urasawa-mystery-red)';
              e.currentTarget.style.borderColor = 'var(--urasawa-mystery-red)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'var(--urasawa-noir-black)';
              e.currentTarget.style.borderColor = 'var(--urasawa-noir-black)';
            }}
          >
            {/* Manga shine effect */}
            <div 
              className="absolute inset-0 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                transform: 'translateX(-100%)',
                animation: 'shine 1.5s infinite',
              }}
            />
            <ShoppingCart className="w-4 h-4 relative z-10" />
            <span className="relative z-10">Add</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}