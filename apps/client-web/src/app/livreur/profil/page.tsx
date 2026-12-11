'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Star, Shield, LogOut, ChevronRight, FileText, Phone } from 'lucide-react';
import { getUser, logout, type MockUser } from '@/lib/mock-auth';

export default function LivreurProfilPage() {
  const router = useRouter();
  const [user, setUser] = useState<MockUser | null>(null);

  useEffect(() => {
    const u = getUser();
    if (!u || u.role !== 'livreur') { router.replace('/connexion'); return; }
    setUser(u);
  }, [router]);

  const handleLogout = () => { logout(); window.location.href = '/'; };

  if (!user) return null;

  const isPending = user.status === 'pending_validation';

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Mon profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
        {/* Avatar */}
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-sav-gold/20 border-2 border-sav-gold/40 flex items-center justify-center text-3xl font-black text-sav-gold">
              {user.prenom.charAt(0)}{user.nom.charAt(0)}
            </div>
            {!isPending && (
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-green-500 border-2 border-sav-bg flex items-center justify-center">
                <Shield size={13} className="text-white" />
              </div>
            )}
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-sav-text">{user.prenom} {user.nom}</p>
            <p className="text-sav-text-muted text-sm">+225 {user.telephone}</p>
          </div>
          <span className={`text-xs font-semibold px-3 py-1.5 rounded-full ${
            isPending
              ? 'bg-amber-500/15 text-amber-400 border border-amber-500/30'
              : 'bg-green-500/15 text-green-400 border border-green-500/30'
          }`}>
            {isPending ? 'En attente de validation' : 'Livreur certifié'}
          </span>
        </div>

        {/* Stats */}
        {!isPending && (
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Livraisons', value: '143' },
              { label: 'Note', value: '4.8', icon: <Star size={12} className="text-sav-gold fill-sav-gold inline mr-0.5" /> },
              { label: 'Mois en cours', value: '67k F' },
            ].map(({ label, value, icon }) => (
              <div key={label} className="bg-sav-surface border border-sav-border rounded-xl p-3 text-center">
                <p className="text-base font-black text-sav-gold">{icon}{value}</p>
                <p className="text-xs text-sav-text-muted mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Véhicule */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border">
            <h2 className="text-sm font-semibold text-sav-text">Mon véhicule</h2>
          </div>
          <div className="p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-sav-text-muted">Type</span>
              <span className="text-sav-text">Moto</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sav-text-muted">Marque / Modèle</span>
              <span className="text-sav-text">Yamaha FZ150</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sav-text-muted">Plaque</span>
              <span className="text-sav-text font-mono">CI-2456-AB</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sav-text-muted">Couleur</span>
              <span className="text-sav-text">Rouge</span>
            </div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden divide-y divide-sav-border">
          {[
            { icon: FileText, label: 'Mes documents', sub: 'CNI · Permis', href: '#' },
            { icon: Phone, label: 'Support SAV GO', sub: 'Aide et assistance', href: '#' },
            { icon: Shield, label: 'Confidentialité', sub: '', href: '#' },
          ].map(({ icon: Icon, label, sub, href }) => (
            <a key={label} href={href} className="flex items-center gap-3 px-4 py-3.5 active:bg-sav-surface-2">
              <Icon size={18} className="text-sav-text-secondary shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-sav-text">{label}</p>
                {sub && <p className="text-xs text-sav-text-muted">{sub}</p>}
              </div>
              <ChevronRight size={16} className="text-sav-text-muted" />
            </a>
          ))}
        </div>

        <p className="text-center text-sav-text-muted text-xs">SAV GO Livreur v1.0 · Duékoué</p>

        <button onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-red-500/30 text-red-400 text-sm font-medium active:scale-95 transition-transform">
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    </main>
  );
}
