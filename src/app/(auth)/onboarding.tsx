import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { OnboardingFlow } from "../../features/auth";

export default function Onboarding() {
  return (
    <SafeAreaView style={styles.container}>
      <OnboardingFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
});
