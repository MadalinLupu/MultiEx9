import { ListeArticlesSchema, ArticleSchema, CreerArticleSchema, MettreAJourArticleSchema } from "../schemas";
import { supabase } from "../lib/supabase";

// Récupérer tous les articles
export async function obtenirArticles() {
  try {
    const { data, error } = await supabase
      .from("articles")
      .select("*")
      .order("date_creation", { ascending: false })
      .limit(50);

    if (error) {
      // Améliorer les messages d'erreur
      if (error.message?.includes('Invalid API key') || error.code === 'PGRST301') {
        throw new Error(
          "Clé API invalide. Vérifiez votre clé Supabase dans le fichier .env. " +
          "Essayez d'utiliser la clé 'anon' (Legacy) au lieu de 'publishable'."
        );
      }
      if (error.message?.includes('relation') || error.message?.includes('does not exist')) {
        throw new Error(
          "La table 'articles' n'existe pas. Créez-la avec le SQL fourni dans SUPABASE_SETUP.md"
        );
      }
      if (error.message?.includes('permission') || error.message?.includes('policy')) {
        throw new Error(
          "Problème de permissions (RLS). Créez une politique RLS qui permet l'accès anonyme."
        );
      }
      throw new Error(error.message || "Erreur lors de la récupération des articles");
    }

    // Normaliser les données pour correspondre au schéma (snake_case -> camelCase)
    const articlesNormalises = (data || []).map((article) => ({
      id: article.id,
      titre: article.titre,
      contenu: article.contenu,
      auteur: article.auteur,
      dateCreation: article.date_creation || article.created_at,
      publie: article.publie ?? false,
    }));

    return ListeArticlesSchema.parse(articlesNormalises);
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error("Erreur lors de la récupération des articles");
  }
}

// Récupérer un article par son ID
export async function obtenirArticleParId(id) {
  const { data, error } = await supabase
    .from("articles")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      throw new Error("Article non trouvé");
    }
    throw new Error(error.message || "Erreur lors de la récupération de l'article");
  }

  if (!data) {
    throw new Error("Article non trouvé");
  }

  // Normaliser les données (snake_case -> camelCase)
  const articleNormalise = {
    id: data.id,
    titre: data.titre,
    contenu: data.contenu,
    auteur: data.auteur,
    dateCreation: data.date_creation || data.created_at,
    publie: data.publie ?? false,
  };

  return ArticleSchema.parse(articleNormalise);
}

// Créer un nouvel article
export async function creerArticle(donnees) {
  // Valider les données avant l'envoi
  const donneesValides = CreerArticleSchema.parse(donnees);

  const articleData = {
    titre: donneesValides.titre,
    contenu: donneesValides.contenu,
    auteur: donneesValides.auteur,
    publie: donneesValides.publie ?? false,
    date_creation: new Date().toISOString(),
  };

  const { data, error } = await supabase
    .from("articles")
    .insert(articleData)
    .select()
    .single();

  if (error) {
    throw new Error(error.message || "Erreur lors de la création de l'article");
  }

  // Normaliser les données (snake_case -> camelCase)
  const articleNormalise = {
    id: data.id,
    titre: data.titre,
    contenu: data.contenu,
    auteur: data.auteur,
    dateCreation: data.date_creation || data.created_at,
    publie: data.publie ?? false,
  };

  return ArticleSchema.parse(articleNormalise);
}

// Mettre à jour un article
export async function mettreAJourArticle(id, donnees) {
  const donneesValides = MettreAJourArticleSchema.parse(donnees);

  // Construire l'objet de mise à jour (seulement les champs fournis)
  const miseAJour = {};
  if (donneesValides.titre !== undefined) {
    miseAJour.titre = donneesValides.titre;
  }
  if (donneesValides.contenu !== undefined) {
    miseAJour.contenu = donneesValides.contenu;
  }
  if (donneesValides.publie !== undefined) {
    miseAJour.publie = donneesValides.publie;
  }

  const { data, error } = await supabase
    .from("articles")
    .update(miseAJour)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    if (error.code === "PGRST116") {
      throw new Error("Article non trouvé");
    }
    throw new Error(error.message || "Erreur lors de la mise à jour");
  }

  if (!data) {
    throw new Error("Article non trouvé");
  }

  // Normaliser les données (snake_case -> camelCase)
  const articleNormalise = {
    id: data.id,
    titre: data.titre,
    contenu: data.contenu,
    auteur: data.auteur,
    dateCreation: data.date_creation || data.created_at,
    publie: data.publie ?? false,
  };

  return ArticleSchema.parse(articleNormalise);
}

// Supprimer un article
export async function supprimerArticle(id) {
  const { error } = await supabase
    .from("articles")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(error.message || "Erreur lors de la suppression");
  }
}
