import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { DriverSignupForm } from "../components/driver-signup-form";

export default function DriverSignupScreen() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <View style={styles.container}>
        <View style={styles.hero}>
          <View style={styles.heroCopy}>
            <Text style={styles.title}>Create</Text>
            <Text style={styles.titleAccent}>Account</Text>
            <Text style={styles.subtitle}>
              Join EcoRide and start{"\n"}carpooling today.
            </Text>
          </View>
          <View style={styles.heroImageWrap}>
            <Image
              source={require("../../../../assets/images/onboarding-car.png")}
              style={styles.heroImage}
              resizeMode="contain"
            />
          </View>
        </View>

        <DriverSignupForm
          onLogin={() => router.replace("/driver-auth/login")}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#FFFFFF" },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  hero: {
    minHeight: 150,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  heroCopy: { flex: 1.1, zIndex: 1 },
  title: {
    fontFamily: "medium",
    fontSize: 32,
    lineHeight: 32,
    color: "#111827",
  },
  titleAccent: {
    fontFamily: "semibold",
    fontSize: 32,
    lineHeight: 32,
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 18,
    color: "#282c32",
    marginTop: 8,
  },
  heroImageWrap: {
    flex: 1.2,
    height: 145,
    justifyContent: "center",
    alignItems: "center",
  },
  heroImage: { width: "200%", height: "200%" },
});
