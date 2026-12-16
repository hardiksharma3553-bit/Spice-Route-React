import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Auth({ mode = 'login' }) {
  const isSignup = mode === 'signup';
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email')).trim().toLowerCase();
    const password = String(data.get('password'));
    const users = JSON.parse(window.localStorage.getItem('spice-route-users') || '[]');
    let user;
    if (isSignup) {
      const name = String(data.get('name')).trim();
      if (users.some(account => account.email === email)) { setError('An account already exists for this email. Please log in.'); return; }
      user = { name, email, password };
      window.localStorage.setItem('spice-route-users', JSON.stringify([...users, user]));
    } else {
      user = users.find(account => account.email === email && account.password === password);
      if (!user) { setError('We could not match that email and password. Please check and try again.'); return; }
    }
    const activeUser = { name: user.name, email: user.email };
    window.localStorage.setItem('spice-route-user', JSON.stringify(activeUser));
    window.dispatchEvent(new Event('spice-user-change'));
    setError('');
    setSubmitted(true);
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <div className="auth-story">
          <div className="auth-brand"><span>✦</span> SPICE ROUTE</div>
          <div className="auth-story-copy">
            <span className="auth-eyebrow">A seat at our table</span>
            <h1>Good food.<br />Good company.</h1>
            <p>Make yourself at home. Your next favourite meal is just around the corner.</p>
          </div>
          <div className="auth-story-foot"><span>✳</span> Made with warmth, served with spice.</div>
        </div>
        <div className="auth-form-panel">
          <div className="auth-switch" aria-label="Account options">
            <Link className={!isSignup ? 'selected' : ''} to="/login">Log in</Link>
            <Link className={isSignup ? 'selected' : ''} to="/signup">Sign up</Link>
          </div>
          <div className="auth-heading">
            <span className="auth-eyebrow">{isSignup ? 'YOUR TABLE IS WAITING' : 'WELCOME BACK'}</span>
            <h2>{isSignup ? 'Create your account' : 'Let’s get you seated'}</h2>
            <p>{isSignup ? 'A few details and you’re part of the family.' : 'Sign in to pick up right where you left off.'}</p>
          </div>
          {submitted ? (
            <div className="auth-success" role="status">
              <span className="success-mark" aria-hidden="true">
                <svg viewBox="0 0 52 52"><circle className="success-circle" cx="26" cy="26" r="23" /><path className="success-tick" d="m15 27 7 7 15-16" /></svg>
              </span>
              <h3>{isSignup ? 'Account created!' : 'Login successful!'}</h3>
              <p>{isSignup ? 'Your account details have been received.' : 'Welcome back to Spice Route.'}</p>
            </div>
          ) : (
            <form className="auth-form" onSubmit={handleSubmit}>
              {isSignup && <label>Full name<input name="name" type="text" placeholder="Your name" autoComplete="name" required /></label>}
              <label>Email address<input name="email" type="email" placeholder="you@example.com" autoComplete="email" required /></label>
              <label>Password<input name="password" type="password" placeholder="At least 8 characters" autoComplete={isSignup ? 'new-password' : 'current-password'} minLength="8" required /></label>
              {!isSignup && <div className="auth-form-note"><label className="auth-checkbox"><input type="checkbox" /> Remember me</label><button type="button" className="auth-text-button">Forgot password?</button></div>}
              {error && <p className="auth-error" role="alert">{error}</p>}
              <button className="auth-submit" type="submit">{isSignup ? 'Create account' : 'Log in'} <span>→</span></button>
            </form>
          )}
          <p className="auth-legal">By continuing, you agree to our <a href="#terms">Terms</a> and <a href="#privacy">Privacy Policy</a>.</p>
          <Link className="auth-back" to="/">← Back to Spice Route</Link>
        </div>
      </div>
    </section>
  );
}
