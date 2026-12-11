---
name: init-supabase
description: Initialise le package Supabase du monorepo SAV GO. Crée le client Supabase typé, les types générés, le helper d'authentification et la structure des migrations.
---

# Skill : Initialiser le package Supabase SAV GO

## Usage
/init-supabase

## Étapes

1. Se placer dans packages/supabase/
2. Installer : @supabase/supabase-js @supabase/auth-helpers-react
3. Créer la structure :
   packages/supabase/
   ├── src/
   │   ├── client.ts        → client Supabase
   │   ├── types/           → types générés + types custom
   │   ├── auth/            → helpers auth
   │   ├── queries/         → fonctions de requête par domaine
   │   └── realtime/        → abonnements Realtime
   ├── migrations/          → fichiers SQL de migration
   └── seeds/               → données de test

4. Créer client.ts :
```typescript
import { createClient } from '@supabase/supabase-js'
import type { Database } from './types/database.types'

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!

// JAMAIS la service_role key dans le code mobile
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})
```

5. Créer la migration initiale 001_initial_schema.sql avec toutes les tables SAV GO

## Variables d'environnement requises
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=eyJ...  (clé publique uniquement)
# SUPABASE_SERVICE_ROLE_KEY → uniquement dans Edge Functions côté serveur
