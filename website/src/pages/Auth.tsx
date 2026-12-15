import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, BookOpen, LogOut } from 'lucide-react';
import { supabase, useAuth } from '../lib/auth';
import { usePageMeta } from '../lib/seo';
import '../styles/auth.css';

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
        <input id={id} name={id} type={isPw && show ? 'text' : type} value={value} required autoComplete={autoComplete} autoCapitalize={type === 'text' && !isPw ? undefined : 'none'} autoCorrect="off" spellCheck={false} minLength={minLength} maxLength={isPw ? 72 : 254} onChange={(e) => onChange(e.target.value)} />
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

const CODE_LEN = 6;
const TYPO_DOMAINS: Record<string, string> = {
  'gmaiil.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gnail.com': 'gmail.com',
  'yahooo.com': 'yahoo.com', 'yaho.com': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmal.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'outllok.com': 'outlook.com', 'iclod.com': 'icloud.com',
};
function typoSuggestion(email: string) {
  const [user, domain] = email.trim().toLowerCase().split('@');
  return user && domain && TYPO_DOMAINS[domain] ? `${user}@${TYPO_DOMAINS[domain]}` : '';
}

/** Checks the password against known data breaches (Have I Been Pwned). Only the first 5 characters of its SHA-1 hash leave the browser. */
async function isBreached(password: string) {
  try {
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(password));
    const hex = Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const res = await fetch(`https://api.pwnedpasswords.com/range/${hex.slice(0, 5)}`, { headers: { 'Add-Padding': 'true' } });
    if (!res.ok) return false;
    const suffix = hex.slice(5);
    return (await res.text()).split('\n').some((l) => { const [h, n] = l.trim().split(':'); return h === suffix && Number(n) > 0; });
  } catch { return false; } // never block sign-up if the check service is down
}

function passwordProblem(pw: string, confirm: string) {
  if (pw.length < MIN_PASSWORD) return `Password must be at least ${MIN_PASSWORD} characters.`;
  if (!/[A-Za-z]/.test(pw) || !/\d/.test(pw)) return 'Password must contain letters and numbers.';
  if (pw !== confirm) return 'Passwords do not match.';
  return '';
}

/** 6-digit code entry with resend (60 s cooldown). */
function CodeStep({ email, onVerify, onResend, label }: { email: string; onVerify: (code: string) => Promise<string | void>; onResend: () => Promise<string | void>; label: string }) {
  const [code, setCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [wait, setWait] = useState(60);
  useEffect(() => { if (wait <= 0) return; const t = setTimeout(() => setWait(wait - 1), 1000); return () => clearTimeout(t); }, [wait]);

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setInfo('');
    if (code.length !== CODE_LEN) return setError(`Enter the ${CODE_LEN}-digit code.`);
    setBusy(true);
    const err = await onVerify(code);
    setBusy(false);
    if (err) { setError(err); setCode(''); }
  }
  async function resend() {
    setError(''); setInfo('');
    const err = await onResend();
    if (err) return setError(err);
    setInfo('A new code has been sent.'); setWait(60);
  }
  return (
    <form onSubmit={submit} className="auth-form">
      <p className="auth-msg auth-info">We sent a {CODE_LEN}-digit code to <strong>{email}</strong>. It expires in 10 minutes. Check your spam folder if you don't see it.</p>
      <div className="auth-field">
        <label htmlFor="otp">{label}</label>
        <input id="otp" className="auth-otp" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]*" maxLength={CODE_LEN} autoFocus
          value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, CODE_LEN))} aria-describedby="otp-help" />
        <p id="otp-help" className="auth-hint">Digits only.</p>
      </div>
      <Status error={error} info={info} />
      <button className="auth-btn" disabled={busy || code.length !== CODE_LEN}>{busy ? 'Verifying…' : 'Verify code'}</button>
      <button type="button" className="auth-text-btn" disabled={wait > 0} onClick={resend}>{wait > 0 ? `Resend code in ${wait}s` : 'Resend code'}</button>
    </form>
  );
}

function safeFrom(raw: unknown) {
  return typeof raw === 'string' && raw.startsWith('/') && !raw.startsWith('//') ? raw : '/account';
}

