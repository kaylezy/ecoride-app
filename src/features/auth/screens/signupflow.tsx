import { useRouter } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import SignupForm from "../components/signupform";

const SignupFlow = () => {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.topRow}>
        <View>
          <Text style={styles.title}>Create</Text>
          <Text style={styles.titleAccent}>Account</Text>
          <Text style={styles.subtitle}>
            Join EcoRide and start {"\n"}Carpooling today.
          </Text>
        </View>
        <Image
          source={require("../../../../assets/images/onboarding-car.png")}
          style={styles.heroImage}
        />
      </View>

      <SignupForm
        onSignup={(phone) => {
          const digits = phone.replace(/\D/g, "");
          const normalized = digits.startsWith("234")
            ? digits
            : digits.startsWith("0")
              ? digits.slice(1)
              : digits;
          const fullPhone = normalized ? `+234${normalized}` : "+234";
          router.push(`/verification?phone=${encodeURIComponent(fullPhone)}`);
        }}
        onLogin={() => router.push("/login")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#FFFFFF",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    // marginBottom: 24,
    // gap: 4,
  },
  title: {
    fontFamily: "medium",
    fontSize: 32,
    color: "#111827",
  },
  titleAccent: {
    fontFamily: "semibold",
    fontSize: 32,
    color: "#34A853",
  },
  subtitle: {
    fontFamily: "regular",
    fontSize: 16,
    color: "#111827",
    marginTop: 6,
  },
  heroImage: {
    width: 188,
    height: 158,
    resizeMode: "cover",
  },
});

export default SignupFlow;
