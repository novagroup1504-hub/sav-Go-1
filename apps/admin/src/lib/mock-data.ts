// Données mock — à remplacer par les appels Supabase quand les credentials sont disponibles

export interface MockOrder {
  id: string;
  reference: string;
  status: string;
  customer: { name: string; phone: string };
  courier: { name: string; phone: string } | null;
  pickup_address: string;
  pickup_contact_name?: string;
  delivery_address: string;
  delivery_contact_name: string;
  delivery_contact_phone: string;
  price_fcfa: number;
  payment_method: string;
  is_paid: boolean;
  created_at: string;
  estimated_distance_km: number;
}

export const mockOrders: MockOrder[] = [
  {
    id: '1',
    reference: 'SAV-20261203-0001',
    status: 'en_route',
    customer: { name: 'Koné Fatima', phone: '+225 07 00 11 22' },
    courier: { name: 'Traoré Moussa', phone: '+225 07 55 66 77' },
    pickup_address: 'Marché Central, Duékoué',
    delivery_address: 'Quartier Résidentiel, Rue 12, Duékoué',
    delivery_contact_name: 'Koné Fatima',
    delivery_contact_phone: '+225 07 00 11 22',
    price_fcfa: 1500,
    payment_method: 'cash',
    is_paid: false,
    created_at: new Date(Date.now() - 25 * 60000).toISOString(),
    estimated_distance_km: 3.2,
  },
  {
    id: '2',
    reference: 'SAV-20261203-0002',
    status: 'pending_assignment',
    customer: { name: 'Bamba Seydou', phone: '+225 05 11 22 33' },
    courier: null,
    pickup_address: 'Pharmacie Centrale, Duékoué',
    delivery_address: 'Cité CADOS, Duékoué',
    delivery_contact_name: 'Bamba Seydou',
    delivery_contact_phone: '+225 05 11 22 33',
    price_fcfa: 2000,
    payment_method: 'cash',
    is_paid: false,
    created_at: new Date(Date.now() - 8 * 60000).toISOString(),
    estimated_distance_km: 4.5,
  },
  {
    id: '3',
    reference: 'SAV-20261203-0003',
    status: 'delivered',
    customer: { name: 'Coulibaly Aminata', phone: '+225 01 23 45 67' },
    courier: { name: 'Diallo Ibrahim', phone: '+225 07 88 99 00' },
    pickup_address: 'Super U Duékoué',
    delivery_address: 'Quartier Commercant, Duékoué',
    delivery_contact_name: 'Coulibaly Aminata',
    delivery_contact_phone: '+225 01 23 45 67',
    price_fcfa: 1000,
    payment_method: 'cash',
    is_paid: true,
    created_at: new Date(Date.now() - 2 * 3600000).toISOString(),
    estimated_distance_km: 1.8,
  },
  {
    id: '4',
    reference: 'SAV-20261203-0004',
    status: 'courier_to_pickup',
    customer: { name: 'Ouattara Jean', phone: '+225 07 44 55 66' },
    courier: { name: 'Koné Lassina', phone: '+225 05 77 88 99' },
    pickup_address: 'Hôpital Général, Duékoué',
    delivery_address: 'Village Zéo, Duékoué',
    delivery_contact_name: 'Ouattara Jean',
    delivery_contact_phone: '+225 07 44 55 66',
    price_fcfa: 2500,
    payment_method: 'cash',
    is_paid: false,
    created_at: new Date(Date.now() - 45 * 60000).toISOString(),
    estimated_distance_km: 5.1,
  },
  {
    id: '5',
    reference: 'SAV-20261203-0005',
    status: 'cancelled',
    customer: { name: 'Yao Marie', phone: '+225 07 12 34 56' },
    courier: null,
    pickup_address: 'Gare Routière, Duékoué',
    delivery_address: 'Centre Ville, Duékoué',
    delivery_contact_name: 'Yao Marie',
    delivery_contact_phone: '+225 07 12 34 56',
    price_fcfa: 500,
    payment_method: 'cash',
    is_paid: false,
    created_at: new Date(Date.now() - 4 * 3600000).toISOString(),
    estimated_distance_km: 0.8,
  },
];

