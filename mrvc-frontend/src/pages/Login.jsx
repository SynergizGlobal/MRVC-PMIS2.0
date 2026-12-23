import React, { useEffect, useRef, useState } from 'react';
import { authenticate } from '../data/users.js';
import { useNavigate } from 'react-router';

function TrainLottieLoader() {
  const containerRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    let anim = null;

    Promise.all([
      import('lottie-web/build/player/lottie_light'),
      import('../assets/train-loader.json'),
    ]).then(([lottieMod, dataMod]) => {
      if (cancelled || !containerRef.current) return;
      const lottie = lottieMod.default || lottieMod;
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: dataMod.default || dataMod,
      });
    });

    return () => {
      cancelled = true;
      anim?.destroy();
    };
  }, []);

  return (
    <div className="train-loader-overlay">
      <div className="train-loader-box">
        <div ref={containerRef} className="train-lottie-player" />
        <div className="train-loader-caption">Signing in...</div>
      </div>
    </div>
  );
}

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!username.trim()) {
      setError('Please enter your username.');
      return;
    }
    if (!password) {
      setError('Please enter your password.');
      return;
    }
    setLoading(true);
    const start = Date.now();
    const user = authenticate(username, password);
    setTimeout(() => {
      setLoading(false);
      if (user) {
        onLogin(user, remember);
        navigate('/dashboard');
      } else {
        setError('Invalid username or password.');
      }
    }, Math.max(0, 1200 - (Date.now() - start)));
  };

  return (
    <div className="login-page-clip">
      <div className="login-clip-train">
        <img src="/images/login-train-1.jpg" alt="Indian Railways Train Red" className="login-train-slide img-1" />
        <img src="/images/login-train-2.jpg" alt="Indian Railways Train Yellow" className="login-train-slide img-2" />
        <img src="/images/login-train-3.jpg" alt="Indian Railways Train Green" className="login-train-slide img-3" />
        <div className="login-clip-overlay" />
      </div>

      <div className="login-clip-white-pane">
        <div className="login-clip-content">
          <div className="login-header-group">
            <div className="login-logo">
              <img src="/images/mrvclogo-transparent.png" alt="MRVC Logo" />
            </div>
            <h1 className="login-system-title">PMIS</h1>
            <p className="login-system-subtitle">Mumbai Railway Vikas Corporation Ltd.</p>
          </div>
          <h2>Sign in</h2>
          {error && <div className="login-error">{error}</div>}
          <form id="loginForm" onSubmit={handleSubmit} noValidate>
            <label>Username:</label>
            <div className="form-fields">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter Username"
                autoComplete="username"
              />
            </div>
            <label>Password:</label>
            <div className="form-fields">
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </div>
            <div className="form-fields-checkbox">
              <input
                type="checkbox"
                id="remember_me"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              <label htmlFor="remember_me">Remember Me</label>
            </div>
            <input type="submit" value={loading ? 'Signing in...' : 'Sign in'} disabled={loading} />
          </form>
          <a href="#" className="forgot-password" onClick={(e) => e.preventDefault()}>Forgot Password?</a>
        </div>
      </div>

      {loading && <TrainLottieLoader />}
    </div>
  );
}
