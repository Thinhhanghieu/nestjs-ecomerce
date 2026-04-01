import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { useAuth } from '../contexts/AuthContext';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/dashboard";

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast.error('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      await login({ email, password });
      toast.success('Welcome to Digital Curator.');
      navigate(from, { replace: true });
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to login. Please check your credentials.';
      toast.error(Array.isArray(msg) ? msg[0] : msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      minHeight: '100vh',
      background: 'var(--color-surface)'
    }}>
      {/* Left Pane: Brand Atmosphere */}
      <div style={{
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-container) 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '6rem',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Subtle geometric pattern overlay would go here */}
        <div style={{ position: 'relative', zIndex: 2 }}>
          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontSize: '4rem',
            fontWeight: 700,
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}>
            Digital <br /> Curator
          </h1>
          <p style={{
            fontSize: '1.25rem',
            opacity: 0.9,
            fontWeight: 500,
            fontFamily: 'var(--font-body)'
          }}>
            The Art of Commerce Management.
          </p>
        </div>

        {/* Decorative element */}
        <div style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '60%',
          height: '60%',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-full)',
          filter: 'blur(80px)'
        }} />
      </div>

      {/* Right Pane: Auth Form */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '4rem',
        background: 'var(--color-surface-container-lowest)'
      }}>
        <div style={{ width: '100%', maxWidth: '400px' }}>
          <div style={{ marginBottom: '3rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2rem',
              fontWeight: 700,
              color: 'var(--color-on-surface)',
              marginBottom: '0.5rem'
            }}>
              Curator Access
            </h2>
            <p style={{
              color: 'var(--color-on-surface-variant)',
              fontSize: '0.875rem'
            }}>
              Please enter your credentials to manage the boutique.
            </p>
          </div>

          <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <Input
              label="Email Address"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <div style={{ position: 'relative' }}>
              <Input
                label="Password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                style={{
                  position: 'absolute',
                  right: '1rem',
                  top: '1.25rem',
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-primary)',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                Forgot Password?
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '0.5rem 0' }}>
              <input
                type="checkbox"
                id="remember"
                style={{
                  width: '18px',
                  height: '18px',
                  borderRadius: 'var(--radius-sm)',
                  cursor: 'pointer'
                }}
              />
              <label htmlFor="remember" style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', cursor: 'pointer' }}>
                Stay signed in for 7 days
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              style={{ padding: '1rem', fontSize: '1rem', marginTop: '1rem' }}
            >
              Sign In to Dashboard
            </Button>
          </form>

          <div style={{
            marginTop: '4rem',
            textAlign: 'center',
            color: 'var(--color-on-surface-variant)',
            fontSize: '0.75rem'
          }}>
            v1.0.0 · Powered by NestJS & React
          </div>
        </div>
      </div>
    </div>
  );
};
