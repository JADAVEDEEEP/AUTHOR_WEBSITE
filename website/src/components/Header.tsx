import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Header() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  useEffect(() => setMobileMenuOpen(false), [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Books", path: "/books" },
    { name: "Stories", path: "/stories" },
    { name: "Membership", path: "/membership" },
    { name: "Shop", path: "/shop" },
    { name: "Newsletter", path: "/newsletter" },
    { name: "Contact", path: "/contact" },
  ].filter(x=>((import.meta as any).env.DEV && (import.meta as any).env.VITE_ENABLE_DEMO_PAGES === "true") || ["/","/about","/books"].includes(x.path));

  const isActive = (path: string) => path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  return (
    <header className="site-header">
      <div className="container">
        <div className="bar">
          <Link to="/" className="brand" aria-label="Anubhav Raval – home">
            <span className="brand-name">Anubhav Raval</span>
            <span className="brand-sub">Author</span>
          </Link>

          <nav className="nav-desktop" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${isActive(link.path) ? "active" : ""}`}
                aria-current={isActive(link.path) ? "page" : undefined}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/books" className="btn btn-primary nav-cta">Explore the books</Link>
          </nav>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="nav-mobile"
            aria-label="Mobile"
          >
            <div className="container" style={{ paddingTop: 8, paddingBottom: 16 }}>
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={isActive(link.path) ? "active" : ""}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
