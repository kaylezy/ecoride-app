
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {PassengerVerificationFlow} from "@/features/auth";

export default function VerificationRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <PassengerVerificationFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});