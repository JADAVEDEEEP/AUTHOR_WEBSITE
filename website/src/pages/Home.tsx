import {useProfile} from "../lib/profile";
import {useCatalog,safeUrl} from "../lib/catalog";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, ExternalLink, AlertCircle } from "lucide-react";
import { BookCard, StageBadge } from "../components/BookCard";
import { BookCover } from "../components/BookCover";

const fadeUp = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-60px" }, transition: { duration: 0.7, ease: [0.22, 0.61, 0.36, 1] as const } };

export function Home() {
  const {books,loading,error}=useCatalog();
  const {profile}=useProfile();
  const featuredBook=books.find(b=>b.featured)||books[0];
  const latestStories=books.filter(b=>b.id!==featuredBook?.id).slice(0,3);
  const firstBuyLink=featuredBook?(featuredBook.buyLinks||[]).find(r=>safeUrl(r.url)):undefined;
  const photo=profile?safeUrl(profile.photo):"";

  return (
    <div>
      {/* Hero – featured book */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              {featuredBook ? (
                <>
                  <div className="hero-meta">
                    <span className="eyebrow">Featured book</span>
                    <StageBadge status={featuredBook.status} onDark />
                  </div>
                  <h1 className="hero-title">{featuredBook.title}</h1>
                  {featuredBook.tagline && <p className="hero-tagline">{featuredBook.tagline}</p>}
                  {featuredBook.description && <p className="hero-desc">{featuredBook.description}</p>}
                  <div className="hero-actions">
                    {firstBuyLink && (
                      <a href={safeUrl(firstBuyLink.url)} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                        {featuredBook.status==='pre-release'?'Pre-order':'Buy'} on {firstBuyLink.platform} <ExternalLink aria-hidden="true" />
                      </a>
                    )}
                    <Link to={`/books/${featuredBook.id}`} className={`btn ${firstBuyLink?'btn-ghost-light':'btn-light'}`}>
                      Discover the book <ArrowRight className="arrow" aria-hidden="true" />
                    </Link>
                  </div>
                </>
              ) : (
                <>
                  <span className="eyebrow">Author</span>
                  <h1 className="hero-title">Anubhav Raval</h1>
                  <p className="hero-tagline">{profile?.tagline || "Stories, novels and new work."}</p>
                  <p role={error?"alert":"status"}>{loading?"Loading the latest book…":error||"New work will be announced here."}</p>
                  <div className="hero-actions">
                    <Link to="/books" className="btn btn-light">Explore the books <ArrowRight className="arrow" aria-hidden="true" /></Link>
                    <Link to="/about" className="btn btn-ghost-light">Meet the author</Link>
                  </div>
                </>
              )}
            </motion.div>

            <motion.div
              className="hero-cover"
              initial={{ opacity: 0, y: 30, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.15 }}
            >
              {featuredBook ? (
                <Link to={`/books/${featuredBook.id}`} aria-label={`${featuredBook.title} – view details`}>
                  <BookCover title={featuredBook.title} src={featuredBook.coverImage} eager />
                </Link>
              ) : loading ? (
                <div className="cover skeleton" style={{ opacity: .15 }} />
              ) : (
                <BookCover title="New work" note="Coming soon" />
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Latest books */}
      <section className="section">
        <div className="container">
          <motion.div className="section-head" {...fadeUp}>
            <div>
              <span className="eyebrow">The bookshelf</span>
              <h2 style={{ marginTop: 12 }}>Latest books</h2>
            </div>
            <Link to="/books" className="text-link">View all books <ArrowRight aria-hidden="true" /></Link>
          </motion.div>

          {loading ? (
            <div className="book-grid" role="status" aria-label="Loading books">
              {[0,1,2].map(i=>(
                <div key={i}>
                  <div className="skeleton" style={{ aspectRatio: "3 / 4", borderRadius: 14 }} />
                  <div className="skeleton skeleton-line" style={{ width: "70%", height: 20, marginTop: 24 }} />
                  <div className="skeleton skeleton-line" style={{ width: "45%" }} />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="state error" role="alert"><AlertCircle aria-hidden="true" /><h3>Books are unavailable right now</h3><p>{error}</p></div>
          ) : latestStories.length > 0 ? (
            <div className="book-grid">
              {latestStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.12 }}
                >
                  <BookCard {...story} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="state"><BookOpen aria-hidden="true" /><h3>More books are on the way</h3><p>{featuredBook?"The featured book above is the latest release. Check back soon for new work.":"New work will be announced here."}</p></div>
          )}
        </div>
      </section>

      {/* Meet the author */}
      <section className="section author-strip">
        <div className="container">
          <motion.div className="author-strip-grid" {...fadeUp}>
            <div className="portrait portrait-sm">
              <div className="portrait-frame">
                {photo ? <img src={photo} alt="Anubhav Raval" loading="lazy" /> : <div className="portrait-ph" aria-hidden="true">AR</div>}
              </div>
            </div>
            <div>
              <span className="eyebrow">Meet the author</span>
              <h2 style={{ margin: "12px 0 8px" }}>Anubhav Raval</h2>
              {profile?.tagline && <p className="about-tagline" style={{ marginTop: 0 }}>{profile.tagline}</p>}
              {profile?.biography && (
                <p className="lead" style={{ marginTop: 18, maxWidth: 640, display: "-webkit-box", WebkitLineClamp: 4, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                  {profile.biography}
                </p>
              )}
              <div style={{ marginTop: 28 }}>
                <Link to="/about" className="btn btn-primary">Read the full biography <ArrowRight className="arrow" aria-hidden="true" /></Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
