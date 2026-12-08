import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShopProductCard } from "../components/ShopProductCard";
import { ShoppingCart, X } from "lucide-react";

export function Shop() {
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);

  const products = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1621944192380-808416c390e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYm9vayUyMG1vY2t1cHxlbnwxfHx8fDE3NjMzMDIwMDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Signed Paperback",
      price: "$29.99",
      description: "Hand-signed edition of any book. Personalized message available.",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1732714403349-05fc43b67042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMGJvb2slMjBjb3ZlciUyMGFydHxlbnwxfHx8fDE3NjMzMDIwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Special Edition Hardback",
      price: "$49.99",
      description: "Limited run hardcover with exclusive cover art and bonus content.",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1582023233386-cbd38bc0be16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaXRlcmFyeSUyMHBvc3RlciUyMGFydHxlbnwxfHx8fDE3NjMzMDIwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Art Poster Set",
      price: "$24.99",
      description: "Three 18x24\" prints featuring surreal artwork from the novels.",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1528460033278-a6ba57020470?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmNvbG9yJTIwdGV4dHVyZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzYzMjAwNTA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Watercolor Stickers",
      price: "$8.99",
      description: "Pack of 15 stickers with surreal motifs and quotes.",
    },
    {
      id: 5,
      image: "https://images.unsplash.com/photo-1554757388-1029138cb2fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpc3RpYyUyMGpvdXJuYWwlMjBub3RlYm9va3xlbnwxfHx8fDE3NjMzMDIwMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Writer's Journal",
      price: "$18.99",
      description: "Moleskine notebook with custom cover and writing prompts.",
    },
    {
      id: 6,
      image: "https://images.unsplash.com/photo-1668621875807-634bb2805206?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXJyZWFsJTIwcG9ydHJhaXQlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMzMDIwMDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
      title: "Metal Bookmarks",
      price: "$12.99",
      description: "Set of three laser-cut metal bookmarks with surreal designs.",
    },
  ];

  const handleAddToCart = (productTitle: string) => {
    setCartItems([...cartItems, productTitle]);
    setCartOpen(true);
  };

  return (
    <div className="relative min-h-screen" style={{ background: 'var(--urasawa-paper)' }}>
      {/* Dark Vignette */}
      <div className="fixed inset-0 pointer-events-none opacity-15 z-0">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.6) 100%)',
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-1" style={{ background: 'var(--urasawa-mystery-red)' }} />
                <h1 style={{ color: 'var(--urasawa-noir-black)' }}>Shop</h1>
                <div className="w-12 h-1" style={{ background: 'var(--urasawa-mystery-red)' }} />
              </div>
            </div>
            <button
              onClick={() => setCartOpen(true)}
              className="relative p-4 border-3 transition-all hover:scale-110"
              style={{
                background: 'var(--urasawa-noir-black)',
                borderColor: 'var(--urasawa-noir-black)',
              }}
            >
              <ShoppingCart className="w-6 h-6 text-white" />
              {cartItems.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-2 -right-2 w-7 h-7 text-white text-xs rounded-full flex items-center justify-center font-bold border-2 border-white"
                  style={{
                    background: 'var(--urasawa-mystery-red)'
                  }}
                >
                  {cartItems.length}
                </motion.span>
              )}
            </button>
          </div>
          <p className="max-w-3xl mx-auto leading-relaxed text-lg mb-4 px-4" style={{ 
            color: 'var(--urasawa-ink)',
            borderLeftWidth: '4px',
            borderLeftStyle: 'solid',
            paddingLeft: '1.5rem',
            borderLeftColor: 'var(--urasawa-mystery-purple)'
          }}>
            Books, art, and strange objects for readers of The Alchemist of Stories
          </p>
        </motion.div>

        {/* Products Grid - Proper alignment */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <ShopProductCard
                {...product}
                onAddToCart={() => handleAddToCart(product.title)}
              />
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-10 bg-white manga-card relative overflow-hidden"
          style={{
            border: '3px solid var(--urasawa-noir-black)',
            boxShadow: '6px 6px 0 0 rgba(10, 10, 8, 0.3)',
          }}
        >
          {/* Halftone texture */}
          <div className="absolute inset-0 z-0 opacity-5 halftone" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1" style={{ background: 'var(--urasawa-mystery-red)' }} />
              <h3 style={{ color: 'var(--urasawa-noir-black)' }}>Shipping & Returns</h3>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 text-sm">
              <div className="border-l-4 pl-4" style={{ borderLeftColor: 'var(--urasawa-mystery-purple)' }}>
                <p className="font-bold uppercase tracking-wider text-xs mb-2" style={{ color: 'var(--urasawa-noir-black)' }}>
                  Free Shipping
                </p>
                <p style={{ color: 'var(--urasawa-ink)' }}>
                  On all orders over $30 within the US
                </p>
              </div>
              <div className="border-l-4 pl-4" style={{ borderLeftColor: 'var(--urasawa-mystery-blue)' }}>
                <p className="font-bold uppercase tracking-wider text-xs mb-2" style={{ color: 'var(--urasawa-noir-black)' }}>
                  Signed Editions
                </p>
                <p style={{ color: 'var(--urasawa-ink)' }}>
                  Allow 2-3 weeks for personalized signatures
                </p>
              </div>
              <div className="border-l-4 pl-4" style={{ borderLeftColor: 'var(--urasawa-mystery-teal)' }}>
                <p className="font-bold uppercase tracking-wider text-xs mb-2" style={{ color: 'var(--urasawa-noir-black)' }}>
                  Returns
                </p>
                <p style={{ color: 'var(--urasawa-ink)' }}>
                  30-day return policy on all non-signed items
                </p>
              </div>
            </div>
          </div>
          
          {/* Corner accent */}
          <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-l-[60px] opacity-30" 
            style={{
              borderBottomColor: 'var(--urasawa-mystery-purple)',
              borderLeftColor: 'transparent',
            }}
          />
        </motion.div>
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="fixed inset-0 bg-[--deep-ink]/40 backdrop-blur-sm z-40"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-50 overflow-y-auto"
            >
              <div className="p-6 space-y-6">
                {/* Header */}
                <div className="flex items-center justify-between pb-4 border-b border-[--deep-ink]/10">
                  <h3>Shopping Cart</h3>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="p-2 hover:bg-[--lavender-haze] rounded-full transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Cart Items */}
                {cartItems.length === 0 ? (
                  <div className="py-12 text-center text-[--deep-ink]/40">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-4 opacity-30" />
                    <p>Your cart is empty</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-4 p-4 bg-[--lavender-haze]/20 rounded-xl"
                      >
                        <div className="w-16 h-16 bg-gradient-to-br from-[--pastel-peach] to-[--lavender-haze] rounded-lg" />
                        <div className="flex-1">
                          <p className="font-medium">{item}</p>
                          <p className="text-sm text-[--deep-ink]/60">Qty: 1</p>
                        </div>
                        <button className="p-2 hover:bg-white rounded-full transition-colors">
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* Checkout */}
                {cartItems.length > 0 && (
                  <div className="pt-6 border-t border-[--deep-ink]/10 space-y-4">
                    <div className="flex justify-between text-lg">
                      <span>Subtotal</span>
                      <span>${(cartItems.length * 24.99).toFixed(2)}</span>
                    </div>
                    <button className="w-full py-4 bg-[--deep-ink] text-white rounded-full hover:bg-[--dusty-rose] transition-all hover:scale-105">
                      Checkout
                    </button>
                    <p className="text-xs text-center text-[--deep-ink]/40">
                      Shipping calculated at checkout
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Background gradients */}
      <div className="fixed top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[--mint-cream]/20 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="fixed bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[--pastel-peach]/20 to-transparent blur-3xl pointer-events-none -z-10" />
    </div>
  );
}