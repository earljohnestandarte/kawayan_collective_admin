import React, { useState } from 'react';
import api from '../services/apiService';

export const LoginPage = ({ setActivePage }) => {
  const [email, setEmail] = useState('admin@kawayan.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await api.login(email, password);
      // verify
      await api.get('/auth/me');
      setActivePage('home');
      window.location.hash = '';
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Admin Login</h2>
      {error && <div className="mb-4 text-red-600">{error}</div>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm text-slate-600 mb-1">Email</label>
          <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full p-3 border rounded" />
        </div>
        <div>
          <label className="block text-sm text-slate-600 mb-1">Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full p-3 border rounded" />
        </div>
        <div className="flex items-center justify-between">
          <button disabled={loading} className="px-4 py-2 bg-emerald-600 text-white rounded">
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginPage;
