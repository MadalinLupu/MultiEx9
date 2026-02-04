# MultiEx9 - Application React Native avec Supabase

Application React Native (Expo) démontrant l'intégration avec Supabase, avec validation Zod.

## Architecture

```
Application React Native → Supabase (Backend as a Service)
```

## Fonctionnalités

- Liste des articles avec chargement asynchrone
- Création d'articles avec validation Zod
- Mise à jour du statut de publication
- Suppression d'articles
- Gestion des états : chargement, erreur, données
- Validation côté client avec Zod

## Installation

```bash
npm install
```

## Configuration

1. Créez un fichier `.env` à la racine du projet :
```env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
```

2. Créez la table `articles` dans Supabase (voir `SUPABASE_SETUP.md` pour les instructions détaillées)

## Démarrage

```bash
npm start
```

Puis choisissez votre plateforme :
- `a` pour Android
- `i` pour iOS
- `w` pour Web

## Structure du projet

```
MultiEx9/
├── api/
│   └── articles.js       # Client API Supabase avec validation Zod
├── lib/
│   └── supabase.js       # Configuration du client Supabase
├── screens/
│   └── ArticlesScreen.js # Écran principal avec gestion d'états
├── ui/
│   ├── Screen.js         # Composant conteneur avec défilement
│   ├── AppText.js        # Composant texte avec variantes
│   ├── AppButton.js      # Composant bouton réutilisable
│   └── Card.js           # Composant carte pour le contenu
├── schemas.js            # Schémas Zod pour validation client
├── App.js                # Point d'entrée de l'application
├── package.json          # Dépendances React Native
└── SUPABASE_SETUP.md     # Guide de configuration Supabase
```

## Base de données Supabase

Ce projet utilise Supabase comme backend. Les opérations CRUD sont gérées directement depuis l'application via le client Supabase.

### Table `articles`

La table contient les colonnes suivantes :
- `id` (UUID) : Identifiant unique
- `titre` (TEXT) : Titre de l'article
- `contenu` (TEXT) : Contenu de l'article
- `auteur` (TEXT) : Nom de l'auteur
- `publie` (BOOLEAN) : Statut de publication
- `date_creation` (TIMESTAMPTZ) : Date de création

Voir `SUPABASE_SETUP.md` pour les instructions de création de la table.

## Validation Zod

Les schémas Zod valident les données côté client avant l'envoi à Supabase et après la réception.

### Schémas disponibles

- `ArticleSchema` : Structure complète d'un article
- `CreerArticleSchema` : Données requises pour créer un article
- `MettreAJourArticleSchema` : Données optionnelles pour mettre à jour un article
- `ListeArticlesSchema` : Tableau d'articles

## Bonnes pratiques implémentées

- Validation Zod côté client
- Gestion des erreurs réseau avec messages utilisateur
- États loading/error/data pour une meilleure UX
- Variables d'environnement pour la configuration Supabase
- Messages d'erreur clairs et compréhensibles

## Versions

- Expo: ~54.0.0
- React: 19.1.0
- React Native: 0.81.5
- Zod: ^3.22.4
- @supabase/supabase-js: ^2.39.0

## Documentation

- `SUPABASE_SETUP.md` : Guide complet pour configurer Supabase et créer la table
