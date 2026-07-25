import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LoginFlow } from "../../features/auth";

export default function Login() {
  return (
    <SafeAreaView style={styles.container}>
      <LoginFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
