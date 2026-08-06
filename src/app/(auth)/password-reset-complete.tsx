import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { PasswordResetCompleteFlow } from "../../features/auth";

export default function PasswordResetComplete() {
  return (
    <SafeAreaView style={styles.container}>
      <PasswordResetCompleteFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
