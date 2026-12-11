---
name: init-rn-app
description: Initialise une application React Native CLI + TypeScript dans le monorepo SAV GO (apps/client ou apps/livreur). Configure la navigation, le thème SAV, Supabase, Zustand, React Query et la structure de dossiers.
---

# Skill : Initialiser une app React Native CLI SAV GO

## Usage
/init-rn-app client   → initialise apps/client
/init-rn-app livreur  → initialise apps/livreur

## Étapes

1. Se placer dans apps/<cible>/
2. Vérifier que le projet React Native CLI est initialisé (package.json présent)
3. Installer les dépendances communes :
   - @react-navigation/native @react-navigation/stack @react-navigation/bottom-tabs
   - react-native-screens react-native-safe-area-context
   - @supabase/supabase-js
   - zustand
   - @tanstack/react-query
   - react-native-maps (Google Maps)
   - @react-native-async-storage/async-storage
   - react-native-vector-icons
   - zod
   - date-fns

4. Créer la structure de dossiers :
   src/
   ├── screens/        → écrans par domaine
   ├── components/     → composants réutilisables
   ├── navigation/     → stacks et tabs
   ├── store/          → Zustand stores
   ├── hooks/          → custom hooks
   ├── services/       → appels API et Supabase
   ├── utils/          → helpers
   ├── constants/      → couleurs, typo, constantes
   └── types/          → types TypeScript

5. Créer src/constants/theme.ts avec les couleurs SAV GO
6. Créer src/navigation/RootNavigator.tsx
7. Créer src/store/authStore.ts (Zustand)
8. Configurer App.tsx avec QueryClientProvider + NavigationContainer

## Thème SAV GO (theme.ts)
```typescript
export const colors = {
  background: '#0A0A0A',
  surface: '#141414',
  border: '#2A2A2A',
  gold: '#C9A84C',
  goldLight: '#D4AF37',
  text: '#FFFFFF',
  textSecondary: '#A0A0A0',
  success: '#22C55E',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',
};

export const typography = {
  fontFamily: 'Inter',
  sizes: { xs: 12, sm: 14, md: 16, lg: 18, xl: 24, xxl: 32 },
  weights: { regular: '400', medium: '500', semibold: '600', bold: '700' },
};
```
