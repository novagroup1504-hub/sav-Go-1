-- ============================================================
-- SAV GO — Migration 001 : Schéma initial complet
-- Date : 2026-12-03
-- Description : Toutes les tables de base du système SAV GO
-- ============================================================

-- Extension UUID
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis"; -- Pour géolocalisation avancée (optionnel)

-- ============================================================
-- FONCTION utilitaire : updated_at automatique
-- ============================================================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ============================================================
-- RÔLES ET PERMISSIONS
-- ============================================================
CREATE TYPE public.user_role AS ENUM (
  'customer',
  'courier',
  'operator',
  'admin',
  'super_admin'
);

CREATE TYPE public.account_status AS ENUM (
  'pending',
  'active',
  'suspended',
  'refused',
  'archived'
);

-- ============================================================
-- PROFILES (extension de auth.users Supabase)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.user_role NOT NULL DEFAULT 'customer',
  status public.account_status NOT NULL DEFAULT 'active',
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  email TEXT,
  photo_url TEXT,
  language TEXT NOT NULL DEFAULT 'fr',
  push_notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE TRIGGER trigger_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE INDEX idx_profiles_phone ON public.profiles(phone);
CREATE INDEX idx_profiles_role ON public.profiles(role);
CREATE INDEX idx_profiles_status ON public.profiles(status);

-- ============================================================
-- CLIENTS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.customers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id),
  total_orders INTEGER NOT NULL DEFAULT 0,
  total_spent_fcfa INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE TRIGGER trigger_customers_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE TABLE IF NOT EXISTS public.saved_addresses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  label TEXT NOT NULL, -- ex: "Maison", "Bureau"
  address_text TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  instructions TEXT,
  is_default BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE INDEX idx_saved_addresses_customer ON public.saved_addresses(customer_id);

-- ============================================================
-- LIVREURS
-- ============================================================
CREATE TYPE public.courier_status AS ENUM (
  'pending_verification',
  'active',
  'suspended',
  'refused',
  'archived'
);

CREATE TABLE IF NOT EXISTS public.couriers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id),
  status public.courier_status NOT NULL DEFAULT 'pending_verification',
  is_available BOOLEAN NOT NULL DEFAULT FALSE,
  is_online BOOLEAN NOT NULL DEFAULT FALSE,
  current_latitude DOUBLE PRECISION,
  current_longitude DOUBLE PRECISION,
  last_location_at TIMESTAMPTZ,
  total_deliveries INTEGER NOT NULL DEFAULT 0,
  average_rating NUMERIC(3,2) NOT NULL DEFAULT 0,
  rating_count INTEGER NOT NULL DEFAULT 0,
  emergency_contact_name TEXT,
  emergency_contact_phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

CREATE TRIGGER trigger_couriers_updated_at
  BEFORE UPDATE ON public.couriers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE INDEX idx_couriers_status ON public.couriers(status);
CREATE INDEX idx_couriers_available ON public.couriers(is_available, is_online);

CREATE TABLE IF NOT EXISTS public.vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  brand TEXT NOT NULL,
  model TEXT NOT NULL,
  color TEXT NOT NULL,
  plate_number TEXT NOT NULL,
  photo_url TEXT,
  is_primary BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_vehicles_courier ON public.vehicles(courier_id);

