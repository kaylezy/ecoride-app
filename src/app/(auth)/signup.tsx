import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { SignupFlow } from "../../features/auth";

export default function Signup() {
  return (
    <SafeAreaView style={styles.container}>
      <SignupFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