export const mockCouriers = [
  {
    id: '1',
    name: 'Traoré Moussa',
    phone: '+225 07 55 66 77',
    status: 'active',
    is_available: true,
    is_online: true,
    vehicle: { brand: 'Yamaha', model: 'FZ150', plate: 'CI-2456-AB', color: 'Rouge' },
    total_deliveries: 143,
    average_rating: 4.8,
    created_at: new Date('2026-10-01').toISOString(),
  },
  {
    id: '2',
    name: 'Diallo Ibrahim',
    phone: '+225 07 88 99 00',
    status: 'active',
    is_available: false,
    is_online: true,
    vehicle: { brand: 'Honda', model: 'CB125F', plate: 'CI-7891-CD', color: 'Bleu' },
    total_deliveries: 87,
    average_rating: 4.5,
    created_at: new Date('2026-10-15').toISOString(),
  },
  {
    id: '3',
    name: 'Koné Lassina',
    phone: '+225 05 77 88 99',
    status: 'active',
    is_available: true,
    is_online: true,
    vehicle: { brand: 'Suzuki', model: 'GS125', plate: 'CI-3344-EF', color: 'Noir' },
    total_deliveries: 56,
    average_rating: 4.2,
    created_at: new Date('2026-11-01').toISOString(),
  },
  {
    id: '4',
    name: 'Bah Amadou',
    phone: '+225 01 55 44 33',
    status: 'pending_verification',
    is_available: false,
    is_online: false,
    vehicle: { brand: 'TVS', model: 'Star City', plate: 'CI-5566-GH', color: 'Vert' },
    total_deliveries: 0,
    average_rating: 0,
    created_at: new Date('2026-12-01').toISOString(),
  },
  {
    id: '5',
    name: 'Sanogo Drissa',
    phone: '+225 07 22 11 00',
    status: 'suspended',
    is_available: false,
    is_online: false,
    vehicle: { brand: 'Bajaj', model: 'Boxer', plate: 'CI-9900-IJ', color: 'Blanc' },
    total_deliveries: 23,
    average_rating: 3.1,
    created_at: new Date('2026-09-01').toISOString(),
  },
];

export const mockDashboardStats = {
  today: {
    orders_new: 12,
    orders_pending: 2,
    orders_in_progress: 4,
    orders_delivered: 6,
    orders_failed: 0,
    orders_cancelled: 0,
    revenue_fcfa: 18500,
    couriers_online: 5,
    couriers_available: 3,
    incidents_open: 1,
  },
  week: {
    orders_total: 68,
    revenue_fcfa: 112000,
    average_rating: 4.6,
    failure_rate: 0.03,
    cancellation_rate: 0.05,
  },
};

export const mockRecentActivity = [
  { id: '1', type: 'order_created', message: 'Nouvelle commande SAV-20261203-0002', time: new Date(Date.now() - 8 * 60000).toISOString() },
  { id: '2', type: 'order_delivered', message: 'Commande SAV-20261203-0003 livrée', time: new Date(Date.now() - 25 * 60000).toISOString() },
  { id: '3', type: 'courier_online', message: 'Traoré Moussa en ligne', time: new Date(Date.now() - 40 * 60000).toISOString() },
  { id: '4', type: 'order_accepted', message: 'Commande SAV-20261203-0001 acceptée par Traoré Moussa', time: new Date(Date.now() - 60 * 60000).toISOString() },
  { id: '5', type: 'courier_registered', message: 'Nouveau livreur : Bah Amadou (en attente validation)', time: new Date(Date.now() - 2 * 3600000).toISOString() },
];
