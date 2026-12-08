import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

interface BookCardProps {
  id: string;
  title: string;
  tagline: string;
  status?: string;
  description: string;
  coverImage: string;
}

const statusColor: Record<string, string> = {
  Published: "var(--urasawa-teal)",
  "Pre-release": "var(--urasawa-purple)",
  Upcoming: "var(--urasawa-coral)",
  "Work in progress": "var(--urasawa-gray)",
};

export function BookCard({ id, title, tagline, status, description, coverImage }: BookCardProps) {
  return (
    <Link to={`/books/${id}`} className="book-card" aria-label={`${title}${status ? ` (${status})` : ""}: view details`}>
      <div className="book-card__cover">
        <img src={coverImage} alt="" loading="lazy" />
      </div>

      <div className="book-card__body">
        {status && (
          <p className="book-card__status">
            <span className="book-card__dot" style={{ background: statusColor[status] || "var(--urasawa-gray)" }} />
            {status}
          </p>
        )}
        <h4 className="book-card__title">{title}</h4>
        {tagline && <p className="book-card__tagline">{tagline}</p>}
        {description && <p className="book-card__description">{description}</p>}
        <span className="book-card__more">
          View details <ArrowRight className="book-card__arrow" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
