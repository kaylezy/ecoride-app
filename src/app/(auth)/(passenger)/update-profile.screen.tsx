import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import UpdateProfileScreen from "../../../features/dashboard/passenger/screens/update-profile-screen";

export default function PassengerRole() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <UpdateProfileScreen />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