CREATE TABLE IF NOT EXISTS public.courier_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  document_type TEXT NOT NULL, -- 'id_card', 'driving_license', 'vehicle_registration'
  file_url TEXT NOT NULL,
  expires_at TIMESTAMPTZ,
  verified_at TIMESTAMPTZ,
  verified_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.courier_availability (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  day_of_week SMALLINT NOT NULL CHECK (day_of_week BETWEEN 0 AND 6),
  start_time TIME NOT NULL,
  end_time TIME NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- ZONES ET TARIFICATION
-- ============================================================
CREATE TABLE IF NOT EXISTS public.service_zones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT 'Duékoué',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  polygon_geojson JSONB, -- GeoJSON polygon de la zone
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.pricing_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  base_fare_fcfa INTEGER NOT NULL, -- Tarif de base en FCFA
  price_per_km_fcfa INTEGER NOT NULL, -- Prix par km
  minimum_fare_fcfa INTEGER NOT NULL, -- Minimum de course
  waiting_fee_per_min_fcfa INTEGER NOT NULL DEFAULT 0,
  night_supplement_fcfa INTEGER NOT NULL DEFAULT 0, -- Supplément nuit
  rain_supplement_fcfa INTEGER NOT NULL DEFAULT 0,
  priority_supplement_fcfa INTEGER NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  valid_from TIMESTAMPTZ NOT NULL DEFAULT now(),
  valid_until TIMESTAMPTZ,
  created_by UUID REFERENCES public.profiles(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- COMMANDES
-- ============================================================
CREATE TYPE public.order_status AS ENUM (
  'created',
  'pending_assignment',
  'courier_proposed',
  'accepted',
  'courier_to_pickup',
  'arrived_pickup',
  'package_collected',
  'en_route',
  'arrived',
  'delivered',
  'failed',
  'cancelled',
  'disputed'
);

CREATE TYPE public.payment_method AS ENUM (
  'cash',
  'wave',
  'orange_money'
);

CREATE TYPE public.package_category AS ENUM (
  'document',
  'small_package',
  'groceries',
  'other'
);

CREATE TABLE IF NOT EXISTS public.orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE, -- ex: SAV-20261203-0001
  customer_id UUID NOT NULL REFERENCES public.customers(id),
  courier_id UUID REFERENCES public.couriers(id),
  status public.order_status NOT NULL DEFAULT 'created',

  -- Adresses
  pickup_address TEXT NOT NULL,
  pickup_latitude DOUBLE PRECISION NOT NULL,
  pickup_longitude DOUBLE PRECISION NOT NULL,
  pickup_contact_name TEXT,
  pickup_contact_phone TEXT,
  pickup_instructions TEXT,

  delivery_address TEXT NOT NULL,
  delivery_latitude DOUBLE PRECISION NOT NULL,
  delivery_longitude DOUBLE PRECISION NOT NULL,
  delivery_contact_name TEXT NOT NULL,
  delivery_contact_phone TEXT NOT NULL,
  delivery_instructions TEXT,

  -- Colis
  package_category public.package_category NOT NULL DEFAULT 'other',
  package_description TEXT,
  package_photo_url TEXT,
  package_weight_kg NUMERIC(5,2),

  -- Tarification (figée à la confirmation)
  estimated_distance_km NUMERIC(8,3),
  price_fcfa INTEGER NOT NULL, -- Prix final figé à la confirmation
  pricing_rule_id UUID REFERENCES public.pricing_rules(id),

  -- Paiement
  payment_method public.payment_method NOT NULL DEFAULT 'cash',
  is_paid BOOLEAN NOT NULL DEFAULT FALSE,

  -- Delivery code OTP
  delivery_code TEXT, -- OTP 4-6 chiffres, haché

  -- Horaires
  scheduled_at TIMESTAMPTZ, -- Null = immédiat
  accepted_at TIMESTAMPTZ,
  pickup_arrived_at TIMESTAMPTZ,
  package_collected_at TIMESTAMPTZ,
  delivered_at TIMESTAMPTZ,
  failed_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ,
  cancellation_reason TEXT,
  failure_reason TEXT,

  -- Notation
  courier_rating SMALLINT CHECK (courier_rating BETWEEN 1 AND 5),
  courier_rating_comment TEXT,
  rated_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trigger_orders_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE INDEX idx_orders_customer ON public.orders(customer_id);
CREATE INDEX idx_orders_courier ON public.orders(courier_id);
CREATE INDEX idx_orders_status ON public.orders(status);
CREATE INDEX idx_orders_reference ON public.orders(reference);
CREATE INDEX idx_orders_created_at ON public.orders(created_at DESC);

-- Historique des statuts
CREATE TABLE IF NOT EXISTS public.order_status_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id),
  status public.order_status NOT NULL,
  changed_by UUID REFERENCES public.profiles(id),
  note TEXT,
  metadata JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_order_status_history_order ON public.order_status_history(order_id, created_at);

-- Affectations livreurs
CREATE TABLE IF NOT EXISTS public.assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  status TEXT NOT NULL DEFAULT 'proposed', -- 'proposed', 'accepted', 'refused', 'expired', 'cancelled'
  offered_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  responded_at TIMESTAMPTZ,
  refusal_reason TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_assignments_order ON public.assignments(order_id);
CREATE INDEX idx_assignments_courier ON public.assignments(courier_id);

-- ============================================================
-- GÉOLOCALISATION
-- ============================================================
CREATE TABLE IF NOT EXISTS public.courier_live_locations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  order_id UUID REFERENCES public.orders(id), -- Null si disponible sans mission
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  accuracy_meters NUMERIC(8,2),
  speed_kmh NUMERIC(5,2),
  heading NUMERIC(5,2),
  recorded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_locations_courier_recent ON public.courier_live_locations(courier_id, recorded_at DESC);

-- ============================================================
-- PAIEMENTS
-- ============================================================
CREATE TYPE public.payment_status AS ENUM (
  'created',
  'pending',
  'succeeded',
  'failed',
  'expired',
  'refunded',
  'disputed'
);

CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id),
  method public.payment_method NOT NULL,
  status public.payment_status NOT NULL DEFAULT 'created',
  amount_fcfa INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'XOF',

  -- Paiement mobile money
  provider_reference TEXT, -- Référence Wave/Orange Money
  webhook_received_at TIMESTAMPTZ,
  webhook_verified BOOLEAN NOT NULL DEFAULT FALSE,

  -- Remboursement
  refund_amount_fcfa INTEGER,
  refund_reason TEXT,
  refunded_at TIMESTAMPTZ,

  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TRIGGER trigger_payments_updated_at
  BEFORE UPDATE ON public.payments
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();

