# Configuration Supabase

Ce projet utilise maintenant Supabase au lieu de MongoDB. Suivez ces étapes pour configurer votre projet.

## 1. Créer un projet Supabase

1. Allez sur [https://app.supabase.com](https://app.supabase.com)
2. Créez un compte ou connectez-vous
3. Cliquez sur "New Project"
4. Remplissez les informations :
   - **Name** : Nom de votre projet (ex: "MultiEx9")
   - **Database Password** : Choisissez un mot de passe fort
   - **Region** : Choisissez la région la plus proche
5. Cliquez sur "Create new project" et attendez la création (2-3 minutes)

## 2. Créer la table `articles`

Une fois votre projet créé :

1. Allez dans **SQL Editor** dans le menu de gauche
2. Cliquez sur **New query**
3. Copiez et exécutez le SQL suivant :

```sql
-- Créer la table articles
CREATE TABLE articles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  titre TEXT NOT NULL CHECK (char_length(titre) <= 100),
  contenu TEXT NOT NULL,
  auteur TEXT NOT NULL,
  publie BOOLEAN DEFAULT false,
  date_creation TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Créer un index pour améliorer les performances
CREATE INDEX idx_articles_date_creation ON articles(date_creation DESC);
CREATE INDEX idx_articles_publie ON articles(publie);
CREATE INDEX idx_articles_auteur ON articles(auteur);

-- Activer Row Level Security (RLS) - optionnel mais recommandé
ALTER TABLE articles ENABLE ROW LEVEL SECURITY;

-- Créer une politique pour permettre toutes les opérations (pour le développement)
-- En production, créez des politiques plus restrictives
CREATE POLICY "Allow all operations for authenticated users" ON articles
  FOR ALL
  USING (true)
  WITH CHECK (true);

-- Ou pour permettre l'accès anonyme (développement uniquement)
CREATE POLICY "Allow all operations for anonymous users" ON articles
  FOR ALL
  USING (true)
  WITH CHECK (true);
```

4. Cliquez sur **Run** pour exécuter la requête

## 3. Obtenir les clés API

1. Allez dans **Settings** > **API** dans le menu de gauche
2. Vous verrez :
   - **Project URL** : C'est votre `EXPO_PUBLIC_SUPABASE_URL`
   - **anon public** key : C'est votre `EXPO_PUBLIC_SUPABASE_ANON_KEY`

## 4. Configurer les variables d'environnement

Créez un fichier `.env` à la racine du projet avec :

```env
EXPO_PUBLIC_SUPABASE_URL=https://votre-projet.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=votre_cle_anon_ici
```

Remplacez les valeurs par celles de votre projet Supabase.

## 5. Installer les dépendances

Exécutez dans le terminal :

```bash
npm install
```

Cela installera `@supabase/supabase-js` qui a été ajouté aux dépendances.

## 6. Redémarrer l'application

Après avoir créé le fichier `.env`, redémarrez votre application Expo :

```bash
npm start
```

## Notes importantes

- **Row Level Security (RLS)** : Les politiques créées ci-dessus permettent l'accès complet. En production, créez des politiques plus restrictives selon vos besoins.
- **Variables d'environnement** : Les variables `EXPO_PUBLIC_*` sont accessibles côté client. Ne mettez jamais de clés secrètes (service_role key) dans ces variables.
- **Migration des données** : Si vous avez des données existantes dans MongoDB, vous devrez les migrer manuellement vers Supabase.

## Structure de la table

La table `articles` contient :
- `id` (UUID) : Identifiant unique généré automatiquement
- `titre` (TEXT) : Titre de l'article (max 100 caractères)
- `contenu` (TEXT) : Contenu de l'article
- `auteur` (TEXT) : Nom de l'auteur
- `publie` (BOOLEAN) : Statut de publication (défaut: false)
- `date_creation` (TIMESTAMPTZ) : Date de création
- `created_at` (TIMESTAMPTZ) : Créé automatiquement par Supabase
- `updated_at` (TIMESTAMPTZ) : Mis à jour automatiquement par Supabase
