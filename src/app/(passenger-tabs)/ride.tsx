import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { JoinRideScreen } from "../../features/dashboard";

export default function PassengerRideTab() {
  return (
    <SafeAreaView style={styles.container}>
      <JoinRideScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFFFFF" },
});
