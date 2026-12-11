---
name: create-migration
description: Crée une nouvelle migration SQL Supabase pour SAV GO avec RLS, indexes et types TypeScript associés.
---

# Skill : Créer une migration Supabase SAV GO

## Usage
/create-migration <nom>
Exemple : /create-migration add-orders-table

## Format de fichier
packages/supabase/migrations/
  NNN_<nom>.sql  → NNN = numéro séquentiel (001, 002, ...)

## Template de migration
```sql
-- Migration: NNN_<nom>
-- Description: ...
-- Date: YYYY-MM-DD

-- =====================
-- TABLE
-- =====================
CREATE TABLE IF NOT EXISTS public.<table> (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  deleted_at TIMESTAMPTZ,
  -- colonnes métier
);

-- =====================
-- INDEXES
-- =====================
CREATE INDEX IF NOT EXISTS idx_<table>_<colonne> ON public.<table>(<colonne>);

-- =====================
-- RLS
-- =====================
ALTER TABLE public.<table> ENABLE ROW LEVEL SECURITY;

-- Politique client : voit uniquement ses données
CREATE POLICY "client_own_data" ON public.<table>
  FOR ALL
  TO authenticated
  USING (customer_id = auth.uid());

-- =====================
-- TRIGGERS
-- =====================
CREATE OR REPLACE FUNCTION public.update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_<table>_updated_at
  BEFORE UPDATE ON public.<table>
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at();
```

## Après création
- Ajouter les types correspondants dans packages/supabase/src/types/
- Mettre à jour docs/04-database.md