export function Login() {
  usePageMeta('Sign in', 'Sign in to your reader account.');
  const { session } = useAuth();
  const navigate = useNavigate();
  const from = safeFrom((useLocation().state as any)?.from);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [mode, setMode] = useState<'code' | 'password'>('code');
  const [codeSent, setCodeSent] = useState(false);
  if (session && !verifying && !codeSent) return <Navigate to={from} replace />;

  // Passwordless sign-in: only existing accounts get a code (no account is created here).
  async function sendLoginCode(e?: FormEvent) {
    e?.preventDefault(); setError('');
    if (typoSuggestion(email)) return setError(`Please check your email address. Did you mean ${typoSuggestion(email)}?`);
    setBusy(true);
    const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } });
    setBusy(false);
    // Don't reveal whether the account exists; only surface rate limits.
    if (error && /rate|too many|security purposes/i.test(error.message)) return setError(friendly(error.message));
    setCodeSent(true);
  }

  async function submit(e: FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error && /email not confirmed/i.test(error.message)) {
      // Account exists but was never verified: send a fresh code and verify here.
      const r = await supabase.auth.resend({ type: 'signup', email: email.trim() });
      setBusy(false);
      if (r.error) return setError(friendly(r.error.message));
      return setVerifying(true);
    }
    setBusy(false);
    if (error) return setError(friendly(error.message));
    navigate(from, { replace: true });
  }

  if (verifying) return (
    <Shell title="Verify your email" subtitle="One last step before you can sign in.">
      <CodeStep email={email.trim()} label="Verification code"
        onVerify={async (token) => { const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token, type: 'signup' }); if (error) return friendly(error.message); navigate(from, { replace: true }); }}
        onResend={async () => { const { error } = await supabase.auth.resend({ type: 'signup', email: email.trim() }); if (error) return friendly(error.message); }} />
    </Shell>
  );

  if (codeSent) return (
    <Shell title="Enter your sign-in code" subtitle="If an account exists for this email, we've sent it a code." footer={<button className="auth-text-btn" onClick={() => setCodeSent(false)}>Use a different email</button>}>
      <CodeStep email={email.trim()} label="Sign-in code"
        onVerify={async (token) => { const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token, type: 'email' }); if (error) return friendly(error.message); navigate(from, { replace: true }); }}
        onResend={async () => { const { error } = await supabase.auth.signInWithOtp({ email: email.trim(), options: { shouldCreateUser: false } }); if (error && /rate|too many|security purposes/i.test(error.message)) return friendly(error.message); }} />
    </Shell>
  );

  const tabs = (
    <div className="auth-tabs" role="tablist" aria-label="Sign-in method">
      <button type="button" role="tab" aria-selected={mode === 'code'} className={mode === 'code' ? 'active' : ''} onClick={() => { setMode('code'); setError(''); }}>Email code</button>
      <button type="button" role="tab" aria-selected={mode === 'password'} className={mode === 'password' ? 'active' : ''} onClick={() => { setMode('password'); setError(''); }}>Password</button>
    </div>
  );

  if (mode === 'code') return (
    <Shell title="Welcome back" subtitle="Sign in to your reader account." footer={<>New here? <Link to="/register">Create an account</Link></>}>
      {tabs}
      <form onSubmit={sendLoginCode} className="auth-form">
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <p className="auth-hint">We'll email you a 6-digit code. No password needed.</p>
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Sending code…' : 'Send sign-in code'}</button>
      </form>
    </Shell>
  );

  return (
    <Shell title="Welcome back" subtitle="Sign in to your reader account." footer={<>New here? <Link to="/register">Create an account</Link></>}>
      {tabs}
      <form onSubmit={submit} className="auth-form">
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
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState<'form' | 'code'>('form');
  const suggestion = typoSuggestion(email);
  if (session && step === 'form') return <Navigate to="/account" replace />;

  async function submit(e: FormEvent) {
    e.preventDefault(); setError('');
    if (name.trim().length < 2) return setError('Please enter your name.');
    if (suggestion) return setError(`Please check your email address. Did you mean ${suggestion}?`);
    const p = passwordProblem(password, confirm); if (p) return setError(p);
    setBusy(true);
    if (await isBreached(password)) { setBusy(false); return setError('This password has appeared in a data breach. Please choose a different one.'); }
    const { data, error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { name: name.trim().slice(0, 80) } } });
    setBusy(false);
    if (error) return setError(friendly(error.message));
    // Supabase hides whether an email is already registered: such sign-ups return a user with no identities.
    if (data.user && data.user.identities?.length === 0) return setError('An account with this email already exists. Try signing in.');
    if (data.session) return navigate('/account', { replace: true });
    setStep('code');
  }

  if (step === 'code') return (
    <Shell title="Check your email" subtitle="Enter the code to finish creating your account." footer={<button className="auth-text-btn" onClick={() => setStep('form')}>Wrong email? Go back</button>}>
      <CodeStep email={email.trim()} label="Verification code"
        onVerify={async (token) => { const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token, type: 'signup' }); if (error) return friendly(error.message); navigate('/account', { replace: true }); }}
        onResend={async () => { const { error } = await supabase.auth.resend({ type: 'signup', email: email.trim() }); if (error) return friendly(error.message); }} />
    </Shell>
  );

  return (
    <Shell title="Create your account" subtitle="Join the readers' circle. It's free." footer={<>Already have an account? <Link to="/login">Sign in</Link></>}>
      <form onSubmit={submit} className="auth-form">
        <Field id="name" label="Your name" value={name} onChange={setName} autoComplete="name" />
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        {suggestion && <button type="button" className="auth-suggest" onClick={() => setEmail(suggestion)}>Did you mean <strong>{suggestion}</strong>? Tap to fix</button>}
        <Field id="password" label={`Password (min. ${MIN_PASSWORD} characters, letters and numbers)`} type="password" value={password} onChange={setPassword} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Field id="confirm" label="Confirm password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Creating account…' : 'Create account'}</button>
      </form>
    </Shell>
  );
}

