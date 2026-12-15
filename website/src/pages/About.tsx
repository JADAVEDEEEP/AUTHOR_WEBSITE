import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, BookOpen } from 'lucide-react';
import { useProfile } from '../lib/profile';
import { safeUrl, useCatalog } from '../lib/catalog';
import {usePageMeta} from "../lib/seo";
import { useStories } from '../lib/stories';

export function About() {
  const { profile, error } = useProfile();
  const { books, loading: booksLoading } = useCatalog();
  const { stories, loading: storiesLoading } = useStories();

  const name = profile?.name?.trim() || 'Anubhav Raval';
  usePageMeta('About', profile?.tagline || profile?.biography, safeUrl(profile?.photo || '') || undefined);
  const photo = profile ? safeUrl(profile.photo) : '';
  const goodreads = profile ? safeUrl(profile.goodreadsUrl) : '';
  const paragraphs = (profile?.biography || '')
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const published = books.filter((b) => b.status === 'published').length;

  useEffect(() => {
    document.title = `About | ${name}`;
    return () => { document.title = 'Anubhav Raval | Author'; };
  }, [name]);

  const stats = [
    { value: booksLoading ? '—' : books.length, label: 'Books' },
    { value: booksLoading ? '—' : published, label: 'Published' },
    { value: storiesLoading ? '—' : stories.length, label: 'Short stories' },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="about-eyebrow">
        <span className="accent-line" />
        <span>The author</span>
      </div>
      <h1 className="about-name">{name}</h1>

      <div className="about-grid">
        {/* Portrait */}
        <div className="about-photo-wrap">
          {photo ? (
            <img src={photo} alt={name} className="about-photo" />
          ) : (
            <div className="about-photo about-photo--empty" aria-hidden="true" />
          )}
        </div>

        {/* Story */}
        <div className="about-content">
          {profile?.tagline && <p className="about-lead">{profile.tagline}</p>}
          {error && <p role="alert">{error}</p>}

          {paragraphs.length > 0 ? (
            <div className="about-bio">
              {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
          ) : (
            !error && <p className="about-bio">{!profile ? 'Loading author profile…' : 'The official author biography will appear here.'}</p>
          )}

          <dl className="about-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>

          {(goodreads || profile?.email) && (
            <>
              <p className="about-label">Find the author</p>
              <div className="about-connect">
                {goodreads && (
                  <a className="connect-card" href={goodreads} target="_blank" rel="noopener noreferrer">
                    {photo ? (
                      <img src={photo} alt="" className="connect-card__avatar" />
                    ) : (
                      <span className="connect-card__icon"><BookOpen className="w-5 h-5" /></span>
                    )}
                    <span className="connect-card__text">
                      <span className="connect-card__kicker">Goodreads</span>
                      <span className="connect-card__title">Author profile</span>
                    </span>
                    <ArrowUpRight className="connect-card__arrow" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
                {profile?.email && (
                  <a className="connect-card" href={`mailto:${profile.email}`}>
                    <span className="connect-card__icon"><Mail className="w-5 h-5" /></span>
                    <span className="connect-card__text">
                      <span className="connect-card__kicker">Email</span>
                      <span className="connect-card__title">Contact the author</span>
                    </span>
                    <ArrowRight className="connect-card__arrow" aria-hidden="true" />
                  </a>
                )}
              </div>
            </>
          )}

          <div className="about-actions">
            <Link to="/books" className="solid-button">
              Explore the books <ArrowRight className="w-5 h-5" />
            </Link>
            <Link to="/stories" className="outline-button">
              Read short stories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
