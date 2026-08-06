import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DriverApplicationSubmittedFlow } from "../../../features/auth";

export default function PassengerRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <DriverApplicationSubmittedFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
