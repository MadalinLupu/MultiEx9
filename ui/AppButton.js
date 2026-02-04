import { TouchableOpacity, Text, StyleSheet } from "react-native";

// Composant bouton réutilisable
export function AppButton({ title, onPress, style, variant = "primary" }) {
  return (
    <TouchableOpacity
      style={[styles.button, styles[variant], style]}
      onPress={onPress}
    >
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    minWidth: 100,
  },
  primary: {
    backgroundColor: "#007AFF",
  },
  success: {
    backgroundColor: "#34C759",
  },
  danger: {
    backgroundColor: "#FF3B30",
  },
  secondary: {
    backgroundColor: "#8E8E93",
  },
  text: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
});
