import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useProfile } from '../lib/profile';
import { safeUrl } from '../lib/catalog';

export function Footer() {
  const { profile } = useProfile();
  const photo = profile ? safeUrl(profile.photo) : '';
  const goodreads = profile ? safeUrl(profile.goodreadsUrl) : '';

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="top">
          <div className="f-author">
            <div className="f-photo" aria-hidden={!photo}>
              {photo ? <img src={photo} alt="Anubhav Raval" loading="lazy" /> : 'AR'}
            </div>
            <div>
              <h3>Anubhav Raval</h3>
              <p className="f-tag">{profile?.tagline || 'Official author website'}</p>
              {profile?.biography && <p className="f-bio">{profile.biography}</p>}
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/books">Books</Link></li>
              <li><Link to="/about">About the author</Link></li>
            </ul>
          </div>

          <div>
            <h4>Connect</h4>
            <ul>
              {goodreads && <li><a href={goodreads} rel="noopener noreferrer" target="_blank">Goodreads <ArrowUpRight aria-hidden="true" /></a></li>}
              {profile?.email && <li><a href={`mailto:${profile.email}`}>Contact</a></li>}
              {!goodreads && !profile?.email && <li><Link to="/about">About the author</Link></li>}
            </ul>
          </div>
        </div>

        <div className="bottom">
          <span>© {new Date().getFullYear()} Anubhav Raval. All rights reserved.</span>
          <span>Official author website</span>
        </div>
      </div>
    </footer>
  );
}
