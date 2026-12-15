import { useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, BookOpen, LogOut } from 'lucide-react';
import { supabase, useAuth } from '../lib/auth';
import { usePageMeta } from '../lib/seo';
import '../styles/auth.css';

const SITE = window.location.origin;
const MIN_PASSWORD = 8;

function friendly(message: string) {
  const m = message.toLowerCase();
  if (m.includes('invalid login')) return 'Email or password is incorrect.';
  if (m.includes('email not confirmed')) return 'Please confirm your email first. Check your inbox for the link.';
  if (m.includes('already registered') || m.includes('already been registered')) return 'An account with this email already exists. Try signing in.';
  if (m.includes('signups not allowed') || m.includes('signup is disabled')) return 'New registrations are currently closed.';
  if (m.includes('rate limit') || m.includes('too many')) return 'Too many attempts. Please wait a few minutes and try again.';
  if (m.includes('pwned') || m.includes('leaked') || m.includes('weak')) return 'This password is too weak or has appeared in a data breach. Choose another.';
  return message;
}

function Shell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer?: ReactNode }) {
  return (
    <section className="auth-page">
      <aside className="auth-aside" aria-hidden="true">
        <BookOpen className="auth-aside-icon" />
        <p className="auth-aside-kicker">Readers' circle</p>
        <h2 className="auth-aside-title">Anubhav Raval</h2>
        <p className="auth-aside-text">Sign in to keep your reading list, get early news of new books and, soon, buy signed editions directly.</p>
      </aside>
      <div className="auth-card">
        <h1 className="auth-title">{title}</h1>
        <p className="auth-subtitle">{subtitle}</p>
        {children}
        {footer && <div className="auth-footer">{footer}</div>}
      </div>
    </section>
  );
}

function Field({ id, label, type = 'text', value, onChange, autoComplete, minLength }: { id: string; label: string; type?: string; value: string; onChange: (v: string) => void; autoComplete: string; minLength?: number }) {
  const [show, setShow] = useState(false);
  const isPw = type === 'password';
  return (
    <div className="auth-field">
      <label htmlFor={id}>{label}</label>
      <div className="auth-input-wrap">
        <input id={id} name={id} type={isPw && show ? 'text' : type} value={value} required autoComplete={autoComplete} minLength={minLength} maxLength={isPw ? 72 : 254} onChange={(e) => onChange(e.target.value)} />
        {isPw && (
          <button type="button" className="auth-eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}>
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
}

function Status({ error, info }: { error: string; info: string }) {
  if (error) return <p className="auth-msg auth-error" role="alert">{error}</p>;
  if (info) return <p className="auth-msg auth-info" role="status">{info}</p>;
  return null;
}

export function Login() {
  usePageMeta('Sign in', 'Sign in to your reader account.');
  const { session } = useAuth();
  const navigate = useNavigate();
  const rawFrom = (useLocation().state as any)?.from;
  const from = typeof rawFrom === 'string' && rawFrom.startsWith('/') && !rawFrom.startsWith('//') ? rawFrom : '/account';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (session) return <Navigate to={from} replace />;

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    setBusy(false);
    if (error) return setError(friendly(error.message));
    navigate(from, { replace: true });
  }

  return (
    <Shell title="Welcome back" subtitle="Sign in to your reader account." footer={<>New here? <Link to="/register">Create an account</Link></>}>
      <form onSubmit={submit} className="auth-form" noValidate={false}>
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field id="password" label="Password" type="password" value={password} onChange={setPassword} autoComplete="current-password" />
        <Link to="/forgot-password" className="auth-link-right">Forgot password?</Link>
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </Shell>
  );
}

export function Register() {
  usePageMeta('Create account', 'Join the readers’ circle of author Anubhav Raval.');
  const { session } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  if (session) return <Navigate to="/account" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setInfo('');
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (password.length < MIN_PASSWORD) return setError(`Password must be at least ${MIN_PASSWORD} characters.`);
    if (!/[A-Za-z]/.test(password) || !/\d/.test(password)) return setError('Password must contain letters and numbers.');
    if (password !== confirm) return setError('Passwords do not match.');
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: email.trim(), password,
      options: { data: { name: name.trim().slice(0, 80) }, emailRedirectTo: `${SITE}/account` },
    });
    setBusy(false);
    if (error) return setError(friendly(error.message));
    if (!data.session) setInfo('Account created. We have sent a confirmation link to your email: open it to finish signing up.');
  }

  return (
    <Shell title="Create your account" subtitle="Join the readers' circle. It's free." footer={<>Already have an account? <Link to="/login">Sign in</Link></>}>
      <form onSubmit={submit} className="auth-form">
        <Field id="name" label="Your name" value={name} onChange={setName} autoComplete="name" />
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Field id="password" label={`Password (min. ${MIN_PASSWORD} characters, letters and numbers)`} type="password" value={password} onChange={setPassword} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Field id="confirm" label="Confirm password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Status error={error} info={info} />
        <button className="auth-btn" disabled={busy || !!info}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
    </Shell>
  );
}

