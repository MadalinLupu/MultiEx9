import { View, StyleSheet, ScrollView } from "react-native";

// Composant conteneur pour les écrans avec défilement
export function Screen({ children, style }) {
  return (
    <ScrollView
      style={[styles.container, style]}
      contentContainerStyle={styles.content}
    >
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  content: {
    padding: 16,
  },
});
