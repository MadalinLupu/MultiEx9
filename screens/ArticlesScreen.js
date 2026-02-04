import { useEffect, useState } from "react";
import { View, StyleSheet, TextInput, Alert, ActivityIndicator } from "react-native";
import {
  obtenirArticles,
  creerArticle,
  mettreAJourArticle,
  supprimerArticle,
} from "../api/articles";
import { Screen } from "../ui/Screen";
import { AppText } from "../ui/AppText";
import { AppButton } from "../ui/AppButton";
import { Card } from "../ui/Card";

export function ArticlesScreen() {
  // États pour gérer le chargement, les erreurs et les données
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState(null);
  const [articles, setArticles] = useState([]);

  // États pour le formulaire de création
  const [nouveauTitre, setNouveauTitre] = useState("");
  const [nouveauContenu, setNouveauContenu] = useState("");
  const [nouvelAuteur, setNouvelAuteur] = useState("");
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  // Charger les articles depuis l'API
  async function chargerArticles() {
    setChargement(true);
    setErreur(null);
    try {
      const donnees = await obtenirArticles();
      setArticles(donnees);
    } catch (e) {
      const messageErreur = String(e?.message ?? e);
      setErreur(messageErreur);
      Alert.alert("Erreur", messageErreur);
    } finally {
      setChargement(false);
    }
  }

  // Créer un nouvel article
  async function ajouterArticle() {
    if (!nouveauTitre.trim() || !nouveauContenu.trim() || !nouvelAuteur.trim()) {
      Alert.alert("Erreur", "Tous les champs sont requis");
      return;
    }

    try {
      const nouvelArticle = await creerArticle({
        titre: nouveauTitre.trim(),
        contenu: nouveauContenu.trim(),
        auteur: nouvelAuteur.trim(),
        publie: false,
      });

      setArticles((prev) => [nouvelArticle, ...prev]);
      setNouveauTitre("");
      setNouveauContenu("");
      setNouvelAuteur("");
      setAfficherFormulaire(false);
      Alert.alert("Succès", "Article créé avec succès");
    } catch (e) {
      const messageErreur = String(e?.message ?? e);
      setErreur(messageErreur);
      Alert.alert("Erreur", messageErreur);
    }
  }

  // Basculer le statut de publication d'un article
  async function basculerPublication(id, publieActuel) {
    try {
      await mettreAJourArticle(id, { publie: !publieActuel });
      setArticles((prev) =>
        prev.map((a) => (a.id === id ? { ...a, publie: !publieActuel } : a))
      );
    } catch (e) {
      Alert.alert("Erreur", String(e?.message ?? e));
    }
  }

  // Supprimer un article
  async function supprimerUnArticle(id) {
    Alert.alert("Supprimer", "Êtes-vous sûr de vouloir supprimer cet article ?", [
      { text: "Annuler", style: "cancel" },
      {
        text: "Supprimer",
        style: "destructive",
        onPress: async () => {
          try {
            await supprimerArticle(id);
            setArticles((prev) => prev.filter((a) => a.id !== id));
            Alert.alert("Succès", "Article supprimé");
          } catch (e) {
            Alert.alert("Erreur", String(e?.message ?? e));
          }
        },
      },
    ]);
  }

  // Charger les articles au montage du composant
  useEffect(() => {
    chargerArticles();
  }, []);

  return (
    <Screen>
      <AppText variant="titre">Articles</AppText>

      {chargement && (
        <View style={styles.centrer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <AppText variant="muted" style={styles.margeHaut}>
            Chargement...
          </AppText>
        </View>
      )}

      {erreur && !chargement && (
        <Card style={styles.erreurCard}>
          <AppText variant="erreur">Erreur: {erreur}</AppText>
          <AppButton
            title="Réessayer"
            onPress={chargerArticles}
            style={styles.margeHaut}
            variant="secondary"
          />
        </Card>
      )}

      {!chargement && !erreur && (
        <>
          <AppButton
            title={afficherFormulaire ? "Masquer le formulaire" : "Nouvel article"}
            onPress={() => setAfficherFormulaire(!afficherFormulaire)}
            variant="primary"
            style={styles.margeBas}
          />

          {afficherFormulaire && (
            <Card style={styles.margeBas}>
              <AppText variant="sousTitre">Créer un article</AppText>
              <TextInput
                style={styles.input}
                placeholder="Titre"
                value={nouveauTitre}
                onChangeText={setNouveauTitre}
              />
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Contenu"
                value={nouveauContenu}
                onChangeText={setNouveauContenu}
                multiline
                numberOfLines={4}
              />
              <TextInput
                style={styles.input}
                placeholder="Auteur"
                value={nouvelAuteur}
                onChangeText={setNouvelAuteur}
              />
              <AppButton
                title="Créer"
                onPress={ajouterArticle}
                variant="success"
                style={styles.margeHaut}
              />
            </Card>
          )}

          <View style={styles.margeBas}>
            <AppButton
              title="Actualiser"
              onPress={chargerArticles}
              variant="secondary"
            />
          </View>

          {articles.length === 0 ? (
            <Card>
              <AppText variant="muted" style={styles.centrer}>
                Aucun article. Créez-en un !
              </AppText>
            </Card>
          ) : (
            articles.map((article) => (
              <Card key={article.id}>
                <View style={styles.enTeteArticle}>
                  <View style={styles.flex}>
                    <AppText variant="sousTitre">{article.titre}</AppText>
                    <AppText variant="muted">
                      Par {article.auteur} -{" "}
                      {new Date(article.dateCreation).toLocaleDateString("fr-FR")}
                    </AppText>
                  </View>
                  <View style={styles.badge}>
                    <AppText
                      variant="muted"
                      style={[
                        styles.badgeTexte,
                        article.publie && styles.badgePublie,
                      ]}
                    >
                      {article.publie ? "Publié" : "Brouillon"}
                    </AppText>
                  </View>
                </View>
                <AppText style={styles.contenu}>{article.contenu}</AppText>
                <View style={styles.actions}>
                  <AppButton
                    title={article.publie ? "Dépublier" : "Publier"}
                    onPress={() => basculerPublication(article.id, article.publie)}
                    variant={article.publie ? "secondary" : "success"}
                    style={styles.boutonAction}
                  />
                  <AppButton
                    title="Supprimer"
                    onPress={() => supprimerUnArticle(article.id)}
                    variant="danger"
                    style={styles.boutonAction}
                  />
                </View>
              </Card>
            ))
          )}
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  centrer: {
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  margeHaut: {
    marginTop: 12,
  },
  margeBas: {
    marginBottom: 12,
  },
  erreurCard: {
    backgroundColor: "#ffebee",
    borderColor: "#d32f2f",
    borderWidth: 1,
  },
  input: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  enTeteArticle: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  flex: {
    flex: 1,
  },
  badge: {
    backgroundColor: "#e0e0e0",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  badgeTexte: {
    fontSize: 12,
    fontWeight: "600",
  },
  badgePublie: {
    color: "#34C759",
  },
  contenu: {
    marginBottom: 12,
    lineHeight: 20,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
    marginTop: 8,
  },
  boutonAction: {
    flex: 1,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
});