export function ForgotPassword() {
  usePageMeta('Reset password');
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [step, setStep] = useState<'email' | 'code' | 'password'>('email');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function sendCode(e: FormEvent) {
    e.preventDefault(); setError(''); setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim());
    setBusy(false);
    // Same next step whether or not the account exists, so accounts can't be discovered.
    if (error && /rate|too many/i.test(error.message)) return setError(friendly(error.message));
    setStep('code');
  }

  async function savePassword(e: FormEvent) {
    e.preventDefault(); setError('');
    const p = passwordProblem(password, confirm); if (p) return setError(p);
    setBusy(true);
    if (await isBreached(password)) { setBusy(false); return setError('This password has appeared in a data breach. Please choose a different one.'); }
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(friendly(error.message));
    navigate('/account', { replace: true });
  }

  if (step === 'code') return (
    <Shell title="Enter your code" subtitle="If an account exists for this email, we've sent it a code." footer={<Link to="/login">Back to sign in</Link>}>
      <CodeStep email={email.trim()} label="Reset code"
        onVerify={async (token) => { const { error } = await supabase.auth.verifyOtp({ email: email.trim(), token, type: 'recovery' }); if (error) return friendly(error.message); setStep('password'); }}
        onResend={async () => { const { error } = await supabase.auth.resetPasswordForEmail(email.trim()); if (error && /rate|too many/i.test(error.message)) return friendly(error.message); }} />
    </Shell>
  );

  if (step === 'password') return (
    <Shell title="Choose a new password" subtitle="Your code is verified. Set a new password.">
      <form onSubmit={savePassword} className="auth-form">
        <Field id="password" label={`New password (min. ${MIN_PASSWORD} characters)`} type="password" value={password} onChange={setPassword} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Field id="confirm" label="Confirm new password" type="password" value={confirm} onChange={setConfirm} autoComplete="new-password" minLength={MIN_PASSWORD} />
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Saving…' : 'Save new password'}</button>
      </form>
    </Shell>
  );

  return (
    <Shell title="Forgot your password?" subtitle="Enter your email and we'll send you a 6-digit code." footer={<Link to="/login">Back to sign in</Link>}>
      <form onSubmit={sendCode} className="auth-form">
        <Field id="email" label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" />
        <Status error={error} info="" />
        <button className="auth-btn" disabled={busy}>{busy ? 'Sending…' : 'Send code'}</button>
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
