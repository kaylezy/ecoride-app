import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DriverReviewAndSubmitFlow } from "../../../features/auth";

export default function PassengerRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <DriverReviewAndSubmitFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
