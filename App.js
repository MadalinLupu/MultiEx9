import { StatusBar } from "expo-status-bar";
import { ArticlesScreen } from "./screens/ArticlesScreen";

// Point d'entrée de l'application React Native
export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <ArticlesScreen />
    </>
  );
}
