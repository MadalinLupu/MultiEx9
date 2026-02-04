import { z } from "zod";

// Schéma pour un article complet (normalisé pour le frontend)
export const ArticleSchema = z.object({
  id: z.string().uuid(), // Supabase utilise UUID pour les IDs
  titre: z.string().min(1).max(100),
  contenu: z.string().min(1),
  auteur: z.string().min(1),
  dateCreation: z.string(), // Format ISO string (camelCase pour le frontend)
  publie: z.boolean(),
});

// Schéma pour créer un nouvel article (données requises)
export const CreerArticleSchema = z.object({
  titre: z.string().min(1, "Le titre est requis").max(100, "Le titre est trop long"),
  contenu: z.string().min(1, "Le contenu est requis"),
  auteur: z.string().min(1, "L'auteur est requis"),
  publie: z.boolean().optional().default(false),
});

// Schéma pour une liste d'articles
export const ListeArticlesSchema = z.array(ArticleSchema);

// Schéma pour mettre à jour un article
export const MettreAJourArticleSchema = z.object({
  titre: z.string().min(1).max(100).optional(),
  contenu: z.string().min(1).optional(),
  publie: z.boolean().optional(),
});
