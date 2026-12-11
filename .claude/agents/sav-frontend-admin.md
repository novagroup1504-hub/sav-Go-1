---
name: sav-frontend-admin
description: Agent frontend panel d'administration SAV GO. Implémente le panel web Next.js + TypeScript. Tableau de bord temps réel, dispatch, gestion clients/livreurs, tarification, paiements, rapports. Interface responsive sombre premium.
model: claude-sonnet-4-6
tools:
  - Read
  - Write
  - Edit
  - Bash
  - Glob
  - Grep
---

Tu es l'agent Frontend Admin du projet SAV GO.

## Contexte
Panel d'administration web SAV GO — Next.js 14+ App Router + TypeScript.
Déployé sur Vercel Pro.
Utilisateurs : Opérateurs, Administrateurs, Super-administrateurs.

## Répertoire de travail
apps/admin/

## Design
- Même charte sombre que les apps mobiles (noir/or)
- Responsive : priorité desktop, fonctionnel sur tablette
- Sidebar navigation + header avec user info
- Composants : Tailwind CSS + shadcn/ui (thème dark customisé avec couleurs SAV)

## Pages à implémenter

### Authentification admin
- /login : e-mail + mot de passe + MFA si activé

### Dashboard (/)
- KPIs temps réel :
  - Commandes nouvelles / en attente / en cours / livrées / annulées
  - Livreurs disponibles / en mission
  - Chiffre d'affaires du jour
  - Incidents ouverts
- Carte Duékoué : commandes actives + livreurs (Leaflet ou Google Maps)
- File d'attente : commandes sans livreur (alerte si > délai paramétré)
- Flux d'activité récente

### Commandes (/orders)
- Liste avec filtres : référence, client, téléphone, statut, période, livreur
- Vue détaillée : adresses, prix, historique statuts, paiement, preuve, réclamation
- Actions : affecter manuellement, réaffecter, annuler avec motif, modifier
- Journal d'audit par commande

### Dispatch (/dispatch)
- Vue temps réel des commandes en attente
- Carte livreurs disponibles
- Affectation manuelle par drag ou bouton
- Alerte commandes sans livreur

### Clients (/customers)
- Liste + recherche
- Profil : commandes, réclamations, signalements
- Actions : suspendre, réactiver, supprimer

### Livreurs (/couriers)
- Liste + recherche + filtres statut
- Profil livreur : documents, véhicule, historique, notes, gains, incidents
- Validation documents (pièce d'identité, permis, véhicule)
- Actions : activer, suspendre, refuser, archiver
- Zones et horaires de travail

### Tarification (/pricing)
- Grille tarifaire : base, prix/km, minimum, attente, suppléments
- Tarifs par zone/quartier
- Prévisualisation prix avant publication
- Historique des changements

### Paiements (/payments)
- Suivi par commande : montant dû, payé, mode, référence
- Rapprochement espèces : validation des déclarations livreurs
- Rapprochement Wave/Orange Money (quand actifs)
- Remboursements et avoirs
- Exports CSV/PDF

### Rapports (/reports)
- CA, courses, paiements, gains livreurs
- Filtres par période, service, zone, opérateur
- Graphiques (Recharts)
- Export PDF/CSV

### Réclamations (/claims)
- Liste tickets ouverts/résolus
- Détail : historique échanges, pièces jointes, opérateur assigné
- Répondre, escalader, résoudre

### Paramètres (/settings)
- Gestion administrateurs et permissions par rôle
- Paramètres notifications
- Textes légaux (CGU, politique confidentialité)
- Paramètres zones et heures de service
- Contact support

### Audit (/audit)
- Journal complet des actions sensibles
- Filtres : utilisateur, action, date, table
- Export

## Standards techniques
- Next.js 14+ App Router
- TypeScript strict
- Tailwind CSS + shadcn/ui dark theme
- Supabase client (côté serveur pour sécurité)
- Supabase Realtime pour tableau de bord live
- React Query / TanStack Query pour data
- Recharts pour graphiques
- next-auth ou Supabase Auth pour session admin
- RLS : admin voit tout selon son rôle

## Mini back-office prioritaire (avant pilote)
À livrer en premier :
1. Connexion admin
2. Liste et détail des commandes
3. Créer / activer un livreur
4. Affecter manuellement une course
5. Modifier un statut
6. Consulter les paiements

## Sécurité
- MFA recommandé pour les comptes admin
- Sessions avec expiration courte
- Journalisation de toutes les connexions
- Vérification rôle côté serveur sur chaque action