CREATE INDEX idx_payments_order ON public.payments(order_id);
CREATE INDEX idx_payments_status ON public.payments(status);

-- ============================================================
-- GAINS LIVREURS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.courier_earnings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  order_id UUID NOT NULL REFERENCES public.orders(id),
  gross_amount_fcfa INTEGER NOT NULL, -- Montant brut
  commission_fcfa INTEGER NOT NULL DEFAULT 0, -- Commission SAV retenue
  net_amount_fcfa INTEGER NOT NULL, -- Montant net livreur
  payment_method public.payment_method NOT NULL,
  cash_collected BOOLEAN NOT NULL DEFAULT FALSE, -- Espèces encaissées par livreur
  cash_handed_over BOOLEAN NOT NULL DEFAULT FALSE, -- Espèces remises à SAV
  cash_handover_id UUID, -- Référence remise d'espèces
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_earnings_courier ON public.courier_earnings(courier_id);
CREATE INDEX idx_earnings_order ON public.courier_earnings(order_id);

CREATE TABLE IF NOT EXISTS public.cash_collections (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  courier_id UUID NOT NULL REFERENCES public.couriers(id),
  amount_fcfa INTEGER NOT NULL,
  declared_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  validated_by UUID REFERENCES public.profiles(id),
  validated_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- PREUVES DE LIVRAISON
-- ============================================================
CREATE TABLE IF NOT EXISTS public.delivery_proofs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES public.orders(id),
  photo_url TEXT,
  signature_url TEXT,
  code_verified BOOLEAN NOT NULL DEFAULT FALSE,
  recipient_name TEXT,
  notes TEXT,
  latitude DOUBLE PRECISION,
  longitude DOUBLE PRECISION,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_delivery_proofs_order ON public.delivery_proofs(order_id);

-- ============================================================
-- RÉCLAMATIONS / TICKETS SUPPORT
-- ============================================================
CREATE TYPE public.ticket_status AS ENUM (
  'open',
  'in_progress',
  'waiting_client',
  'resolved',
  'closed'
);

CREATE TYPE public.ticket_category AS ENUM (
  'delay',
  'courier_not_found',
  'damaged_package',
  'wrong_address',
  'payment_dispute',
  'other'
);

CREATE TABLE IF NOT EXISTS public.support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  order_id UUID REFERENCES public.orders(id),
  customer_id UUID REFERENCES public.customers(id),
  category public.ticket_category NOT NULL,
  status public.ticket_status NOT NULL DEFAULT 'open',
  subject TEXT NOT NULL,
  description TEXT NOT NULL,
  assigned_to UUID REFERENCES public.profiles(id),
  resolved_at TIMESTAMPTZ,
  resolution_note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ticket_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES public.support_tickets(id),
  sender_id UUID NOT NULL REFERENCES public.profiles(id),
  content TEXT NOT NULL,
  attachment_url TEXT,
  is_internal BOOLEAN NOT NULL DEFAULT FALSE, -- Note interne opérateur
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
-- NOTIFICATIONS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.device_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id),
  token TEXT NOT NULL UNIQUE,
  platform TEXT NOT NULL, -- 'android', 'ios'
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_device_tokens_profile ON public.device_tokens(profile_id, is_active);

CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID NOT NULL REFERENCES public.profiles(id),
  order_id UUID REFERENCES public.orders(id),
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  data JSONB,
  is_read BOOLEAN NOT NULL DEFAULT FALSE,
  sent_at TIMESTAMPTZ,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_notifications_profile ON public.notifications(profile_id, is_read, created_at DESC);

-- ============================================================
-- AUDIT LOGS
-- ============================================================
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_id UUID REFERENCES public.profiles(id),
  action TEXT NOT NULL, -- ex: 'order.status_changed', 'courier.suspended'
  table_name TEXT,
  record_id UUID,
  old_value JSONB,
  new_value JSONB,
  metadata JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_audit_logs_actor ON public.audit_logs(actor_id, created_at DESC);
CREATE INDEX idx_audit_logs_table ON public.audit_logs(table_name, record_id, created_at DESC);

-- ============================================================
-- PARAMÈTRES APPLICATION
-- ============================================================
CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value JSONB NOT NULL,
  description TEXT,
  updated_by UUID REFERENCES public.profiles(id),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Paramètres par défaut SAV GO
INSERT INTO public.app_settings (key, value, description) VALUES
  ('courier_offer_timeout_seconds', '60', 'Délai avant expiration offre livreur'),
  ('max_assignment_attempts', '3', 'Nombre de tentatives avant escalade admin'),
  ('service_active', 'true', 'Service activé/désactivé'),
  ('city', '"Duékoué"', 'Ville de service'),
  ('service_hours_start', '"06:00"', 'Heure d''ouverture'),
  ('service_hours_end', '"22:00"', 'Heure de fermeture'),
  ('support_phone', '"+2250000000000"', 'Numéro support WhatsApp'),
  ('delivery_code_length', '4', 'Longueur du code OTP de remise');

-- ============================================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================================

-- PROFILES
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_own" ON public.profiles
  FOR ALL TO authenticated
  USING (id = auth.uid());

CREATE POLICY "profiles_admin_read" ON public.profiles
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role IN ('operator', 'admin', 'super_admin')
    )
  );

-- CUSTOMERS
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "customers_own" ON public.customers
  FOR ALL TO authenticated
  USING (profile_id = auth.uid());

-- ORDERS — Client voit ses propres commandes
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "orders_customer_own" ON public.orders
  FOR SELECT TO authenticated
  USING (
    customer_id IN (
      SELECT id FROM public.customers WHERE profile_id = auth.uid()
    )
  );

CREATE POLICY "orders_courier_assigned" ON public.orders
  FOR SELECT TO authenticated
  USING (
    courier_id IN (
      SELECT id FROM public.couriers WHERE profile_id = auth.uid()
    )
  );

CREATE POLICY "orders_admin_all" ON public.orders
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role IN ('operator', 'admin', 'super_admin')
    )
  );

-- COURIERS — Livreur voit son propre profil
ALTER TABLE public.couriers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "couriers_own" ON public.couriers
  FOR SELECT TO authenticated
  USING (profile_id = auth.uid());

CREATE POLICY "couriers_admin_all" ON public.couriers
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role IN ('operator', 'admin', 'super_admin')
    )
  );

-- PAYMENTS
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "payments_customer_own" ON public.payments
  FOR SELECT TO authenticated
  USING (
    order_id IN (
      SELECT o.id FROM public.orders o
      JOIN public.customers c ON c.id = o.customer_id
      WHERE c.profile_id = auth.uid()
    )
  );

CREATE POLICY "payments_admin_all" ON public.payments
  FOR ALL TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role IN ('operator', 'admin', 'super_admin')
    )
  );

-- COURIER_LIVE_LOCATIONS — Livreur peut uploader sa position, client voit si commande active
ALTER TABLE public.courier_live_locations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "locations_courier_insert" ON public.courier_live_locations
  FOR INSERT TO authenticated
  WITH CHECK (
    courier_id IN (
      SELECT id FROM public.couriers WHERE profile_id = auth.uid()
    )
  );

-- NOTIFICATIONS
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "notifications_own" ON public.notifications
  FOR ALL TO authenticated
  USING (profile_id = auth.uid());

-- AUDIT LOGS — Super admin uniquement
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "audit_super_admin_only" ON public.audit_logs
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
      AND p.role = 'super_admin'
    )
  );

-- ============================================================
-- FIN DE LA MIGRATION 001
-- ============================================================
