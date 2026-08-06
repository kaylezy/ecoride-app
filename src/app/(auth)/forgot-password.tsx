import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ForgotPasswordFlow } from "../../features/auth";

export default function ForgotPassword() {
  return (
    <SafeAreaView style={styles.container}>
      <ForgotPasswordFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