export function ForgotPassword() {
  usePageMeta('Reset password');
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), { redirectTo: `${SITE}/reset-password` });
    setBusy(false);
    // Same message whether or not the email exists, so accounts can't be discovered.
    if (error && /rate|too many/i.test(error.message)) return setError(friendly(error.message));
    setInfo('If an account exists for this email, a reset link is on its way.');
  }

  return (
    <Shell title="Forgot your password?" subtitle="Enter your email and we'll send you a reset link." footer={<Link to="/login">Back to sign in</Link>}>
      <form onSubmit={submit} className="auth-form">
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Status error={error} info={info} />
        <button className="auth-btn" disabled={busy || !!info}>{busy ? 'Sending…' : 'Send reset link'}</button>
      </form>
    </Shell>
  );
}

export function ResetPassword() {
  usePageMeta('Choose a new password');
  const { session, loading } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  if (loading) return <Shell title="Loading…" subtitle=""><span /></Shell>;
  if (!session) return <Shell title="Link expired" subtitle="This reset link is invalid or has expired." footer={<Link to="/forgot-password">Request a new link</Link>}><span /></Shell>;

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (password.length < MIN_PASSWORD || !/[A-Za-z]/.test(password) || !/\d/.test(password)) return setError(`Use at least ${MIN_PASSWORD} characters with letters and numbers.`);
    if (password !== confirm) return setError('Passwords do not match.');
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(friendly(error.message));
    navigate('/account', { replace: true });
  }

  return (
    <Shell title="Choose a new password" subtitle="Enter a new password for your account.">
      <form onSubmit={submit} className="auth-form">
        <Field id="password" label="New password" type="password" value={password} onChange={setPassword} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Field id="confirm" label="Confirm new password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Saving…' : 'Save new password'}</button>
      </form>
    </Shell>
  );
}

export function Account() {
  usePageMeta('My account');
  const { session, reader, signOut } = useAuth();
  const navigate = useNavigate();
  const email = session?.user.email || '';
  const name = reader?.name || (session?.user.user_metadata as any)?.name || 'Reader';
  return (
    <Shell title={`Hello, ${name}`} subtitle="Your reader account.">
      <dl className="auth-details">
        <div><dt>Name</dt><dd>{name}</dd></div>
        <div><dt>Email</dt><dd>{email}</dd></div>
        <div><dt>Member since</dt><dd>{session ? new Date(session.user.created_at).toLocaleDateString() : ''}</dd></div>
      </dl>
      <p className="auth-note">Orders and purchases will appear here once the shop opens.</p>
      <div className="auth-actions">
        <Link to="/books" className="auth-btn auth-btn-ghost">Browse books</Link>
        <button className="auth-btn" onClick={async () => { await signOut(); navigate('/', { replace: true }); }}><LogOut size={16} /> Sign out</button>
      </div>
    </Shell>
  );
}

/** Wrap pages that need a signed-in reader. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  const location = useLocation();
  if (loading) return <section className="auth-page"><p className="auth-subtitle">Loading…</p></section>;
  if (!session) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <>{children}</>;
}
