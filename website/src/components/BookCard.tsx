import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { labels } from "../lib/catalog";
import { BookCover } from "./BookCover";

export function StageBadge({ status, onDark }: { status: string; onDark?: boolean }) {
  if (!labels[status]) return null;
  return <span className={`badge badge-${status} ${onDark ? "badge-on-dark" : ""}`}>{labels[status]}</span>;
}

interface BookCardProps {
  id: string;
  title: string;
  tagline?: string;
  status: string;
  /** Raw cover URL from the catalogue; a designed placeholder is shown when empty. */
  coverImage?: string;
}

export function BookCard({ id, title, tagline, status, coverImage }: BookCardProps) {
  return (
    <Link to={`/books/${id}`} className="book-card" aria-label={`${title} – view details`}>
      <div className="cover-wrap">
        <StageBadge status={status} />
        <BookCover title={title} src={coverImage} alt={`Cover of ${title}`} />
      </div>
      <div className="body">
        <h3>{title}</h3>
        {tagline && <p className="tagline">{tagline}</p>}
        <span className="more">
          View book <ArrowRight aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
