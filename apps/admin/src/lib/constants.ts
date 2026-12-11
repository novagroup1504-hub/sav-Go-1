export const ORDER_STATUS_LABELS: Record<string, string> = {
  created: 'Créée',
  pending_assignment: 'En attente',
  courier_proposed: 'Livreur proposé',
  accepted: 'Acceptée',
  courier_to_pickup: 'En route collecte',
  arrived_pickup: 'Arrivé collecte',
  package_collected: 'Colis récupéré',
  en_route: 'En route livraison',
  arrived: 'Arrivé destination',
  delivered: 'Livrée',
  failed: 'Échec',
  cancelled: 'Annulée',
  disputed: 'En litige',
};

export const ORDER_STATUS_COLORS: Record<string, string> = {
  created: 'bg-gray-500/20 text-gray-400',
  pending_assignment: 'bg-amber-500/20 text-amber-400',
  courier_proposed: 'bg-blue-500/20 text-blue-400',
  accepted: 'bg-blue-600/20 text-blue-300',
  courier_to_pickup: 'bg-purple-500/20 text-purple-400',
  arrived_pickup: 'bg-purple-600/20 text-purple-300',
  package_collected: 'bg-cyan-500/20 text-cyan-400',
  en_route: 'bg-cyan-600/20 text-cyan-300',
  arrived: 'bg-green-500/20 text-green-400',
  delivered: 'bg-green-600/20 text-green-300',
  failed: 'bg-red-500/20 text-red-400',
  cancelled: 'bg-gray-600/20 text-gray-500',
  disputed: 'bg-orange-500/20 text-orange-400',
};

export const COURIER_STATUS_LABELS: Record<string, string> = {
  pending_verification: 'En vérification',
  active: 'Actif',
  suspended: 'Suspendu',
  refused: 'Refusé',
  archived: 'Archivé',
};

export const COURIER_STATUS_COLORS: Record<string, string> = {
  pending_verification: 'bg-amber-500/20 text-amber-400',
  active: 'bg-green-500/20 text-green-400',
  suspended: 'bg-red-500/20 text-red-400',
  refused: 'bg-red-700/20 text-red-500',
  archived: 'bg-gray-600/20 text-gray-500',
};

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  cash: 'Espèces',
  wave: 'Wave',
  orange_money: 'Orange Money',
};

export const PACKAGE_CATEGORY_LABELS: Record<string, string> = {
  document: 'Document',
  small_package: 'Petit colis',
  groceries: 'Courses',
  other: 'Autre',
};

export const NAV_ITEMS = [
  { href: '/dashboard', label: 'Tableau de bord', icon: 'LayoutDashboard' },
  { href: '/orders', label: 'Commandes', icon: 'Package' },
  { href: '/dispatch', label: 'Dispatch', icon: 'Zap' },
  { href: '/couriers', label: 'Livreurs', icon: 'Bike' },
  { href: '/customers', label: 'Clients', icon: 'Users' },
  { href: '/payments', label: 'Paiements', icon: 'CreditCard' },
  { href: '/pricing', label: 'Tarification', icon: 'Tag' },
  { href: '/reports', label: 'Rapports', icon: 'BarChart3' },
  { href: '/claims', label: 'Réclamations', icon: 'AlertCircle' },
  { href: '/settings', label: 'Paramètres', icon: 'Settings' },
  { href: '/audit', label: 'Audit', icon: 'Shield' },
] as const;
