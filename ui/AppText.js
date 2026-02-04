import { Text, StyleSheet } from "react-native";

// Composant texte avec variantes de style
export function AppText({ children, variant = "body", style }) {
  return <Text style={[styles[variant], style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#000",
  },
  sousTitre: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 6,
    color: "#000",
  },
  body: {
    fontSize: 16,
    color: "#000",
  },
  muted: {
    fontSize: 14,
    color: "#666",
  },
  erreur: {
    fontSize: 14,
    color: "#d32f2f",
  },
});
