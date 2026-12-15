import { Link, useLocation } from "react-router-dom";
import { ShoppingCart, Menu, X, Eye } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { User } from "lucide-react";
import { useAuth } from "../lib/auth";
import "../styles/auth.css";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { session, otpVerified } = useAuth();
  const account = session && otpVerified ? { name: "My account", path: "/account" } : { name: "Sign in", path: "/login" };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Books", path: "/books" },
    { name: "Stories", path: "/stories" },
    { name: "Membership", path: "/membership" },
    { name: "Shop", path: "/shop" },
    { name: "Newsletter", path: "/newsletter" },
    { name: "Contact", path: "/contact" },
  ].filter(x=>((import.meta as any).env.DEV && (import.meta as any).env.VITE_ENABLE_DEMO_PAGES === "true") || ["/","/about","/books","/stories"].includes(x.path));

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md" style={{
      background: 'rgba(232, 227, 218, 0.95)',
      borderBottom: '3px solid var(--urasawa-noir-black)',
      boxShadow: '0 4px 12px rgba(10, 10, 8, 0.15)',
    }}>
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Minimalist Logo */}
          <Link to="/" className="relative flex items-center gap-3 group">
            <motion.div 
              className="relative"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Eye className="w-8 h-8 text-[--urasawa-black] group-hover:text-[--urasawa-teal] transition-colors" />
              <motion.div
                className="absolute -inset-2 border-2 rounded-full opacity-0 group-hover:opacity-100"
                style={{ borderColor: 'var(--urasawa-purple)' }}
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                }}
              />
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight uppercase leading-none">
                Anubhav Raval
              </span>
              <span className="text-[10px] tracking-widest text-[--urasawa-gray-dark] uppercase font-bold mt-0.5">
                The Alchemist of Stories
              </span>
            </div>
            {/* Colorful accent line */}
            <div className="absolute -bottom-1 left-0 w-0 h-1 bg-gradient-to-r from-[--urasawa-teal] via-[--urasawa-purple] to-[--urasawa-coral] group-hover:w-full transition-all duration-500" />
          </Link>

          {/* Desktop Navigation - Clean & Stark */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-3 font-bold text-sm uppercase tracking-wide transition-all duration-300 group ripple-effect ${
                  location.pathname === link.path
                    ? "text-[--urasawa-black]"
                    : "text-[--urasawa-gray-dark] hover:text-[--urasawa-black]"
                }`}
              >
                <span className="relative z-10">{link.name}</span>
                
                {/* Colorful gradient underline on hover */}
                <motion.div 
                  className={`absolute bottom-0 left-0 right-0 h-1 transition-all ${
                    location.pathname === link.path ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  }`}
                  style={{
                    background: 'linear-gradient(to right, var(--urasawa-teal), var(--urasawa-purple), var(--urasawa-coral))',
                  }}
                  whileHover={{ scaleX: 1.1 }}
                  transition={{ type: "spring", stiffness: 300 }}
                />
                
                {/* Panel border on active with glow */}
                {location.pathname === link.path && (
                  <motion.div 
                    className="absolute inset-0 border-2 -z-10"
                    style={{ 
                      borderColor: 'var(--urasawa-purple)',
                      boxShadow: '0 0 15px rgba(155, 127, 211, 0.3)',
                    }}
                    animate={{
                      boxShadow: [
                        '0 0 15px rgba(155, 127, 211, 0.3)',
                        '0 0 25px rgba(155, 127, 211, 0.5)',
                        '0 0 15px rgba(155, 127, 211, 0.3)',
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
                
                {/* Hover background gradient */}
                <motion.div
                  className="absolute inset-0 -z-20 opacity-0 group-hover:opacity-10"
                  style={{
                    background: 'linear-gradient(135deg, var(--urasawa-lavender), var(--urasawa-mint))',
                  }}
                  whileHover={{ opacity: 0.15 }}
                />
              </Link>
            ))}
            <Link to={account.path} className="header-account"><User className="w-4 h-4" />{account.name}</Link>
          </nav>

          {/* Mobile Menu Button */}
          <motion.button
            className="lg:hidden p-3 border-2 border-[--urasawa-black] text-[--urasawa-black] hover:bg-[--urasawa-black] hover:text-white transition-all relative overflow-hidden group"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            {/* Pulse effect */}
            <motion.div
              className="absolute inset-0 border-2 opacity-0 group-hover:opacity-50"
              style={{ borderColor: 'var(--urasawa-teal)' }}
              animate={{
                scale: [1, 1.3],
                opacity: [0.5, 0],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
              }}
            />
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden pt-6 space-y-1 border-t-2 border-[--urasawa-black] mt-4"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`block py-3 px-4 font-bold text-sm uppercase tracking-wide transition-all border-l-4 ${
                    location.pathname === link.path
                      ? "border-[--urasawa-red] text-[--urasawa-black] bg-[--urasawa-gray-light]"
                      : "border-transparent hover:border-[--urasawa-black] hover:text-[--urasawa-black]"
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to={account.path} onClick={() => setMobileMenuOpen(false)} className="block py-3 px-4 font-bold text-sm uppercase tracking-wide border-l-4 border-[--urasawa-purple] bg-[--urasawa-gray-light]">{account.name}</Link>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}