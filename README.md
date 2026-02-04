# MultiEx9 - Application React Native avec Supabase

Application React Native (Expo) dÃ©montrant l'intÃ©gration avec Supabase, avec validation Zod.

## Architecture

\\\
Application React Native â†’ Supabase (Backend as a Service)
\\\

## FonctionnalitÃ©s

- Liste des articles avec chargement asynchrone
- CrÃ©ation d'articles avec validation Zod
- Mise Ã  jour du statut de publication
- Suppression d'articles
- Gestion des Ã©tats : chargement, erreur, donnÃ©es
- Validation cÃ´tÃ© client avec Zod

## Installation

\\\ash
npm install
\\\

## Configuration

1. CrÃ©ez un fichier \.env\ Ã  la racine du projet :
\\\env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
\\\

2. CrÃ©ez la table \rticles\ dans Supabase (voir \SUPABASE_SETUP.md\ pour les instructions dÃ©taillÃ©es)

## DÃ©marrage

\\\ash
npm start
\\\

Puis choisissez votre plateforme :
- \\ pour Android
- \i\ pour iOS
- \w\ pour Web

## Structure du projet

\\\
MultiEx9/
â”œâ”€â”€ api/
â”‚   â””â”€â”€ articles.js       # Client API Supabase avec validation Zod
â”œâ”€â”€ lib/
â”‚   â””â”€â”€ supabase.js       # Configuration du client Supabase
â”œâ”€â”€ screens/
â”‚   â””â”€â”€ ArticlesScreen.js # Ã‰cran principal avec gestion d'Ã©tats
â”œâ”€â”€ ui/
â”‚   â”œâ”€â”€ Screen.js         # Composant conteneur avec dÃ©filement
â”‚   â”œâ”€â”€ AppText.js        # Composant texte avec variantes
â”‚   â”œâ”€â”€ AppButton.js      # Composant bouton rÃ©utilisable
â”‚   â””â”€â”€ Card.js           # Composant carte pour le contenu
â”œâ”€â”€ schemas.js            # SchÃ©mas Zod pour validation client
â”œâ”€â”€ App.js                # Point d'entrÃ©e de l'application
â”œâ”€â”€ package.json          # DÃ©pendances React Native
â””â”€â”€ SUPABASE_SETUP.md     # Guide de configuration Supabase
\\\

## Base de donnÃ©es Supabase

Ce projet utilise Supabase comme backend. Les opÃ©rations CRUD sont gÃ©rÃ©es directement depuis l'application via le client Supabase.

### Table \rticles\

La table contient les colonnes suivantes :
- \id\ (UUID) : Identifiant unique
- \	itre\ (TEXT) : Titre de l'article
- \contenu\ (TEXT) : Contenu de l'article
- \uteur\ (TEXT) : Nom de l'auteur
- \publie\ (BOOLEAN) : Statut de publication
- \date_creation\ (TIMESTAMPTZ) : Date de crÃ©ation

Voir \SUPABASE_SETUP.md\ pour les instructions de crÃ©ation de la table.

## Validation Zod

Les schÃ©mas Zod valident les donnÃ©es cÃ´tÃ© client avant l'envoi Ã  Supabase et aprÃ¨s la rÃ©ception.

### SchÃ©mas disponibles

- \ArticleSchema\ : Structure complÃ¨te d'un article
- \CreerArticleSchema\ : DonnÃ©es requises pour crÃ©er un article
- \MettreAJourArticleSchema\ : DonnÃ©es optionnelles pour mettre Ã  jour un article
- \ListeArticlesSchema\ : Tableau d'articles

## Bonnes pratiques implÃ©mentÃ©es

- Validation Zod cÃ´tÃ© client
- Gestion des erreurs rÃ©seau avec messages utilisateur
- Ã‰tats loading/error/data pour une meilleure UX
- Variables d'environnement pour la configuration Supabase
- Messages d'erreur clairs et comprÃ©hensibles

## Versions

- Expo: ~54.0.0
- React: 19.1.0
- React Native: 0.81.5
- Zod: ^3.22.4
- @supabase/supabase-js: ^2.39.0

## Documentation

- \SUPABASE_SETUP.md\ : Guide complet pour configurer Supabase et crÃ©er la table
