import { motion } from "motion/react";
import { Check, Eye, Brain, Crown, Sparkles, Star, Gift, Lock, Key, Users } from "lucide-react";
import { FloatingShapes } from "../components/FloatingShapes";

export function Membership() {
  const tiers = [
    {
      name: "The Observer",
      icon: Eye,
      price: "₹25",
      period: "/month",
      color: "#6B4FA0",
      darkColor: "#4A3A5C",
      gradient: "linear-gradient(135deg, rgba(107, 79, 160, 0.15) 0%, rgba(74, 58, 92, 0.15) 100%)",
      borderColor: "#6B4FA0",
      tagline: "See What Others Cannot",
      features: [
        "Access to exclusive psychological short stories",
        "New dark tales delivered monthly",
        "Complete archive of hidden narratives",
        "Early access to unreleased stories",
        "Private discussion forums",
        "Digital reading artifacts",
      ],
    },
    {
      name: "The Analyst",
      icon: Brain,
      price: "₹35",
      period: "/month",
      color: "#2E5C8A",
      darkColor: "#2C3E50",
      gradient: "linear-gradient(135deg, rgba(46, 92, 138, 0.15) 0%, rgba(44, 62, 80, 0.15) 100%)",
      borderColor: "#2E5C8A",
      popular: true,
      tagline: "Decode the Patterns",
      features: [
        "Everything in The Observer tier",
        "15% discount on all book purchases",
        "Priority access to new releases",
        "Exclusive limited edition bundles",
        "Author's psychological notes included",
        "Special noir-edition covers",
        "Behind-the-scenes case files",
      ],
    },
    {
      name: "The Inner Circle",
      icon: Crown,
      price: "₹500",
      period: "/lifetime",
      color: "#8B2E2E",
      darkColor: "#A03A3A",
      gradient: "linear-gradient(135deg, rgba(139, 46, 46, 0.15) 0%, rgba(160, 58, 58, 0.15) 100%)",
      borderColor: "#8B2E2E",
      premium: true,
      tagline: "Enter the Depths",
      features: [
        "All Observer benefits included",
        "30% discount on all book purchases",
        "50% discount on all merchandise",
        "Lifetime access to everything",
        "Exclusive cult merchandise",
        "Signed first editions of releases",
        "Private sessions with the author",
        "Name a character in the stories",
        "Access to unpublished manuscripts",
        "VIP insider knowledge",
      ],
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: 'var(--urasawa-paper)' }}>
      <FloatingShapes />

      {/* Dark Vignette Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0" style={{
          background: 'radial-gradient(circle at center, transparent 0%, rgba(10, 10, 8, 0.8) 100%)',
        }} />
      </div>

      {/* Noir Speed Lines Background */}
      <div className="fixed inset-0 pointer-events-none opacity-10">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${50}%`,
              top: `${50}%`,
              width: '2px',
              height: `${150 + Math.random() * 300}px`,
              transformOrigin: 'top',
              transform: `rotate(${i * 12}deg)`,
              background: 'linear-gradient(to bottom, transparent, rgba(10, 10, 8, 0.6), transparent)',
            }}
            animate={{
              opacity: [0.1, 0.4, 0.1],
              scaleY: [1, 1.3, 1],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              delay: i * 0.1,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24 z-10">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 sm:mb-20"
        >
          <motion.div
            className="inline-flex items-center justify-center mb-8 relative"
            animate={{
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="relative">
              <Lock className="w-16 h-16 sm:w-20 sm:h-20" style={{ color: 'var(--urasawa-mystery-purple)' }} strokeWidth={2} />
              <motion.div
                className="absolute -inset-4"
                style={{
                  border: '2px solid var(--urasawa-noir-blue)',
                  borderRadius: '50%',
                }}
                animate={{
                  scale: [1, 1.4, 1],
                  opacity: [0.4, 0, 0.4],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                }}
              />
            </div>
          </motion.div>
          
          {/* Dark Mysterious Title */}
          <motion.h1 
            className="mb-6 relative inline-block"
            style={{
              color: 'var(--urasawa-noir-black)',
              textShadow: '2px 2px 4px rgba(10, 10, 8, 0.3)',
            }}
          >
            JOIN THE CIRCLE
            
            {/* Tension Lines */}
            <motion.div
              className="absolute -inset-4 opacity-20 pointer-events-none"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 4px, rgba(139, 46, 46, 0.2) 4px, rgba(139, 46, 46, 0.2) 5px)',
              }}
              animate={{
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            />
          </motion.h1>
          
          <p className="text-lg sm:text-xl max-w-3xl mx-auto leading-relaxed px-4" style={{ color: 'var(--urasawa-ink)' }}>
            Enter the world of The Alchemist of Stories. Choose your level of immersion 
            and support the creation of dark, beautiful narratives that linger in the mind.
          </p>
          
          {/* Dark Divider */}
          <motion.div 
            className="w-32 h-1 mx-auto mt-8" 
            style={{
              background: 'linear-gradient(to right, var(--urasawa-mystery-purple), var(--urasawa-noir-blue), var(--urasawa-mystery-red))',
            }}
            animate={{
              scaleX: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.div>

        {/* Membership Tiers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 xl:gap-8 mb-20 max-w-7xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.6 }}
              className="relative flex"
            >
              {/* Popular Badge */}
              {tier.popular && (
                <motion.div 
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 text-white text-xs font-bold uppercase tracking-widest rounded-sm z-20 whitespace-nowrap"
                  style={{ 
                    background: 'var(--urasawa-gradient-mystery)',
                    boxShadow: '0 4px 20px rgba(46, 92, 138, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                    border: '2px solid var(--urasawa-noir-black)',
                  }}
                  animate={{
                    boxShadow: [
                      '0 4px 20px rgba(46, 92, 138, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                      '0 8px 30px rgba(46, 92, 138, 0.7), 6px 6px 0 0 rgba(10, 10, 8, 0.3)',
                      '0 4px 20px rgba(46, 92, 138, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Key className="w-3 h-3 inline-block mr-1" />
                  Most Chosen
                </motion.div>
              )}

              {/* Premium Badge */}
              {tier.premium && (
                <motion.div 
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 text-white text-xs font-bold uppercase tracking-widest rounded-sm z-20 whitespace-nowrap"
                  style={{ 
                    background: 'var(--urasawa-gradient-tension)',
                    boxShadow: '0 4px 20px rgba(139, 46, 46, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                    border: '2px solid var(--urasawa-noir-black)',
                  }}
                  animate={{
                    boxShadow: [
                      '0 4px 20px rgba(139, 46, 46, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                      '0 8px 30px rgba(139, 46, 46, 0.7), 6px 6px 0 0 rgba(10, 10, 8, 0.3)',
                      '0 4px 20px rgba(139, 46, 46, 0.5), 4px 4px 0 0 rgba(10, 10, 8, 0.2)',
                    ],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Users className="w-3 h-3 inline-block mr-1" />
                  Elite Access
                </motion.div>
              )}

              <motion.div 
                className="relative w-full rounded-sm overflow-hidden shadow-lg flex flex-col"
                style={{
                  background: 'var(--urasawa-white)',
                  border: `3px solid ${tier.borderColor}`,
                  boxShadow: tier.popular || tier.premium
                    ? `0 4px 30px ${tier.color}40, 8px 8px 0 0 var(--urasawa-shadow-medium)` 
                    : '8px 8px 0 0 var(--urasawa-shadow-light)',
                }}
                whileHover={{ 
                  y: -8, 
                  boxShadow: `0 12px 40px ${tier.color}60, 10px 10px 0 0 var(--urasawa-shadow-medium)`,
                  transition: { duration: 0.3 }
                }}
              >
                {/* Header with Icon and Gradient */}
                <div 
                  className="relative h-48 flex flex-col items-center justify-center overflow-hidden"
                  style={{ 
                    background: tier.gradient,
                    borderBottom: `2px solid ${tier.borderColor}`,
                  }}
                >
                  {/* Halftone Pattern */}
                  <div className="absolute inset-0 opacity-15">
                    <div className="absolute inset-0" style={{
                      backgroundImage: `radial-gradient(circle, ${tier.darkColor} 2px, transparent 2px)`,
                      backgroundSize: '20px 20px'
                    }} />
                  </div>
                  
                  {/* Tension Lines */}
                  <motion.div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 6px, rgba(10, 10, 8, 0.8) 6px, rgba(10, 10, 8, 0.8) 7px)',
                    }}
                    animate={{
                      opacity: [0.05, 0.15, 0.05],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                  />
                  
                  {/* Icon */}
                  <motion.div 
                    className="relative z-10"
                    whileHover={{ scale: 1.15, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <tier.icon className="w-20 h-20 mb-3" style={{ color: tier.color }} strokeWidth={2} />
                  </motion.div>
                  
                  <span className="relative z-10 text-sm uppercase tracking-widest font-bold text-center px-4" style={{ color: tier.darkColor }}>
                    {tier.tagline}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col p-8" style={{ background: 'var(--urasawa-white)' }}>
                  {/* Tier Name */}
                  <div className="text-center mb-6">
                    <motion.h3 
                      className="mb-4 text-2xl uppercase tracking-wider"
                      style={{ 
                        color: tier.darkColor,
                        textShadow: '1px 1px 2px rgba(10, 10, 8, 0.2)',
                      }}
                      whileHover={{
                        scale: 1.05,
                      }}
                    >
                      {tier.name}
                    </motion.h3>
                    
                    {/* Price */}
                    <div className="flex items-baseline justify-center gap-1">
                      <motion.span 
                        className="font-black tracking-tight"
                        style={{ 
                          fontSize: '3.5rem',
                          color: tier.color,
                          lineHeight: 0.9,
                          textShadow: '2px 2px 4px rgba(10, 10, 8, 0.2)',
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        {tier.price}
                      </motion.span>
                      <span className="text-base font-bold ml-1" style={{ color: 'var(--urasawa-gray)' }}>{tier.period}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div 
                    className="w-full h-px mb-6"
                    style={{ background: `linear-gradient(to right, transparent, ${tier.color}, transparent)` }}
                  />

                  {/* Features List */}
                  <div className="space-y-4 mb-8 flex-1">
                    {tier.features.map((feature, j) => (
                      <motion.div 
                        key={j} 
                        className="flex items-start gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 + j * 0.05 }}
                      >
                        <motion.div 
                          className="mt-0.5 p-1.5 rounded-sm flex-shrink-0"
                          style={{ 
                            backgroundColor: 'var(--urasawa-paper)',
                            border: `2px solid ${tier.color}`,
                          }}
                          whileHover={{ 
                            scale: 1.3, 
                            rotate: 90,
                            backgroundColor: tier.color,
                          }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <Check className="w-3.5 h-3.5" style={{ color: tier.color }} strokeWidth={3} />
                        </motion.div>
                        <span className="text-sm leading-relaxed" style={{ color: 'var(--urasawa-ink)' }}>{feature}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button - Dark & Mysterious */}
                  <motion.button 
                    className="w-full py-4 px-4 rounded-sm uppercase tracking-wider text-white transition-all relative overflow-hidden group flex items-center justify-center"
                    style={{
                      background: tier.color,
                      border: `3px solid ${tier.darkColor}`,
                      boxShadow: `4px 4px 0 0 ${tier.darkColor}`,
                      minHeight: '56px',
                    }}
                    whileHover={{ 
                      boxShadow: `6px 6px 0 0 ${tier.darkColor}`,
                      transform: 'translate(-2px, -2px)',
                    }}
                    whileTap={{ 
                      boxShadow: `2px 2px 0 0 ${tier.darkColor}`,
                      transform: 'translate(2px, 2px)',
                    }}
                    onClick={(e) => {
                      const button = e.currentTarget;
                      const ripple = document.createElement('span');
                      const rect = button.getBoundingClientRect();
                      const size = Math.max(rect.width, rect.height);
                      const x = e.clientX - rect.left - size / 2;
                      const y = e.clientY - rect.top - size / 2;
                      
                      ripple.style.width = ripple.style.height = size + 'px';
                      ripple.style.left = x + 'px';
                      ripple.style.top = y + 'px';
                      ripple.className = 'absolute rounded-full bg-white opacity-30 animate-ripple pointer-events-none';
                      
                      button.appendChild(ripple);
                      setTimeout(() => ripple.remove(), 600);
                    }}
                  >
                    <span 
                      className="relative z-10 text-center whitespace-nowrap" 
                      style={{ 
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: '0.8125rem',
                        fontWeight: 900,
                        letterSpacing: '0.15em',
                        lineHeight: 1.2,
                      }}
                    >
                      ENTER {tier.name === "The Inner Circle" ? "INNER CIRCLE" : tier.name.toUpperCase()}
                    </span>
                    
                    {/* Noir shine effect */}
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100"
                      style={{
                        background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                      }}
                      animate={{
                        x: ['-200%', '200%'],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Benefits Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="mb-4">Why Become a Member?</h2>
            <p style={{ color: 'var(--urasawa-gray-dark)' }}>
              Support independent psychological surrealism and get exclusive access
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Exclusive Stories",
                description: "Access to unique short stories not available anywhere else. New psychological tales every month.",
                color: "#9B7FD3",
              },
              {
                title: "Save on Books",
                description: "Get discounts on all book purchases from the official store. Never pay full price again.",
                color: "#5AC9BE",
              },
              {
                title: "Lifetime Value",
                description: "Invest once in the Inner Circle Elite and enjoy maximum discounts on everything forever.",
                color: "#FF6B9D",
              },
            ].map((benefit, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="p-8 bg-[--urasawa-white] rounded-lg manga-card relative overflow-hidden"
                style={{
                  border: `2px solid ${benefit.color}`,
                }}
              >
                {/* Gradient Background */}
                <div 
                  className="absolute inset-0 opacity-5"
                  style={{
                    background: `linear-gradient(135deg, ${benefit.color} 0%, transparent 100%)`,
                  }}
                />
                
                <div className="relative z-10">
                  <h4 className="mb-3" style={{ color: benefit.color }}>{benefit.title}</h4>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--urasawa-gray-dark)' }}>
                    {benefit.description}
                  </p>
                </div>
                
                {/* Corner Accent */}
                <div 
                  className="absolute top-0 right-0 w-16 h-16 opacity-10"
                  style={{
                    background: `radial-gradient(circle at top right, ${benefit.color}, transparent)`,
                  }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="quote max-w-3xl mx-auto" style={{ 
            borderLeft: '4px solid var(--urasawa-purple)',
            color: 'var(--urasawa-gray-dark)',
          }}>
            "Join the community of readers who support independent psychological surrealism. Your membership helps bring more strange, beautiful stories into the world."
          </p>
        </motion.div>
      </div>

      {/* Background gradients */}
      <div className="fixed top-0 left-0 w-[40rem] h-[40rem] pointer-events-none -z-10 opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(155, 127, 211, 0.3), transparent)',
          filter: 'blur(80px)',
        }}
      />
      <div className="fixed bottom-0 right-0 w-[40rem] h-[40rem] pointer-events-none -z-10 opacity-30"
        style={{
          background: 'radial-gradient(circle, rgba(90, 201, 190, 0.3), transparent)',
          filter: 'blur(80px)',
        }}
      />
    </div>
  );
}