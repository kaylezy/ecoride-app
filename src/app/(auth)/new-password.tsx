import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { NewPasswordFlow } from "../../features/auth";

export default function NewPassword() {
  return (
    <SafeAreaView style={styles.container}>
      <NewPasswordFlow />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
});
