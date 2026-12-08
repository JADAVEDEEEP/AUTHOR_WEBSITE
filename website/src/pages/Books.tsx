import {useCatalog,labels} from "../lib/catalog";
import { useState } from "react";
import { motion } from "motion/react";
import { BookCard } from "../components/BookCard";
import { BookOpen, AlertCircle } from "lucide-react";

export function Books() {
  const [activeFilter, setActiveFilter] = useState("All");

  const {books,loading,error}=useCatalog();
  const filters = ["All", ...Object.values(labels)];
  const filteredBooks = books.filter(book=>activeFilter==='All'||labels[book.status]===activeFilter);
  const countFor = (filter:string) => filter==='All'?books.length:books.filter(b=>labels[b.status]===filter).length;

  return (
    <div>
      <section className="page-head">
        <motion.div className="container" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <span className="eyebrow">The bookshelf</span>
          <h1>Books</h1>
          <p className="lead">Every published, upcoming and in-progress book by Anubhav Raval, all in one place.</p>
        </motion.div>
      </section>

      <section className="container" style={{ paddingBottom: 112 }}>
        {!loading && !error && books.length > 0 && (
          <div className="filters" role="group" aria-label="Filter books by stage">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveFilter(filter)}
                className={`chip ${activeFilter === filter ? "active" : ""}`}
                aria-pressed={activeFilter === filter}
              >
                {filter}<span className="count">{countFor(filter)}</span>
              </button>
            ))}
          </div>
        )}

        {loading && (
          <div className="book-grid" role="status" aria-label="Loading books">
            {[0,1,2,3,4,5].map(i=>(
              <div key={i}>
                <div className="skeleton" style={{ aspectRatio: "3 / 4", borderRadius: 14 }} />
                <div className="skeleton skeleton-line" style={{ width: "70%", height: 20, marginTop: 24 }} />
                <div className="skeleton skeleton-line" style={{ width: "45%" }} />
              </div>
            ))}
          </div>
        )}

        {error && (
          <div className="state error" role="alert"><AlertCircle aria-hidden="true" /><h3>Books are unavailable right now</h3><p>{error}</p></div>
        )}

        {!loading && !error && filteredBooks.length > 0 && (
          <motion.div layout className="book-grid">
            {filteredBooks.map((book, index) => (
              <motion.div
                key={book.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.06, layout: { duration: 0.3 } }}
              >
                <BookCard {...book} />
              </motion.div>
            ))}
          </motion.div>
        )}

        {!loading && !error && filteredBooks.length === 0 && (
          <div className="state">
            <BookOpen aria-hidden="true" />
            <h3>No books here yet</h3>
            <p>{books.length ? "Try selecting a different stage." : "New work will be announced here soon."}</p>
            {activeFilter !== "All" && (
              <button type="button" className="btn btn-outline" style={{ marginTop: 20 }} onClick={() => setActiveFilter("All")}>Show all books</button>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
