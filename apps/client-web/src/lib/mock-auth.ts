export type UserRole = 'client' | 'livreur';

export interface MockUser {
  id: string;
  nom: string;
  prenom: string;
  telephone: string;
  role: UserRole;
  status: 'active' | 'pending_validation';
}

const KEY = 'savgo_user';

export function saveUser(user: MockUser) {
  if (typeof window !== 'undefined') localStorage.setItem(KEY, JSON.stringify(user));
}

export function getUser(): MockUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as MockUser) : null;
  } catch {
    return null;
  }
}

export function logout() {
  if (typeof window !== 'undefined') localStorage.removeItem(KEY);
}

export function isLoggedIn(): boolean {
  return getUser() !== null;
}

// Duékoué neighbourhoods
export const QUARTIERS = [
  'Marché Central',
  'Centre Ville',
  'Cité CADOS',
  'Quartier Résidentiel',
  'Gare Routière',
  'Quartier Commerçant',
  'Hôpital Général',
  'Village Zéo',
  'Quartier Derrière',
  'Mosquée Centrale',
  'Église Saint-Pierre',
  'École Publique',
  'Camp Militaire',
  'Zone Industrielle',
];

export const PACKAGE_TYPES = [
  { value: 'documents', label: 'Documents', icon: 'documents' },
  { value: 'nourriture', label: 'Nourriture', icon: 'nourriture' },
  { value: 'medicaments', label: 'Médicaments', icon: 'medicaments' },
  { value: 'vetements', label: 'Vêtements', icon: 'vetements' },
  { value: 'electronique', label: 'Électronique', icon: 'electronique' },
  { value: 'autre', label: 'Autre', icon: 'autre' },
];

export function estimatePrice(pickupQuartier: string, deliveryQuartier: string): number {
  if (pickupQuartier === deliveryQuartier) return 500;
  const idx1 = QUARTIERS.indexOf(pickupQuartier);
  const idx2 = QUARTIERS.indexOf(deliveryQuartier);
  const dist = Math.abs(idx1 - idx2);
  const km = 0.8 + dist * 0.6;
  return Math.round((500 + km * 150) / 50) * 50;
}
