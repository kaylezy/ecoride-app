import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { EmailVerificationFlow } from "../../features/auth";

export default function EmailVerification() {
  return (
    <SafeAreaView style={styles.container}>
      <EmailVerificationFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
