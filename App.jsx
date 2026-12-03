
import { useEffect, useState } from 'react';

export default function App() {
  const [page, setPage] = useState('home');
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [backendStatus, setBackendStatus] = useState('Checking...');

  useEffect(() => {
    fetch('http://localhost:8080/api/health')
      .then(res => {
        if (!res.ok) throw new Error('API error');
        return res.json();
      })
      .then(data => setBackendStatus(data.message))
      .catch(() => setBackendStatus('Backend disconnected'));
  }, []);

  function handleLogin(e) {
    e.preventDefault();
    setMessage('Login form submitted. Backend authentication will be connected next.');
  }

  function handleSignup(e) {
    e.preventDefault();

    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (password !== confirmPassword) {
      setMessage('Password and Confirm Password do not match.');
      return;
    }

    setMessage('Registration form submitted. Backend registration will be connected next.');
  }

  function openPage(name) {
    setMessage('');
    setShowPassword(false);
    setPage(name);
  }

  return (
    <div className="app">

      {/* Navbar */}
      <nav className="navbar">
        <div className="logo" onClick={() => openPage('home')}>
          Rate<span>Nova.</span>
        </div>

        <div className="nav-links">
          <a href="#" onClick={() => openPage('home')}>Home</a>
          <a href="#" onClick={() => openPage('home')}>Explore Stores</a>
          <a href="#" onClick={() => openPage('home')}>About Us</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn" onClick={() => openPage('login')}>
            Login
          </button>
          <button className="signup-btn" onClick={() => openPage('signup')}>
            Sign Up
          </button>
        </div>
      </nav>

      {/* Home Page */}
      {page === 'home' && (
        <>
          <section className="hero" id="home">
            <div className="hero-content">
              <span className="tagline">YOUR TRUSTED STORE GUIDE</span>

              <h1>
                Discover Stores.
                <br />
                Share Your <span>Experience.</span>
              </h1>

              <p>
                Find the right stores, explore customer ratings
                and share your experience with the community.
              </p>

              <div className="search-box">
                <input placeholder="Search store name or address..." />
                <button onClick={() => openPage('login')}>Explore Stores</button>
              </div>

              <div className="hero-info">
                <span>★ Honest Reviews</span>
                <span>✓ Trusted Ratings</span>
                <span>Easy Discovery</span>
              </div>

              <button className="hero-start" onClick={() => openPage('signup')}>
                Get Started →
              </button>
            </div>

            <div className="hero-image">
              <div className="rating-card">
                <div className="rating-icon">★</div>
                <h2>4.8 / 5</h2>
                <p>Customer Satisfaction</p>
                <div className="stars">★★★★★</div>
              </div>

              <div className="store-illustration">
                <div className="store-roof"></div>
                <div className="store-name">YOUR STORE</div>
                <div className="store-window">
                  <div></div><div></div>
                </div>
                <div className="store-door"></div>
              </div>
            </div>
          </section>

          <section className="features" id="about">
            <div className="section-heading">
              <span>WHY RATENOVA?</span>
              <h2>Make Better Store Choices</h2>
              <p>Everything you need to discover trusted stores.</p>
            </div>

            <div className="feature-grid">
              <div className="feature-card">
                <div className="feature-icon purple">⌕</div>
                <h3>Explore Stores</h3>
                <p>Search and discover stores based on your needs.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon orange">★</div>
                <h3>Rate & Review</h3>
                <p>Share your experience and rate stores from 1 to 5.</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon green">✓</div>
                <h3>Trusted Experience</h3>
                <p>Make informed decisions using customer ratings.</p>
              </div>
            </div>
          </section>

          <section className="how-section">
            <div className="section-heading">
              <span>SIMPLE PROCESS</span>
              <h2>How RateNova Works</h2>
            </div>

            <div className="steps">
              <div className="step">
                <div>01</div>
                <h3>Create Account</h3>
                <p>Register and become part of RateNova.</p>
              </div>
              <div className="step">
                <div>02</div>
                <h3>Find a Store</h3>
                <p>Search for stores you want to explore.</p>
              </div>
              <div className="step">
                <div>03</div>
                <h3>Give Your Rating</h3>
                <p>Rate your experience and help others.</p>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Login Page */}
      {page === 'login' && (
        <section className="auth-section">
          <div className="auth-card">
            <div className="auth-logo">Rate<span>Nova.</span></div>
            <h2>Welcome Back!</h2>
            <p className="auth-subtitle">Login to continue to your account</p>

            <form onSubmit={handleLogin}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter your email"
                required
              />

              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="Enter your password"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <button type="submit" className="auth-submit">
                Login
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}

            <p className="auth-switch">
              Don't have an account?
              <button onClick={() => openPage('signup')}>Sign Up</button>
            </p>

            <button className="back-home" onClick={() => openPage('home')}>
              ← Back to Home
            </button>
          </div>
        </section>
      )}

      {/* Sign Up Page */}
      {page === 'signup' && (
        <section className="auth-section">
          <div className="auth-card signup-card">
            <div className="auth-logo">Rate<span>Nova.</span></div>
            <h2>Create Your Account</h2>
            <p className="auth-subtitle">Join RateNova and share your experience</p>

            <form onSubmit={handleSignup}>
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                minLength="20"
                maxLength="60"
                required
              />

              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                required
              />

              <label>Address</label>
              <textarea
                name="address"
                placeholder="Enter your address"
                maxLength="400"
                required
              />

              <label>Password</label>
              <div className="password-field">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  placeholder="8-16 characters, uppercase and special character"
                  minLength="8"
                  maxLength="16"
                  pattern="(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}"
                  title="Password must contain 8-16 characters, one uppercase letter and one special character"
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>

              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                required
              />

              <button type="submit" className="auth-submit">
                Create Account
              </button>
            </form>

            {message && <p className="form-message">{message}</p>}

            <p className="auth-switch">
              Already have an account?
              <button onClick={() => openPage('login')}>Login</button>
            </p>

            <button className="back-home" onClick={() => openPage('home')}>
              ← Back to Home
            </button>
          </div>
        </section>
      )}

      <footer>
        <div className="footer-logo">Rate<span>Nova.</span></div>
        <p>Discover. Rate. Trust.</p>
        <p>© 2026 RateNova. All rights reserved.</p>
        <div className="api-status">Backend Status: {backendStatus}</div>
      </footer>

    </div>
  );
}
