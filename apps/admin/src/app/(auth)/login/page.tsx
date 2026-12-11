'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    // TODO: Remplacer par appel Supabase Auth
    // const { error } = await supabase.auth.signInWithPassword({ email, password });
    await new Promise((r) => setTimeout(r, 800));

    if (email === 'admin@savgo.ci' && password === 'admin123') {
      router.push('/dashboard');
    } else {
      setError('Email ou mot de passe incorrect.');
    }
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-sav-bg flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sav-gold/10 border border-sav-gold/30 rounded-2xl mb-4">
            <span className="text-3xl">🦁</span>
          </div>
          <h1 className="text-2xl font-bold text-sav-gold tracking-wide">SAV GO</h1>
          <p className="text-sav-text-secondary text-sm mt-1">Administration · Duékoué</p>
        </div>

        {/* Formulaire */}
        <div className="card-sav p-6">
          <h2 className="text-lg font-semibold text-sav-text mb-6">Connexion</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm text-sav-text-secondary mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@savgo.ci"
                required
                className="input-sav w-full"
              />
            </div>

            <div>
              <label className="block text-sm text-sav-text-secondary mb-1.5">Mot de passe</label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-sav w-full pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-sav-text-muted hover:text-sav-text"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-md px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full flex items-center justify-center gap-2 mt-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              {loading ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>

          <p className="text-center text-sav-text-muted text-xs mt-6">
            Accès réservé aux administrateurs SAV GO
          </p>
        </div>

        <p className="text-center text-sav-text-muted text-xs mt-6">
          SAV Livraison Duékoué · Version 1.0
        </p>
      </div>
    </div>
  );
}
