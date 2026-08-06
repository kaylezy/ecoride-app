import { DriverVerificationFlow } from "@/features/auth";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function VerificationRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <DriverVerificationFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
