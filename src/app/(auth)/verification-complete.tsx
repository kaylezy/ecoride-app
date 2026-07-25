import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import CustomButton from "../../components/button";

export default function VerificationComplete() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.heroContainer}>
        <Image
          source={require("../../../assets/images/verification-img.png")}
          style={styles.heroImage}
        />
      </View>
      <Text style={styles.title}>Verification Complete</Text>
      {/* <Text style={styles.subtitle}>
        Your phone number has been verified successfully. You can now continue
        to your account.
      </Text> */}
      <View style={styles.buttonRow}>
        <CustomButton text="Continue" onPress={() => {}} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    padding: 24,
    justifyContent: "center",
    gap: 20,
  },
  heroContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  heroImage: {
    width: 240,
    height: 240,
    resizeMode: "cover",
  },
  title: {
    fontFamily: "semibold",
    fontSize: 28,
    color: "#111827",
    textAlign: "center",
    marginBottom: 60,
  },
  //   subtitle: {
  //     fontFamily: "regular",
  //     fontSize: 16,
  //     color: "#6B7280",
  //     textAlign: "center",
  //     lineHeight: 24,
  //     marginBottom: 32,
  //     paddingHorizontal: 12,
  //   },
  buttonRow: {
    alignItems: "center",
  },
});
