import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function CorporateRole() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Corporate</Text>
      <Text style={styles.description}>
        You have selected the Corporate role. Continue to manage company
        commuting and employee rides.
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontFamily: "semibold",
    fontSize: 28,
    color: "#111827",
    marginBottom: 12,
    textAlign: "center",
  },
  description: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 24,
  },
});
