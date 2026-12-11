# SAV GO — État du projet

**Dernière mise à jour :** 03 décembre 2026
**Phase actuelle :** LOT 0 → LOT 1 (Fondation)

---

## Résumé

| Phase | État | Description |
|-------|------|-------------|
| LOT 0 — Cadrage | ✅ TERMINÉ | Cahier des charges V1.0 validé |
| LOT 1 — Socle technique | 🔄 EN COURS | Structure monorepo créée, schéma SQL prêt |
| LOT 2 — App Client | ⏳ À FAIRE | |
| LOT 3 — App Livreur | ⏳ À FAIRE | |
| LOT 4 — Panel Admin | ⏳ À FAIRE | |
| LOT 5 — Tests + Publication | ⏳ À FAIRE | |
| LOT 6 — Module Taxi | ❌ HORS V1 | Reporté après V1 |

---

## Tâches terminées ✅

- [x] Cahier des charges complet (PDF fourni, 17 pages)
- [x] Structure monorepo créée (`apps/`, `packages/`, `docs/`)
- [x] Agents IA spécialisés créés (sav-database, sav-backend, sav-frontend-client, sav-frontend-livreur, sav-frontend-admin, sav-devops, sav-qa)
- [x] Skills créés (init-rn-app, init-supabase, create-migration, add-screen)
- [x] CLAUDE.md projet configuré
- [x] .gitignore complet (secrets, keystores, certificats exclus)
- [x] .env.example documenté
- [x] Migration SQL 001 complète (toutes les tables + RLS + indexes + triggers)
- [x] package.json monorepo (workspaces)

---

## Tâches en cours 🔄

- [ ] Initialisation React Native CLI — apps/client/
- [ ] Initialisation React Native CLI — apps/livreur/
- [ ] Initialisation Next.js — apps/admin/
- [ ] Package supabase/src/ (client, types, queries)
- [ ] Edge Functions Supabase (calculate-price, create-order, dispatch-courier)
- [ ] Variables d'environnement Supabase (URL + clés à configurer)

---

## Tâches restantes ⏳

### LOT 1 — Socle
- [ ] Créer projet Supabase (client à faire sur supabase.com)
- [ ] Exécuter migration 001 sur Supabase
- [ ] Générer types TypeScript depuis schéma Supabase
- [ ] Edge Functions : calculate-price, create-order, dispatch-courier
- [ ] Edge Functions : accept-mission, update-order-status, upload-proof
- [ ] Edge Functions : payment-webhook, send-notification, generate-delivery-code
- [ ] Configuration Firebase FCM (fichiers google-services.json)
- [ ] Package @sav-go/notifications

### LOT 2 — App Client
- [ ] Initialiser apps/client avec React Native CLI
- [ ] Écrans authentification (Splash, Onboarding, Login, Register)
- [ ] Écran accueil + carte Duékoué
- [ ] Création commande (5 étapes)
- [ ] Suivi en direct (Realtime)
- [ ] Historique et profil
- [ ] Notifications push

### LOT 3 — App Livreur
- [ ] Initialiser apps/livreur
- [ ] Dashboard disponibilité
- [ ] Réception et acceptation de mission
- [ ] Exécution livraison (étapes horodatées)
- [ ] GPS background
- [ ] Preuve (OTP + photo)
- [ ] Gains et historique

### LOT 4 — Panel Admin
- [ ] Initialiser apps/admin (Next.js)
- [ ] Mini back-office (prioritaire avant pilote terrain) :
  - [ ] Connexion admin
  - [ ] Liste commandes
  - [ ] Créer/activer livreur
  - [ ] Affectation manuelle
  - [ ] Modifier statut
  - [ ] Voir paiements
- [ ] Dashboard complet temps réel
- [ ] Carte dispatch
- [ ] Gestion clients et livreurs
- [ ] Tarification et zones
- [ ] Rapports et exports
- [ ] Audit logs

### LOT 5 — Tests et Publication
- [ ] Tests fonctionnels (tous rôles)
- [ ] Tests terrain Duékoué (réseau réel, appareils réels)
- [ ] Build AAB Android signé
- [ ] Build iOS via Codemagic
- [ ] TestFlight bêta
- [ ] Publication Google Play Store
- [ ] Publication App Store
- [ ] Formation équipe SAV

---

## Blocages connus 🚧

| Blocage | Impact | Action requise |
|---------|--------|----------------|
| Compte Supabase à créer | Bloque toute la DB et le backend | Client crée le compte sur supabase.com |
| Clé Google Maps à obtenir | Bloque la carte et le calcul de distance | Activer Google Maps Platform sur console.cloud.google.com |
| Compte Firebase à créer | Bloque les notifications push | Créer projet sur firebase.google.com |
| Compte Apple Developer (99 USD/an) | Bloque publication iOS | Client s'inscrit sur developer.apple.com |
| Compte Google Play Console (25 USD) | Bloque publication Android | Client s'inscrit sur play.google.com/console |
| Wave API marchand | Bloque paiement Wave | Contacter Wave Business |
| Orange Money Web Payment | Bloque paiement OM | Contacter Orange CI Business |
| Grille tarifaire réelle | Bloque calcul prix | Client fournit les tarifs (FCFA/km, base, min) |
| Liste des quartiers desservis | Bloque les zones de service | Client fournit la liste exacte |

---

## Décisions prises ✅

- Stack confirmée : React Native CLI + TypeScript (sans Expo)
- Backend : Supabase uniquement
- Paiement V1 : espèces à la livraison en premier
- Zone V1 : Duékoué uniquement
- Service V1 : Moto livraison uniquement
- Build iOS : Codemagic macOS M2 cloud
- Taxi : EXCLU de la V1 (lot 6 séparé)
- OTP livraison : 4-6 chiffres généré serveur

## Décisions en attente ❓

- Grille tarifaire précise (base, km, minimum, suppléments)
- Liste exacte des quartiers desservis à Duékoué
- Photo preuve : obligatoire ou facultative par défaut ?
- Délai d'offre livreur : 60 secondes (défaut paramétré, à confirmer)
- Frais d'annulation après acceptation (barème)
- Rémunération livreur : fixe ou pourcentage ?
- Fréquence de paiement des livreurs
- Numéro support WhatsApp officiel
- Propriétaire des comptes stores (Apple + Google Play)

---

## Budget fournisseurs de référence

| Service | Montant |
|---------|---------|
| Google Play Console | 15 000 FCFA (1 fois) |
| Apple Developer | 59 400 FCFA/an |
| Domaine .ci | 9 000 FCFA/an |
| Supabase Pro | 15 000 FCFA/mois |
| Vercel Pro | 12 000 FCFA/mois |
| **Démarrage total** | **83 400 FCFA** |
| **Récurrent mensuel** | **27 000 FCFA/mois** |
| **1ère année connue** | **407 400 FCFA** |

*Hors : Wave/Orange Money, Google Maps dépassements, Codemagic dépassements, SMS, publicité, main-d'œuvre*
