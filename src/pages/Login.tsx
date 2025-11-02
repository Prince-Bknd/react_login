import { FormEvent, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { loginThunk } from '@/slices/authSlice';
import type { AppDispatch, RootState } from '@/store/store';

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch<AppDispatch>();
  const { status, error } = useSelector((s: RootState) => s.auth);
  const navigate = useNavigate();

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const res = await dispatch(loginThunk({ email, password }));
    if (loginThunk.fulfilled.match(res)) {
      navigate('/', { replace: true });
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={onSubmit} style={{ width: 360, padding: 24, border: '1px solid #e5e7eb', borderRadius: 8 }}>
        <h1 style={{ marginBottom: 16 }}>Dummy Login</h1>
        {error && (
          <div style={{ color: '#b91c1c', marginBottom: 12 }}>
            {error}
          </div>
        )}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: 10, borderRadius: 6, border: '1px solid #d1d5db' }} />
        </div>
        <button type="submit" disabled={status === 'loading'} style={{ width: '100%', padding: 12, borderRadius: 6, background: '#111827', color: '#fff', border: 'none', marginBottom: 12 }}>
          {status === 'loading' ? 'Signing in...' : 'Sign in'}
        </button>
        <div style={{ textAlign: 'center', fontSize: '14px' }}>
          Don't have an account? <Link to="/register" style={{ color: '#111827', textDecoration: 'underline' }}>Sign up</Link>
        </div>
      </form>
    </div>
  );
}


