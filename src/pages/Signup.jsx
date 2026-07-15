import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Signup() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const { error } = await signUp(form.email, form.password, form.name);
    setLoading(false);
    if (error) setError(error.message);
    else navigate('/');
  };

  return (
    <div className="container py-5">
      <div className="bg-white rounded-3 border p-5 mx-auto" style={{ maxWidth: 440 }}>
        <h2 className="display-font mb-1">Create your account</h2>
        <p className="text-muted mb-4">Shop dozens of vendors, one login.</p>
        {error && <div className="alert alert-danger small">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Full name</label>
            <input required className="form-control" value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" required className="form-control" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div className="mb-4">
            <label className="form-label">Password</label>
            <input type="password" required minLength={6} className="form-control" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>
          <button className="btn btn-teal w-100" disabled={loading}>{loading ? 'Creating account…' : 'Sign up'}</button>
        </form>
        <p className="text-center small mt-4 mb-0">Already have an account? <Link to="/login">Log in</Link></p>
      </div>
    </div>
  );
}
