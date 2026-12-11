'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { User, Phone, ChevronRight, LogOut, Shield, HelpCircle, Bell } from 'lucide-react';
import { getUser, logout, type MockUser } from '@/lib/mock-auth';

export default function ProfilPage() {
  const router = useRouter();
  const [user, setUser] = useState<MockUser | null>(null);
  const [editing, setEditing] = useState(false);
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');

  useEffect(() => {
    const u = getUser();
    if (!u) { router.replace('/connexion'); return; }
    setUser(u);
    setNom(u.nom);
    setPrenom(u.prenom);
  }, [router]);

  const handleLogout = () => {
    logout();
    window.location.href = '/';
  };

  if (!user) return null;

  return (
    <main className="flex-1 flex flex-col">
      <div className="px-5 pt-14 pb-6 border-b border-sav-border">
        <h1 className="text-xl font-bold text-sav-text">Mon profil</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
        {/* Avatar + identité */}
        <div className="flex flex-col items-center gap-3 py-4">
          <div className="w-20 h-20 rounded-full bg-sav-gold/20 border-2 border-sav-gold/40 flex items-center justify-center text-3xl font-black text-sav-gold">
            {user.prenom.charAt(0)}{user.nom.charAt(0)}
          </div>
          <div className="text-center">
            <p className="text-lg font-bold text-sav-text">{user.prenom} {user.nom}</p>
            <p className="text-sav-text-muted text-sm">+225 {user.telephone}</p>
          </div>
          <span className="bg-sav-gold/10 border border-sav-gold/30 text-sav-gold text-xs font-semibold px-3 py-1 rounded-full">
            Compte client
          </span>
        </div>

        {/* Infos modifiables */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden">
          <div className="px-4 py-3 border-b border-sav-border flex items-center justify-between">
            <h2 className="text-sm font-semibold text-sav-text">Informations</h2>
            <button onClick={() => setEditing(!editing)} className="text-sav-gold text-xs font-medium">
              {editing ? 'Annuler' : 'Modifier'}
            </button>
          </div>
          <div className="p-4 space-y-3">
            <div>
              <label className="label-sav">Nom</label>
              {editing
                ? <input className="input-sav" value={nom} onChange={e => setNom(e.target.value)} />
                : <p className="text-sav-text">{user.nom}</p>
              }
            </div>
            <div>
              <label className="label-sav">Prénom</label>
              {editing
                ? <input className="input-sav" value={prenom} onChange={e => setPrenom(e.target.value)} />
                : <p className="text-sav-text">{user.prenom}</p>
              }
            </div>
            <div>
              <label className="label-sav">Téléphone</label>
              <p className="text-sav-text">+225 {user.telephone}</p>
              <p className="text-xs text-sav-text-muted mt-0.5">Non modifiable</p>
            </div>
          </div>
          {editing && (
            <div className="px-4 pb-4">
              <button className="btn-gold" onClick={() => setEditing(false)}>Enregistrer</button>
            </div>
          )}
        </div>

        {/* Menu */}
        <div className="bg-sav-surface border border-sav-border rounded-2xl overflow-hidden divide-y divide-sav-border">
          {[
            { icon: Bell, label: 'Notifications', href: '/client/notifications' },
            { icon: HelpCircle, label: 'Aide & Support', href: '/client/support' },
            { icon: Shield, label: 'Confidentialité', href: '#' },
          ].map(({ icon: Icon, label, href }) => (
            <a key={label} href={href} className="flex items-center gap-3 px-4 py-3.5 active:bg-sav-surface-2">
              <Icon size={18} className="text-sav-text-secondary" />
              <span className="flex-1 text-sm text-sav-text">{label}</span>
              <ChevronRight size={16} className="text-sav-text-muted" />
            </a>
          ))}
        </div>

        {/* Version */}
        <p className="text-center text-sav-text-muted text-xs">SAV GO v1.0 · Duékoué</p>

        {/* Déconnexion */}
        <button onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl border border-red-500/30 text-red-400 text-sm font-medium active:scale-95 transition-transform">
          <LogOut size={16} />
          Se déconnecter
        </button>
      </div>
    </main>
  );
}
