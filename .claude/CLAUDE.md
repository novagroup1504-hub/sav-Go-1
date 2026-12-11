# SAV GO — CLAUDE.md PROJET

## Projet
SAV GO — Plateforme locale de livraison à Duékoué, Côte d'Ivoire.
Version 1.0 — 03 décembre 2026.

## Stack technique
- Mobile : React Native CLI + TypeScript (SANS Expo, SANS QR code)
- Admin web : Next.js 14+ App Router + TypeScript
- Backend : Supabase (PostgreSQL + Auth + Storage + Realtime + Edge Functions)
- Hébergement web : Vercel Pro
- Notifications : Firebase Cloud Messaging
- Cartes : Google Maps Platform ou OpenStreetMap (à confirmer)
- Build iOS : Codemagic macOS M2 cloud
- Devise : FCFA (XOF)

## Applications
- apps/client/   → App client Android + iOS
- apps/livreur/  → App livreur Android + iOS
- apps/admin/    → Panel admin Next.js

## Packages partagés
- packages/ui/            → Composants UI communs
- packages/services/      → Logique métier et validations
- packages/supabase/      → Client Supabase, types, queries
- packages/maps/          → Géolocalisation et cartographie
- packages/notifications/ → Gestion FCM

## Agents disponibles
- sav-database       → Schéma, migrations, RLS, types
- sav-backend        → Edge Functions, logique métier, API
- sav-frontend-client  → App React Native client
- sav-frontend-livreur → App React Native livreur
- sav-frontend-admin   → Panel Next.js admin
- sav-devops         → CI/CD, builds, déploiement
- sav-qa             → Tests et critères de recette

## Skills disponibles
- /init-rn-app       → Initialiser une app React Native
- /init-supabase     → Initialiser le package Supabase
- /create-migration  → Créer une migration SQL
- /add-screen        → Ajouter un écran React Native

## Design system SAV GO
- Fond : #0A0A0A (noir charbon)
- Or : #C9A84C
- Texte : #FFFFFF / #A0A0A0
- Surface : #141414
- Bordure : #2A2A2A
- Logo : Lion SAV

## Règles absolues
1. Le backend est la source de vérité (prix, statuts, permissions, soldes)
2. JAMAIS de clé service-role dans le code mobile
3. JAMAIS de secrets dans Git (.env, keystores, certificats)
4. RLS activé sur toutes les tables Supabase exposées
5. Calcul prix et affectation livreur toujours côté serveur
6. GPS suivi uniquement pendant disponibilité ou mission active
7. Ne jamais stocker PIN, mot de passe mobile money, données bancaires

## Périmètre V1 (strict)
- Service : Moto livraison UNIQUEMENT
- Zone : Duékoué UNIQUEMENT
- Paiement V1 : Espèces à la livraison
- Paiement différé : Wave + Orange Money après accès API marchand
- EXCLU V1 : Taxi, restaurant/plat, multi-ville, SMS OTP, chat temps réel

## Statuts de commande
CREATED → PENDING_ASSIGNMENT → COURIER_PROPOSED → ACCEPTED →
COURIER_TO_PICKUP → ARRIVED_PICKUP → PACKAGE_COLLECTED →
EN_ROUTE → ARRIVED → DELIVERED → FAILED → CANCELLED → DISPUTED

## Documentation
- docs/01-cahier-des-charges.md ✓ (PDF fourni)
- docs/02-architecture.md → à créer
- docs/03-ui-ux.md → à créer
- docs/04-database.md → à créer
- docs/05-api.md → à créer
- docs/06-test-plan.md → à créer
- docs/07-deployment.md → à créer
- docs/08-project-status.md → à maintenir

## Ordre de réalisation
1. Monorepo configuré + outils
2. Package Supabase + schéma de données + migrations + RLS
3. Edge Functions backend critiques
4. App client Android (fonctionnalités core)
5. App livreur Android
6. Panel admin web (mini back-office d'abord)
7. Tests terrain Duékoué
8. iOS via Codemagic + TestFlight
9. Publication stores
